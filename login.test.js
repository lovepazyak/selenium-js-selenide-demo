const { Builder, By, until } = require('selenium-webdriver');

const chrome = require('selenium-webdriver/chrome');



describe('Collectly Login', function () {

  let driver;



  before(async () => {

    driver = await new Builder().forBrowser('chrome').build();

  });



  it('should login with valid credentials', async () => {

    await driver.get('https://app.collectly.co');

    await driver.findElement(By.name('email')).sendKeys('test@collectly.co');

    await driver.findElement(By.name('password')).sendKeys('password123');

    await driver.findElement(By.css('button[type=submit]')).click();

    await driver.wait(until.titleContains('Dashboard'), 10000);

  });



  after(async () => await driver.quit());

});

