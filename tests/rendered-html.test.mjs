import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

for (const [pathname, expected] of [
  ["/", /Money reveals the narrative/],
  ["/global-venture", /Who moved the money/],
  ["/vc-leaderboard", /VC scale is public/],
  ["/history", /Twenty years of venture deployment/],
  ["/current-year", /Capital is moving/],
  ["/stock", /Private money meets public markets/],
  ["/crypto", /Capital returned, selectively/],
  ["/ai", /AI owns the funding cycle/],
]) {
  test(`server-renders ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, expected);
    assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
  });
}

test("health endpoint reports websocket service", async () => {
  const response = await render("/api/health");
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.stream, "websocket");
});

test("landing renders the interactive globe and every named-country visual", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Drag to rotate/);
  for (const country of ["United States", "United Kingdom", "India", "Israel"]) {
    assert.match(html, new RegExp(country));
  }
});

test("global and stock routes render local official marks", async () => {
  const globalResponse = await render("/global-venture");
  const globalHtml = await globalResponse.text();
  assert.match(globalHtml, /\/vc-logos\/global\/sequoia\.png/);

  const stockResponse = await render("/stock");
  const stockHtml = await stockResponse.text();
  assert.match(stockHtml, /\/company-logos\/coreweave\.png/);
  assert.match(stockHtml, /\/company-logos\/circle\.svg/);
});

test("VC leaderboard API keeps source and performance scope explicit", async () => {
  const response = await render("/api/vc-leaderboard?sort=irr");
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.free, true);
  assert.equal(body.query.sort, "irr");
  assert.ok(body.firms.length >= 7);
  assert.match(body.sourcePolicy, /official/i);
  assert.match(body.firms[0].performance.note, /not a firm-wide return/i);
});
