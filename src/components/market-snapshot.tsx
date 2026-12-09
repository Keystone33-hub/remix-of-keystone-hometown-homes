import { MARKET_DATA } from "@/data/market-data";

export function hasMarketFigures() {
  return MARKET_DATA.counties.some((county) => [county.medianPrice, county.homesSold, county.daysOnMarket].some((value) => value.trim()));
}

export function MarketNotice({ contactHref = "#contact" }: { contactHref?: string }) {
  return <p className="lead">Monthly market figures are coming soon. For a free local market update, call or text Stacey at <a href="tel:+14124800393">412-480-0393</a>. <a href={contactHref}>Request a local market update</a>.</p>;
}

function Metric({ label, value }: { label: string; value: string }) {
  const v = value.trim();
  return (
    <li>
      <span className="metric-label">{label}</span>
      {v ? (
        <span className="metric-value">{v}</span>
      ) : (
        <span className="metric-value soon">Coming soon</span>
      )}
    </li>
  );
}

export function CountyGrid() {
  if (!hasMarketFigures()) return <MarketNotice contactHref="#snapshot-form" />;
  const month = MARKET_DATA.month.trim();
  return (
    <div className="grid grid-4">
      {MARKET_DATA.counties.map((c) => (
        <article key={c.name} className="card card-accent county-card">
          <h3>
            {c.name} County {month && <small>{month}</small>}
          </h3>
          <ul className="metric-list">
            <Metric label="Median sale price" value={c.medianPrice} />
            <Metric label="Homes sold" value={c.homesSold} />
            <Metric label="Avg. days on market" value={c.daysOnMarket} />
          </ul>
          <a className="county-link" href={`/${c.name.toLowerCase()}-county`}>
            {c.name} County guide &rarr;
          </a>
        </article>
      ))}
    </div>
  );
}

/** The three monthly figures for one county, used on the county guide pages. */
export function CountyMetrics({ county }: { county: string }) {
  if (!hasMarketFigures()) return <MarketNotice />;
  const c = MARKET_DATA.counties.find((x) => x.name === county);
  return (
    <ul className="metric-list">
      <Metric label="Median sale price" value={c?.medianPrice ?? ""} />
      <Metric label="Homes sold" value={c?.homesSold ?? ""} />
      <Metric label="Avg. days on market" value={c?.daysOnMarket ?? ""} />
    </ul>
  );
}

function Cell({ value }: { value: string }) {
  const v = value.trim();
  return <td>{v ? v : <span className="soon">Coming soon</span>}</td>;
}

/** One table row per county, used on the Communities page. */
export function CountyTableRows() {
  return (
    <>
      {MARKET_DATA.counties.map((c) => (
        <tr key={c.name}>
          <th scope="row">{c.name} County</th>
          <Cell value={c.medianPrice} />
          <Cell value={c.homesSold} />
          <Cell value={c.daysOnMarket} />
          <td>
            <a href={`/${c.name.toLowerCase()}-county`}>Explore &rarr;</a>
          </td>
        </tr>
      ))}
    </>
  );
}

export function CountyTableMonth() {
  const month = MARKET_DATA.month.trim();
  return month ? <>Figures for {month}.</> : null;
}

export function LastUpdated() {
  return <>{MARKET_DATA.lastUpdated.trim() || "Coming soon"}</>;
}
