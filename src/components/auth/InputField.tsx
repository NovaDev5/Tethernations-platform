interface InputFieldProps {
  id: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label: string;
  error?: string;
  autoFocus?: boolean;
  autoComplete?: string;
}

const InputField = ({
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  label,
  error,
  autoFocus,
  autoComplete,
}: InputFieldProps) => {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="auth-input w-full"
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField;
