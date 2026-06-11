# CustomerFile Desk

CustomerFile Desk is a small customer record management app built with Node.js, Express, jQuery, HTML, and CSS. It provides a browser form for creating, finding, updating, and deleting customer records, with each record stored locally as a JSON-formatted text file.

## Features

- Add customer records with contact and address fields
- Find existing customers by customer number
- Update saved customer details
- Delete customer records
- Automatically creates the local `data/` directory when the server starts

## Tech Stack

- Node.js
- Express
- jQuery
- HTML
- CSS

## Project Structure

- `app.js` - Express server, API routes, and file storage logic
- `client.js` - Browser-side form handling and AJAX requests
- `index.html` - Customer record form
- `style.css` - Page styling
- `data/` - Runtime directory for saved customer files; created automatically and not committed

## Setup

Install dependencies:

```sh
npm install
```

Start the server:

```sh
node app.js
```

Open `http://localhost:3000` in a browser.

## Storage Notes

Customer records are written to `data/<customerNumber>.txt` as JSON-formatted text. This app uses local file storage and does not require a separate database.
