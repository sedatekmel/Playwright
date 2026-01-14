import { test, expect } from '@playwright/test';

// Example Playwright test that performs an HTTP GET request using the built-in `request` fixture
// Adjust `url` to the endpoint you want to call.

test('HTTP GET request with Playwright request fixture', async ({ request }) => {
  const url = 'https://jsonplaceholder.typicode.com/todos/1';

  const response = await request.get(url);

  // Basic assertions
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  // Parse JSON body and assert a field
  const body = await response.json();
  console.log('Response body:', body);
  expect(body).toHaveProperty('id', 1);
});
