import { Icon } from "../../icons";
import styles from "./HeroVisual.module.css";

/** Vértices del gráfico: tendencia con variación, no una recta perfecta. */
const points = [
  [6, 104],
  [50, 88],
  [94, 94],
  [138, 64],
  [182, 72],
  [226, 46],
  [270, 32],
  [314, 12],
] as const;

const linePath = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
const areaPath = `${linePath} L314 118 L6 118 Z`;

const kpis = [
  { label: "Ingresos", value: "L 4.8M", delta: "+18.2%" },
  { label: "Margen", value: "32.4%", delta: "+2.1 pp" },
  { label: "Horas ahorradas", value: "146", delta: "por mes", down: true },
];

const pipeline = ["Origen", "Modelo", "Panel"];

/**
 * Ilustración del hero: un tablero de indicadores que se dibuja solo.
 * Datos de muestra ilustrativos — no corresponden a ningún cliente.
 */
export function HeroVisual() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.panel}>
        <div className={styles.panelHead}>
          <span className={styles.panelTitle}>panel_ejecutivo</span>
          <span className={styles.live}>
            <span className={styles.liveDot} />
            En vivo
          </span>
        </div>

        <div className={styles.kpis}>
          {kpis.map((kpi) => (
            <div key={kpi.label} className={styles.kpi}>
              <span className={styles.kpiLabel}>{kpi.label}</span>
              <span className={styles.kpiValue}>{kpi.value}</span>
              <span
                className={[styles.kpiDelta, kpi.down && styles.kpiDeltaDown]
                  .filter(Boolean)
                  .join(" ")}
              >
                {kpi.delta}
              </span>
            </div>
          ))}
        </div>

        <svg viewBox="0 0 320 124" className={styles.chart} role="presentation">
          <defs>
            <linearGradient id="hero-line-gradient" x1="0" y1="120" x2="320" y2="0">
              <stop offset="0%" stopColor="var(--brand-teal)" />
              <stop offset="60%" stopColor="var(--brand-indigo)" />
              <stop offset="100%" stopColor="var(--brand-violet)" />
            </linearGradient>
            <linearGradient id="hero-area-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--brand-indigo)" stopOpacity="0.34" />
              <stop offset="100%" stopColor="var(--brand-indigo)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[26, 56, 86, 116].map((y) => (
            <line key={y} x1="6" y1={y} x2="314" y2={y} className={styles.gridLine} />
          ))}

          <path d={areaPath} fill="url(#hero-area-gradient)" className={styles.area} />
          <path d={linePath} pathLength={1} className={styles.line} />

          {points.map(([x, y], index) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="3.1"
              className={styles.point}
              style={{
                animationDelay: `${450 + index * 190}ms`,
                transformOrigin: `${x}px ${y}px`,
              }}
            />
          ))}
        </svg>

        <div className={styles.pipeline}>
          {pipeline.map((step, index) => (
            <div key={step} style={{ display: "contents" }}>
              <span className={styles.step}>{step}</span>
              {index < pipeline.length - 1 ? (
                <Icon name="arrowRight" size={13} className={styles.stepArrow} />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className={`${styles.float} ${styles.floatTop}`}>
        <span className={styles.floatIcon}>
          <Icon name="bolt" size={16} />
        </span>
        <span>
          <span className={styles.floatLabel}>Actualización</span>
          <span className={styles.floatValue}>Automática</span>
        </span>
      </div>

      <div className={`${styles.float} ${styles.floatBottom}`}>
        <span className={styles.floatIcon}>
          <Icon name="brain" size={16} />
        </span>
        <span>
          <span className={styles.floatLabel}>Pronóstico</span>
          <span className={styles.floatValue}>Próximos 90 días</span>
        </span>
      </div>
    </div>
  );
}
