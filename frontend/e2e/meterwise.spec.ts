import { expect, test } from '@playwright/test';

test.describe('MeterWise AI End-to-End Flows', () => {
  test('manual workload -> analyze results -> save report -> open public report & verify privacy', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: /Stop Overpaying for LLM APIs/i })
    ).toBeVisible();

    await page.getByRole('link', { name: /Analyze My LLM Costs/i }).first().click();
    await expect(page).toHaveURL(/\/analyze$/);

    // Confirm default OpenAI flagship workload calculates live savings via backend
    await page.getByRole('button', { name: /Analyze Costs/i }).click();
    await expect(page).toHaveURL(/\/results$/);

    await expect(page.getByText(/LLM Cost Optimization Results/i)).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();

    // Save report via LeadCaptureModal against live FastAPI + SQLite/Postgres
    await page.getByRole('button', { name: /Save Report/i }).click();
    const secretEmail = 'e2e-private@secretcompany.example.com';
    const secretCompany = 'SecretCompanyE2E';

    await page.getByLabel(/Email address/i).fill(secretEmail);
    await page.getByLabel(/Company name/i).fill(secretCompany);
    await page.getByRole('button', { name: /Save & Send Report/i }).click();

    // Share modal opens with public link
    const publicLinkInput = page.getByLabel(/Public report URL/i);

await expect(publicLinkInput).toBeVisible({
  timeout: 15000,
});

await expect(publicLinkInput).toHaveValue(
  /\/report\/[A-Za-z0-9_-]+$/,
  { timeout: 15000 }
);

const shareUrl = await publicLinkInput.inputValue();

expect(shareUrl).toMatch(/\/report\/[A-Za-z0-9_-]+$/);
    // Open shared public view and verify PII is completely absent
    await page.getByRole('link', { name: /Open Public View/i }).click();
    await expect(page).toHaveURL(/\/report\/[A-Za-z0-9_-]+$/);
    await expect(page.getByText(/Shared Public Report • PII Stripped/i)).toBeVisible();

    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toContain(secretEmail);
    expect(bodyText).not.toContain(secretCompany);
  });

  test('AI plain-English intake -> editable review with inferred badges -> apply to builder', async ({
    page,
  }) => {
    await page.route('**/api/intake/parse', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          workloads: [
            {
              label: 'Support Chatbot',
              provider: 'openai',
              model: null,
              requests_per_month: 40000,
              input_tokens: 1200,
              output_tokens: 400,
              task_type: 'chat',
              quality_requirement: 'good_enough',
              repeated_prefix_percent: 45,
              batch_eligible_percent: 0,
              inferred_fields: ['input_tokens', 'output_tokens'],
            },
          ],
          warnings: ['Exact model was not provided for Support Chatbot.'],
          used_fallback: false,
        }),
      });
    });

    await page.goto('/analyze');
    await page.getByRole('tab', { name: /Method B: Describe Workload with AI/i }).click();

    await page
      .getByLabel(/Workload description/i)
      .fill('We run a support chatbot on GPT-4-class models with 40k chats/month.');
    await page.getByRole('button', { name: /Extract Workload/i }).click();

    await expect(page.getByText(/Verify & Edit Extracted Workloads/i)).toBeVisible();
    await expect(page.getByText('Inferred').first()).toBeVisible();

    // Confirm missing model and apply to manual workload builder
    await page.getByLabel(/^Model$/i).selectOption('gpt-6.2-sol');
    await page.getByRole('button', { name: /Confirm & Load Into Workload Builder/i }).click();

    await expect(page.getByLabel(/Workload name/i)).toHaveValue('Support Chatbot');
  });
});
