export type Visit = {
  id: string;
  shop: string;
  outcome: string;
  note: string;
  created: number;
  attempts: number;
  due: number;
  synced: number;
};

export function makeWorker(
  pending: () => Visit[],
  send: (visit: Visit) => Promise<void>,
  update: (visit: Visit) => void,
  now = Date.now,
) {
  let running = false;
  return async function drain(force = false) {
    if (running) return;
    running = true;
    try {
      for (const visit of pending()) {
        if (!force && visit.due > now()) continue;
        try {
          await send(visit);
        } catch {
          const delay = Math.min(300000, 5000 * 2 ** visit.attempts);
          update({
            ...visit,
            attempts: visit.attempts + 1,
            due: now() + delay,
          });
          continue;
        }
        update({ ...visit, synced: 1, due: 0 });
      }
    } finally {
      running = false;
    }
  };
}
