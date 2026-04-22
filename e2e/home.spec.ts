import { test, expect } from "../playwright-fixture";

test.describe("KarmicBush home page", () => {
  test("loads and displays the hero branding", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/KarmicBush/i);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/karmic/i);
  });

  test("renders the Six Laws section", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("heading", { name: /six laws of karmic bush/i }).scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("list", { name: /six laws of karmic bush/i }),
    ).toBeVisible();
  });

  test("navigates to a 404 for unknown routes", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist");
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByText(/404|not found/i).first()).toBeVisible();
  });
});
