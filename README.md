# Winter Arc

A private tracker for workouts, habits, daily and long-term planning, reminders and ideas. The app is one file, `index.html`, with nothing to install or build.

## 1. Put it online

1. Upload every file in this folder to the top level of a GitHub repository.
2. Open **Settings > Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. Open the link that appears there after a few minutes.

It works now, but saves only in the browser you are using.

## 2. Sync your devices with Firebase

1. At [console.firebase.google.com](https://console.firebase.google.com), create a project. Google Analytics is not needed.
2. Go to **Security > Authentication**, open **Sign-in method**, turn on **Email/password**, and save.
3. Go to **Databases & Storage > Firestore**, click **Create database**, pick a location near you, and choose **Production mode**.
4. Open the database's **Rules** tab, replace everything with the contents of `firestore.rules`, and publish.
5. On the project overview, click the web icon (`</>`), name the app, and copy the `firebaseConfig` block.
6. In this repository, edit `firebase-config.js`, paste the block, and commit.
7. Reload the site and press **Create account**. Sign in with the same email and password on your other devices.

The config block is meant to be public; the rules protect the data. Never upload a service account key.

## 3. Add it to a home screen

- **iPhone or iPad:** open the link in Safari, tap Share, then **Add to Home Screen**.
- **Android:** open it in Chrome, tap the menu, then **Add to Home screen** or **Install app**.

## Good to know

- The planner is a chat. It reads messy text (typed or spoken) with built-in rules, so it needs no AI. The microphone button uses your browser's speech service, which may send audio to Apple or Google.
- Claude's AI features (smarter planning, training analysis) work only in the version inside Claude.
- Long plan is a chat too. It splits big things into pieces, gives each one a day, and puts today's pieces in the planner. Missed pieces are spread out again.
- Reminders pop up while the app is open.
- Never commit a `winter-arc-*.json` or `winter-arc-*.csv` backup to a public repository. Those files hold your own records.
