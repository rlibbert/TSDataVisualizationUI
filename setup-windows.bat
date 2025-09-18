@echo off
echo ========================================
echo Time Series Kafka Visualization Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please download and install Node.js from https://nodejs.org/
    echo Choose the LTS version for stability
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Check if npm is available
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not available
    echo Please reinstall Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo npm version:
npm --version
echo.

REM Ask user which package manager to use
echo Which package manager would you like to use?
echo 1. npm (default with Node.js)
echo 2. yarn (recommended for Windows)
echo 3. pnpm (fast alternative)
echo.
set /p choice="Enter your choice (1-3, default is 1): "

if "%choice%"=="" set choice=1
if "%choice%"=="2" goto :use_yarn
if "%choice%"=="3" goto :use_pnpm
goto :use_npm

:use_yarn
echo.
echo Installing Yarn globally...
npm install -g yarn
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Yarn
    echo Falling back to npm
    goto :use_npm
)
echo.
echo Installing dependencies with Yarn...
yarn install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies with Yarn
    pause
    exit /b 1
)
set PACKAGE_MANAGER=yarn
goto :setup_env

:use_pnpm
echo.
echo Installing pnpm globally...
npm install -g pnpm
if %errorlevel% neq 0 (
    echo ERROR: Failed to install pnpm
    echo Falling back to npm
    goto :use_npm
)
echo.
echo Installing dependencies with pnpm...
pnpm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies with pnpm
    pause
    exit /b 1
)
set PACKAGE_MANAGER=pnpm
goto :setup_env

:use_npm
echo.
echo Installing dependencies with npm...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies with npm
    pause
    exit /b 1
)
set PACKAGE_MANAGER=npm
goto :setup_env

:setup_env
echo.
echo Setting up environment configuration...
if not exist .env (
    copy .env.example .env
    echo Created .env file from template
) else (
    echo .env file already exists
)

echo.
echo ========================================
echo Setup completed successfully!
echo ========================================
echo.
echo Package manager used: %PACKAGE_MANAGER%
echo.
echo Next steps:
echo 1. Edit the .env file with your Kafka configuration
echo 2. Start the development server:
if "%PACKAGE_MANAGER%"=="npm" (
    echo    npm run dev
) else (
    echo    %PACKAGE_MANAGER% dev
)
echo.
echo Available commands:
if "%PACKAGE_MANAGER%"=="npm" (
    echo - npm start          ^(React app only^)
    echo - npm run server     ^(Server only^)
    echo - npm run dev        ^(Both React and server^)
    echo - npm run build      ^(Production build^)
    echo - npm test           ^(Run tests^)
    echo - npm run lint       ^(Lint code^)
    echo - npm run format     ^(Format code^)
) else (
    echo - %PACKAGE_MANAGER% start          ^(React app only^)
    echo - %PACKAGE_MANAGER% server         ^(Server only^)
    echo - %PACKAGE_MANAGER% dev            ^(Both React and server^)
    echo - %PACKAGE_MANAGER% build          ^(Production build^)
    echo - %PACKAGE_MANAGER% test           ^(Run tests^)
    echo - %PACKAGE_MANAGER% lint           ^(Lint code^)
    echo - %PACKAGE_MANAGER% format         ^(Format code^)
)
echo.
echo For help and documentation, see README.md
echo.
pause
