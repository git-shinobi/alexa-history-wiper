/**
 * GIT SHINOBI'S ALEXA HISTORY WIPER 🥷⚔️
 * * - PRE-REQUISITES -
 * 1. Navigate to: https://www.amazon.com/alexa-privacy/apd/rvh
 * 2. Set filters manually: "All History", "All Devices", "All Profiles" 
 * 3. WAIT FOR THE FIRST HISTORY SET TO LOAD BEFORE MOVING ON TO STEP 4
 * 4. Open Developer Console (F12), paste this script, and press Enter.
 */

(async function processGitShinobiDeletion() {
    const log = (msg) => {
        console.log(
            '%c[🥷 Git Shinobi\'s Alexa History Wiper ⚔️]%c ' + msg, 
            'background: #111; color: #ff3333; font-weight: bold; padding: 2px 4px; border-radius: 3px; border: 1px solid #ff3333;', 
            'color: inherit; background: transparent;'
        );
    };

    log("⛩️ Starting Git Shinobi's Alexa History Wiper...");

    // Waits for a specific element to load on the page
    const waitForElement = async (selector, timeout = 10000) => {
        const existingEl = document.querySelector(selector);
        if (existingEl) return existingEl;

        return new Promise(resolve => {
            const observer = new MutationObserver(() => {
                const el = document.querySelector(selector);
                if (el) {
                    observer.disconnect();
                    resolve(el);
                }
            });
            observer.observe(document.body, { childList: true, subtree: true });
            
            // Timeout to prevent the script from getting stuck
            setTimeout(() => { 
                observer.disconnect(); 
                resolve(null); 
            }, timeout);
        });
    };

    // Waits for a specific element to disappear from the page
    const waitForDisconnect = async (selector, timeout = 15000) => {
        if (!document.querySelector(selector)) return; // Already gone

        return new Promise(resolve => {
            const observer = new MutationObserver(() => {
                if (!document.querySelector(selector)) {
                    observer.disconnect();
                    resolve();
                }
            });
            observer.observe(document.body, { childList: true, subtree: true });
            
            setTimeout(() => { 
                observer.disconnect(); 
                resolve(); 
            }, timeout);
        });
    };

    // Helper function: Waits for the page's loading indicators to finish
    const waitForNextEnemySpies = async (timeout = 15000) => {
        return new Promise(resolve => {
            const checkState = () => {
                const pageText = document.body.innerText;
                const isLoading = pageText.includes('Loading your Alexa history...');
                const isFinished = pageText.includes('No records found') || pageText.includes('End of list');
                
                const selectBtn = document.querySelector('.rah-select-chats-btn');
                const isSelectVisible = selectBtn && selectBtn.offsetWidth > 0;

                // We are ready if the page is no longer loading, and we see either the Select button or the empty state message
                if (!isLoading && (isSelectVisible || isFinished)) {
                    return true;
                }
                return false;
            };

            // If it is already loaded, proceed immediately
            if (checkState()) return resolve(true);

            // Otherwise, monitor the page for changes until it finishes loading
            const observer = new MutationObserver(() => {
                if (checkState()) {
                    observer.disconnect();
                    resolve(true);
                }
            });
            observer.observe(document.body, { childList: true, subtree: true, characterData: true });
            
            setTimeout(() => { 
                observer.disconnect(); 
                resolve(false); 
            }, timeout);
        });
    };

    // Provides a pause to allow the interface to catch up
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    let cycles = 0;
    let keepRunning = true;

    while (keepRunning) {
        // Ensure the page is not in a loading state before trying to interact
        if (document.body.innerText.includes('Loading your Alexa history...')) {
            log("💨 Amazon is currently loading history data. Waiting in the shadows... (this is normal)");
            await waitForNextEnemySpies(15000);
        }

        // Step 1: Check the current page state and enter selection mode if necessary
        let selectBtn = document.querySelector('.rah-select-chats-btn');
        let allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
        
        // If the page is completely blank or reloading, wait a moment
        if (!selectBtn && allCheckboxes.length === 0) {
            log("🕵️ Page appears to be reloading. Waiting for spies to appear...");
            await sleep(3000);
            selectBtn = document.querySelector('.rah-select-chats-btn');
        }

        // Verify if the Select button is actually visible on the screen
        let isSelectVisible = selectBtn && selectBtn.offsetWidth > 0;

        if (isSelectVisible) {
            log("⚔️ Entering spy targeting mode...");
            selectBtn.click();
            await sleep(800); // Pause to allow the checkboxes to render
        }

        // Step 2: Find and select all visible items
        const getVisibleCheckboxes = () => {
            return Array.from(document.querySelectorAll('input[type="checkbox"]'))
                        .filter(box => box.offsetWidth > 0 || box.offsetHeight > 0);
        };

        let visibleCheckboxes = getVisibleCheckboxes();

        if (visibleCheckboxes.length === 0) {
            // The true indicator of being done is the "No records found" or "End of list" text
            const pageText = document.body.innerText;
            if (pageText.includes('No records found') || pageText.includes('End of list')) {
                log("🎌 The end of the list was reached. Mission accomplished. 🥷💨");
                keepRunning = false;
                break;
            } else {
                log("⏳ Still waiting for Amazon to load history items. Concealed and waiting... (this is normal)");
                await sleep(3000);
                continue; 
            }
        }

        // Official start of the enemy spies processing
        cycles++;
        log(`\n🔥 --- Processing Enemy Spies Group ${cycles} --- 🔥`);
        log(`🎯 Found ${visibleCheckboxes.length} spies on the screen. Targeting them now...`);
        
        visibleCheckboxes.forEach(box => {
            if (!box.checked) box.click(); 
        });

        // Pause to allow the system to register selections
        await sleep(800);

        // Step 3: Click the main Delete button
        let deleteMainBtn = await waitForElement('.rah-delete-selected-btn', 3000);
        if (deleteMainBtn) {
            deleteMainBtn.click();
            log("🗡️ Initiating strikes for the selected targets.");
        } else {
            log("❌ Delete button did not appear, so could not strike. The page may be refreshing. Falling back and retrying...");
            await sleep(2000);
            cycles--; // Keep the enemy spies group count accurate on retry
            continue; 
        }

        // Step 4: Click the Confirm button in the popup dialog
        const confirmBtn = await waitForElement('.apd-large-block-button.button-blue', 5000);
        if (confirmBtn) {
            confirmBtn.click();
            log("💥 Confirmed strike. Waiting for the server to process...");
        } else {
            log("❌ Spy termination not confirmed in time. Falling back and retrying...");
            cycles--; // Keep the enemy spies group count accurate on retry
            continue;
        }

        // Step 5: Wait for deletion to finish
        log("💨 Waiting for comfirmation of spy termination to clear...");
        await waitForDisconnect('.apd-large-block-button.button-blue', 15000);
        
        // Wait for next group of enemy spies to render
        log("⏳ Waiting for the next group of enemy spies to load on the page...");
        await waitForNextEnemySpies(15000);
        
        await sleep(500); 
    }

    log("🏆 Git Shinobi's Wiper process has finished successfully.  Mission accomplished. 🥷💨");
})();
