const SectionHeading = ({
  badge,
  title,
  description,
  center = false,
}) => {
  return (
    <div
      className={`${
        center
          ? "text-center mx-auto"
          : ""
      } max-w-3xl`}
    >
      {badge && (
        <span
          className="
          inline-block
          bg-green-100
          text-green-700
          rounded-full
          px-4
          py-2
          text-sm
          font-semibold"
        >
          {badge}
        </span>
      )}

      <h2
        className="
        mt-5
        text-4xl
        sm:text-5xl
        lg:text-6xl
        font-bold
        leading-tight
        text-green-900"
      >
        {title}
      </h2>

      {description && (
        <p
          className="
          mt-6
          text-gray-600
          text-lg
          leading-8"
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;