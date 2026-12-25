"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");
const service = require("../src/services/stations-service");

test("/health and / answer without loading the station file", async () => {
  const server = app.listen(0);
  try {
    await new Promise((resolve) => server.once("listening", resolve));
    for (const path of ["/health", "/"]) {
      const res = await fetch(`http://127.0.0.1:${server.address().port}${path}`);
      assert.equal(res.status, 200, path);
    }
    assert.equal(service.loadCount(), 0);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
