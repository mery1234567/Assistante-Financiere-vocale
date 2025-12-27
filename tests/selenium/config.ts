import { Builder, WebDriver } from 'selenium-webdriver';
import * as chrome from 'selenium-webdriver/chrome';
import * as firefox from 'selenium-webdriver/firefox';

/**
 * Configuration Selenium pour créer des drivers de navigateur
 */
export async function createDriver(browser: 'chrome' | 'firefox' = 'chrome'): Promise<WebDriver> {
  let driver: WebDriver;

  if (browser === 'chrome') {
    const options = new chrome.Options();
    // Mode headless pour les tests CI/CD
    if (process.env.CI === 'true') {
      options.addArguments('--headless');
    }
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');
    options.addArguments('--disable-gpu');
    options.addArguments('--window-size=1920,1080');
    
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();
  } else {
    const options = new firefox.Options();
    if (process.env.CI === 'true') {
      options.addArguments('--headless');
    }
    
    driver = await new Builder()
      .forBrowser('firefox')
      .setFirefoxOptions(options)
      .build();
  }

  // Timeouts
  await driver.manage().setTimeouts({
    implicit: 10000,
    pageLoad: 30000,
    script: 30000,
  });

  return driver;
}

