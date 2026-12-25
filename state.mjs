import { getStore } from "@netlify/blobs";

const store = getStore("trading-demo");
const KEY = "public-state";

const initial = {
  balance: 10000,
  currency: "USD",
  trades: [],
  transactions: [],
  updatedAt: new Date().toISOString()
};

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers }
  });
}

function authorized(event) {
  const expected = process.env.ADMIN_PASSWORD;
  const auth = event.headers.authorization || event.headers.Authorization || "";
  if (!expected || !auth.startsWith("Basic ")) return false;
  try {
    const decoded = Buffer.from(auth.slice(6), "base64").toString("utf8");
    const split = decoded.indexOf(":");
    return split >= 0 && decoded.slice(0, split) === "admin" && decoded.slice(split + 1) === expected;
  } catch {
    return false;
  }
}

export default async (event) => {
  if (event.httpMethod === "GET") {
    let data = await store.get(KEY, { type: "json" });
    if (!data) {
      data = initial;
      await store.setJSON(KEY, data);
    }
    return json(data);
  }

  if (event.httpMethod !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!authorized(event)) return json({ error: "Admin login required" }, 401, { "WWW-Authenticate": 'Basic realm="Demo Admin"' });

  let body;
  try { body = JSON.parse(event.body || "{}"); } catch { return json({ error: "Invalid JSON" }, 400); }

  const data = (await store.get(KEY, { type: "json" })) || initial;

  if (body.action === "setBalance") {
    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount < 0 || amount > 1000000000) return json({ error: "Enter a valid non-negative balance." }, 400);
    data.balance = Math.round(amount * 100) / 100;
  } else if (body.action === "addTransaction") {
    const amount = Number(body.amount);
    const type = body.type === "Withdrawal" ? "Withdrawal" : "Deposit";
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000000) return json({ error: "Enter a valid amount." }, 400);
    data.transactions.unshift({ id: crypto.randomUUID(), type, amount: Math.round(amount * 100) / 100, note: String(body.note || "Demo transaction").slice(0, 100), createdAt: new Date().toISOString(), simulated: true });
  } else if (body.action === "addTrade") {
    const result = body.result === "Loss" ? "Loss" : "Win";
    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000000) return json({ error: "Enter a valid amount." }, 400);
    data.trades.unshift({ id: crypto.randomUUID(), asset: String(body.asset || "EUR/USD").slice(0, 20), result, amount: Math.round(amount * 100) / 100, createdAt: new Date().toISOString(), simulated: true });
  } else {
    return json({ error: "Unknown action" }, 400);
  }

  data.updatedAt = new Date().toISOString();
  await store.setJSON(KEY, data);
  return json(data);
};
