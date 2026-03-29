import { useMemo } from "react";

interface PasswordStrengthProps {
  password: string;
}

const checks = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "Uppercase", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Lowercase", test: (p: string) => /[a-z]/.test(p) },
  { label: "Number", test: (p: string) => /\d/.test(p) },
  { label: "Symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

const PasswordStrength = ({ password }: PasswordStrengthProps) => {
  const passed = useMemo(
    () => checks.filter((c) => c.test(password)).length,
    [password],
  );
  const strength =
    passed <= 1
      ? "Weak"
      : passed <= 3
      ? "Fair"
      : passed <= 4
      ? "Good"
      : "Strong";
  const color =
    passed <= 1
      ? "bg-destructive"
      : passed <= 3
      ? "bg-auth-warning"
      : "bg-auth-success";

  if (!password) return null;

  return (
    <div className="space-y-2">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i < passed ? color : "bg-border"
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Password strength:{" "}
        <span className="font-medium text-foreground">{strength}</span>
      </p>
    </div>
  );
};

export { checks };
export default PasswordStrength;
