# Welcome to Http Status Code Explorer Development

This guide helps you set up and contribute to the tool.

## Quickstart

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Testing

```bash
npm run test     # Vitest unit tests
npm run test:e2e # Playwright E2E tests
```

## Lint and Format

```bash
npm run lint
npm run format:check
```

## Build

```bash
npm run build
```

Then locally run using `npm run start`.

## Contributing

Open PRs to `main`; squash on merge. Keep dependencies minimal and client-side only. No server components for user content.
