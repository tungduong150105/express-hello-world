const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("app.js should include expected greeting", () => {
  const appPath = path.join(__dirname, "..", "app.js");
  const appSource = fs.readFileSync(appPath, "utf8");

  assert.match(appSource, /Hello from 23520343 - Cao Tung Duong!/);
});
