# 🥷 Git Shinobi's Alexa History Wiper ⚔️

> *"A true shinobi leaves no trace behind. Silence your past."*

## ⛩️ The Mission

Amazon's Alexa Privacy dashboard is designed to make bulk deletion tedious. **Git Shinobi's Wiper** is a simple automation script executed via the shadows (your browser console) to systematically target and eliminate "enemy spies"—every recorded interaction, voice command, and history log—until your record is clean.

## 📜 The Scroll of Preparation

Before initiating the strike, you must prepare the battlefield:

1. **Navigate to the Fortress:** Open [Amazon Alexa Privacy - Review Voice History](https://www.amazon.com/alexa-privacy/apd/rvh).

2. **Set the Intel Filters:** Manually set the filters to:

   * **Date Range:** "All History" (the script will select this automatically if you don't)
   * **Devices:** "All Devices"
   * **Profiles:** "All Profiles"

3. **Wait for the Scout:** Wait for the first set of history items to load on the screen. **Do not run the script on an empty or loading page.**

## 🗡️ The Strike (Execution)

Once the enemy spies are visible on your screen:

1. Press `F12` (or `Cmd + Option + I` on Mac) to open the **Developer Tools**.

2. Click on the **Console** tab.

3. Copy the contents of `alexa-history-wiper.js`.

4. Paste the code into the console.

   * *Note: If your browser warns you about "Self-XSS," type `allow pasting` first.*

5. Press **Enter** and watch the Git Shinobi clear the path.

&nbsp;&nbsp;&nbsp;&nbsp;<img width="586" height="623" alt="image" src="https://github.com/user-attachments/assets/b4370996-f11a-4046-967c-2863db548d42" />

## 💥 Features

* **Chakra Awareness:** Uses a `MutationObserver` to intelligently wait for Amazon's slow UI to load the next group of spies.
* **Systematic Targeting:** Automatically handles "Select Mode," batch selection, and deletion confirmation.
* **Shadow Logging:** Beautifully stylized, red-and-black console logs keep you updated on the mission's progress.
* **Resilience:** Built-in retries and safety timeouts to ensure the script doesn't lose its way if the server lags.  Added handling for Amazon bug where history loading gets stuck on older entries.

## ⚠️ Ninja's Warning

This tool is powerful. Deletion of Alexa history is permanent. Use this script only when you are certain you want to wipe the data. Git Shinobi is not responsible for the loss of any "memories" your smart home might have of you.

## 🤝 Join the Clan

Found a way to make the strike faster? Open a Pull Request or report an issue. We are always looking for more efficient ways to remain in the shadows.

**🏆 Mission Accomplished.** 🥷💨
