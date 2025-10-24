# Events App - React Native

A modern event management mobile application built with React Native, featuring secure authentication, event browsing, and registration management.

## 📱 Key Features

- **Secure Authentication** - Email/password login with local storage
- **Event Discovery** - Browse and search events with detailed information
- **Event Registration** - One-click registration with management capabilities
- **User Dashboard** - View and manage registered events
- **Modern UI/UX** - Clean interface with toast notifications and smooth navigation

## 🔑 Login Credentials

**Email:** `mo@gmail.com`  
**Password:** `Test@123`

_You can also register new accounts through the signup screen._

## 🚀 Quick Start

### Prerequisites

- Node.js >=20.0.0
- React Native CLI
- iOS Simulator or Android Emulator

### Installation & Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **iOS Setup** (if targeting iOS)

   ```bash
   cd ios && pod install && cd ..
   ```

3. **Start the application**

   ```bash
   # Start Metro bundler
   npm start

   # Run on iOS (new terminal)
   npm run ios

   # OR Run on Android (new terminal)
   npm run android
   ```

## 📖 App Usage

### Authentication

- Login with provided credentials or register a new account
- All user data stored securely with AsyncStorage
- Real-time form validation with error feedback

### Event Management

- **Browse Events**: View all events with pull-to-refresh functionality
- **Event Details**: Comprehensive information including date, location, speakers, pricing, and availability
- **Registration**: Register/unregister for events with confirmation dialogs
- **Dashboard**: Manage all your registered events from the profile tab

### Navigation

- **Events Tab**: Browse and discover events
- **Profile Tab**: View dashboard and manage registrations
- **Authentication Flow**: Secure login/signup screens

## 🏗️ Technical Stack

| Category             | Technology                 |
| -------------------- | -------------------------- |
| **Framework**        | React Native 0.82.1        |
| **Language**         | TypeScript                 |
| **State Management** | Redux Toolkit              |
| **Navigation**       | React Navigation v7        |
| **HTTP Client**      | Axios                      |
| **Local Storage**    | AsyncStorage               |
| **UI Components**    | React Native Vector Icons  |
| **Notifications**    | React Native Toast Message |

## 📁 Project Architecture

```
src/
├── api/                   # API clients and authentication
├── components/            # Reusable UI components
├── hooks/                 # Custom React hooks
├── navigation/            # Navigation configuration
├── redux/                 # State management (slices & store)
├── screens/               # Application screens
├── theme/                 # Design system (colors & typography)
└── utils/                 # Utility functions
```

## 🔄 Data Sources

- **Events API**: `https://68fb760294ec960660261f40.mockapi.io/events`
- **Authentication**: Local AsyncStorage with secure validation
- **User Registrations**: Stored locally per user account

## 🛠️ Development

### Key Commands

```bash
npm start          # Start Metro bundler
npm run ios        # Run iOS app
npm run android    # Run Android app
npm run lint       # Run ESLint
npm test          # Run Jest tests
```

### Troubleshooting

- **Metro issues**: `npx react-native start --reset-cache`
- **iOS build issues**: Clean Xcode build folder and rebuild
- **Android build issues**: `cd android && ./gradlew clean`

## 🎯 Core Functionality

### Authentication System

- Secure local authentication with encrypted password storage
- Email validation and password strength requirements
- Session management with automatic logout

### Event Management

- Real-time event data fetching with error handling
- Event registration tracking per user
- Registration capacity management and validation

### User Experience

- Responsive design optimized for mobile devices
- Loading states and error feedback
- Smooth animations and transitions

---

**Built with React Native & TypeScript**
