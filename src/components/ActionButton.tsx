const ActionButton = ({
  children,
  onClick,
  disabled,
  type = "primary",
}: {
  children: string;
  onClick: () => void;
  disabled?: boolean;
  type?: "primary" | "danger";
}) => {
  const base =
    "px-4 py-2 rounded-lg font-semibold transition-colors duration-200";

  const colors =
    type === "primary"
      ? "bg-teal-600 hover:bg-teal-700 disabled:bg-gray-600"
      : "bg-red-600 hover:bg-red-700 disabled:bg-gray-600";

  return (
    <button
      className={`${base} ${colors}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default ActionButton;
