const variants = {
  primary: "bg-mint text-ink hover:bg-mint/90",
  secondary: "border border-line bg-white/10 text-white hover:bg-white/15",
  danger: "bg-coral text-white hover:bg-coral/90",
};

const Button = ({ as: Component = "button", children, className = "", variant = "primary", type = "button", ...props }) => (
  <Component
    type={Component === "button" ? type : undefined}
    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    {...props}
  >
    {children}
  </Component>
);

export default Button;
