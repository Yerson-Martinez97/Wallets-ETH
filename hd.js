const express = require("express");
const { ethers } = require("ethers");
const fs = require("fs");

const app = express();
app.use(express.json());

// Archivo donde se guardará la wallet
const FILE_PATH = "01_hd_wallet.json";

app.get("/api/hd-wallet", (req, res) => {
  try {
    // Crear semilla y nodo padre
    const mnemonic = ethers.Wallet.createRandom().mnemonic.phrase;
    const hdNode = ethers.utils.HDNode.fromMnemonic(mnemonic);

    // Número de direcciones (puede venir por query)
    const count = parseInt(req.query.count || "3", 10);

    const derivedWallets = [];
    for (let i = 0; i < count; i++) {
      const child = hdNode.derivePath(`m/44'/60'/0'/0/${i}`);
      derivedWallets.push({
        path: child.path,
        address: child.address,
        privateKey: child.privateKey,
      });
    }

    const walletData = {
      mnemonic,
      derivedWallets,
    };

    // Guardar o sobrescribir el archivo JSON
    fs.writeFileSync(FILE_PATH, JSON.stringify(walletData, null, 4));

    // Enviar la respuesta al cliente
    res.json(walletData);

    // Imprimir en consola lo que se guardó
    console.log(`Archivo ${FILE_PATH} actualizado:`);
    console.log(JSON.stringify(walletData, null, 4));

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API HD Wallet escuchando en http://localhost:${PORT}`);
});
