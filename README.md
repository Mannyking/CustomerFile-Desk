# INFO-6144 – JavaScript Final Project (Customer File App)

## How to run
1. Make sure Node.js is installed.
2. In this project folder, install Express:

   npm install express

3. Start the server:

   node app.js

4. Open the app in your browser:
   http://localhost:3000

## Notes
- Customer records are stored as text files in the `data/` folder.
- Each customer is saved as: `data/<customerNumber>.txt`
- If the `data/` folder does not exist, the server creates it automatically.

## Files
- `index.html` – UI
- `client.js` – browser-side JavaScript (AJAX requests)
- `app.js` – Node/Express server (handles Add/Update/Delete/Find)
- `data/` – created automatically for stored customer files
