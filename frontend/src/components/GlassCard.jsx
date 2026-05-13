const GlassCard = ({ children, className = "" }) => (
  <section className={`glass rounded-lg p-5 ${className}`}>{children}</section>
);

export default GlassCard;
