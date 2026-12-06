import { expect, test } from "@playwright/test";

test("home page loads with headline and navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Spaces shaped");
  await expect(page.getByRole("navigation", { name: "Main" }).or(page.getByRole("button", { name: /menu/i }))).toBeVisible();
});

test("mobile menu closes on Escape and returns focus to its button", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Menu" });
  await toggle.click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
  await expect(toggle).toBeFocused();
});

test("projects page filters by status", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Ongoing" }).click();
  await expect(page.getByText("Hillside School")).toBeVisible();
  await expect(page.getByText("Courtyard Residence")).toHaveCount(0);
});

test("enquiry chatbot collects details and submits", async ({ page }) => {
  await page.route("**/api/enquiry", (route) => route.fulfill({ json: { ok: true } }));
  await page.goto("/");
  await page.getByRole("button", { name: "Start an enquiry" }).click();
  await page.getByRole("button", { name: "New home" }).click();
  await page.getByLabel("Project location").fill("Lucknow");
  await page.getByRole("button", { name: "Send", exact: true }).click();
  await page.getByRole("button", { name: "Not sure yet" }).click();
  await page.getByRole("button", { name: "Skip" }).click();
  await page.getByPlaceholder("Your name").fill("Asha Verma");
  await page.getByPlaceholder("Phone (or email below)").fill("9876543210");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText(/Your enquiry has been sent/)).toBeVisible();
});

test("robots and sitemap respond", async ({ request }) => {
  expect((await request.get("/robots.txt")).ok()).toBeTruthy();
  expect((await request.get("/sitemap.xml")).ok()).toBeTruthy();
});
