# Challenge Tracker

A full-stack web application for tracking personal and group challenges with real-time progress monitoring, leaderboards, and push notifications.

## 🚀 Features

- **Authentication**: Sign in with Google or Facebook via Firebase Auth
- **Challenge Management**: Create solo or group challenges with customizable goals
- **Progress Tracking**: Log progress entries with notes and timestamps
- **Leaderboards**: Real-time group progress tracking and rankings
- **Push Notifications**: Daily reminders and milestone notifications via FCM
- **Calendar Integration**: Sync goals with Google Calendar (optional)
- **Responsive Design**: Mobile-first design with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore, Auth, Cloud Messaging)
- **Hosting**: AWS Amplify (or Firebase Hosting)
- **State Management**: React Context API
- **Routing**: React Router v6

## 📋 Prerequisites

- Node.js 18+ and npm
- Firebase account (free tier)
- AWS account (free tier) or Firebase Hosting
- Google Cloud Console account (for Google Calendar API - optional)

## 🔧 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd challenge-accepted-fe
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Google and Facebook providers
   - Configure OAuth consent screen and add authorized domains
4. Create Firestore Database:
   - Go to Firestore Database
   - Create database in production mode
   - Choose a location close to your users
5. Enable Cloud Messaging:
   - Go to Project Settings > Cloud Messaging
   - Generate a new Web Push certificate (VAPID key)
6. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Click on Web app icon (</>) to create a web app
   - Copy the configuration object

### 4. Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Fill in your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_FIREBASE_VAPID_KEY=your_vapid_key_here

# Optional: Google Calendar Integration
VITE_GOOGLE_CALENDAR_CLIENT_ID=your_google_client_id
VITE_GOOGLE_CALENDAR_API_KEY=your_google_api_key
```

### 5. Firestore Security Rules

Deploy the security rules to Firestore:

1. Go to Firebase Console > Firestore Database > Rules
2. Copy the contents from `firestore.rules` file
3. Click "Publish"

Or use Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

### 6. Firebase Cloud Functions (for Notifications)

```bash
cd functions
npm install
firebase deploy --only functions
```

### 7. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🚀 Deployment

### Option 1: AWS Amplify (Recommended)

1. Install Amplify CLI:
```bash
npm install -g @aws-amplify/cli
```

2. Configure Amplify:
```bash
amplify configure
```

3. Initialize Amplify in your project:
```bash
amplify init
```

4. Add hosting:
```bash
amplify add hosting
```

5. Deploy:
```bash
npm run build
amplify publish
```

### Option 2: Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase Hosting:
```bash
firebase init hosting
```

4. Build and deploy:
```bash
npm run build
firebase deploy --only hosting
```

## 📁 Project Structure

```
challenge-accepted-fe/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Layout.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/          # React Context providers
│   │   └── AuthContext.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useChallenges.ts
│   │   ├── useGoals.ts
│   │   └── useProgress.ts
│   ├── pages/             # Page components
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   └── ...
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   └── helpers.ts
│   ├── config/            # Configuration files
│   │   └── firebase.ts
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── firestore.rules        # Firestore security rules
├── functions/             # Firebase Cloud Functions
├── .env.example           # Environment variables template
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🔐 Security

- All routes except login are protected
- Firestore security rules enforce authorization
- Users can only read/write their own data
- Challenge owners have additional permissions
- No sensitive data in client-side code

## 🎯 Free Tier Limits

### Firebase Free Tier (Spark Plan)
- **Firestore**: 50k reads, 20k writes, 1GB storage per day
- **Authentication**: Unlimited
- **Cloud Messaging**: Unlimited
- **Cloud Functions**: 2M invocations/month
- **Hosting**: 10GB storage, 360MB/day transfer

### AWS Amplify Free Tier
- **Build minutes**: 1000 minutes/month
- **Data transfer**: 15GB served/month
- **Storage**: 5GB

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run linter
npm run lint

# Type check
npm run type-check
```

## 📝 TODO

See the project board for upcoming features and improvements.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🆘 Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review Firebase and AWS documentation

## 🎉 Acknowledgments

- Firebase for backend infrastructure
- Tailwind CSS for styling
- React team for the amazing framework
- Vite for blazing fast development