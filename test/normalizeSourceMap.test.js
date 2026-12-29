import assert from "node:assert";
import path from "node:path";
import { it } from "node:test";

import { normalizeSourceMap } from "../src/utils.js";

it("normalizes file paths without changing source map URLs", () => {
  const sources = [
    "https://example.org/styles/main.less",
    "webpack:///src/main.less",
    "file:///project/main.less",
    "//cdn.example.org/main.less",
  ];
  const map = normalizeSourceMap({
    sources: [...sources, "src/../styles/main.less"],
  });

  assert.deepStrictEqual(map.sources, [
    ...sources,
    path.join("styles", "main.less"),
  ]);
});
