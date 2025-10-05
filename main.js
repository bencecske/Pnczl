const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { execFile } = require('child_process');
const fs = require("fs");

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
      let newData = JSON.parse(content); // új adat objektumként
      let allData = [];

      // Meglévő fájl beolvasása
      if (fs.existsSync(fileName)) {
        const latest = fs.readFileSync(fileName, "utf8");
        if (latest.trim() !== "") {
          allData = JSON.parse(latest);
        }
      }

      // Ellenőrizzük, van-e már elem ugyanazzal a "name"-mel
      const index = allData.findIndex(item => item.name === newData.name);

      if (index !== -1) {
        // Meglévő elem
        const existing = allData[index];

        // Számítások
        existing.count = (Number(existing.count) || 0) + (Number(newData.count) || 0);
        existing.fullPrice = (existing.fullPrice || 0) + (newData.fullPrice || 0);

        // Átlagolás a price mezőnél (ha van mindkettő)
        if (existing.price != null && newData.price != null) {
          existing.price = Number(existing.fullPrice) / Number(existing.count);
        } else {
          existing.price = existing.price || newData.price;
        }

        // Egyéb mezők frissítése (name már adott)
        for (let key in newData) {
          if (!["count", "fullPrice", "price", "name"].includes(key)) {
            existing[key] = newData[key];
          }
        }

        allData[index] = existing;
      } else {
        // Ha nincs még ilyen nevű elem, hozzáadjuk
        allData.push(newData);
      }

      // Mentés vissza a fájlba
      fs.writeFileSync(fileName, JSON.stringify(allData, null, 2), "utf8");
      console.log("Fájl frissítve:", fileName);

    } catch (err) {
      console.error("Hiba a fájl mentése közben:", err);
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