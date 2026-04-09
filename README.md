# SmartAPI Platform

## Smart API Rate Limiter & API Discovery Platform

SmartAPI Platform is a full-stack dashboard for API discovery, gateway controls, and Redis-backed rate limiting. It provides intent-based API discovery, real-time analytics, traffic policy controls, and live rate limit enforcement.

### Features

- Intent-centered API discovery
- Redis rate limiting (Fixed Window, Sliding Window, Token Bucket)
- API gateway routing and authorization
- Request logging and traffic monitoring
- Health checks and system metrics
- Developer console for API management

## Tech stack

- React 18
- Vite
- TypeScript
- Tailwind CSS + shadcn-ui
- react-router-dom
- @tanstack/react-query
- Redis (rate limiting backend)

## Setup instructions

1. Clone the repository:

```sh
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

2. Install dependencies:

```sh
npm install
```

3. Start the development server:

```sh
npm run dev
```

4. Open in browser:

http://localhost:8080

## Build

```sh
npm run build
npm run preview
```

## Notes

- This repo includes retained tooling dependencies needed for build/preview workflows.
- Keep Tailwind and Vite configs in place for style and build workflows.

## Local tooling

- Lint: `npm run lint`
- Tests: `npm run test`

## License

MIT

