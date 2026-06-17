# cg-libraries-vc

A minimal Node.js/Express application that demonstrates using
[Chainguard Libraries](https://www.chainguard.dev/chainguard-libraries) for
application dependencies. This repository intentionally does not include a
Dockerfile or container image configuration.

## What this shows

- `package.json` declares a normal npm dependency: `express`.
- `.npmrc` points npm at the Chainguard Libraries JavaScript registry.
- The Chainguard Libraries token is read from `CHAINGUARD_LIBRARIES_JS_TOKEN`
  and is not committed to the repository.

Chainguard Libraries mirror standard package names and APIs, so the application
code imports Express exactly as it would when using the public npm registry.

## Prerequisites

- Node.js 20 or newer.
- `chainctl` authenticated to an account with access to Chainguard Libraries.

Generate a JavaScript Libraries token:

```sh
export CHAINGUARD_LIBRARIES_JS_TOKEN="$(chainctl libraries token javascript)"
```

Alternatively, copy `.env.example` to `.env` for local reference and export the
token into your shell before installing dependencies. Do not commit `.env`.

## Install and run

```sh
npm install
npm start
```

Then open:

- `http://localhost:3000/`
- `http://localhost:3000/healthz`

The root endpoint returns a small JSON payload that identifies the Chainguard
Libraries registry used for dependency resolution.

## Verify syntax without installing dependencies

```sh
npm run check
```

This only checks the JavaScript syntax. Running the app requires `npm install`
with a valid Chainguard Libraries token.
