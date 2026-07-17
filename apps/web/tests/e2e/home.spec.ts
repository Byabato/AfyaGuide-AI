import { expect, test } from "@playwright/test";

test("identifies the scaffold and its safety boundary", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "AfyaGuide AI" })).toBeVisible();
  await expect(page.getByText(/does not provide medical advice/i)).toBeVisible();
});
