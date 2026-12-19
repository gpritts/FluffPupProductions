# FluffPup Productions

## Publish on GitHub Pages

Extract the ZIP and upload its contents, including the empty .nojekyll file, to the root of a new public repository named FluffPupProductions. In Settings → Pages, choose Deploy from a branch, main, and /(root). The Pages settings will show the public URL. Use HTTPS.

## Add a project

Edit projects.js. Add an entry with category "games", "videos", or "projects", a title, and an optional description. For a browser game, put its exported files in its own folder under games and set path to that folder, including the trailing slash. Keep the export's index.html and supporting assets together. Replace Animakart builds at the same URL to preserve browser storage on the same origin. Saves from a local file or a different website do not automatically transfer.

For videos, set youtubeId to the 11-character ID from the YouTube link. Add vertical: true for a portrait clip. The player loads after visitors click the button. To add the studio logo, put the image beside index.html and insert it into the header.

Review public files for secrets, personal details, and private assets before committing. Keep development files and backups outside the publishing repository.
