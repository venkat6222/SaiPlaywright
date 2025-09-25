import { test, expect } from '@playwright/test';

test('verify Login with Valid Credentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/v1/')
    await page.locator("input[name='user-name']").fill("standard_user")
    await page.locator("input[type='password']").fill("secret_sauce")
    await page.locator("input[type='submit']").click()
    await expect(page).toHaveURL("https://www.saucedemo.com/v1/inventory.html")

})
test('verify Login with valid Username and invalid password', async ({ page }) => { 

    await page.goto('https://www.saucedemo.com/v1/')
    await page.locator("input[name='user-name']").fill("standard_user")
    await page.locator("input[type='password']").fill("admn123")
    await page.locator("input[type='submit']").click()
    await expect(page.locator("h3[data-test='error']")).toBeVisible()

})

test('verify Login with invalid Username and valid password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/v1/')
    await page.locator("input[name='user-name']").fill("Amin")
    await page.locator("input[type='password']").fill("secret_sauce")
    await page.locator("input[type='submit']").click()
    await expect(page.locator("h3[data-test='error']")).toBeVisible()

})

test('verify Login with invalid Username and invalid password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/v1/')
    await page.locator("input[name='user-name']").fill("jwbdyugfhen")
    await page.locator("input[type='password']").fill("admn123")
    await page.locator("input[type='submit']").click()
    await expect(page.locator("h3[data-test='error']")).toBeVisible()

})

