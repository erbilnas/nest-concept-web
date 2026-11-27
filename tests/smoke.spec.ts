import { expect, test } from "@playwright/test";

test("home loads and contact section is reachable", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("h1")).toHaveText("Nest Concept");
  await expect(page.locator("#services")).toBeVisible();
  await expect(page.locator("#projects")).toBeVisible();

  await page
    .getByRole("navigation", { name: "Ana menü" })
    .getByRole("link", { name: "İLETİŞİM" })
    .click();

  await expect(page.locator("#contact")).toBeInViewport();
  await expect(page.locator("#contact .map")).toBeVisible();
});
