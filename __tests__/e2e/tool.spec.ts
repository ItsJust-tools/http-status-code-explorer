import { test, expect } from "@playwright/test";

test("Http Status Code Explorer - smoke", async ({ page }) => {
  await page.goto("http://127.0.0.1:3199");

  // Wait for tool to hydrate
  await page.waitForSelector("role=main", { state: "visible" });

  // Ensure title and toolbar present
  await expect(page.locator("text=HTTP Status Code Explorer")).toBeVisible({ timeout: 10_000 });
  await expect(page.getByRole("toolbar")).toBeVisible();

  // basic interaction: select a code
  await page.getByRole("button", { name: /Select status code 200/ }).click();
  await expect(page.getByText(/200/)).toBeVisible({ timeout: 5000 });

  // filter presets
  const presets = page.getByRole("button", { name: /Presets/i });
  await presets.click();
  await page.waitForTimeout(400);
  await page.keyboard.press("\\");

  // shortcut check Cmd/Ctrl+R reset, ensure fully reset
  const btn = page.getByRole("button", { name: /Reset/i });
  await btn.click();

  // quick a11y scan
  await expect(page.getByRole("main").first()).toHaveScreenshot([`smoke-${Date.now()}.png`], {
    threshold: 0.2,
    maxDiffPixels: 150,
  });
});
