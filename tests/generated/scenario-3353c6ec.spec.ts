import { test, expect } from '@playwright/test';

const SCENARIO_TEXT = "1. Navigate to https://opensource-demo.orangehrmlive.com/\n2. Type Admin into Username field\n3. Type admin123 into Password field\n4. Push Login button\n5. Verify Leave menu must be visible in the left side panel\n6. Click Leave menu item\n7. Click Apply from the top navigation bar\n8. Select CAN - Vacation (or any valid type) from Leave Type dropdown\n9. Type 2026-05-10 into From Date field\n10. Type 2026-05-12 into To Date field\n11. Verify Number of Days automatically calculates (e.g., \"3.00\")\n12. Type Family vacation into Comments text area\n13. Push Apply button\n14. Verify success message \"Successfully Saved\" appears\n15. Click My Leave from the top navigation bar\n16. Verify the new record appears with status \"Pending Approval\"\n17. Click Leave List from the top navigation bar\n18. Select Pending Approval in Leave Status filter and push Search\n19. Verify the applied leave is visible in the search results";

test.describe('Business scenario', () => {
  test('scenario steps', async ({ page }, testInfo) => {
    await testInfo.attach('Business scenario (test data)', {
      body: SCENARIO_TEXT,
      contentType: 'text/plain',
    });

    await test.step('1. Load application', async () => {
      await page.goto("https://opensource-demo.orangehrmlive.com/");
      const screenshot = await page.screenshot();
      await testInfo.attach('Initial page', { body: screenshot, contentType: 'image/png' });
    });

  await test.step("1. Navigate to https://opensource-demo.orangehrmlive.com/", async () => {
    // 1. Navigate to https://opensource-demo.orangehrmlive.com/
    const screenshot = await page.screenshot();
    await testInfo.attach("1. Navigate to https://opensource-demo.orangehrmli", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("2. Type Admin into Username field", async () => {
    // 2. Type Admin into Username field
    const screenshot = await page.screenshot();
    await testInfo.attach("2. Type Admin into Username field", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("3. Type admin123 into Password field", async () => {
    // 3. Type admin123 into Password field
    const screenshot = await page.screenshot();
    await testInfo.attach("3. Type admin123 into Password field", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("4. Push Login button", async () => {
    // 4. Push Login button
    const screenshot = await page.screenshot();
    await testInfo.attach("4. Push Login button", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("5. Verify Leave menu must be visible in the left side panel", async () => {
    // 5. Verify Leave menu must be visible in the left side panel
    const screenshot = await page.screenshot();
    await testInfo.attach("5. Verify Leave menu must be visible in the left s", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("6. Click Leave menu item", async () => {
    // 6. Click Leave menu item
    const screenshot = await page.screenshot();
    await testInfo.attach("6. Click Leave menu item", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("7. Click Apply from the top navigation bar", async () => {
    // 7. Click Apply from the top navigation bar
    const screenshot = await page.screenshot();
    await testInfo.attach("7. Click Apply from the top navigation bar", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("8. Select CAN - Vacation (or any valid type) from Leave Type dropdown", async () => {
    // 8. Select CAN - Vacation (or any valid type) from Leave Type dropdown
    const screenshot = await page.screenshot();
    await testInfo.attach("8. Select CAN - Vacation (or any valid type) from ", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("9. Type 2026-05-10 into From Date field", async () => {
    // 9. Type 2026-05-10 into From Date field
    const screenshot = await page.screenshot();
    await testInfo.attach("9. Type 2026-05-10 into From Date field", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("10. Type 2026-05-12 into To Date field", async () => {
    // 10. Type 2026-05-12 into To Date field
    const screenshot = await page.screenshot();
    await testInfo.attach("10. Type 2026-05-12 into To Date field", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("11. Verify Number of Days automatically calculates (e.g., \"3.00\")", async () => {
    // 11. Verify Number of Days automatically calculates (e.g., "3.00")
    const screenshot = await page.screenshot();
    await testInfo.attach("11. Verify Number of Days automatically calculates", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("12. Type Family vacation into Comments text area", async () => {
    // 12. Type Family vacation into Comments text area
    const screenshot = await page.screenshot();
    await testInfo.attach("12. Type Family vacation into Comments text area", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("13. Push Apply button", async () => {
    // 13. Push Apply button
    const screenshot = await page.screenshot();
    await testInfo.attach("13. Push Apply button", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("14. Verify success message \"Successfully Saved\" appears", async () => {
    // 14. Verify success message "Successfully Saved" appears
    const screenshot = await page.screenshot();
    await testInfo.attach("14. Verify success message \"Successfully Saved\" ap", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("15. Click My Leave from the top navigation bar", async () => {
    // 15. Click My Leave from the top navigation bar
    const screenshot = await page.screenshot();
    await testInfo.attach("15. Click My Leave from the top navigation bar", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("16. Verify the new record appears with status \"Pending Approval\"", async () => {
    // 16. Verify the new record appears with status "Pending Approval"
    const screenshot = await page.screenshot();
    await testInfo.attach("16. Verify the new record appears with status \"Pen", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("17. Click Leave List from the top navigation bar", async () => {
    // 17. Click Leave List from the top navigation bar
    const screenshot = await page.screenshot();
    await testInfo.attach("17. Click Leave List from the top navigation bar", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("18. Select Pending Approval in Leave Status filter and push Search", async () => {
    // 18. Select Pending Approval in Leave Status filter and push Search
    const screenshot = await page.screenshot();
    await testInfo.attach("18. Select Pending Approval in Leave Status filter", { body: screenshot, contentType: 'image/png' });
  });

  await test.step("19. Verify the applied leave is visible in the search results", async () => {
    // 19. Verify the applied leave is visible in the search results
    const screenshot = await page.screenshot();
    await testInfo.attach("19. Verify the applied leave is visible in the sea", { body: screenshot, contentType: 'image/png' });
  });

    await test.step('Final: capture end state', async () => {
      const screenshot = await page.screenshot();
      await testInfo.attach('End state', { body: screenshot, contentType: 'image/png' });
    });
  });
});
