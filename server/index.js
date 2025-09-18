const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { Kafka } = require('kafkajs');

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Configure CORS
const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

// Initialize Socket.io
const io = socketIo(server, {
  cors: corsOptions
});

// Kafka configuration
const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID || 'time-series-viz',
  brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
});

// Store active consumers
const activeConsumers = new Map();

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Handle client disconnection
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    // Clean up any consumers associated with this socket
    cleanupSocketConsumers(socket.id);
  });

  // Handle Kafka consumer subscription
  socket.on('subscribe-topic', async (data) => {
    try {
      const { topic, groupId } = data;
      const consumerKey = `${socket.id}-${topic}-${groupId}`;
      
      // Check if consumer already exists
      if (activeConsumers.has(consumerKey)) {
        socket.emit('subscription-error', { 
          error: 'Already subscribed to this topic' 
        });
        return;
      }

      // Create new consumer
      const consumer = kafka.consumer({ groupId });
      await consumer.connect();
      await consumer.subscribe({ topic });

      // Store consumer reference
      activeConsumers.set(consumerKey, {
        consumer,
        socketId: socket.id,
        topic,
        groupId,
        messageCount: 0
      });

      // Start consuming messages
      await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
          try {
            const kafkaMessage = {
              topic,
              partition,
              offset: message.offset,
              timestamp: parseInt(message.timestamp),
              key: message.key ? message.key.toString() : null,
              value: JSON.parse(message.value.toString()),
              headers: message.headers || {}
            };

            // Update message count
            const consumerInfo = activeConsumers.get(consumerKey);
            if (consumerInfo) {
              consumerInfo.messageCount++;
            }

            // Emit message to client
            socket.emit('kafka-message', kafkaMessage);
            
            console.log(`Message sent to ${socket.id}:`, {
              topic,
              partition,
              offset: message.offset
            });
          } catch (error) {
            console.error('Error processing message:', error);
            socket.emit('kafka-error', { 
              error: 'Failed to process message',
              details: error.message 
            });
          }
        },
      });

      socket.emit('subscription-success', { 
        topic, 
        groupId,
        consumerKey 
      });
      
      console.log(`Consumer created for ${socket.id}: ${topic} (${groupId})`);
    } catch (error) {
      console.error('Error subscribing to topic:', error);
      socket.emit('subscription-error', { 
        error: 'Failed to subscribe to topic',
        details: error.message 
      });
    }
  });

  // Handle unsubscribe request
  socket.on('unsubscribe-topic', async (data) => {
    try {
      const { topic, groupId } = data;
      const consumerKey = `${socket.id}-${topic}-${groupId}`;
      
      await disconnectConsumer(consumerKey);
      
      socket.emit('unsubscribe-success', { topic, groupId });
      console.log(`Consumer disconnected for ${socket.id}: ${topic} (${groupId})`);
    } catch (error) {
      console.error('Error unsubscribing from topic:', error);
      socket.emit('unsubscribe-error', { 
        error: 'Failed to unsubscribe from topic',
        details: error.message 
      });
    }
  });

  // Handle get topics request
  socket.on('get-topics', async () => {
    try {
      const admin = kafka.admin();
      await admin.connect();
      
      const metadata = await admin.fetchTopicMetadata();
      const topics = metadata.topics.map(topic => topic.name);
      
      await admin.disconnect();
      
      socket.emit('topics-list', { topics });
    } catch (error) {
      console.error('Error fetching topics:', error);
      socket.emit('topics-error', { 
        error: 'Failed to fetch topics',
        details: error.message 
      });
    }
  });

  // Handle consumer status request
  socket.on('get-consumer-status', () => {
    const socketConsumers = Array.from(activeConsumers.entries())
      .filter(([key, info]) => info.socketId === socket.id)
      .map(([key, info]) => ({
        key,
        topic: info.topic,
        groupId: info.groupId,
        messageCount: info.messageCount
      }));
    
    socket.emit('consumer-status', { consumers: socketConsumers });
  });
});

// Helper function to disconnect a specific consumer
async function disconnectConsumer(consumerKey) {
  const consumerInfo = activeConsumers.get(consumerKey);
  if (consumerInfo) {
    try {
      await consumerInfo.consumer.disconnect();
      activeConsumers.delete(consumerKey);
    } catch (error) {
      console.error('Error disconnecting consumer:', error);
    }
  }
}

// Helper function to clean up consumers for a disconnected socket
async function cleanupSocketConsumers(socketId) {
  const consumersToCleanup = Array.from(activeConsumers.entries())
    .filter(([key, info]) => info.socketId === socketId);
  
  for (const [key, info] of consumersToCleanup) {
    try {
      await info.consumer.disconnect();
      activeConsumers.delete(key);
      console.log(`Cleaned up consumer: ${key}`);
    } catch (error) {
      console.error(`Error cleaning up consumer ${key}:`, error);
    }
  }
}

// REST API endpoints
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    activeConsumers: activeConsumers.size
  });
});

app.get('/api/consumers', (req, res) => {
  const consumers = Array.from(activeConsumers.entries()).map(([key, info]) => ({
    key,
    topic: info.topic,
    groupId: info.groupId,
    messageCount: info.messageCount,
    socketId: info.socketId
  }));
  
  res.json({ consumers });
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('Received SIGTERM, shutting down gracefully...');
  
  // Disconnect all consumers
  for (const [key, info] of activeConsumers.entries()) {
    try {
      await info.consumer.disconnect();
    } catch (error) {
      console.error(`Error disconnecting consumer ${key}:`, error);
    }
  }
  
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', async () => {
  console.log('Received SIGINT, shutting down gracefully...');
  
  // Disconnect all consumers
  for (const [key, info] of activeConsumers.entries()) {
    try {
      await info.consumer.disconnect();
    } catch (error) {
      console.error(`Error disconnecting consumer ${key}:`, error);
    }
  }
  
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

// Start server
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Kafka brokers: ${process.env.KAFKA_BROKERS || 'localhost:9092'}`);
});
