import { expect, test } from "@playwright/test";

const eventWeaveUrl = "http://127.0.0.1:4175/";

async function prepareHandoff(page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Start new capture" }).click();
  await page.getByRole("button", { name: "Run failure journey" }).click();
  await page.getByRole("button", { name: "Stop and review" }).click();
  await page.getByRole("button", { name: "Analyze in EventWeave" }).click();
  await expect(page.getByRole("heading", { name: "Review exactly what EventWeave will receive" })).toBeVisible();
}

async function expectImportedJourney(page) {
  await expect(page.getByText(/Showing 6 of 6 events/)).toBeVisible();
  await expect(page.getByRole("rowheader", { name: "Profile update failed: service unavailable" })).toBeVisible();
}

test("discloses, cancels and confirms a local trace handoff", async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await prepareHandoff(page);
  await expect(page.getByText("Inspect all 6 event records")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.getByText(/Local handoff cancelled/)).toBeVisible();
  expect(context.pages()).toHaveLength(1);

  await page.getByRole("button", { name: "Analyze in EventWeave" }).click();
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Confirm and open EventWeave" }).click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL((url) =>
    url.origin === new URL(eventWeaveUrl).origin &&
    new URLSearchParams(url.hash.slice(1)).has("tracerelayHandoff"),
  );
  await expectImportedJourney(popup);
  await expect(page.getByText("EventWeave accepted the protected trace in its local browser tab.")).toBeVisible();
});

test("imports both manual exports after a blocked popup", async ({ page, context }) => {
  await page.addInitScript(() => { window.open = () => null; });
  await prepareHandoff(page);
  await page.getByRole("button", { name: "Confirm and open EventWeave" }).click();
  await expect(page.getByRole("alert")).toContainText("EventWeave could not open");
  await expect(page.getByRole("button", { name: "Retry local handoff" })).toBeEnabled();

  const receiver = await context.newPage();
  for (const format of ["JSON", "NDJSON"]) {
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: `Download reviewed ${format}`, exact: true }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(new RegExp(`\\.${format.toLowerCase()}$`));

    // Preserve the extension, which EventWeave uses to select its parser.
    const filePath = test.info().outputPath(download.suggestedFilename());
    await download.saveAs(filePath);
    await receiver.goto(eventWeaveUrl);
    await receiver.getByLabel(/Select or drop a trace/).setInputFiles(filePath);
    await expectImportedJourney(receiver);
  }
});
