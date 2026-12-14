# A2Z Coming Soon (React + Firebase)

Needs Node.js 20.19+ or 22.12+.

## Run it
    npm install
    npm run dev

## Connect Firebase
1. Create a project at https://console.firebase.google.com
2. Create a Firestore database (production mode).
3. In Project settings, add a Web app and note its config values.
4. Copy `.env.example` to `.env.local`, paste in the values, and restart `npm run dev`.
5. Publish the security rules (required, or signups are rejected):

        npm install -g firebase-tools
        firebase login
        firebase use --add
        firebase deploy --only firestore:rules

Signups appear in the Firestore console under the `waitlist` collection.

## Put it online
    npm run build
    firebase deploy

## Before a public launch
The rules stop visitors reading the list, but bots can still submit fake emails.
Turn on Firebase App Check to limit that.
