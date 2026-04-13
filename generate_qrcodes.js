const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// URL base do GitHub Pages (raiz)
const baseURL = "https://energy2go.github.io/redirect/";
const outputDir = path.join(__dirname, 'qrcodes');

if (!fs.existsSync(outputDir)){
    fs.mkdirSync(outputDir, { recursive: true });
}

// Configuração para o QR Code da Lightcom utilizando o parâmetro ?to=
const lightcomURL = `${baseURL}?to=lightcom`;
const filePath = path.join(outputDir, `qrcode-lightcom.png`);

QRCode.toFile(filePath, lightcomURL, {
    width: 1000,
    margin: 4,
    color: {
        dark: '#000000',
        light: '#ffffff'
    }
}, function (err) {
    if (err) throw err;
    console.log(`QR Code UNIFICADO gerado (Destino Lightcom): ${filePath}`);
});

