# CampusLostAndFound

A React Native (Expo) mobile application developed for Mobile Application Development, Practical Tutorial 09: Cloud Databases in React Native. The app is a campus notice board on which lost and found items are posted, and the data is stored in Firebase Cloud Firestore.

## What Was Built

In this lab session, an Expo React Native application was connected to a Cloud Firestore database using the Firebase Modular Web SDK. Full CRUD (Create, Read, Update, Delete) functionality was implemented. New lost or found notices are created through a slide-up modal form, and existing notices can be edited in the same modal. The status of a notice can be switched between "Lost" and "Found" with a single tap, and a notice is deleted only after a confirmation alert showing the item's name.

Real-time synchronization was achieved with the `onSnapshot` listener, so every change made on any device or in the Firebase Console is reflected in the app immediately without a manual refresh. A summary header shows the live number of Lost and Found items, and filter chips (All, Lost, Found) are used to narrow the list. The dashboard header, stats and filters remain fixed, while only the list of posted items is scrollable.

## Project Structure

CampusLostAndFound/
├── app/
│   ├── _layout.tsx          # Root navigation layout (Expo Router)
│   └── index.tsx            # Main screen UI (list, filters, add/edit modal)
├── config/
│   └── firebaseConfig.ts    # Firebase initialization and Firestore export
├── services/
│   └── itemService.ts       # All Firestore CRUD functions
├── Output_Screens/          # Screenshots of the running app and Firestore data
├── package.json
└── app.json

Firebase is configured once in `config/firebaseConfig.ts`, and all Firestore operations are kept in `services/itemService.ts`, so the screen code only calls functions such as `addItem()` and `deleteItem()`.

## Technologies Used

Expo, React Native, TypeScript, Expo Router, Firebase (Cloud Firestore, JavaScript Web SDK) and @expo/vector-icons.

## Setup and Running

The project was created with Expo, and the dependencies were installed using:

npx expo install firebase @expo/vector-icons

A Firebase project named CampusLostAndFound was created, a Cloud Firestore database was initialized in test mode, and a web app was registered to obtain the configuration values. These values were placed in `config/firebaseConfig.ts`. The application is started with:

npx expo start

and opened on a device or emulator through Expo Go.

## Firestore Data Model

Items are stored in the `lost_items` collection. Each document contains the fields `title`, `location`, `contact`, `status` ("Lost" or "Found") and `createdAt` (a server timestamp).

## Output Screenshots

Screenshots of the app and the Firestore database are available in the `Output_Screens` folder.

## Note on Security

Firestore was used in test mode, which is suitable for learning and lab testing only. In a production application, Firebase Authentication and proper Firestore Security Rules must be configured.
