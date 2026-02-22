/**
 * Git Shinobi's ALEXA HISTORY WIPER 🥷⚔️
 * * - PRE-REQUISITES -
 * 1. Navigate to: https://www.amazon.com/alexa-privacy/apd/rvh
 * 2. WAIT FOR THE PAGE TO LOAD
 * 3. Open Developer Console (F12), paste this script, and press Enter.
 */

(async function processGitShinobiDeletion() {
    // Custom logging function to make messages stand out in the console
    const log = (msg) => {
        console.log(
            '%c[🥷 Git Shinobi\'s Wiper ⚔️]%c ' + msg, 
            'background: #111; color: #ff3333; font-weight: bold; padding: 2px 4px; border-radius: 3px; border: 1px solid #ff3333;', 
            'color: inherit; background: transparent;'
        );
    };

    log("⛩️ Starting Git Shinobi's Alexa History Wiper...");

    // Helper function: Waits for a specific element to load on the page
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
            
            setTimeout(() => { 
                observer.disconnect(); 
                resolve(null); 
            }, timeout);
        });
    };

    // Helper function: Waits for a specific element to disappear
    const waitForDisconnect = async (selector, timeout = 15000) => {
        if (!document.querySelector(selector)) return; 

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

                if (!isLoading && (isSelectVisible || isFinished)) {
                    return true;
                }
                return false;
            };

            if (checkState()) return resolve(true);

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

    // Helper function: Provides a small pause to allow the interface to catch up
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    // Helper function: Click a specific filter option by text
    const clickFilterOption = async (optionText) => {
        const filterBar = document.querySelector('#filters-selected-bar');
        if (!filterBar) {
            log("❌ Could not locate the main filter bar.");
            return false;
        }

        // Check if already applied (saves time on start)
        const selectedFilterSpan = filterBar.querySelector('.selected-filter');
        if (selectedFilterSpan && selectedFilterSpan.innerText.includes(optionText)) {
            log(`✔️ '${optionText}' filter is already active.`);
            return true;
        }

        // 1. Check Main Menu State (Look for the chevron icon)
        const mainToggleBtn = filterBar.querySelector('button.apd-expand-toggle-button, button.fa');
        if (mainToggleBtn && mainToggleBtn.classList.contains('fa-chevron-down')) {
            log("🔽 Main menu is compressed. Expanding...");
            mainToggleBtn.click();
            await sleep(1500);
        } else if (!mainToggleBtn) {
            // Fallback: click the bar itself if no chevron found
            filterBar.click();
            await sleep(1500);
        } else {
            log("🔼 Main menu is already expanded.");
        }

        // 2. Check "Filter by date" Accordion State
        const allToggleButtons = Array.from(document.querySelectorAll('button.apd-expand-toggle-button, button.fa'));
        let dateToggleBtn = null;

        for (const btn of allToggleButtons) {
            if (btn.parentElement && btn.parentElement.innerText.includes('Filter by date')) {
                dateToggleBtn = btn;
                break;
            }
        }

        if (dateToggleBtn) {
            if (dateToggleBtn.classList.contains('fa-chevron-down')) {
                log("🔽 Date filter accordion is compressed. Expanding...");
                dateToggleBtn.click();
                await sleep(1500); // Increased wait for animation
            } else {
                log("🔼 Date filter accordion is already expanded.");
            }
        } else {
            log("⚠️ Could not locate the specific date toggle button. Attempting fallback...");
            const dateHeader = Array.from(document.querySelectorAll('span, div')).find(el => el.innerText && el.innerText.trim().startsWith('Filter by date'));
            if(dateHeader) {
                // Aggressive click strategy: Hit the text, the parent container, and any buttons inside it
                dateHeader.click();
                if (dateHeader.parentElement) {
                    dateHeader.parentElement.click();
                    const nestedBtn = dateHeader.parentElement.querySelector('button');
                    if (nestedBtn) nestedBtn.click();
                }
                await sleep(1500); // Increased wait for animation to ensure visibility
            }
        }

        // 3. Find and select the actual option
        const targetOpts = Array.from(document.querySelectorAll('label, span, div, li'))
            .filter(el => el.innerText && el.innerText.trim() === optionText && el.offsetWidth > 0);
        
        if (targetOpts.length > 0) {
            // The deepest nested element containing the text is usually the right clickable target
            targetOpts[targetOpts.length - 1].click();
            log(`🎯 Selected '${optionText}' filter.`);
            await sleep(1000);
        } else {
            log(`❌ Could not find visible '${optionText}' option. Menu state may be out of sync.`);
            return false;
        }
        
        // 4. Apply the changes (or close the menu if no apply button exists)
        const buttons = Array.from(document.querySelectorAll('button'));
        const applyBtn = buttons.find(btn => (btn.innerText.includes('Apply') || btn.innerText.includes('Submit')) && btn.offsetWidth > 0);
        
        if (applyBtn) {
            applyBtn.click();
            await sleep(1500);
        } else {
            // Re-find the main menu toggle to close it properly
            const closeMainBtn = document.querySelector('#filters-selected-bar button.apd-expand-toggle-button, #filters-selected-bar button.fa');
            if (closeMainBtn && closeMainBtn.classList.contains('fa-chevron-up')) {
                closeMainBtn.click();
            } else {
                filterBar.click(); // Fallback close
            }
            await sleep(1500);
        }
        return true;
    };

    // Helper function: Force Amazon's React UI to reload data by toggling filters
    const tacticalSoftRefresh = async () => {
        log("🔄 STUCK STATE DETECTED: Executing tactical filter toggle (Today -> All History)...");
        
        // Step 1: Switch to "Today" to clear the jammed state
        log("1️⃣ Switching to 'Today' to clear the jammed network...");
        await clickFilterOption('Today');
        await waitForNextEnemySpies(15000); // Wait for the 'No records found' or loading to finish

        // Step 2: Switch back to "All History" to reload the target list
        log("2️⃣ Switching back to 'All History' to resume the mission...");
        await clickFilterOption('All History');
        log("⏳ Waiting for the main enemy spy network to reconnect...");
        await sleep(3000); // Buffer to allow the stale "No records found" text to clear from the DOM
        await waitForNextEnemySpies(15000);
    };

    // --- AUTOMATED PRE-REQUISITES ---
    log("⚙️ Executing initial battlefield prep: Setting filter to 'All History'...");
    await clickFilterOption('All History');
    log("⏳ Waiting for initial Intel to load...");
    await waitForNextEnemySpies(15000);

    let cycles = 0;
    let keepRunning = true;
    let emptyChecks = 0; // Added: Track how many times we've seen an empty page

    while (keepRunning) {
        if (document.body.innerText.includes('Loading your Alexa history...')) {
            log("💨 Amazon is currently loading history data. Waiting in the shadows...");
            await waitForNextEnemySpies(15000);
        }

        let selectBtn = document.querySelector('.rah-select-chats-btn');
        let allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
        
        if (!selectBtn && allCheckboxes.length === 0) {
            log("🕵️ Page appears to be reloading. Waiting for elements to appear...");
            await sleep(3000);
            selectBtn = document.querySelector('.rah-select-chats-btn');
        }

        // Move getVisibleCheckboxes up so we can use it to verify Select state
        const getVisibleCheckboxes = () => {
            return Array.from(document.querySelectorAll('input[type="checkbox"]'))
                        .filter(box => box.offsetWidth > 0 || box.offsetHeight > 0);
        };

        let visibleCheckboxes = getVisibleCheckboxes();
        let isSelectVisible = selectBtn && selectBtn.offsetWidth > 0;

        // EDGE CASE FIX: Only click select if there aren't already visible checkboxes
        if (isSelectVisible && visibleCheckboxes.length === 0) {
            log("⚔️ Entering selection mode...");
            selectBtn.click();
            await sleep(800); 
            // Re-fetch checkboxes now that we've entered selection mode
            visibleCheckboxes = getVisibleCheckboxes();
        }

        let currentSpyCount = visibleCheckboxes.length;

        if (currentSpyCount === 0) {
            let pageText = document.body.innerText;
            if (pageText.includes('No records found') || pageText.includes('End of list')) {
                
                // BUGFIX: Prevent improper termination from "Today" leftover text
                log("👀 Verifying Intel: Double checking that the area is truly clear...");
                await sleep(3000); // Give React time to transition in case it's a stale UI
                
                // Re-fetch state after the pause
                pageText = document.body.innerText;
                let newCheckboxes = getVisibleCheckboxes();
                
                if (newCheckboxes.length === 0 && (pageText.includes('No records found') || pageText.includes('End of list'))) {
                    
                    // SAFETY CHECK: Are we actually on the "All History" filter?
                    const currentFilter = document.querySelector('.selected-filter');
                    if (currentFilter && !currentFilter.innerText.includes('All History')) {
                        log("⚠️ Intel Verification Failed: The active filter is NOT 'All History'. We are stranded. Forcing retry...");
                        await tacticalSoftRefresh();
                        continue;
                    }

                    log("🎌 The end of the list was reached. Mission accomplished. 🥷💨");
                    keepRunning = false;
                    break;
                } else {
                    log("👻 Phantom signal detected (Stale UI). Area is not clear yet. Resuming...");
                    continue; // The UI was a mirage, loop around and try again
                }
                
            } else {
                // BUGFIX: If the page still says "Loading...", the 15-second wait at the top of the loop already failed.
                // Do NOT poll multiple times, or it causes a 2-minute infinite timeout trap!
                if (document.body.innerText.includes('Loading your Alexa history...')) {
                    log("⚠️ Amazon is permanently jammed on 'Loading...'. Forcing immediate tactical refresh...");
                    await tacticalSoftRefresh();
                    emptyChecks = 0;
                    continue;
                }

                // OPTIMIZATION: Fast polling for UI render delay (Only happens if "Loading" text is gone but boxes haven't drawn yet)
                emptyChecks++;
                if (emptyChecks >= 3) { // Reverted back to 3 checks
                    log("⚠️ Page seems frozen without checkboxes. Forcing tactical refresh...");
                    await tacticalSoftRefresh();
                    emptyChecks = 0; // Reset after refresh
                } else {
                    log(`⏳ Still waiting for Amazon to render history items (Attempt ${emptyChecks}/3)...`);
                    await sleep(500); 
                }
                continue; 
            }
        }
        
        // Reset empty checks since we successfully found targets
        emptyChecks = 0; 

        cycles++;
        log(`\n🔥 --- Processing Enemy Spies Group ${cycles} --- 🔥`);
        log(`🎯 Found ${currentSpyCount} targets on the screen. Selecting them now...`);
        
        visibleCheckboxes.forEach(box => {
            if (!box.checked) box.click(); 
        });

        await sleep(800);

        let deleteMainBtn = await waitForElement('.rah-delete-selected-btn', 3000);
        if (deleteMainBtn) {
            deleteMainBtn.click();
            log("🗡️ Initiating strike (delete) for the selected targets.");
        } else {
            log("❌ Strike button did not appear. Falling back and retrying...");
            await sleep(2000);
            cycles--; 
            continue; 
        }

        const confirmBtn = await waitForElement('.apd-large-block-button.button-blue', 5000);
        if (confirmBtn) {
            confirmBtn.click();
            log("💥 Confirmed strike. Waiting for the server to process...");
        } else {
            log("❌ The confirmation dialog did not appear in time. Falling back and retrying...");
            cycles--; 
            continue;
        }

        log("💨 Waiting for the deletion confirmation to clear...");
        await waitForDisconnect('.apd-large-block-button.button-blue', 15000);
        
        log("⏳ Waiting for the next group of enemy spies to load on the page...");
        let nextDataLoaded = await waitForNextEnemySpies(15000);
        
        // --- BUGFIX: Amazon "Stuck on 1 item" Soft Refresh ---
        // If it times out waiting for the next batch, and we only deleted 1 item, the UI is likely frozen.
        if (!nextDataLoaded && currentSpyCount === 1) {
            log("🔄 STUCK STATE DETECTED: The Amazon network is jammed after a single spy elimination.");
            await tacticalSoftRefresh();
        }
        
        await sleep(500); 
    }

    log("🏆 Git Shinobi's Wiper process has finished successfully.");
})();
