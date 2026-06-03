import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type MyCompositionProps = {
  hook: string;
  body: string;
  cta: string;
};

export const MyComposition: React.FC<MyCompositionProps> = ({ hook, body, cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hookProgress = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const hookY = interpolate(hookProgress, [0, 1], [80, 0]);
  const hookOpacity = interpolate(hookProgress, [0, 1], [0, 1]);

  const bodyOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateRight: "clamp" });
  const bodyY = interpolate(frame, [20, 35], [30, 0], { extrapolateRight: "clamp" });

  const ctaOpacity = interpolate(frame, [45, 60], [0, 1], { extrapolateRight: "clamp" });
  const ctaScale = interpolate(frame, [45, 60], [0.8, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
        padding: "80px 60px",
        gap: 60,
      }}
    >
      <div style={{ opacity: hookOpacity, transform: `translateY(${hookY}px)`, textAlign: "center", fontSize: 72, fontWeight: 900, lineHeight: 1.15, color: "#ffffff", letterSpacing: "-1px", whiteSpace: "pre-line", textShadow: "0 4px 40px rgba(0,0,0,0.6)" }}>
        {hook}
      </div>
      <div style={{ opacity: bodyOpacity, transform: `translateY(${bodyY}px)`, textAlign: "center", fontSize: 44, fontWeight: 500, lineHeight: 1.4, color: "rgba(255,255,255,0.75)", whiteSpace: "pre-line" }}>
        {body}
      </div>
      <div style={{ opacity: ctaOpacity, transform: `scale(${ctaScale})`, marginTop: 20, backgroundColor: "#ff4060", borderRadius: 60, paddingLeft: 60, paddingRight: 60, paddingTop: 28, paddingBottom: 28, fontSize: 46, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.5px" }}>
        {cta}
      </div>
    </AbsoluteFill>
  );
};
