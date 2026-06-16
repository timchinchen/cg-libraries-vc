import express from "express";

export function createApp({ startedAt = new Date().toISOString() } = {}) {
  const app = express();

  app.get("/", (_request, response) => {
    response.json({
      message: "Hello from a Chainguard Libraries-backed app",
      dependencySource: "https://libraries.cgr.dev/js/",
      startedAt,
    });
  });

  app.get("/healthz", (_request, response) => {
    response.json({ ok: true });
  });

  return app;
}
