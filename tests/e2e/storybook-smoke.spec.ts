import { expect, test } from "@playwright/test";

test("storybook renders the permission button story", async ({ page }) => {
  await page.goto("http://127.0.0.1:46006/?path=/story/platform-permissionbutton--allowed");
  await expect(page.getByText("Manage Users")).toBeVisible();
});
