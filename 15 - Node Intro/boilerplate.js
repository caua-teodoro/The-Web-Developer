const fs = require('fs');
const folderName = process.argv[2] || 'Project';


fs.mkdirSync(folderName);
fs.writeFileSync(`${folderName}/index.html`, '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Document</title>\n</head>\n<body>\n\n</body>\n</html>');
fs.writeFileSync(`${folderName}/style.css`, 'body {\n    font-family: Arial, sans-serif;\n}\n');
fs.writeFileSync(`${folderName}/script.js`, 'console.log("Hello, World!");\n');