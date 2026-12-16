import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs) => twMerge(clsx(inputs));

const Button = ({
  children,
  variant = "brand",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  loading = false,
  disabled = false,
  fullWidth = false,
  type = "button",
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";

  const variants = {
    brand:
      "rounded-[10px] border border-[#454545] bg-[#8B5B2A] text-white hover:opacity-90 focus:ring-[#8B5B2A]",
    outline:
      "rounded-[6px] border border-[#d6cfc4] bg-[#faf8f5] text-[#2b2118] hover:bg-[#8B5B2A] hover:border-[#8B5B2A] hover:text-white focus:ring-[#8B5B2A]",
    ghost:
      "rounded-[6px] border border-transparent bg-transparent text-[#2b2118] hover:bg-[#efeae1] focus:ring-[#8B5B2A]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs leading-[18px] tracking-[0.08em]",

    md: "px-[1.6875rem] py-2 text-sm leading-[20px] tracking-[0.04em]",

    lg: "px-6 py-3.5 text-sm leading-[20px] tracking-[0.08em]",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-disabled={disabled || loading}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {loading ? (
        <span>Loading...</span>
      ) : (
        <>
          {Icon && iconPosition === "left" && (
            <Icon className="h-4 w-4 shrink-0" />
          )}

          <span>{children}</span>

          {Icon && iconPosition === "right" && (
            <Icon className="h-4 w-4 shrink-0" />
          )}
        </>
      )}
    </button>
  );
};

export default Button;
