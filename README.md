# Flabby Bird
Tap or press Space to climb through the violet towers. Pause with the top-right button or Escape. Best score stays on your device.

## Launch
Choose GitHub Actions in Settings → Pages, then run Publish Flabby Bird from Actions.

Every push to main builds dist and deploys it. The bottom corner shows 1.0.RUN+COMMIT. The worker checks on focus, reconnect and every minute. Active rounds finish before reload.

## Local
Run `npm ci && npm run build` and serve dist with `python3 -m http.server 8080 -d dist`. Open http://localhost:8080 in a WebGL 2 browser. Visit online once before offline play.
