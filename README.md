# Mongo3 Chat Demo

A small Express + EJS + MongoDB demo that stores simple chat messages.

Features
- View chats
- Create chats (form)
- Edit message content
- Delete chats

Prerequisites
- Node.js >= 16
- npm
- MongoDB running locally (default URI: `mongodb://127.0.0.1:27017/whatsapp`)

Quick start

1. Install dependencies

```bash
npm install
```

2. (Optional) Seed the database with sample chats

```bash
npm run seed
# or
node init.js
```

3. Start the app

```bash
npm start
# or
node index.js
```

4. Open the app in your browser:

```
http://localhost:8080/chats
```

Project structure

- `index.js` - main Express app
- `init.js` - optional seeder that inserts sample chats
- `Models/chat.js` - Mongoose schema/model for Chat
- `views/` - EJS templates (`index.ejs`, `new.ejs`, `edit.ejs`)
- `public/style.css` - styles

Notes
- The app expects MongoDB to be available at `mongodb://127.0.0.1:27017/whatsapp`. Change the connection string in `index.js` and `init.js` if needed.
- `npm run seed` will insert sample chats via `init.js`.
- `npm start` runs `index.js`.

License

This project is provided as-is (no license selected). Add a LICENSE file if you intend to publish publicly.
