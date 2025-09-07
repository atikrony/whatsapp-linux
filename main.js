const { app, BrowserWindow, Menu, session, shell } = require("electron");
const path = require("path");

const WHATSAPP_URL = "https://web.whatsapp.com/";
const PARTITION = "persist:whatsapp";

// Optional: modern Chrome UA so WhatsApp doesn’t complain
const UA_OVERRIDE =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

let mainWin;

function createMainWindow() {
  const ses = session.fromPartition(PARTITION);

  // Allow notifications/mic/camera for WhatsApp
  ses.setPermissionRequestHandler((webContents, permission, callback) => {
    if (["notifications", "media", "camera", "microphone"].includes(permission))
      return callback(true);
    callback(false);
  });

  mainWin = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    autoHideMenuBar: true,
    title: "WhatsApp Lite",
    webPreferences: {
      partition: PARTITION,
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Set UA and load
  mainWin.webContents.setUserAgent(UA_OVERRIDE);
  mainWin.loadURL(WHATSAPP_URL);

  // Handle external links (works on old & new Electron)
  const sesHasOpenHandler = typeof ses.setWindowOpenHandler === "function";
  if (sesHasOpenHandler) {
    ses.setWindowOpenHandler(({ url }) => {
      if (url.startsWith("https://web.whatsapp.com"))
        return { action: "allow" };
      shell.openExternal(url);
      return { action: "deny" };
    });
  } else {
    mainWin.webContents.on("new-window", (event, url) => {
      event.preventDefault();
      if (url.startsWith("https://web.whatsapp.com")) {
        mainWin.loadURL(url);
      } else {
        shell.openExternal(url);
      }
    });
  }

  // Simple navigation menu
  const template = [
    {
      label: "Navigation",
      submenu: [
        {
          label: "Back",
          accelerator: "Alt+Left",
          click: () =>
            mainWin.webContents.canGoBack() && mainWin.webContents.goBack(),
        },
        {
          label: "Forward",
          accelerator: "Alt+Right",
          click: () =>
            mainWin.webContents.canGoForward() &&
            mainWin.webContents.goForward(),
        },
        { type: "separator" },
        {
          label: "Reload",
          accelerator: "CmdOrCtrl+R",
          click: () => mainWin.webContents.reload(),
        },
        {
          label: "Reload (Ignore Cache)",
          accelerator: "CmdOrCtrl+Shift+R",
          click: () => mainWin.webContents.reloadIgnoringCache(),
        },
        { type: "separator" },
        {
          label: "Toggle DevTools",
          accelerator: "CmdOrCtrl+Shift+I",
          click: () => mainWin.webContents.toggleDevTools(),
        },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  app.setAppUserModelId("com.example.whatsapp-lite");
  createMainWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
