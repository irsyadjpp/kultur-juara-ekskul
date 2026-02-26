import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { firebaseConfig } from './config';

function getSdks(firebaseApp: FirebaseApp) {
    return {
        firestore: getFirestore(firebaseApp),
        storage: getStorage(firebaseApp)
    };
}

// Separate server-side initialization
export function initializeFirebaseServer() {
    // Check if there are any initialized apps
    if (!getApps().length) {
        // Initialize Firebase explicitly with the config object.
        // We bypass the empty initializeApp() call since we are deploying
        // to Vercel, not Firebase App Hosting.
        const firebaseApp = initializeApp(firebaseConfig);
        return getSdks(firebaseApp);
    }

    // If already initialized, return the SDKs with the existing app instance.
    return getSdks(getApp());
}
