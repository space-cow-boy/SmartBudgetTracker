const buckets = [
  { name: "Growth", percent: 25, amount: "₹12,500", color: "growth" },
  { name: "Stability", percent: 15, amount: "₹7,500", color: "stability" },
  { name: "Essentials", percent: 50, amount: "₹25,000", color: "essentials" },
  { name: "Rewards", percent: 10, amount: "₹5,000", color: "rewards" },
];

export default function LandingPage() {
  return <main className="landing" id="top">
    <header className="landing-nav">
      <a className="landing-brand" href="#top" aria-label="SmartBudget home"><span className="landing-mark">S</span> smartbudget</a>
      <nav aria-label="Main navigation"><a href="#how-it-works">How it works</a><a href="#principles">Why SmartBudget</a></nav>
      <a className="nav-cta" href="/dashboard">Open your budget <span>↗</span></a>
    </header>

    <section className="landing-hero">
      <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
      <div className="hero-content">
        <div className="hero-badge"><i/> YOUR MONEY, WITH A PLAN</div>
        <h1>Spend with intention.<br/><em>Save for your future.</em></h1>
        <p>Turn every payday into a plan that makes space for essentials, stability, growth, and a little joy.</p>
        <div className="hero-buttons"><a className="primary-cta" href="/dashboard">Start budgeting <span>↗</span></a><a className="text-cta" href="#how-it-works">See how it works <span>↓</span></a></div>
        <div className="hero-proof"><span className="proof-icon">⌂</span><span><b>Runs on your machine</b><small>No cloud account or subscription needed</small></span><span className="proof-divider"/><span className="privacy-dot"/> Local-first by design</div>
      </div>

      <div className="orbit-stage" aria-label="Illustration of a monthly budget divided into four buckets">
        <div className="floating-note note-left"><span className="note-spark">✳</span><span><b>Every rupee<br/>has a purpose.</b><small>YOUR PLAN, YOUR PACE</small></span></div>
        <div className="budget-preview">
          <div className="preview-heading"><span><i/> MONTHLY PLAN</span><span className="preview-more">···</span></div>
          <div className="preview-income"><span>Take-home income</span><b>₹50,000</b><small>Payday split · 4 buckets</small></div>
          <div className="preview-buckets">{buckets.map((bucket, index) => <div className={`preview-bucket bucket-in-${index + 1}`} key={bucket.name}><div className="preview-bucket-label"><span className={`bucket-swatch ${bucket.color}`}/><b>{bucket.name}</b><small>{bucket.percent}%</small><strong>{bucket.amount}</strong></div><div className="preview-bar"><i className={bucket.color} style={{ "--bar-width": `${bucket.percent * 2}%` } as React.CSSProperties}/></div></div>)}</div>
          <div className="preview-bottom"><span><i/> PLAN ON TRACK</span><b>Make it yours <span>↗</span></b></div>
        </div>
        <div className="floating-note note-right"><span className="note-arrow">↗</span><span><b>Steady steps.<br/>Real progress.</b><small>BUILT AROUND YOU</small></span></div>
        <span className="stage-star star-a">✳</span><span className="stage-star star-b">✳</span><span className="stage-ring"/>
      </div>
      <div className="hero-bottom-label"><span>01 — A BETTER KIND OF BUDGET</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="landing-intro" id="how-it-works">
      <div className="intro-kicker"><span>THE IDEA</span><i/></div>
      <h2>A budget should help you<br/>live better <em>today.</em></h2>
      <p>SmartBudget gives your income a simple structure. Log what comes in and goes out, and see where you stand as life changes.</p>
      <div className="intro-stats"><div><b>25<span>%</span></b><small>Growth</small></div><i/><div><b>15<span>%</span></b><small>Stability</small></div><i/><div><b>50<span>%</span></b><small>Essentials</small></div><i/><div><b>10<span>%</span></b><small>Rewards</small></div></div>
    </section>

    <section className="feature-section" id="principles">
      <div className="feature-heading"><div><p>LESS GUESSING, MORE CLARITY</p><h2>Small habits.<br/><em>More breathing room.</em></h2></div><span>Thoughtful tools for your everyday money decisions.</span></div>
      <div className="feature-grid">
        <article className="feature-card feature-tall"><div className="feature-number">01 / PLAN</div><div className="mini-allocation"><div><b>Monthly split</b><span>Starting plan</span></div><div className="mini-stack"><i/><i/><i/><i/></div><div className="mini-legend"><span><i/>Growth</span><span><i/>Stability</span><span><i/>Essentials</span><span><i/>Rewards</span></div></div><h3>A split that<br/>starts somewhere.</h3><p>Start with a simple baseline that gives every part of your income a place.</p></article>
        <article className="feature-card"><div className="feature-number">02 / TRACK</div><div className="receipt-visual"><span>THIS MONTH</span><b>₹ 2,430</b><small>Essentials · Groceries</small><i/></div><h3>Know where it goes.</h3><p>Log income and expenses, then see your bucket totals move.</p></article>
        <article className="feature-card"><div className="feature-number">03 / OWN</div><div className="local-visual"><span className="local-house">⌂</span><div><b>Your device</b><i/><b>Your database</b></div><span className="local-check">✓</span></div><h3>Your budget stays yours.</h3><p>Run the app locally with a PostgreSQL database on your machine.</p></article>
      </div>
    </section>

    <section className="landing-cta"><span className="cta-spark">✳</span><p>A CLEARER NEXT STEP</p><h2>Make a plan<br/>that feels like <em>yours.</em></h2><a className="primary-cta" href="/dashboard">Open SmartBudget <span>↗</span></a><small>Local-first · Free to run on your machine · AWS optional</small></section>

    <footer className="landing-footer"><a className="landing-brand" href="#top"><span className="landing-mark">S</span> smartbudget</a><span>Build a life you can afford to enjoy.</span><div><a href="#how-it-works">How it works</a><a href="/dashboard">Budget dashboard ↗</a></div><small>© 2026 SmartBudget · Made for clearer money choices</small></footer>
  </main>;
}
