const toneClasses = {
  success: "border-mint/30 bg-mint/10 text-mint",
  warning: "border-amber/40 bg-amber/10 text-amber",
  danger: "border-coral/40 bg-coral/10 text-coral",
  neutral: "border-white/20 bg-white/10 text-white/70",
};

const StatusBadge = ({ children, tone = "neutral" }) => (
  <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${toneClasses[tone]}`}>
    {children}
  </span>
);

export default StatusBadge;
