# ChatCarry website

The home page and privacy policy of ChatCarry, a Chrome extension that saves AI chats and continues them in another AI.

Live at https://ssamirs-sudo.github.io/chatcarry-site/

## Change something

1. Edit the files in `src`. The pages at the top level are made from them, so don't edit those.
2. Run `node build.mjs`. It needs Node and nothing else.
3. Commit and push. GitHub Pages updates the site in a minute or two.

- `src/lang`: the words, one file per language. `en.json` is the original.
- `src/privacy.html`: the privacy policy. Keep it the same as `store/privacy.html` in the extension.
- `src/site.css` and `src/site.js`: the design, the language menu and the demo.
- `src/goodbye.json` and `src/goodbye.js`: the page that opens when someone removes the extension, in all languages. Its questions show once `goodbyeForm` in `site.config.json` has the Google Form's `action` (ends in `/formResponse`) and its entry numbers (`entry.123`) for `reasons`, `more` and `version`.
- `src/signature.svg`: the signature on that page, the name drawn with the font Homemade Apple (Apache License 2.0).
- `images`: the pictures, most in a light and a dark version. A new size also goes in `SIZE` in `build.mjs`.
- `site.config.json`: the site's address, the Chrome Web Store link, the version shown in About and the developer.

## When a new version of the extension is published

Change `version` in `site.config.json` and build again. Features marked "In the next version" lose that mark when `version` reaches theirs in `SINCE` in `build.mjs`. For a new feature, add its picture, its words in `src/lang` and its version in `SINCE`. If `storeUrl` is empty, every page shows "Coming soon" in place of the button.

© 2026 Saurabh Samir. All rights reserved.

The "Guide" link in the menu goes to `videoUrl` in `site.config.json`.
