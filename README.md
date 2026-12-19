# FieldLog

A two-screen Expo app for recording shop visits on iOS or Android.
[Watch the FieldLog demo on Google Drive](https://drive.google.com/file/d/1bUdKoTqX6v5XB9svKg-sxPoSgwC9Tk9s/view?usp=sharing)


## Run

Use Node 24, npm and an Expo Go installation compatible with the Expo SDK in package.json. Start an emulator or simulator first.

    npm ci && npm start

Press i for iOS or a for Android. On subsequent launches use npm start.
The development server must remain available when reloading the JavaScript bundle.

## Try it

1. Save a visit with the shop name Retry Demo while online. The stub rejects its first request. Watch the failed badge change to synced after the next eligible retry or tap Retry pending visits.
2. Disconnect the device from the internet and save another visit. It should appear immediately as pending.
3. Restore connectivity with the list open. Check that the visit syncs and that reopening the app retains both records.

## Design

SQLite stores each visit before navigation returns to the list. The list uses local midnight boundaries. The worker reads unsynced rows across all dates. It runs from the list on focus, connectivity changes, foregrounding and a five-second timer. Failed attempts persist their next eligible time, starting at five seconds and doubling to a five-minute cap. Manual retry skips this delay.

The in-process mock endpoint acknowledges visits by ID. Its memory resets on restart. Synced means acknowledged by this stub, with no remote backup. No worker runs after termination. Next I would implement a durable server endpoint with idempotent writes keyed by visit ID.

## Checks

- npm test runs the sync tests with Node's test runner.
- npx tsc --noEmit checks types.
- npm run lint checks the app source.
