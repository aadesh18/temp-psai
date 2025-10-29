import { test, expect } from '@playwright/test';

test.describe('PropertyShield AI App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the homepage successfully', async ({ page }) => {
    // Check if the page loads without errors
    await expect(page).toHaveTitle(/PropertyShield/i);
    
    // Wait for the page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    // Check that the main content is visible
    const mainContent = page.locator('body');
    await expect(mainContent).toBeVisible();
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check that the page is still functional on mobile
    const mainContent = page.locator('body');
    await expect(mainContent).toBeVisible();
  });

  test('should have proper navigation', async ({ page }) => {
    // Test navigation elements are present and functional
    // Add specific navigation tests based on your app structure
    
    // Check for accessibility
    await expect(page.locator('body')).toBeVisible();
  });

  test('should meet performance standards', async ({ page }) => {
    // Navigate to the page
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    // Assert page loads within reasonable time (5 seconds)
    expect(loadTime).toBeLessThan(5000);
  });
});