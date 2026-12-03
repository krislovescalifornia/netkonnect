import { app } from 'electron';

export function watchMacWindowVisibility(window) {
  let previous;
  function publish(force = false) {
    if (window.isDestroyed() || window.webContents.isDestroyed()) return;
    const visible = window.isVisible() && !window.isMinimized() && !app.isHidden();
    if (force || visible !== previous) {
      previous = visible;
      window.webContents.send('nk:window-visible', visible);
    }
  }

  const update = () => publish();
  for (const event of ['minimize','restore','hide','show','focus','blur']) window.on(event, update);
  window.webContents.on('did-finish-load', () => publish(true));
  // AppKit can order a window out or back in without an Electron hide/show
  // event. Reconcile native state without waking the renderer on every check.
  const timer = setInterval(update, 250);
  timer.unref();
  window.once('closed', () => clearInterval(timer));
}
