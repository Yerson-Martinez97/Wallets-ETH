**Instalar Dependencias:**
`npm install express ethers`
**Global**
`npm install -g nodemon`
**Instalarlo solo en tu proyecto**
`npm install --save-dev nodemon`

**Package.json**

```
"scripts": {
    "start": "node hd.js",
    "dev-hd": "nodemon hd.js",
    "dev-nohd": "nodemon nohd.js"
},
```

**Endpoints:**

```
http://localhost:3000/api/hd-wallet?count=10
```

```
http://localhost:3000/api/hd-wallet
```

```
http://localhost:3000/api/orphan-wallet
```
