import { chromium } from "playwright";

const SERVER_IP = process.env.OBSCURA_SERVER_IP;
const API_KEY = process.env.OBSCURA_X_API_KEY;

export async function getRemoteBrowser() {
  if (!SERVER_IP || !API_KEY) {
    throw new Error("Obscura Browser credentials missing in environment");
  }

  const browser = await chromium.connectOverCDP({
    endpointURL: `ws://${SERVER_IP}/devtools/browser`,
    headers: { "x-api-key": API_KEY },
  });

  return browser;
}

export async function captureWorkEvidence(url: string) {
  const browser = await getRemoteBrowser();
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    await page.goto(url);
    const screenshot = await page.screenshot();
    const title = await page.title();
    
    await browser.close();
    return { title, screenshot };
  } catch (error) {
    await browser.close();
    throw error;
  }
}
