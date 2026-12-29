# Privacy policies

Privacy policies of Nordciel's apps, published with GitHub Pages at https://privacy.nordciel.com/.
The address is set by the file `CNAME` here and a CNAME record at Namecheap (`privacy` to `nordciel-inc.github.io`).
Each push to `main` publishes the pages. There is nothing to build.

This repository is public. Do not put anything private in it.

## Add an app

1. Copy the folder `reblossom/` and name it after the app, in lowercase with hyphens. The name becomes the
   address, for example `https://privacy.nordciel.com/my-app/`. Do not rename it later: the app stores link to it.
2. Rewrite `index.html` to match what that app really does with data, in each `<main data-lang="...">`. For an app in
   English only, remove the French `<main>`; the language link then disappears.
3. Add the app to both lists in the `index.html` at the top level.

## Change a policy

Change every language, and the "Last updated" date in each.

`?lang=en` or `?lang=fr` at the end of an address opens that language. Otherwise the page follows the browser.

Do not write the email address in the pages: `page.js` shows it when a visitor presses the button.
