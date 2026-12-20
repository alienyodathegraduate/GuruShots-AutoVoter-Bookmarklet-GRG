# GuruShots AutoVoter Bookmarklet GRG

A compact, manually operated bookmarklet for one-shot voting on GuruShots.

This is a bookmarklet, not a browser extension. Opening the bookmarklet displays the control panel; voting starts only when you manually press **VOTE**.

## Get the bookmarklet

**[Download GRG AutoVoter Bookmarklet (.txt)](https://github.com/alienyodathegraduate/GuruShots-AutoVoter-Bookmarklet-GRG/raw/refs/heads/main/dist/grg-one-click-bookmarklet.txt)**

[Open the bookmarklet file](https://github.com/alienyodathegraduate/GuruShots-AutoVoter-Bookmarklet-GRG/blob/main/dist/grg-one-click-bookmarklet.txt) to view and copy the complete code.

## Features

- Compact control panel with **VOTE** and **BUY ME A COFFEE** actions.
- Manual, one-shot voting. No background automation or polling.
- Random photo selection without preferring a particular orientation.
- Supports horizontal, vertical, square, and photos with unknown orientation.
- Skips invalid or blank tokens, duplicate tokens, and adult-marked photos.
- Checks available eligible photos and voting capacity before submission.
- Does not automatically retry an uncertain submission.
- Optional support link: [Buy Me a Coffee](https://ko-fi.com/grgautovoter).

## Installation (Chrome)

1. Download the bookmarklet using the link above.
2. Open the downloaded `.txt` file and copy the complete code, including the `javascript:` prefix.
3. Open Chrome's bookmark manager at `chrome://bookmarks/`.
4. Create a bookmark named **GRG AutoVoter**.
5. Edit the bookmark and paste the copied code into its **URL** field.
6. Save the bookmark.

Do not paste the code into the normal address bar as an installation method. Save it as a bookmark URL.

## How to use

1. Open a GuruShots challenge.
2. Open the challenge's voting modal.
3. Click the **GRG AutoVoter** bookmark.
4. When the compact panel appears, press **VOTE**.
5. Wait for the result message.

Opening the bookmarklet does not submit votes. The **VOTE** button initiates one voting operation. If the result is uncertain, check GuruShots manually; the bookmarklet does not automatically retry.

## Safari

Safari is a target browser, but compatibility has not been independently verified. Bookmarklet execution can vary by Safari version and browser security restrictions. Chrome is the tested browser.

## Privacy and security

The bookmarklet uses your existing authenticated GuruShots session to read challenge/photo information and communicate with GuruShots API endpoints. Your session token is not intentionally sent to GRG or to Ko-fi. The Ko-fi page opens only if you click its support link.

Use this code only in your own authenticated browser session. Do not share session tokens, cookies, or account credentials.

## Project contents

- `src/` - bookmarklet source modules.
- `dist/grg-one-click-bookmarklet.txt` - ready-to-install bookmarklet.
- `docs/` - project documentation.

## Disclaimer

This is an independent, unofficial project. It is not affiliated with, endorsed by, sponsored by, or officially connected to GuruShots or its owners. GuruShots names and trademarks belong to their respective owners.

## License

No license file is currently included. Unless a license is added, all rights remain with the copyright holder and the project should not be redistributed or modified under an assumed open-source license.
