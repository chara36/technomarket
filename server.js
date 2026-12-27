const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8107;

// Раздаём файлы сайта из корневой папки проекта.
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`ТехноМаркет запущен на порту ${PORT}`);
});
