# This or That? — Private quiz website

This version saves responses to a private Google spreadsheet. The respondent sees only the quiz and a completion message; the owner dashboard requires the private passcode.

## Set it up (about 10 minutes)

1. Sign in to the Google account where you want to receive responses.
2. Open https://script.google.com/ and choose **New project**.
3. Rename the project if you like.
4. Open `Code.gs` in the Apps Script editor and replace its contents with the supplied `Code.gs`.
5. Click **+** next to Files, choose **HTML**, name it exactly `Index`, and paste the supplied `Index.html`.
6. Save the project.
7. Click **Deploy → New deployment**.
8. Select the gear icon → **Web app**.
9. Set **Execute as** to **Me**.
10. Set **Who has access** to **Anyone** (or the broadest option you are comfortable with), then click **Deploy**.
11. Approve Google's permission prompts. Copy the Web app URL and open it.

## Use it

- On the **Create quiz** tab, write all ten questions, both options, and each transition message.
- Choose a private owner passcode (at least 8 characters). Do not share it.
- Click **Publish quiz**. The share link appears under **Play / share**.
- Send only the share link to the respondent.
- Open **Your responses** on your own device. Your quiz ID and passcode are filled on the device that created the quiz; if using another device, enter both manually.

## Important privacy and limitations

- Responses are stored in a Google Sheet created in your Google account on first use. You can open it from Google Drive; keep it private.
- The respondent interface does not show an answer review or response dashboard. It moves forward only.
- The app blocks repeat submissions from the same browser session identifier, but this is not strong identity verification: someone could submit again from another browser/device or after clearing site data.
- Anyone with the share link can open the quiz. Only someone with your owner passcode can view responses in this app. Do not share that passcode.
- “Anyone” access may be required for external respondents to open the quiz. Avoid collecting sensitive personal information.
- If you change the Apps Script code later, deploy a new version: **Deploy → Manage deployments → Edit → New version → Deploy**.
