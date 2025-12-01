const { ethers } = require('ethers');
const fs = require('fs');

// Crear billetera HD (semilla madre)
const mnemonic = ethers.Wallet.createRandom().mnemonic.phrase;
const hdNode = ethers.utils.HDNode.fromMnemonic(mnemonic);

// Por ejemplo, generamos 3 direcciones derivadas
const derivedWallets = [];
for (let i = 0; i < 3; i++) {
    const childNode = hdNode.derivePath(`m/44'/60'/0'/0/${i}`);
    derivedWallets.push({
        path: childNode.path,
        address: childNode.address,
        privateKey: childNode.privateKey
    });
}

// Guardar en JSON
const hdWalletData = {
    mnemonic,
    derivedWallets
};

fs.writeFileSync('01_hd_wallet.json', JSON.stringify(hdWalletData, null, 4));

console.log('Billetera HD creada con 3 direcciones derivadas:');
console.log(hdWalletData);
