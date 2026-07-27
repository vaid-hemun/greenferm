const Button = ({
  children,
  variant = "primary",
  className = "",
}) => {
  const variants = {
    primary:
      "bg-lime-400 hover:bg-lime-500 text-black",

    secondary:
      "border border-white text-white hover:bg-white hover:text-black",

    outline:
      "border border-green-700 text-green-700 hover:bg-green-700 hover:text-white",
  };

  return (
    <button
      className={`
      rounded-full
      px-7
      py-3
      md:px-8
      md:py-4
      font-semibold
      transition-all
      duration-300
      ${variants[variant]}
      ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;