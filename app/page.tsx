
"use client";

import { useState } from "react";

const localities = [
  "Sector 62",
  "Sector 63",
  "Sector 18",
  "Sector 15",
  "Sector 137",
  "Sector 16",
  "Sector 58",
  "Sector 59",
  "Sector 65",
  "Greater Noida West",
];

export default function Home() {
  const [locality, setLocality] = useState("");
  const [gender, setGender] = useState("Any PG");

  function searchPG() {
    const params = new URLSearchParams();
    if (locality) params.set("locality", locality);
    if (gender !== "Any PG") params.set("type", gender);
    window.location.href = `/pg?${params.toString()}`;
  }

  return (
    <main>
      <header className="navbar">
        <div className="container nav-inner">
          <a className="logo" href="/">Oye<span>PG</span></a>
          <nav>
            <a href="#locations">Explore PGs</a>
            <a href="#how">How it works</a>
            <a className="list-link" href="mailto:hello@oyepg.com?subject=List%20my%20PG">
              List Your PG – FREE
            </a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-content">
          <div className="eyebrow">YOUR NEXT HOME STARTS HERE</div>
          <h1>Find Your Perfect PG.<br />
            <span>No Brokerage. No Listing Fees.</span>
          </h1>
          <p>
            Discover comfortable PG accommodation in Noida.
            Compare options and connect directly with owners.
          </p>

          <div className="search-box">
            <div className="field">
              <label>LOCATION</label>
              <select value={locality}
                onChange={(e) => setLocality(e.target.value)}>
                <option value="">All Noida localities</option>
                {localities.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>PG TYPE</label>
              <select value={gender}
                onChange={(e) => setGender(e.target.value)}>
                <option>Any PG</option>
                <option>Boys PG</option>
                <option>Girls PG</option>
                <option>Co-living PG</option>
              </select>
            </div>
            <button className="search-button" onClick={searchPG}>
              Search PGs →
            </button>
          </div>

          <div className="trust-line">
            <span>✓ Free to search</span>
            <span>✓ Direct owner contact</span>
            <span>✓ Zero brokerage</span>
          </div>
        </div>
      </section>

      <section className="section container" id="locations">
        <div className="section-heading">
          <div>
            <div className="eyebrow">EXPLORE NOIDA</div>
            <h2>Popular localities</h2>
            <p>Start exploring PG accommodation near you.</p>
          </div>
        </div>

        <div className="location-grid">
          {localities.map((area) => (
            <button key={area} className="location-card"
              onClick={() => {
                setLocality(area);
                window.location.href =
                  `/pg?${new URLSearchParams({ locality: area })}`;
              }}>
              <span className="location-icon">⌖</span>
              <span>{area}</span>
              <span className="arrow">→</span>
            </button>
          ))}
        </div>
      </section>

      <section className="owner-section" id="owner">
        <div className="container owner-inner">
          <div>
            <div className="eyebrow">FOR PG OWNERS</div>
            <h2>Have a PG property?</h2>
            <p>Reach people looking for accommodation. List your property for free.</p>
          </div>
          <a className="owner-button"
            href="mailto:hello@oyepg.com?subject=List%20my%20PG">
            List Your PG – FREE →
          </a>
        </div>
      </section>

      <section className="section container" id="how">
        <div className="eyebrow">SIMPLE & TRANSPARENT</div>
        <h2>How OyePG works</h2>
        <div className="steps">
          <div><strong>01</strong><h3>Search</h3>
            <p>Choose your preferred locality and PG type.</p></div>
          <div><strong>02</strong><h3>Compare</h3>
            <p>Explore property details, facilities and rent.</p></div>
          <div><strong>03</strong><h3>Connect</h3>
            <p>Contact the property owner directly.</p></div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <a className="logo" href="/">Oye<span>PG</span></a>
          <p>Your Space. Your Choice. Zero Brokerage.</p>
          <small>© {new Date().getFullYear()} OyePG. All rights reserved.</small>
        </div>
      </footer>

      <style jsx>{`
        .navbar { background: white; border-bottom: 1px solid #e8edf3; }
        .nav-inner { min-height: 76px; display:flex; align-items:center; justify-content:space-between; gap:20px; }
        .logo { font-size:30px; font-weight:900; letter-spacing:-1.5px; }
        .logo span { color:var(--primary); }
        nav { display:flex; align-items:center; gap:28px; font-size:14px; font-weight:600; }
        .list-link { background:var(--dark); color:white; padding:13px 18px; border-radius:8px; }
        .hero { background:linear-gradient(135deg,#fff7e8,#fff 65%,#fff3dc); padding:90px 0 76px; }
        .hero-content { text-align:center; }
        .eyebrow { color:#b77908; font-size:11px; font-weight:800; letter-spacing:2px; margin-bottom:16px; }
        h1 { font-size:clamp(36px,5.5vw,62px); line-height:1.12; letter-spacing:-2px; margin-bottom:20px; }
        h1 span { color:#d88900; }
        .hero-content > p { color:var(--muted); font-size:17px; line-height:1.7; max-width:620px; margin:0 auto 34px; }
        .search-box { background:white; padding:12px; border-radius:14px; box-shadow:0 12px 40px #17203312; max-width:850px; margin:auto; display:flex; align-items:end; gap:12px; text-align:left; }
        .field { flex:1; padding:5px 12px; min-width:0; }
        .field label { display:block; color:#8490a0; font-size:10px; font-weight:800; letter-spacing:1px; margin-bottom:9px; }
        .field select { width:100%; border:0; outline:0; background:white; color:var(--dark); font-size:14px; font-weight:600; }
        .search-button,.owner-button { border:0; border-radius:9px; background:var(--primary); color:#172033; padding:17px 23px; font-weight:800; white-space:nowrap; }
        .trust-line { display:flex; justify-content:center; gap:25px; margin-top:25px; color:#64748b; font-size:12px; flex-wrap:wrap; }
        .section { padding-top:75px; padding-bottom:75px; }
        h2 { font-size:32px; letter-spacing:-1px; margin-bottom:12px; }
        .section-heading p { color:var(--muted); margin-bottom:28px; }
        .location-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:13px; margin-top:28px; }
        .location-card { display:flex; align-items:center; gap:10px; padding:18px 12px; border:1px solid #e7ebf0; background:white; border-radius:10px; text-align:left; color:var(--dark); font-weight:700; font-size:13px; }
        .location-icon { color:#d88900; font-size:21px; }
        .arrow { margin-left:auto; color:#9aa4b2; }
        .location-card:hover { border-color:var(--primary); }
        .owner-section { background:#172033; color:white; padding:55px 0; }
        .owner-inner { display:flex; justify-content:space-between; align-items:center; gap:25px; }
        .owner-inner .eyebrow { color:#fbbf24; }
        .owner-inner p { color:#cbd5e1; margin-top:10px; }
        .owner-button { display:inline-block; }
        .steps { display:grid; grid-template-columns:repeat(3,1fr); gap:35px; margin-top:32px; }
        .steps strong { color:#d88900; font-size:24px; }
        .steps h3 { margin:13px 0 8px; }
        .steps p { color:var(--muted); line-height:1.6; }
        footer { background:white; border-top:1px solid #e8edf3; padding:35px 0; }
        .footer-inner { display:flex; justify-content:space-between; align-items:center; gap:15px; flex-wrap:wrap; }
        .footer-inner p,.footer-inner small { color:var(--muted); font-size:12px; }
        @media(max-width:800px) {
          nav { gap:12px; font-size:12px; }
          .location-grid { grid-template-columns:repeat(2,1fr); }
        }
        @media(max-width:600px) {
          .nav-inner { padding:14px 0; align-items:flex-start; flex-direction:column; }
          nav { width:100%; flex-wrap:wrap; }
          .hero { padding:60px 0; }
          .search-box { flex-direction:column; align-items:stretch; }
          .field { padding:12px; }
          .search-button { width:100%; }
          .owner-inner { align-items:flex-start; flex-direction:column; }
          .steps { grid-template-columns:1fr; gap:24px; }
          .footer-inner { flex-direction:column; align-items:flex-start; }
        }
      `}</style>
    </main>
  );
}
