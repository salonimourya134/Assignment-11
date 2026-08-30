function Button({ label, onClick, variant = "primary", disabled = false }) {
  return (
    <button
      className={`button button--${variant}`}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

export default Button;
