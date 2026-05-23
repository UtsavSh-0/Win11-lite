# WinLite 11

A lightweight Windows 11-style desktop environment running entirely in the browser.

## Quick Start

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**

- **Login screen**: Just press Enter (no password needed), or type `password`

## Build for production

```bash
npm run build
npm run preview
```

## Troubleshooting: Black Screen

If you see a black screen:

1. Make sure you ran `npm install` first
2. Open browser DevTools (F12) → Console tab — look for any red errors
3. Try a hard refresh: Ctrl+Shift+R
4. Make sure you are running `npm run dev` (not just opening index.html directly)

**Do NOT open index.html directly** — it must be served by a dev server or build preview.

## Apps

| App | How to open |
|-----|-------------|
| File Explorer | Double-click icon, or taskbar |
| Settings | Double-click icon |
| Browser | Taskbar globe icon |
| Notepad | Double-click icon |
| Terminal | Double-click icon (`help` for commands) |
| Calculator | Double-click icon |

## Right-click the desktop for context menu
