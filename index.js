const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path=require('path');
const Chat=require('./Models/chat.js');

// set the views directory correctly and templating engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine','ejs');

// serve static files from /public (so /style.css loads)
app.use(express.static(path.join(__dirname, 'public')));

// parse urlencoded form bodies (for POST /chats)
app.use(express.urlencoded({ extended: true }));


main().then(()=>{console.log("connection successful");

}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
  console.log('Connected to MongoDB');

  // create and save a sample chat AFTER DB connection is established
  let Chat1=new Chat({
      from:"Oggy",
      to:"Jack",
      msg:"Hello, Jack",
      created_at:new Date() // for creating random date: new Date(2020,5,5)
  });

  Chat1.save().then((res)=>{
    console.log("Chat saved:", res);
  }).catch((err)=>{
    console.log("Error saving chat:", err);
  });
}

// index route 
// show form to create a new chat
app.get('/chats/new', (req, res) => {
  res.render('new');
});

// index route 
app.get('/chats', async (req, res) => {
  let chats = await Chat.find().sort({ created_at: -1 });
  console.log('Fetched chats:', chats.length);
  res.render('index', { chats });
});

// show edit form for a chat
app.get('/chats/:id/edit', async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);
    if (!chat) return res.status(404).send('Chat not found');
    res.render('edit', { chat });
  } catch (err) {
    console.error('Error loading edit form:', err);
    res.status(500).send('Internal server error');
  }
});

// handle edit form submission
app.post('/chats/:id/edit', async (req, res) => {
  try {
    // Only allow editing of the message body (msg). from/to stay unchanged.
    const { msg } = req.body;
    if (!msg) return res.status(400).send('Missing message (msg)');
    await Chat.findByIdAndUpdate(req.params.id, { msg });
    res.redirect('/chats');
  } catch (err) {
    console.error('Error updating chat:', err);
    res.status(500).send('Internal server error');
  }
});

// root route
app.get('/', (req, res) => {
  res.send('root is working');
});

// POST route to create a new chat from the form
app.post('/chats', async (req, res) => {
  try {
    const { from, to, msg } = req.body;
    if (!from || !to || !msg) return res.status(400).send('Missing from/to/msg');

    const chat = new Chat({ from, to, msg, created_at: new Date() });
    await chat.save();
    return res.redirect('/chats');
  } catch (err) {
    console.error('Error creating chat:', err);
    return res.status(500).send('Internal server error');
  }
});

app.listen(8080, () => {
  console.log('Server is running on port 8080');
});

// handle delete chat
app.post('/chats/:id/delete', async (req, res) => {
  try {
    await Chat.findByIdAndDelete(req.params.id);
    return res.redirect('/chats');
  } catch (err) {
    console.error('Error deleting chat:', err);
    return res.status(500).send('Internal server error');
  }
});