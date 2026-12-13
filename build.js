const fs = require('fs');
const path = require('path');

const output = path.join(__dirname, 'distri');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const item of ['index.html', 'css', 'js']) {
  fs.cpSync(path.join(__dirname, item), path.join(output, item), { recursive: true });
}

console.log('Tienda de juegos preparada en la carpeta distri/.');
