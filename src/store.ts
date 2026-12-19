import { openDatabaseSync } from "expo-sqlite";
import { randomUUID } from "expo-crypto";
import { makeWorker, type Visit } from "./sync";

const db = openDatabaseSync("fieldlog.db");
db.execSync(`CREATE TABLE IF NOT EXISTS visits (
 id TEXT PRIMARY KEY, shop TEXT, outcome TEXT, note TEXT, created INTEGER,
 attempts INTEGER DEFAULT 0, due INTEGER DEFAULT 0, synced INTEGER DEFAULT 0
)`);

export function save(shop: string, outcome: string, note: string) {
  db.runSync(
    "INSERT INTO visits(id,shop,outcome,note,created) VALUES(?,?,?,?,?)",
    randomUUID(),
    shop,
    outcome,
    note,
    Date.now(),
  );
}

export function today() {
  const day = new Date();
  const start = day.setHours(0, 0, 0, 0);
  const end = day.setDate(day.getDate() + 1);
  return db.getAllSync<Visit>(
    "SELECT * FROM visits WHERE created >= ? AND created < ? ORDER BY created DESC",
    start,
    end,
  );
}

// Local endpoint stub. A repeated ID replaces the same record.
const received = new Map<string, Visit>();
export const sync = makeWorker(
  () =>
    db.getAllSync<Visit>(
      "SELECT * FROM visits WHERE synced=0 ORDER BY created",
    ),
  async (visit) => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    if (visit.shop === "Retry Demo" && !visit.attempts)
      throw Error("Simulated outage");
    received.set(visit.id, visit);
  },
  (v) => {
    db.runSync(
      "UPDATE visits SET synced=?, attempts=?, due=? WHERE id=?",
      v.synced,
      v.attempts,
      v.due,
      v.id,
    );
  },
);
