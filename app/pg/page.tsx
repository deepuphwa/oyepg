
type SearchParams = {
  locality?: string;
  type?: string;
};

export default async function PGSearch({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const locality = params.locality || "All Noida localities";
  const type = params.type || "Any PG";

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f8fafc",
      color: "#172033",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        background: "white",
        padding: "20px 5%",
        borderBottom: "1px solid #e5e7eb"
      }}>
        <a href="/" style={{
          fontSize: 28,
          fontWeight: 900,
          textDecoration: "none",
          color: "#172033"
        }}>
          Oye<span style={{color:"#f59e0b"}}>PG</span>
        </a>
      </header>

      <section style={{
        maxWidth: 1100,
        margin: "auto",
        padding: "45px 20px"
      }}>
        <a href="/" style={{color:"#b77908"}}>
          ← Back to homepage
        </a>

        <h1 style={{fontSize:32, marginTop:25}}>
          PG accommodation in {locality}
        </h1>

        <p style={{color:"#64748b", marginTop:12}}>
          Category: {type}
        </p>

        <div style={{
          background:"white",
          border:"1px solid #e5e7eb",
          borderRadius:12,
          padding:35,
          marginTop:35,
          textAlign:"center"
        }}>
          <div style={{fontSize:42}}>⌕</div>

          <h2 style={{margin:"15px 0"}}>
            We're building your PG directory!
          </h2>

          <p style={{
            color:"#64748b",
            lineHeight:1.7,
            maxWidth:500,
            margin:"auto"
          }}>
            No published properties are available in this search yet.
            Check back soon as we add verified PG listings in Noida.
          </p>

          <a href="/" style={{
            display:"inline-block",
            marginTop:25,
            background:"#f59e0b",
            color:"#172033",
            padding:"14px 22px",
            borderRadius:8,
            fontWeight:700,
            textDecoration:"none"
          }}>
            Explore other locations
          </a>
        </div>
      </section>
    </main>
  );
}
