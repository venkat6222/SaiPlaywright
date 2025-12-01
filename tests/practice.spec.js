import { test, expect } from '@playwright/test';
import { asyncWrapProviders } from 'async_hooks';
import { exec } from 'child_process';
import path from 'path';

test('practice for automation', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html")
    await page.locator('//input[@id="name"]').fill('sai')
    await page.locator('//input[@id="email"]').fill('saivenkatpl5@gmail.com')
    await page.locator('//input[@id="phone"]').fill('8978622258')
    await page.locator('//textarea[@class="form-control"]').fill("good")
    await page.locator('#male').click()
    await page.click('//input[@id="monday"]')
    await page.waitForTimeout(4000)
    await page.locator('select[id="country"]').selectOption("india")
    await page.locator('select[id="colors"]').selectOption('green')
    await page.locator('select[id="animals"]').selectOption('cheetah')
    await page.locator('input[id="datepicker"]').fill('04/18/1996')
    await page.waitForTimeout(5000)
    await page.locator('//input[@name="SelectedDate"]').click()
    await page.locator('select[aria-label="Select month"]').selectOption('Jun')
    await page.locator('select[aria-label="Select year"]').selectOption('2024')
    await page.locator('(//td[@data-handler="selectDay"])[11]').click()
    // await page.fill('//input[@name="SelectedDate"]', '09/25/2025');
    await page.locator('input[placeholder="Start Date"]').fill('2025-10-10')
    await page.locator('input[placeholder="End Date"]').fill('2025-09-03')
    await page.locator('button[class="submit-btn"]').click()
    await page.locator('input[id="singleFileInput"]').setInputFiles(["txt.txt"])
    await page.locator('input[id="multipleFilesInput"]').setInputFiles(['My signature.jpg', 'txt.txt'])
    await expect(page.locator('//table[@name="BookTable"]/tbody/tr[4]/td[2]')).toHaveText("Animesh")
    await page.locator('//table[@id="productTable"]//tr[2]//input[@type="checkbox"]').check()
    await page.locator('input[id="input1"]').fill('sai')
    await page.locator('button[id="btn1"]').click()
    await page.locator('input[id="input2"]').fill('venkat')
    await page.locator('button[id="btn2"]').click()
    await page.locator('input[id="input3"]').fill("saivenkat")
    await page.locator('button[id="btn3"]').click()
    await page.locator('input[type="file"]').last().setInputFiles('My signature.jpg')

})

test('practice for automation tabs', async ({ page, context }) => {

    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html")
    await page.locator('input[id="Wikipedia1_wikipedia-search-input"]').fill('books')
    await page.locator('input[type="submit"]').click()
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('//a[text()="Book of Mormon"]').click()
    ])

    await page.locator('button[name="start"]').click()
    await page.locator('button[id="confirmBtn"]').click()
    await page.locator('//div[@class="column"]').click()
    await page.locator("//div[@class='dropdown']//button[1]").first().hover()
    await page.locator('//a[text()="Mobiles"]').click()
    await page.locator('input[id="field1"]').fill('Hello World!')
    await page.locator('input[id="field2"]').fill('Hello World!')
    await expect(page.locator('#field2')).toHaveValue('Hello World!')
    await page.locator('//div[@id="draggable"]').dragTo(page.locator('//div[@id="droppable"]'))
    // await page.locator('input[id="amount"]').dragTo(page.locator('//div[@id="droppable"]'))
    // Move minimum price handle
    const minHandle = page.locator('div[id="slider-range"]');
    await minHandle.hover();
    await page.mouse.down();
    await page.mouse.move((await minHandle.boundingBox()).x + 100, (await minHandle.boundingBox()).y);
    await page.mouse.up();

    // Move maximum price handle
    const maxHandle = page.locator('div[id="slider-range"]');
    await maxHandle.hover();
    await page.mouse.down();
    await page.mouse.move((await maxHandle.boundingBox()).x - 60, (await maxHandle.boundingBox()).y);
    await page.mouse.up();
await page.waitForTimeout(5000)
    await page.locator('div.svg-container').evaluate((el) => el.textContent = 'green')
    await page.locator('input[id="comboBox"]').click()
    await page.getByText("Item 4").first().click({force : true})
    await page.locator('//div[@id="mobiles"]//label[1]').click('Samsung')
    await page.locator('//a[@id="apple"]').click('Apple')
    await page.goBack()
    // await page.locator('//div[@id="broken-links"]//a[4]').waitFor({ state: 'visible' })
    await page.locator("//a[text()='Errorcode 400']").click()
    await expect(page.locator('//table[@name="BookTable"]/tbody/tr[4]/td[2]')).toHaveText("Animesh")



})