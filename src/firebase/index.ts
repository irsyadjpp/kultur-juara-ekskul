'use client';

import { firebaseConfig } from '@/firebase/config';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
    if (!getApps().length) {
        // Initialize Firebase explicitly with the config object.
        // We bypass the empty initializeApp() call since we are deploying
        // to Vercel, not Firebase App Hosting.
        const firebaseApp = initializeApp(firebaseConfig);

        return getSdks(firebaseApp);
    }

    // If already initialized, return the SDKs with the already initialized App
    return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
    return {
        firebaseApp,
        auth: getAuth(firebaseApp),
        firestore: getFirestore(firebaseApp),
        storage: getStorage(firebaseApp)
    };
}

export * from './client-provider';
export * from './error-emitter';
export * from './errors';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-login';
export * from './non-blocking-updates';
export * from './provider';

