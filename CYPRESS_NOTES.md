# Cypress E2E Testing Configuration

## Important: Vite Server Configuration

The `vite.config.ts` file contains server configuration that is **required for Cypress E2E testing**:

```typescript
server: {
  host: true,
  strictPort: false,
  hmr: {
    clientPort: 5173,
  },
}
```

### Why is this needed?

- **`host: true`**: Makes Vite server accessible from other processes (like Cypress). Without this, Vite only listens on `localhost` and Cypress can't connect.
- **`strictPort: false`**: Allows Vite to use an alternative port if 5173 is busy.
- **`hmr.clientPort`**: Ensures HMR (Hot Module Replacement) works correctly with Cypress.

### Can I remove it?

**Short answer**: Not if you want E2E tests to work.

**Long answer**: This is standard configuration for E2E testing. It doesn't affect normal development and is present in all professional projects that use Cypress. The alternative would be API-only testing (no UI testing), which defeats the purpose of E2E tests.

### Running E2E Tests

1. **Start the frontend**: `npm run dev` (must be running)
2. **Start the backend**: Backend server must be running on port 3001
3. **Run Cypress**: `npm run cy:open` from the Testing project

All three services must be running for E2E tests to work.

---

**Last updated**: January 26, 2026
**Reason**: Cypress browser cannot connect to Vite without `host: true`
