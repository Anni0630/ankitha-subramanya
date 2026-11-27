import { useEffect, useRef, useState } from "react";

const TARGET = new Date("2027-01-24T09:40:00+05:30").getTime();
const FLOWERS = ["#e7b7c8", "#d7b4d8", "#f4c7d4", "#f7d6c4", "#c9b6e4", "#f3c1cf"];

function FallingFlower({ color, index }) {
  return (
    <svg
      className="falling-flower"
      viewBox="0 0 40 40"
      aria-hidden="true"
      style={{
        "--x": `${(index * 17) % 100}%`,
        "--delay": `${(index % 8) * 0.18}s`,
        "--dur": `${7 + (index % 5)}s`,
        "--size": `${16 + (index % 4) * 6}px`,
      }}
    >
      {Array.from({ length: 5 }, (_, petal) => (
        <ellipse
          key={petal}
          cx="20"
          cy="9"
          rx="5"
          ry="8"
          fill={color}
          transform={`rotate(${petal * 72} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="3.4" fill="#f4e2a8" />
    </svg>
  );
}

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, TARGET - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function paintFoil(ctx, width, height) {
  const wash = ctx.createLinearGradient(0, 0, width, height);
  wash.addColorStop(0, "#f3e2bc");
  wash.addColorStop(0.45, "#e7d3a4");
  wash.addColorStop(1, "#c6a15b");
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255, 252, 244, 0.28)";
  for (let i = 0; i < 80; i += 1) {
    ctx.beginPath();
    ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 18 + 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#6d4e22";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "500 15px Cinzel, Palatino, serif";
  ctx.fillText("SCRATCH THE GOLD", width / 2, height / 2 - 16);
  ctx.font = "italic 22px \"Cormorant Garamond\", Palatino, serif";
  ctx.fillText("to reveal the date", width / 2, height / 2 + 18);
}

function clearedAmount(ctx, width, height) {
  const data = ctx.getImageData(0, 0, width, height).data;
  let open = 0;
  let total = 0;
  for (let i = 3; i < data.length; i += 32) {
    total += 1;
    if (data[i] < 24) open += 1;
  }
  return total ? open / total : 0;
}

export default function ScratchReveal() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const [done, setDone] = useState(false);
  const count = useCountdown();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const fit = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      paintFoil(ctx, canvas.width, canvas.height);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  function point(event) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const source = event.touches ? event.touches[0] : event;
    return {
      x: ((source.clientX - rect.left) / rect.width) * canvas.width,
      y: ((source.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function rub(event) {
    if (!drawing.current || done) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = point(event);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, canvas.width * 0.045, 0, Math.PI * 2);
    ctx.fill();
    if (clearedAmount(ctx, canvas.width, canvas.height) > 0.42) setDone(true);
  }

  function revealAll() {
    setDone(true);
  }

  const parts = [
    ["Days", count.days],
    ["Hours", count.hours],
    ["Minutes", count.minutes],
    ["Seconds", count.seconds],
  ];

  return (
    <section className="scratch-screen" aria-label="Reveal the wedding date">
      <span className="orb orb-a" />
      <span className="orb orb-b" />
      <span className="orb orb-c" />
      {done
        ? Array.from({ length: 18 }, (_, index) => (
            <FallingFlower key={index} color={FLOWERS[index % FLOWERS.length]} index={index} />
          ))
        : null}

      <div className="scratch-card">
        <div className="scratch-pad">
          <div className="scratch-secret">
            <p>Sunday</p>
            <strong>24</strong>
            <p>January 2027</p>
            <p className="scratch-time">Muhurtham, 9:40 to 9:55 in the morning</p>
            <div className="scratch-count" aria-label="Countdown to the muhurtham">
              {parts.map(([label, value]) => (
                <div key={label}>
                  <b>{String(value).padStart(2, "0")}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <canvas
            ref={canvasRef}
            className={done ? "scratch-foil is-clear" : "scratch-foil"}
            onPointerDown={(event) => {
              drawing.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              rub(event);
            }}
            onPointerMove={rub}
            onPointerUp={() => {
              drawing.current = false;
            }}
            onPointerCancel={() => {
              drawing.current = false;
            }}
          />
        </div>
        {done ? null : (
          <button type="button" className="scratch-skip" onClick={revealAll}>
            Tap here to reveal
          </button>
        )}
      </div>
    </section>
  );
}
