import { motion } from "framer-motion";

const variants = {
  primary: "bg-mint text-ink hover:bg-mint/90",
  secondary: "border border-line bg-white/10 text-white hover:bg-white/15",
  danger: "bg-red-500 text-white hover:bg-red-500/90",
};

const Button = ({ as: Component = "button", children, className = "", variant = "primary", type = "button", ...props }) => {
  const MotionComponent = motion(Component);
  
  return (
    <MotionComponent
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      type={Component === "button" ? type : undefined}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default Button;
