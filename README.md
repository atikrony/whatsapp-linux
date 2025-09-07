# WhatsApp Lite

A lightweight, privacy-friendly desktop wrapper for WhatsApp Web, built with Electron. Enjoy WhatsApp Web as a native desktop app with enhanced privacy, notifications, and a minimal UI.

---

## 🚀 Getting Started

### 1. Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (comes with Node.js)
- **Linux** (for building `.deb` package; app can run on Windows/Mac with minor tweaks)

### 2. Clone the Repository

```bash
git clone https://github.com/yourusername/whatsapp-lite.git
cd whatsapp-lite
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the App in Development

```bash
npm start
```

This will launch WhatsApp Lite in a desktop window.

### 5. Build for Distribution

To build a `.deb` installer for Linux:

```bash
npm run dist
```

The installer will be generated in the `dist/` directory.

---

## ✨ Features

- **Native Desktop Experience:** Use WhatsApp Web in a standalone window.
- **Privacy:** Runs in a separate browser partition; no data leaks to your main browser.
- **Notifications, Camera, and Microphone:** Permissions are handled securely.
- **Modern User Agent:** Ensures WhatsApp Web works without compatibility warnings.
- **Navigation Controls:** Back, Forward, Reload, Hard Reload, and DevTools via menu or keyboard shortcuts.
- **External Links:** Open non-WhatsApp links in your default browser.
- **Auto-hide Menu Bar:** Clean, minimal interface.

---

## 🛠️ Project Structure

- `main.js` — Main Electron process, window creation, permissions, menu.
- `preload.js` — Secure bridge for navigation controls.
- `package.json` — Project metadata, scripts, and build config.
- `dist/` — Output directory for builds.
- `node_modules/` — Dependencies.

---

## ⚙️ Configuration

- **App ID:** `com.yourname.whatsapplite`
- **Product Name:** `WhatsApp Lite`
- **Linux Build:** `.deb` package with custom icon (set in `build/icon`).

---

## 🖥️ Keyboard Shortcuts

- **Back:** `Alt + Left`
- **Forward:** `Alt + Right`
- **Reload:** `Ctrl/Cmd + R`
- **Hard Reload:** `Ctrl/Cmd + Shift + R`
- **Toggle DevTools:** `Ctrl/Cmd + Shift + I`

---

## 🧑‍💻 Contributing

Pull requests are welcome! Please open an issue first to discuss major changes.

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙋 FAQ

**Q: Is this an official WhatsApp app?**  
A: No. This is an independent, open-source wrapper for WhatsApp Web.

**Q: Is my data safe?**  
A: All data is stored in a separate Electron partition. No tracking or analytics are added.

---

## 📬 Contact

For questions or support, open an issue or contact the maintainer.

atiqrony.aiub@gmail.com

---
