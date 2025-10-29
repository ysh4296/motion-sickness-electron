import { BrowserWindow } from 'electron'
import path from 'path'

export function createOverlayWindow() {
  const overlay = new BrowserWindow({
    width: 1920,
    height: 1080,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    focusable: false,
  })

  overlay.setIgnoreMouseEvents(true, { forward: true })
  overlay.loadFile(path.join(__dirname, '../renderer/overlay.html'))
  return overlay
}
