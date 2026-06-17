# cg-libraries-vc

A minimal Node.js/Express application that demonstrates using
[Chainguard Libraries](https://www.chainguard.dev/chainguard-libraries) for
application dependencies. This repository intentionally does not include a
Dockerfile or container image configuration.

## What this shows

- `package.json` declares a normal npm dependency: `express`.
- `.npmrc.example` points npm at the Chainguard Libraries JavaScript registry.
- A real `.npmrc` is generated locally by `chainctl auth configure-npm` and is
  ignored by git so credentials are not committed.

Chainguard Libraries mirror standard package names and APIs, so the application
code imports Express exactly as it would when using the public npm registry.

## Prerequisites

- Node.js 20 or newer.
- `chainctl` authenticated to an account with access to Chainguard Libraries.

Create a project-level `.npmrc` with session-backed credentials:

```sh
chainctl auth login
chainctl auth configure-npm
```

For CI/CD or other non-interactive environments, create a longer-lived pull
token-backed `.npmrc` instead:

```sh
chainctl auth configure-npm --pull-token
```

If your account belongs to more than one organization, pass the appropriate
parent, for example:

```sh
chainctl auth configure-npm --pull-token --parent=my-org
```

These commands write credentials to `.npmrc`; that file is ignored by git.
`.npmrc.example` is included only to show the required registry URL:

```ini
registry=https://libraries.cgr.dev/javascript/
```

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
after `chainctl auth configure-npm` has created an authenticated `.npmrc`.
