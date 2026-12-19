import test from "node:test";
import assert from "node:assert/strict";
import { makeWorker } from "../src/sync.ts";

test("a failed visit survives a worker restart and waits for its due time", async () => {
  let row = { id: "1", attempts: 0, due: 0, synced: 0 };
  let time = 100;
  const worker = (send) =>
    makeWorker(
      () => [row],
      send,
      (v) => (row = v),
      () => time,
    );
  await worker(async () => {
    throw Error();
  })();
  assert.equal(row.synced, 0);
  assert.equal(row.due, 5100);
  const retry = worker(async () => {});
  await retry();
  assert.equal(row.synced, 0);
  time = 5100;
  await retry();
  assert.equal(row.synced, 1);
});

test("overlapping calls only send once", async () => {
  let calls = 0;
  const run = makeWorker(
    () => [{ due: 0 }],
    async () => {
      calls++;
    },
    () => {},
  );
  await Promise.all([run(), run()]);
  assert.equal(calls, 1);
});
