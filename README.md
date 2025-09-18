# Real-Time Time Series Visualization with Kafka Integration

A modern, scalable React TypeScript application for real-time time series data visualization with Apache Kafka integration, featuring interactive charts, geospatial mapping, and live data streaming capabilities.

## 🚀 Features

- **Real-time Data Streaming**: Live data ingestion from Apache Kafka
- **Interactive Visualizations**: D3.js-powered charts and graphs
- **Geospatial Mapping**: Leaflet integration for location-based data
- **WebSocket Communication**: Socket.io for real-time client-server communication
- **State Management**: Redux Toolkit for predictable state management
- **TypeScript**: Full type safety and enhanced developer experience
- **Responsive Design**: Mobile-first, responsive UI components
- **Scalable Architecture**: Clean, modular codebase structure

## 🏗️ Architecture

```
time-series-kafka-viz/
├── src/
│   ├── components/          # React components
│   │   ├── charts/         # D3.js chart components
│   │   ├── common/         # Reusable UI components
│   │   ├── dashboard/      # Dashboard layout components
│   │   ├── kafka/          # Kafka-related components
│   │   └── maps/           # Leaflet map components
│   ├── hooks/              # Custom React hooks
│   ├── services/           # API and external service integrations
│   ├── store/              # Redux store configuration
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── server/                 # Node.js server with Socket.io
└── public/                 # Static assets
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with concurrent features
- **TypeScript** - Type-safe JavaScript
- **Redux Toolkit** - State management
- **D3.js** - Data visualization
- **Leaflet** - Interactive maps
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - Server runtime
- **Socket.io** - WebSocket server
- **KafkaJS** - Kafka client for Node.js

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **React Scripts** - Build tooling

## 📦 Installation

### Prerequisites
- **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
- **Package Manager** - Choose one:
  - **Yarn** (Recommended for Windows): `npm install -g yarn`
  - **pnpm**: `npm install -g pnpm`
  - **npm** (comes with Node.js)

### Installation Steps

1. **Clone the repository**
   ```powershell
   # PowerShell/Command Prompt
   git clone <repository-url>
   cd time-series-kafka-viz
   ```

2. **Install dependencies** (Choose your preferred package manager)
   
   **Using Yarn (Recommended for Windows):**
   ```powershell
   yarn install
   ```
   
   **Using pnpm:**
   ```powershell
   pnpm install
   ```
   
   **Using npm:**
   ```powershell
   npm install
   ```

3. **Set up environment variables**
   ```powershell
   # PowerShell
   Copy-Item .env.example .env
   
   # Command Prompt
   copy .env.example .env
   ```
   Then edit `.env` with your Kafka and other service configurations.

## 🚀 Getting Started

### Development Mode

**Using Yarn:**
```powershell
# Start both React and server concurrently
yarn dev

# Start only the React app
yarn start

# Start only the server
yarn server
```

**Using pnpm:**
```powershell
# Start both React and server concurrently
pnpm dev

# Start only the React app
pnpm start

# Start only the server
pnpm server
```

**Using npm:**
```powershell
# Start both React and server concurrently
npm run dev

# Start only the React app
npm start

# Start only the server
npm run server
```

### Production Build

**Using Yarn:**
```powershell
yarn build
```

**Using pnpm:**
```powershell
pnpm build
```

**Using npm:**
```powershell
npm run build
```

## 🔧 Configuration

### Kafka Configuration
Configure your Kafka connection in the server configuration:

```typescript
// server/config/kafka.ts
export const kafkaConfig = {
  clientId: 'time-series-viz',
  brokers: ['localhost:9092'],
  // Add your Kafka configuration
};
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Kafka Configuration
KAFKA_BROKERS=localhost:9092
KAFKA_CLIENT_ID=time-series-viz

# Server Configuration
PORT=3001
SOCKET_PORT=3002

# Data Sources
DATA_REFRESH_INTERVAL=1000
```

## 📊 Data Flow

1. **Kafka Producer** → Sends time series data to Kafka topics
2. **Node.js Server** → Consumes data from Kafka using KafkaJS
3. **Socket.io** → Streams processed data to connected clients
4. **React Frontend** → Receives real-time data and updates visualizations
5. **Redux Store** → Manages application state and data caching
6. **D3.js Charts** → Renders interactive time series visualizations
7. **Leaflet Maps** → Displays geospatial data points

## 🎯 Key Components

### Time Series Charts
- Line charts for continuous data
- Bar charts for discrete measurements
- Real-time updating with smooth transitions
- Zoom and pan capabilities
- Multiple data series support

### Geospatial Visualization
- Interactive maps with data overlays
- Heatmaps for density visualization
- Marker clustering for performance
- Custom map layers and controls

### Dashboard
- Configurable widget layout
- Real-time metrics and KPIs
- Data filtering and time range selection
- Export capabilities

## 🧪 Testing

**Using Yarn:**
```powershell
# Run tests
yarn test

# Run tests in watch mode
yarn test --watch

# Generate coverage report
yarn test --coverage
```

**Using pnpm:**
```powershell
# Run tests
pnpm test

# Run tests in watch mode
pnpm test -- --watch

# Generate coverage report
pnpm test -- --coverage
```

**Using npm:**
```powershell
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

## 📝 Code Style

This project uses ESLint and Prettier for consistent code formatting:

**Using Yarn:**
```powershell
# Lint code
yarn lint

# Format code
yarn format
```

**Using pnpm:**
```powershell
# Lint code
pnpm lint

# Format code
pnpm format
```

**Using npm:**
```powershell
# Lint code
npm run lint

# Format code
npm run format
```

## 🪟 Windows-Specific Notes

### Common Issues and Solutions

1. **Node.js Installation:**
   - Download the Windows installer from [nodejs.org](https://nodejs.org/)
   - Choose the LTS version for stability
   - Restart your terminal after installation

2. **Package Manager Issues:**
   - If npm is slow or has issues, try Yarn: `npm install -g yarn`
   - For better performance, consider pnpm: `npm install -g pnpm`

3. **PowerShell Execution Policy:**
   If you get execution policy errors, run:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

4. **Path Issues:**
   - Ensure Node.js and npm are in your PATH
   - Restart your terminal after installing Node.js

5. **Long Path Names:**
   - Enable long paths in Windows if you encounter path length issues:
   ```powershell
   # Run as Administrator
   New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
   ```

### Alternative Development Setup

If you continue to have issues with npm/yarn, consider:

1. **Using Windows Subsystem for Linux (WSL2):**
   - Install WSL2 from Microsoft Store
   - Use Ubuntu or similar Linux distribution
   - Follow Linux installation instructions

2. **Using Docker:**
   - Install Docker Desktop for Windows
   - Use containerized development environment

3. **Using GitHub Codespaces:**
   - Develop directly in the browser
   - No local setup required

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Related Documentation

- [React Documentation](https://reactjs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [D3.js Documentation](https://d3js.org/)
- [Leaflet Documentation](https://leafletjs.com/)
- [KafkaJS Documentation](https://kafka.js.org/)
- [Socket.io Documentation](https://socket.io/)

## 🆘 Support

For support and questions, please open an issue in the GitHub repository or contact the development team.
