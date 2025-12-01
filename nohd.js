// orphan.js
const { ethers } = require('ethers');
const fs = require('fs');

// Crear billetera huérfana (completamente independiente)
const wallet = ethers.Wallet.createRandom();

// Armamos el objeto a guardar
const data = {
    address: wallet.address,
    privateKey: wallet.privateKey,
    // el mnemonic existe, pero NO se usa como raíz para más direcciones
    mnemonic: wallet.mnemonic.phrase
};

// Guardamos en archivo JSON
fs.writeFileSync('02_orphan_wallet.json', JSON.stringify(data, null, 4));

console.log('Billetera huérfana creada y guardada en orphan_wallet.json');
console.log(data);
