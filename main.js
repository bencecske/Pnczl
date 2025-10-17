const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { execFile } = require('child_process');
const fs = require("fs");
const { triggerAsyncId } = require('async_hooks');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1000,
    height: 700,
    minHeight: 700,
    minWidth: 1000,
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      //devTools: false
    }
  });

  win.loadFile('UI - ERP/index.html');
}

app.whenReady().then(() => {
  createWindow();

  ipcMain.on('window-control', (_, action) => {
    switch (action) {
      case 'minimize':
        win.minimize();
        break;
      case 'maximize':
        win.isMaximized() ? win.unmaximize() : win.maximize();
        break;
      case 'close':
        win.close();
        break;
    }
  });

  ipcMain.on("save-file", (event, { fileName, content }) => {
    try {
      let newData = JSON.parse(content);
      let allData = [];

      if (fs.existsSync(fileName)) {
        const latest = fs.readFileSync(fileName, "utf8");
        if (latest.trim() !== "") {
          allData = JSON.parse(latest);
        }
      }

      let productExist = false
      let productIndex

      for (let i = 0; i < allData.products.length; i++) {
        if (allData.products[i].name == newData.name) {
          productIndex = allData.products.indexOf(allData.products[i])
          productExist = true
          break
        }
      }

      let newBuyID
      let newProduct

      if (productExist) {
        let product = allData.products[productIndex]

        for (let i = 0; i < newData.tags; i++) {
          product.tags.push(newData.tags[i])
        }

        const count = Number(product.count) || 0;
        const newCount = Number(newData.count) || 0;
        const fullPrice = Number(product.fullPrice) || 0;
        const newFullPrice = Number(newData.fullPrice) || 0;

        newProduct = {
          id: product.id,
          name: product.name,
          count: count + newCount,
          fullPrice: fullPrice + newFullPrice,
          tags: product.tags,
          active: true
        };

        allData.products[productIndex] = newProduct

        newBuyID = newProduct.id
      } else {
          newProduct = {
            "id": Number(allData.products.length + 1),
            "name": newData.name,
            "count": newData.count,
            "fullPrice": newData.fullPrice,
            "tags": [newData.tags],
            "active": true,
          }

          allData.products.push(newProduct)

          newBuyID = newProduct.id
      }

      let newBuyIndex = Number(allData.buys.length + 1)
      let newBuy = {
        "id": newBuyIndex,
        "product": newBuyID,
        "fullPrice": newData.fullPrice,
        "count": newData.count,
        "pcPrice": newData.pcPrice,
        "date": new Date().toLocaleDateString("HU-hu")
      }

      allData.buys.push(newBuy)

      fs.writeFileSync(fileName, JSON.stringify(allData, null, 2), "utf8");
      console.log("Fájl frissítve:", fileName);

    } catch (err) {
      console.error("Hiba a fájl mentése közben:", err);
    }
  });

  ipcMain.on("save-sell", (event, { fileName, content }) => { 
    try {
      let newData = JSON.parse(content);
      let allData = [];

      if (fs.existsSync(fileName)) {
        const latest = fs.readFileSync(fileName, "utf8");
        if (latest.trim() !== "") {
          allData = JSON.parse(latest);
        }
      }

      let productExist = false
      let productIndex

      for (let i = 0; i < allData.products.length; i++) {
        if (allData.products[i].name == newData.name) {
          productIndex = allData.products.indexOf(allData.products[i])
          productExist = true
          break
        }
      }

      let newSellID
      let newProduct

      if (productExist) {
        let product = allData.products[productIndex]

        for (let i = 0; i < newData.tags; i++) {
          product.tags.push(newData.tags[i])
        }

        const count = Number(product.count) || 0;
        const newCount = Number(newData.count) || 0;
        const fullPrice = Number(product.fullPrice) || 0;
        const newFullPrice = Number(newData.fullPrice) || 0;

        newProduct = {
          id: product.id,
          name: product.name,
          count: count - newCount,
          fullPrice: fullPrice - newFullPrice,
          tags: product.tags,
          active: true
        };

        allData.products[productIndex] = newProduct

        newSellID = newProduct.id
      }

      let newSellIndex = Number(allData.sells.length + 1)
      let newSell = {
        "id": newSellIndex,
        "product": newSellID,
        "fullPrice": newData.fullPrice,
        "count": newData.count,
        "pcPrice": newData.pcPrice,
        "comment": newData.comment,
        "date": new Date().toLocaleDateString("HU-hu")
      }

      allData.sells.push(newSell)

      fs.writeFileSync(fileName, JSON.stringify(allData, null, 2), "utf8");
      console.log("Fájl frissítve:", fileName);

    } catch (err) {
      console.error("Hiba a fájl mentése közben:", err);
    }
  })

  ipcMain.handle("loadJSON", async (event, fileName) => {
    try {
      let allData = [];
      if (fs.existsSync(fileName)) {
        const latest = fs.readFileSync(fileName, "utf8");
        if (latest.trim() !== "") {
          allData = JSON.parse(latest);
        }
      }
      return allData;
    } catch (err) {
      console.error(err);
      return [];
    }
  });

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('open-program', async (_, programPath) => {
  execFile(programPath, (error) => {
    if (error) {
      console.error('Hiba a program indításakor:', error);
    }
  });
});