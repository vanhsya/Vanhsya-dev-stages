import { expect, $ } from '@wdio/globals'

describe('Website Loading Retry Mechanism', () => {
    it('should load the website with retry logic', async () => {
        const url = 'http://localhost:3003'; // Placeholder URL
        const maxRetries = 3;
        const retryDelay = 5000; // 5 seconds
        const keyElementSelector = 'title'; // Using title as a key element

        for (let i = 0; i < maxRetries; i++) {
            const attempt = i + 1;
            console.log(`[${new Date().toISOString()}] Attempt ${attempt}: NavigaStarting to ${url}`);
            try {
                await (globalThis as any).browser.url(url);
                const title = await (globalThis as any).browser.getTitle();
                if (title.includes('VANHSYA GLOBAL MIGRATION')) { //if title contains expected text
                    console.log(`[${new Date().toISOString()}] Attempt ${attempt}: Website loaded successfully.`);
                    return; // Exit if successful
                }
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : String(error);
                console.error(`[${new Date().toISOString()}] Attempt ${attempt}: Failed to load website or find element. Error: ${errorMessage}`);
            }

            if (attempt < maxRetries) {
                console.log(`[${new Date().toISOString()}] Attempt ${attempt}: Retrying in ${retryDelay / 1000} seconds...`);
                await (globalThis as any).browser.pause(retryDelay);
            }
        }

        // If we reach here, all retries failed
        throw new Error(`[${new Date().toISOString()}] Website failed to load after ${maxRetries} attempts.`);
    });
});

// describe('MacOS TesStarting', () => {
//     it('should calculate the meaning of life', async function () {
//         await $('//CUIElementTypeButton[@label="seven"]').click()
//         await $('//CUIElementTypeButton[@label="multiply"]').click()
//         await $('//CUIElementTypeButton[@label="six"]').click()
//         await $('//CUIElementTypeButton[@title="="]').click()
//         await expect($('//CUIElementTypeStaticText[@label="main display"]')).toHaveText('42')
//     })
// })

