const express = require('express');
const { ethers } = require('ethers');
const fs = require('fs');

const app = express();
app.use(express.json());

// Endpoint que crea, guarda y muestra la billetera huérfana
app.get('/api/orphan-wallet', (req, res) => {
    try {
        const wallet = ethers.Wallet.createRandom();

        const data = {
            address: wallet.address,
            privateKey: wallet.privateKey,
            mnemonic: wallet.mnemonic.phrase
        };

        // Guardar en archivo con formato bonito
        fs.writeFileSync(
            '02_orphan_wallet.json',
            JSON.stringify(data, null, 4)
        );

        // Mostrar en consola tal cual
        console.log(JSON.stringify(data, null, 4));

        // Responder al cliente
        res.json(data);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API Orphan Wallet escuchando en http://localhost:${PORT}`);
});
