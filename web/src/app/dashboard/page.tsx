"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";

type BucketKey = "GROWTH" | "STABILITY" | "ESSENTIALS" | "REWARDS";
type Entry = { id: string; description: string; category: string; bucket: string; kind: "INCOME" | "EXPENSE"; amountMinor: string; occurredOn: string };
type Bucket = { key: BucketKey; label: string; percent: number; targetMinor: string; spentMinor: string };
type BudgetData = { walletId: string; incomeMinor: string; buckets: Bucket[]; transactions: Entry[] };

const colors: Record<BucketKey, string> = { GROWTH: "#719576", STABILITY: "#a6bf75", ESSENTIALS: "#d4a66c", REWARDS: "#b38eac" };
const money = (minor: string | number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(minor) / 100);
const today = () => new Date().toLocaleDateString("en-CA");

export default function Home() {
  const [data, setData] = useState<BudgetData | null>(null);
  const [kind, setKind] = useState<"EXPENSE" | "INCOME">("EXPENSE");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [bucket, setBucket] = useState<BucketKey>("ESSENTIALS");
  const [date, setDate] = useState(today());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/transactions", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load budget.");
      setData(result);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not load budget.");
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const totals = useMemo(() => {
    const income = Number(data?.incomeMinor ?? 0);
    const expenses = data?.transactions.filter((entry) => entry.kind === "EXPENSE").reduce((sum, entry) => sum + Number(entry.amountMinor), 0) ?? 0;
    return { income, expenses, remaining: income - expenses };
  }, [data]);

  async function addEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, amount, category, description, bucket, occurredOn: date }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save entry.");
      setAmount(""); setCategory(""); setDescription("");
      setMessage(kind === "INCOME" ? "Income added. Your bucket targets are updated." : "Expense added.");
      await refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save entry.");
    } finally { setBusy(false); }
  }

  async function removeEntry(id: string) {
    const response = await fetch(`/api/transactions/${id}`, { method: "DELETE" });
    if (!response.ok) { setMessage("Could not remove that entry."); return; }
    await refresh();
  }

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-mark">S</span> smartbudget</a>
      <div className="local-pill"><span /> LOCAL WORKSPACE</div>
    </header>

    <section className="welcome" id="top">
      <div><p className="eyebrow">YOUR MONEY, MADE CLEAR</p><h1>Good plans start<br /><em>with today.</em></h1><p className="welcome-copy">Log what comes in and goes out. Your 25 / 15 / 50 / 10 plan updates as you go.</p></div>
      <div className="month-card"><span>THIS MONTH’S INCOME</span><strong>{money(totals.income)}</strong><small>Available after logged expenses</small><b>{money(totals.remaining)}</b></div>
    </section>

    <section className="workspace-grid">
      <section className="panel entry-panel">
        <div className="panel-heading"><div><p className="eyebrow">KEEP YOUR PLAN CURRENT</p><h2>Add an entry</h2></div><span className="panel-icon">＋</span></div>
        <div className="kind-tabs" role="tablist" aria-label="Entry type">
          <button className={kind === "EXPENSE" ? "selected" : ""} onClick={() => setKind("EXPENSE")} type="button">Expense</button>
          <button className={kind === "INCOME" ? "selected" : ""} onClick={() => setKind("INCOME")} type="button">Income</button>
        </div>
        <form onSubmit={addEntry} className="entry-form">
          <label>Amount <div className="amount-input"><span>₹</span><input required type="number" min="0.01" step="0.01" placeholder="0.00" value={amount} onChange={(event) => setAmount(event.target.value)} /></div></label>
          <label>{kind === "INCOME" ? "Income source" : "Category"}<input required maxLength={48} placeholder={kind === "INCOME" ? "e.g. Salary" : "e.g. Groceries"} value={category} onChange={(event) => setCategory(event.target.value)} /></label>
          {kind === "EXPENSE" && <label>Budget bucket<select value={bucket} onChange={(event) => setBucket(event.target.value as BucketKey)}>{data?.buckets.map((item) => <option value={item.key} key={item.key}>{item.label} · {item.percent}%</option>) ?? <option value="ESSENTIALS">Essentials · 50%</option>}</select></label>}
          <label>Date<input required type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
          <label className="full-field">Note <input maxLength={120} placeholder="Optional details" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
          <button className="save-button" disabled={busy}>{busy ? "Saving…" : `Add ${kind === "INCOME" ? "income" : "expense"}`} <span>↗</span></button>
          {message && <p className="form-message" role="status">{message}</p>}
        </form>
      </section>

      <section className="panel plan-panel">
        <div className="panel-heading"><div><p className="eyebrow">A SIMPLE STARTING POINT</p><h2>Your monthly plan</h2></div><span className="plan-total">{money(totals.income)} income</span></div>
        <p className="panel-caption">Suggested targets based on your income. Log expenses to see what remains in each bucket.</p>
        <div className="bucket-list">{data?.buckets.map((item) => {
          const target = Number(item.targetMinor); const spent = Number(item.spentMinor); const progress = target > 0 ? Math.min(100, spent / target * 100) : 0;
          return <div className="bucket-row" key={item.key}><div className="bucket-label"><span className="bucket-dot" style={{ background: colors[item.key] }} /> <b>{item.label}</b><small>{item.percent}%</small><strong>{money(item.targetMinor)}</strong></div><div className="bucket-track"><span style={{ width: `${progress}%`, background: colors[item.key] }} /></div><div className="bucket-spend">{money(item.spentMinor)} spent <span>{target ? `${Math.max(0, Math.round(100 - progress))}% left` : "Add income to set target"}</span></div></div>;
        }) ?? <p className="panel-caption">Loading your plan…</p>}</div>
        <div className="plan-footnote">Targets are planning guidance, not financial advice. Change the split in a later settings step.</div>
      </section>
    </section>

    <section className="panel activity-panel">
      <div className="panel-heading activity-heading"><div><p className="eyebrow">YOUR LATEST MOVES</p><h2>Recent activity</h2></div><span className="entry-count">{data?.transactions.length ?? 0} entries this month</span></div>
      {!data?.transactions.length ? <div className="empty-state"><span>↳</span><b>Your month starts here.</b><p>Add income or an expense to see your activity and bucket totals.</p></div> : <div className="transaction-list">{data.transactions.map((entry) => <article className="transaction" key={entry.id}><div className={`transaction-icon ${entry.kind.toLowerCase()}`}>{entry.kind === "INCOME" ? "↙" : "↗"}</div><div className="transaction-main"><b>{entry.description}</b><span>{entry.category}{entry.kind === "EXPENSE" && entry.bucket !== "OTHER" ? ` · ${entry.bucket[0] + entry.bucket.slice(1).toLowerCase()}` : " · Income"}</span></div><time>{new Date(`${entry.occurredOn}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</time><strong className={entry.kind === "INCOME" ? "positive" : ""}>{entry.kind === "INCOME" ? "+" : "−"}{money(entry.amountMinor)}</strong><button className="delete-button" type="button" aria-label={`Delete ${entry.description}`} onClick={() => void removeEntry(entry.id)}>×</button></article>)}</div>}
    </section>
    <footer className="app-footer"><span>smartbudget · local-first</span><span>Data is stored in your local PostgreSQL container.</span></footer>
  </main>;
}
