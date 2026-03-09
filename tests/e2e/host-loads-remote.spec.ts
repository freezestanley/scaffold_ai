import { expect, test } from "@playwright/test";

test("host loads the system remote app", async ({ page }) => {
  await page.goto("/system");
  await expect(page.getByText("System Home")).toBeVisible();
});
