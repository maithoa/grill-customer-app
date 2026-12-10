import { expect, test } from '@playwright/test';

test('renders an event card with its remote image without a client error', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/events');

  await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Stub Grill' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Stub Grill' })).toHaveAttribute(
    'src',
    /images\.unsplash\.com/
  );
  await expect(page.getByText('No upcoming events found right now.')).not.toBeVisible();
  expect(pageErrors).toEqual([]);
});

test('renders the empty state when the Events API returns no events', async ({
  page,
  request,
}) => {
  await request.post('http://127.0.0.1:3101/__test/empty');

  try {
    await page.goto('/events');

    await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();
    await expect(page.getByText('No upcoming events found right now.')).toBeVisible();
  } finally {
    await request.post('http://127.0.0.1:3101/__test/reset');
  }
});

test('renders the empty state when the Events API is unavailable', async ({
  page,
  request,
}) => {
  await request.post('http://127.0.0.1:3101/__test/failure');

  try {
    await page.goto('/events');

    await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();
    await expect(page.getByText('No upcoming events found right now.')).toBeVisible();
  } finally {
    await request.post('http://127.0.0.1:3101/__test/reset');
  }
});
