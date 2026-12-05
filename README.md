# FINORA

### Your Money. Your Universe.

![Version](https://img.shields.io/badge/Version-3.0.1-B9EF55)
![Platform](https://img.shields.io/badge/Platform-PWA-blue)
![Firebase](https://img.shields.io/badge/Backend-Firebase-orange)
![Offline](https://img.shields.io/badge/Offline-Supported-green)

FINORA is a modern personal finance management Progressive Web App designed to make everyday money management simple, interactive, and visually engaging.

Built with a premium dark interface, cinematic animations, offline functionality, and real-time cloud synchronization, FINORA brings personal financial management into a unified digital experience.

## Features

### Financial Management
- Cash and Bank/UPI wallet tracking
- Income and expense management
- Transaction history with advanced filters
- Custom wallets
- Lending and borrowing management
- Split bills
- Recurring payment planner
- Monthly budgets and savings goals

### Analytics and Reports
- Interactive financial dashboard
- Spending analysis
- Spending calendar and heatmap
- Category-based insights
- CSV export and printable reports
- JSON backup and restore

### User Experience
- Premium dark interface
- Cinematic animations and transitions
- Animated wallet illustration
- Customizable dashboard
- Multiple themes and accent colours
- Responsive mobile and desktop layouts

### Cloud and Offline Support
- Firebase Authentication
- Cloud Firestore synchronization
- Offline transaction support
- Automatic synchronization after reconnection
- Transaction deduplication
- Installable Progressive Web App
- Automatic application updates

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and animations |
| JavaScript | Application logic |
| SVG | Custom illustrations |
| Node.js | Local development server |
| Firebase Authentication | User authentication |
| Cloud Firestore | Cloud data storage |
| Firebase Hosting | Deployment |
| Service Workers | Offline support and caching |
| PWA | Cross-platform installation |

## Getting Started

### Prerequisites

- Node.js
- Git
- A Firebase project
- A modern web browser

### Installation

1. Clone this repository.
2. Open the project folder.
3. Copy `config.example.js` to `config.js`.
4. Replace the placeholder values with your own Firebase web configuration.
5. Enable Google Authentication and Cloud Firestore in your Firebase project.
6. Configure and deploy the provided Firestore security rules.
7. Start the development server using:

```bash
npm run dev
```

Open `http://127.0.0.1:5173` in your browser.

## Testing

Run the automated test suite using:

```bash
node --test engine.test.js features.test.mjs offline.test.mjs
```

The test suite covers financial calculations, application features, and offline synchronization logic.

## Security and Privacy

FINORA uses Firebase Authentication and owner-based Firestore security rules to restrict access to personal financial records.

The repository excludes the original Firebase configuration, personal financial backups, credentials, and generated hosting files.

Developers should configure their own Firebase project before deploying the application.

FINORA is a personal finance tracking tool. It does not initiate bank transactions or process payments.

## Project Status

Current Version: **v3.0.1**

- Core financial management implemented
- Cloud synchronization implemented
- Offline support implemented
- Responsive interface implemented
- PWA installation supported

## Future Improvements

- Enhanced financial insights
- Additional dashboard customization
- Improved accessibility
- Expanded automated testing
- Further security and performance improvements

---

**FINORA — Your Money. Your Universe.**

Designed to make everyday money management a better digital experience.