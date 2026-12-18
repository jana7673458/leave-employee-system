const { test, expect } = require('@playwright/test');

test('UI - Employee dashboard opens successfully', async ({ page }) => {
    await page.goto('/employee.html');

    await expect(page.locator('#leaveBalance')).toHaveText('21');
    await expect(page.locator('#employeeRequests')).toBeVisible();
});

test('UI - Submit a new leave request', async ({ page }) => {
    await page.goto('/leave-request.html');

    await page.locator('#employeeName').selectOption('1');
    await page.locator('#leaveType').selectOption('Annual Leave');
    await page.locator('#startDate').fill('2027-01-10');
    await page.locator('#endDate').fill('2027-01-12');
    await page.locator('#reason').fill('Family vacation');

    page.once('dialog', dialog => dialog.accept());

    await page.locator('button[type="submit"]').click();

    await expect.poll(async () => {
        return page.evaluate(() => {
            const requests = JSON.parse(localStorage.getItem('leaveRequests')) || [];
            return requests.some(request => request.reason === 'Family vacation');
        });
    }).toBeTruthy();
});
