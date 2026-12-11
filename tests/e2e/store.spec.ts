import { expect, test } from "@playwright/test";

test("storefront explains the VON collection without sample products", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Made for the everyday." })).toBeVisible();
  await page.getByRole("link", { name: /Explore VON/ }).click();
  await expect(page).toHaveURL(/\/shop$/);
  await expect(page.getByRole("heading", { name: "The collection." })).toBeVisible();
  await expect(page.getByText("The first collection is on its way.")).toBeVisible();
});

test("admin routes require a store administrator", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});
