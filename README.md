# Isostrata test app

A small Node.js web app without dependencies, for testing deployments from GitHub.

The page shows the version from `package.json`, the start time and the number of page views. To create a new version, change `version` and push to `main`. `/health` answers `ok`.

Run it locally with `npm start`, then open http://localhost:3000.
