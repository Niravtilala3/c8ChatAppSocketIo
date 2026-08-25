const express = require('express');
const app = express();
const appserver = require('http').createServer(app);

const { Server } = require("socket.io");
const io = new Server(appserver);

const port = 4000;

app.set('view engine', 'pug');
app.set('views', './views');


app.get('/', (req, res) => {
  res.render('index');
});

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('chat message', (msg) => {
    console.log('Message received: ' + msg);
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});


appserver.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});