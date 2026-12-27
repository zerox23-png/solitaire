const { app, BrowserWindow } = require('electron');
function create() {
  const win = new BrowserWindow({
    width: 1100, height: 780, minWidth: 380, minHeight: 540,
    title: 'Solitaire Pro', autoHideMenuBar: true, backgroundColor: '#14452c',
    icon: __dirname + '/icons/icon-512.png'
  });
  win.loadFile('index.html');
}
app.whenReady().then(create);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
