import { expect, test } from "@playwright/test";

test("host prunes menus not allowed by backend policy", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("System Home")).toBeVisible();
  await expect(page.getByText("Role Center")).toHaveCount(0);
});
