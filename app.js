const express = require('express');
const app = express();
const PORT = 3000;
const postRouter = require('./routers/posts.js');

// Registra il router con il prefisso '/posts'
app.use('/posts', postRouter);

app.listen(PORT, () => {
  console.log(`Server in ascolto su http://localhost:${PORT}`);
});