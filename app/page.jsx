"use client";
import { useState } from "react";

export default function ResinPricingEngine() {
  const [hasFrame, setHasFrame]   = useState(null);
  const [shape, setShape]         = useState("rectangle");
  const [length, setLength]       = useState("");
  const [breadth, setBreadth]     = useState("");
  const [thickness, setThickness] = useState("");
  const [result, setResult]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [errors, setErrors]       = useState({});

  const isRound = shape === "round";

  function validate() {
    const e = {};
    if (hasFrame === null) e.frame = "Please select an option";
    if (!length || isNaN(length) || +length <= 0)
      e.length = isRound ? "Enter a valid diameter" : "Enter a valid length";
    if (!isRound && (!breadth || isNaN(breadth) || +breadth <= 0))
      e.breadth = "Enter a valid breadth";
    if (!thickness || isNaN(thickness) || +thickness <= 0)
      e.thickness = "Enter a valid thickness";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleGenerate() {
    if (!validate()) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hasFrame,
          shape,
          length:    parseFloat(length),
          breadth:   parseFloat(breadth || length),
          thickness: parseFloat(thickness),
        }),
      });
      const data = await res.json();
      if (data.totalCost !== undefined) {
        setResult(data.totalCost);
      } else {
        setErrors({ api: data.error || "Something went wrong" });
      }
    } catch {
      setErrors({ api: "Network error — please try again" });
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setHasFrame(null); setShape("rectangle");
    setLength(""); setBreadth(""); setThickness("");
    setResult(null); setErrors({});
  }

  const inputStyle = (field) => ({
    width: "100%", background: "#fdf6ec",
    border: `1.5px solid ${errors[field] ? "#e05050" : "#d4b896"}`,
    borderRadius: 8, padding: "8px 10px",
    fontSize: ".85rem", fontFamily: "'DM Mono', monospace",
    outline: "none", color: "#5c3d1e",
  });

  return (
    <div style={{
      fontFamily: "Georgia, serif", minHeight: "100vh",
      background: "linear-gradient(135deg,#fdf0dc 0%,#f5e0c0 50%,#ede0d4 100%)",
      padding: "2rem 1rem", display: "flex", justifyContent: "center", alignItems: "flex-start",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        .pf   { font-family: 'Playfair Display', Georgia, serif; }
        .mono { font-family: 'DM Mono', monospace; }
        .card {
          background: rgba(255,251,245,0.93); border: 1px solid #e2c99a;
          border-radius: 16px;
          box-shadow: 0 8px 40px rgba(160,100,30,.12), 0 2px 8px rgba(0,0,0,.06);
        }
        .tog {
          flex: 1; padding: 10px 0; border-radius: 8px; border: 1.5px solid #d4b896;
          background: transparent; cursor: pointer; font-size: .84rem;
          transition: all .2s; color: #7a5c38; font-family: 'DM Mono', monospace;
        }
        .tog.on { background: #c4944a; border-color: #c4944a; color: #fff; box-shadow: 0 2px 8px rgba(196,148,74,.35); }
        .tog:hover:not(.on) { background: #f5e9d8; }
        .shp {
          flex: 1; padding: 12px 6px; border-radius: 10px;
          border: 1.5px solid #d4b896; background: transparent;
          cursor: pointer; transition: all .2s; text-align: center; color: #7a5c38;
        }
        .shp.on {
          background: linear-gradient(135deg,#c4944a,#a8763a);
          border-color: #a8763a; color: #fff; box-shadow: 0 3px 10px rgba(196,148,74,.4);
        }
        .shp:hover:not(.on) { background: #f5e9d8; }
        .gbtn {
          width: 100%; padding: 14px; border-radius: 12px; border: none;
          background: linear-gradient(135deg,#c4944a 0%,#9e6e2e 100%);
          color: #fff; font-size: 1rem; cursor: pointer;
          font-family: 'Playfair Display', serif; font-weight: 700;
          letter-spacing: .04em; transition: all .25s;
          box-shadow: 0 4px 16px rgba(160,100,30,.3);
        }
        .gbtn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(160,100,30,.4); }
        .gbtn:disabled { opacity: .6; cursor: not-allowed; transform: none; }
        .spin {
          width: 22px; height: 22px; border-radius: 50%;
          border: 3px solid #e2c99a; border-top-color: #c4944a;
          animation: sp .7s linear infinite; display: inline-block;
        }
        @keyframes sp { to { transform: rotate(360deg); } }
        .lbl  { font-size: .78rem; text-transform: uppercase; letter-spacing: .08em; color: #9a7a54; margin-bottom: 6px; }
        .err  { font-size: .72rem; color: #e05050; margin-top: 4px; font-family: 'DM Mono', monospace; }
        .hdiv { border: none; border-top: 1px solid #e2c99a; margin: 20px 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div className="card" style={{ width: "100%", maxWidth: 480, padding: "2rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "1.6rem" }}>
          <div style={{ fontSize: "2rem", marginBottom: 4 }}>🪵</div>
          <h1 className="pf" style={{ fontSize: "1.55rem", color: "#5c3d1e", margin: 0, fontWeight: 700 }}>
            Resin Frame Pricer
          </h1>
          <p className="mono" style={{ fontSize: ".72rem", color: "#9a7a54", marginTop: 4, letterSpacing: ".1em" }}>
            CUSTOM CRAFT COST CALCULATOR
          </p>
        </div>

        {/* 1. Wooden Frame */}
        <div style={{ marginBottom: "1.2rem" }}>
          <div className="lbl">1. Wooden Frame Included?</div>
          <div style={{ display: "flex", gap: 8 }}>
            {[["Yes", true], ["No", false]].map(([lbl, val]) => (
              <button key={lbl} className={`tog ${hasFrame === val ? "on" : ""}`}
                onClick={() => { setHasFrame(val); setErrors((e) => ({ ...e, frame: undefined })); }}>
                {lbl}
              </button>
            ))}
          </div>
          {errors.frame && <div className="err">⚠ {errors.frame}</div>}
        </div>

        {/* 2. Shape */}
        <div style={{ marginBottom: "1.2rem" }}>
          <div className="lbl">2. Shape of Frame</div>
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { id: "round",     icon: "⬤", label: "Round" },
              { id: "rectangle", icon: "▬", label: "Rectangle" },
              { id: "square",    icon: "■", label: "Square" },
            ].map(({ id, icon, label }) => (
              <button key={id} className={`shp ${shape === id ? "on" : ""}`}
                onClick={() => { setShape(id); setBreadth(""); setErrors({}); }}>
                <div style={{ fontSize: "1.2rem" }}>{icon}</div>
                <div className="mono" style={{ fontSize: ".72rem", marginTop: 3 }}>{label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Dimensions */}
        <div style={{ marginBottom: "1.2rem" }}>
          <div className="lbl">3. Dimensions (inches · thickness in mm)</div>
          <div style={{ display: "grid", gridTemplateColumns: isRound ? "1fr 1fr" : "1fr 1fr 1fr", gap: 10 }}>

            <div>
              <div className="mono" style={{ fontSize: ".68rem", color: "#9a7a54", marginBottom: 4 }}>
                {isRound ? "Diameter (in)" : "Length (in)"}
              </div>
              <input type="number" min="0" placeholder="0" value={length}
                onChange={(e) => { setLength(e.target.value); setErrors((er) => ({ ...er, length: undefined })); }}
                style={inputStyle("length")}
              />
              {errors.length && <div className="err">⚠ {errors.length}</div>}
            </div>

            {!isRound && (
              <div>
                <div className="mono" style={{ fontSize: ".68rem", color: "#9a7a54", marginBottom: 4 }}>Breadth (in)</div>
                <input type="number" min="0" placeholder="0" value={breadth}
                  onChange={(e) => { setBreadth(e.target.value); setErrors((er) => ({ ...er, breadth: undefined })); }}
                  style={inputStyle("breadth")}
                />
                {errors.breadth && <div className="err">⚠ {errors.breadth}</div>}
              </div>
            )}

            <div>
              <div className="mono" style={{ fontSize: ".68rem", color: "#9a7a54", marginBottom: 4 }}>Thickness (mm)</div>
              <input type="number" min="0" placeholder="0" value={thickness}
                onChange={(e) => { setThickness(e.target.value); setErrors((er) => ({ ...er, thickness: undefined })); }}
                style={inputStyle("thickness")}
              />
              {errors.thickness && <div className="err">⚠ {errors.thickness}</div>}
            </div>
          </div>
        </div>

        <hr className="hdiv" />

        {/* Generate */}
        <button className="gbtn" onClick={handleGenerate} disabled={loading}>
          {loading
            ? <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <span className="spin" /> Calculating…
              </span>
            : "✦ Generate Price"}
        </button>

        {errors.api && (
          <div className="err" style={{ textAlign: "center", marginTop: 8 }}>⚠ {errors.api}</div>
        )}

        {result !== null && !loading && (
          <button onClick={reset} className="mono"
            style={{ width: "100%", marginTop: 8, padding: "8px", background: "transparent",
              border: "1px dashed #d4b896", borderRadius: 8, color: "#9a7a54",
              fontSize: ".75rem", cursor: "pointer", letterSpacing: ".06em" }}>
            ↺ Reset
          </button>
        )}

        {/* Result */}
        {result !== null && (
          <div style={{
            marginTop: "1.4rem", padding: "1.2rem", borderRadius: 12,
            background: "linear-gradient(135deg,#fdf0dc,#f5e5c8)",
            border: "1.5px solid #e2c99a", display: "flex",
            justifyContent: "space-between", alignItems: "center",
            animation: "fadeUp .4s ease forwards",
          }}>
            <div className="pf" style={{ fontSize: "1rem", color: "#5c3d1e", fontWeight: 700 }}>
              Product Cost
            </div>
            <div className="pf" style={{ fontSize: "1.5rem", color: "#c4944a", fontWeight: 700 }}>
              ₹{result.toFixed(2)}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
