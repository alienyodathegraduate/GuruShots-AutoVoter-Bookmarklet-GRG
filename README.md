# GuruShots Auto Voter GRG

A compact, manually operated bookmarklet for one-shot voting on GuruShots.

This is a bookmarklet, not a browser extension. Opening the bookmarklet displays the control panel; voting starts only when you manually press **VOTE**.

## Install the bookmarklet

**[Open the GuruShots Auto Voter GRG installation page](https://alienyodathegraduate.github.io/GuruShots-AutoVoter-Bookmarklet-GRG/)**

On the page, drag the gold **GURUSHOTS AUTO VOTER GRG** button into your browser's bookmarks bar. The bookmark contains the code, so you do not need to download or store a TXT file on your computer.

If drag-and-drop is unavailable, use the [TXT installation file](https://github.com/alienyodathegraduate/GuruShots-AutoVoter-Bookmarklet-GRG/raw/refs/heads/main/dist/grg-one-click-bookmarklet.txt) and follow the manual bookmark instructions below.

## Features

- Compact control panel with **VOTE** and **BUY ME A COFFEE** actions.
- Manual, one-shot voting. No background automation or polling.
- Random photo selection without preferring a particular orientation.
- Supports horizontal, vertical, square, and photos with unknown orientation.
- Skips invalid or blank tokens, duplicate tokens, and adult-marked photos.
- Checks available eligible photos and voting capacity before submission.
- Does not automatically retry an uncertain submission.
- Optional support link: [Buy Me a Coffee](https://ko-fi.com/grgautovoter).

## Manual installation (Chrome)

1. Open the [GuruShots Auto Voter GRG installation page](https://alienyodathegraduate.github.io/GuruShots-AutoVoter-Bookmarklet-GRG/).
2. If you cannot drag the gold button into the bookmarks bar, download and open the [TXT bookmarklet file](https://github.com/alienyodathegraduate/GuruShots-AutoVoter-Bookmarklet-GRG/raw/refs/heads/main/dist/grg-one-click-bookmarklet.txt).
3. Copy the complete code, including the `javascript:` prefix.
4. Open Chrome's bookmark manager at `chrome://bookmarks/`.
5. Create a bookmark named **GuruShots Auto Voter GRG**.
6. Edit the bookmark and paste the copied code into its **URL** field.
7. Save the bookmark.

Do not paste the code into the normal address bar as an installation method. Save it as a bookmark URL.

## How to use

1. Open a GuruShots challenge.
2. Open the challenge's voting modal.
3. Click the **GuruShots Auto Voter GRG** bookmark.
4. When the compact panel appears, press **VOTE**.
5. Wait for the result message.

Opening the bookmarklet does not submit votes. The **VOTE** button initiates one voting operation. If the result is uncertain, check GuruShots manually; the bookmarklet does not automatically retry.

## Safari

Safari is a target browser, but compatibility has not been independently verified. Bookmarklet execution can vary by Safari version and browser security restrictions. Chrome is the tested browser.

## Privacy and security

The bookmarklet uses your existing authenticated GuruShots session to read challenge/photo information and communicate with GuruShots API endpoints. Your session token is not intentionally sent to GRG or to Ko-fi. The Ko-fi page opens only if you click its support link.

Use this code only in your own authenticated browser session. Do not share session tokens, cookies, or account credentials.

## Project contents

- `index.html` - GitHub Pages installation page.
- `src/` - bookmarklet source modules.
- `dist/grg-one-click-bookmarklet.txt` - ready-to-install bookmarklet fallback.
- `docs/` - project documentation.

## Disclaimer

This is an independent, unofficial project. It is not affiliated with, endorsed by, sponsored by, or officially connected to GuruShots or its owners. GuruShots names and trademarks belong to their respective owners.

## License

No license file is currently included. Unless a license is added, all rights remain with the copyright holder and the project should not be redistributed or modified under an assumed open-source license.
