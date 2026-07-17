import { expect, test } from "@playwright/test";

test("answers from the local evidence pipeline", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "AfyaGuide AI" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Ask AfyaGuide →" }).click();
  await expect(page.getByText("Evidence-backed findings")).toBeVisible();
  await expect(page.getByText(/extractive-evidence-v1/i)).toBeVisible();
});
