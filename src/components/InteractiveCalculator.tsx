"use client";
import { useState } from "react";

export function InteractiveCalculator({ type }: { type: string }) {
  const [guests, setGuests] = useState(6);
  const [perPerson, setPerPerson] = useState(10);
  const [sharedShop, setSharedShop] = useState(48);
  const [paying, setPaying] = useState(6);

  if (type !== "party-budget") return null;

  const partyTotal = guests * perPerson;
  const splitEach = paying > 0 ? sharedShop / paying : 0;

  const field = {
    display: "block",
    width: "100%",
    padding: "8px 10px",
    marginTop: "4px",
    border: "1px solid var(--line)",
  } as const;

  return (
    <section className="tool-box" id="calculator" aria-label="Party budget calculator">
      <div className="tool-head">
        <h2>Party Budget Calculator</h2>
        <button type="button" className="btn-secondary no-print" onClick={() => window.print()}>
          Print Result
        </button>
      </div>
      <div style={{ display: "grid", gap: "12px" }}>
        <label>
          Number of friends (including you):
          <input type="number" min={1} max={30} value={guests}
            onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))} style={field} />
        </label>
        <label>
          Budget per person ($):
          <input type="number" min={0} value={perPerson}
            onChange={(e) => setPerPerson(Math.max(0, Number(e.target.value) || 0))} style={field} />
        </label>
        <div className="facts-grid">
          <div className="fact-box">
            <span>Total party budget</span>
            <strong>${partyTotal.toFixed(2)}</strong>
          </div>
          <div className="fact-box">
            <span>Suggested food share (about 70%)</span>
            <strong>${(partyTotal * 0.7).toFixed(2)}</strong>
          </div>
          <div className="fact-box">
            <span>Drinks, decor and extras (about 30%)</span>
            <strong>${(partyTotal * 0.3).toFixed(2)}</strong>
          </div>
        </div>
        <label>
          Shared shopping total to split ($):
          <input type="number" min={0} value={sharedShop}
            onChange={(e) => setSharedShop(Math.max(0, Number(e.target.value) || 0))} style={field} />
        </label>
        <label>
          People splitting the shop:
          <input type="number" min={1} max={30} value={paying}
            onChange={(e) => setPaying(Math.max(1, Number(e.target.value) || 1))} style={field} />
        </label>
        <div className="facts-grid">
          <div className="fact-box">
            <span>Each person pays</span>
            <strong>${splitEach.toFixed(2)}</strong>
          </div>
        </div>
      </div>
      <p style={{ fontSize: "0.84rem", color: "var(--muted)", marginBottom: 0 }}>
        Simple planning arithmetic with your own numbers. The 70/30 split is a
        starting suggestion, not a price quote; adjust it to your shop and menu.
      </p>
    </section>
  );
}
