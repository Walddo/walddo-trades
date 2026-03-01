import { useState } from "react";

const bullishSteps = [
  { id: "db", label: "Daily bias established" },
  { id: "c2", label: "C2 bullish sweep candle prints" },
  { id: "poi", label: "Identify 1h POI - FVGs or Previous Highs and Lows" },
  { id: "ltf", label: "Confirm CISD on 5m" },
  { id: "cob", label: "Wait for continuation order block with sweep" },
  { id: "entry", label: "Entry on retracement of continuation order block" },
];

const bearishSteps = [
  { id: "db", label: "Daily bias established" },
  { id: "c2", label: "C2 bearish sweep candle prints" },
  { id: "poi", label: "Identify 1h POI - FVGs or Previous Highs and Lows" },
  { id: "ltf", label: "Confirm CISD on 5m" },
  { id: "cob", label: "Wait for continuation order block with sweep" },
  { id: "entry", label: "Entry on retracement of continuation order block" },
];

const initChecked = (steps) =>
  Object.fromEntries(steps.map((s) => [s.id, false]));

const BULL = "#089981";
const BEAR = "#f23645";

function Checklist({ steps, checked, onToggle, isBull }) {
  const accent = isBull ? BULL : BEAR;
  const done = steps.filter((s) => checked[s.id]).length;
  const allDone = done === steps.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {steps.map((step, i) => {
        const active = checked[step.id];
        return (
          <button
            key={step.id}
            onClick={() => onToggle(step.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              width: "100%",
              textAlign: "left",
              padding: "12px 16px",
              borderRadius: 8,
              border: `1px solid ${active ? accent : "rgba(255,255,255,0.08)"}`,
              background: active ? `${accent}22` : "rgba(255,255,255,0.04)",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            <div
              style={{
                flexShrink: 0,
                width: 26,
                height: 26,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
                background: active ? accent : "rgba(255,255,255,0.1)",
                color: active ? "#fff" : "rgba(255,255,255,0.4)",
              }}
            >
              {active ? "✓" : i + 1}
            </div>
            <span
              style={{
                fontSize: 13,
                color: active ? "#fff" : "rgba(255,255,255,0.55)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {step.label}
            </span>
          </button>
        );
      })}

      <div
        style={{
          marginTop: 8,
          padding: "12px 16px",
          borderRadius: 8,
          textAlign: "center",
          fontWeight: 700,
          fontSize: 13,
          border: `1px solid ${allDone ? accent : "rgba(255,255,255,0.08)"}`,
          background: allDone ? `${accent}33` : "rgba(255,255,255,0.04)",
          color: allDone ? accent : "rgba(255,255,255,0.25)",
          fontFamily: "Inter, sans-serif",
          letterSpacing: "0.04em",
        }}
      >
        {allDone
          ? "✅ GO — ALL CONDITIONS MET"
          : `${done} / ${steps.length} conditions met — NO TRADE`}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("bull");
  const [bullChecked, setBullChecked] = useState(initChecked(bullishSteps));
  const [bearChecked, setBearChecked] = useState(initChecked(bearishSteps));

  const toggle = (id, side) => {
    if (side === "bull") setBullChecked((p) => ({ ...p, [id]: !p[id] }));
    else setBearChecked((p) => ({ ...p, [id]: !p[id] }));
  };

  const reset = (side) => {
    if (side === "bull") setBullChecked(initChecked(bullishSteps));
    else setBearChecked(initChecked(bearishSteps));
  };

  return (
    <div
      style={{
        background: "#131722",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
        padding: "24px 16px",
      }}
    >
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <h1
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.05em",
              margin: 0,
            }}
          >
            Walddo Trades Checklist
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.35)",
              fontSize: 12,
              marginTop: 6,
            }}
          >
            All conditions must be met before entry
          </p>
        </div>

        <div
          style={{
            display: "flex",
            borderRadius: 8,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
            marginBottom: 20,
          }}
        >
          {["bull", "bear"].map((side) => {
            const active = tab === side;
            const accent = side === "bull" ? BULL : BEAR;
            return (
              <button
                key={side}
                onClick={() => setTab(side)}
                style={{
                  flex: 1,
                  padding: "10px 0",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  border: "none",
                  borderRight:
                    side === "bull"
                      ? "1px solid rgba(255,255,255,0.1)"
                      : "none",
                  background: active ? `${accent}44` : "transparent",
                  color: active ? accent : "rgba(255,255,255,0.4)",
                  letterSpacing: "0.05em",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {side === "bull" ? "▲ BULLISH" : "▼ BEARISH"}
              </button>
            );
          })}
        </div>

        {tab === "bull" ? (
          <Checklist
            steps={bullishSteps}
            checked={bullChecked}
            onToggle={(id) => toggle(id, "bull")}
            isBull={true}
          />
        ) : (
          <Checklist
            steps={bearishSteps}
            checked={bearChecked}
            onToggle={(id) => toggle(id, "bear")}
            isBull={false}
          />
        )}

        <button
          onClick={() => reset(tab)}
          style={{
            width: "100%",
            marginTop: 12,
            padding: "10px 0",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.1)",
            background: "transparent",
            color: "rgba(255,255,255,0.3)",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            cursor: "pointer",
            fontFamily: "Inter, sans-serif",
          }}
        >
          RESET
        </button>
      </div>
    </div>
  );
}
