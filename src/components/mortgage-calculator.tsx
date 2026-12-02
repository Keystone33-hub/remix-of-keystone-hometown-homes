import { useState } from "react";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const num = (v: string) => {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export function MortgageCalculator() {
  const [price, setPrice] = useState("");
  const [down, setDown] = useState("");
  const [mode, setMode] = useState<"dollar" | "percent">("dollar");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState(30);
  const [taxes, setTaxes] = useState("");
  const [ins, setIns] = useState("");
  const [hoa, setHoa] = useState("");

  const p = num(price);
  const downAmt = Math.min(Math.max(mode === "percent" ? (p * num(down)) / 100 : num(down), 0), p);
  const loan = Math.max(p - downAmt, 0);
  const r = num(rate) / 100 / 12;
  const n = term * 12;
  const pi = loan > 0 ? (r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n) : 0;
  const t = num(taxes) / 12;
  const i = num(ins) / 12;
  const h = num(hoa);
  const total = pi + t + i + h;
  const ready = p > 0 && rate !== "";

  function switchMode(next: "dollar" | "percent") {
    if (next === mode) return;
    // Convert the current value so the down payment stays the same.
    if (down !== "" && p > 0) {
      setDown(
        next === "percent"
          ? String(+((num(down) / p) * 100).toFixed(2))
          : String(Math.round((p * num(down)) / 100)),
      );
    }
    setMode(next);
  }

  const hint =
    p > 0 && down !== ""
      ? mode === "percent"
        ? `That's ${money.format(downAmt)} down.`
        : `That's ${((downAmt / p) * 100).toFixed(1).replace(/\.0$/, "")}% down.`
      : "Switch between dollars and percent anytime.";

  return (
    <form
      className="calc"
      id="mortgage-calc"
      onSubmit={(e) => e.preventDefault()}
      aria-describedby="mc-note"
    >
      <div className="form-card">
        <div className="form-grid">
          <div className="field full">
            <label htmlFor="mc-price">Home price</label>
            <div className="input-affix">
              <span className="affix pre" aria-hidden="true">
                $
              </span>
              <input
                className="has-pre"
                type="number"
                id="mc-price"
                inputMode="decimal"
                min="0"
                step="1000"
                placeholder="Enter home price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="field full">
            <div className="label-row">
              <label htmlFor="mc-down">Down payment</label>
              <div className="toggle" role="radiogroup" aria-label="Enter down payment in">
                <input
                  type="radio"
                  id="mc-mode-dollar"
                  name="down_mode"
                  checked={mode === "dollar"}
                  onChange={() => switchMode("dollar")}
                />
                <label htmlFor="mc-mode-dollar">$ Dollars</label>
                <input
                  type="radio"
                  id="mc-mode-percent"
                  name="down_mode"
                  checked={mode === "percent"}
                  onChange={() => switchMode("percent")}
                />
                <label htmlFor="mc-mode-percent">% Percent</label>
              </div>
            </div>
            <div className="input-affix">
              {mode === "dollar" && (
                <span className="affix pre" aria-hidden="true">
                  $
                </span>
              )}
              <input
                className={mode === "dollar" ? "has-pre" : "has-post"}
                type="number"
                id="mc-down"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="Enter down payment"
                aria-describedby="mc-down-hint"
                value={down}
                onChange={(e) => setDown(e.target.value)}
              />
              {mode === "percent" && (
                <span className="affix post" aria-hidden="true">
                  %
                </span>
              )}
            </div>
            <p className="hint" id="mc-down-hint" aria-live="polite">
              {hint}
            </p>
          </div>

          <div className="field">
            <label htmlFor="mc-rate">Interest rate</label>
            <div className="input-affix">
              <input
                className="has-post"
                type="number"
                id="mc-rate"
                inputMode="decimal"
                min="0"
                max="30"
                step="0.01"
                placeholder="Rate from your lender"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
              <span className="affix post" aria-hidden="true">
                %
              </span>
            </div>
          </div>

          <fieldset className="field">
            <legend>Loan term</legend>
            <div className="toggle">
              <input
                type="radio"
                id="mc-term-30"
                name="term"
                checked={term === 30}
                onChange={() => setTerm(30)}
              />
              <label htmlFor="mc-term-30">30 years</label>
              <input
                type="radio"
                id="mc-term-15"
                name="term"
                checked={term === 15}
                onChange={() => setTerm(15)}
              />
              <label htmlFor="mc-term-15">15 years</label>
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="mc-taxes">Yearly property taxes</label>
            <div className="input-affix">
              <span className="affix pre" aria-hidden="true">
                $
              </span>
              <input
                className="has-pre"
                type="number"
                id="mc-taxes"
                inputMode="decimal"
                min="0"
                step="100"
                placeholder="Per year"
                value={taxes}
                onChange={(e) => setTaxes(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="mc-insurance">Yearly homeowners insurance</label>
            <div className="input-affix">
              <span className="affix pre" aria-hidden="true">
                $
              </span>
              <input
                className="has-pre"
                type="number"
                id="mc-insurance"
                inputMode="decimal"
                min="0"
                step="50"
                placeholder="Per year"
                value={ins}
                onChange={(e) => setIns(e.target.value)}
              />
            </div>
          </div>

          <div className="field full">
            <label htmlFor="mc-hoa">Monthly HOA dues</label>
            <div className="input-affix">
              <span className="affix pre" aria-hidden="true">
                $
              </span>
              <input
                className="has-pre"
                type="number"
                id="mc-hoa"
                inputMode="decimal"
                min="0"
                step="10"
                placeholder="Per month (leave blank if none)"
                value={hoa}
                onChange={(e) => setHoa(e.target.value)}
              />
            </div>
          </div>
        </div>
        <p className="form-note">
          Tip: property taxes vary a lot by township and school district in Western PA. Ask us for
          the actual taxes on any home you're considering.
        </p>
      </div>

      <div className="calc-results">
        <div className="card on-navy" aria-live="polite">
          <div className="result-main">
            <div className="label">Estimated monthly payment</div>
            <div className="value">{ready ? money.format(total) : "—"}</div>
          </div>
          <ul className="result-rows">
            <li>
              <span>Loan amount</span>
              <span>{p > 0 ? money.format(loan) : "—"}</span>
            </li>
            <li>
              <span>Principal &amp; interest</span>
              <span>{ready ? money.format(pi) : "—"}</span>
            </li>
            <li>
              <span>Property taxes</span>
              <span>{money.format(t)}</span>
            </li>
            <li>
              <span>Homeowners insurance</span>
              <span>{money.format(i)}</span>
            </li>
            <li>
              <span>HOA dues</span>
              <span>{money.format(h)}</span>
            </li>
            <li className="em">
              <span>
                <strong>Full monthly payment</strong>
              </span>
              <span>{ready ? money.format(total) : "—"}</span>
            </li>
          </ul>
          <p className="disclaimer" id="mc-note">
            This is an estimate, not a loan offer. Your actual payment depends on your lender,
            credit, loan type and any mortgage insurance.
          </p>
          <a className="btn btn-primary" href="/buy#buy-form" style={{ width: "100%" }}>
            Talk to Stacey about buying
          </a>
        </div>
      </div>
    </form>
  );
}
