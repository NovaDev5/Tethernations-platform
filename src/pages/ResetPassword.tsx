import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { Loader2, CheckCircle2 } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import PasswordInput from "@/components/auth/PasswordInput";
import PasswordStrength from "@/components/auth/PasswordStrength";
import { Button } from "@/components/ui/button";
import { passwordErrors } from "@/lib/validation";

const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [confirmError, setConfirmError] = useState("");

  const valid =
    passwordErrors(password).length === 0 &&
    password === confirm &&
    confirm.length > 0;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setConfirmError("Passwords do not match");
      return;
    }
    setConfirmError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <AuthLayout>
        <div className="text-center space-y-4">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-auth-success/10 flex items-center justify-center">
            <CheckCircle2 className="text-auth-success" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Password updated
            </h1>
            <p className="text-sm text-muted-foreground mt-1.5">
              Your password has been updated successfully.
            </p>
          </div>
          <Link to="/login">
            <Button size="lg" className="w-full mt-2">
              Continue to login
            </Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Set a new password
        </h1>
        <p className="text-sm text-muted-foreground mt-1.5">
          Choose a strong password for your account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-2">
          <PasswordInput
            id="new-password"
            label="New password"
            value={password}
            onChange={setPassword}
            autoFocus
          />
          <PasswordStrength password={password} />
        </div>

        <PasswordInput
          id="confirm-password"
          label="Confirm password"
          value={confirm}
          onChange={(v) => {
            setConfirm(v);
            setConfirmError("");
          }}
          error={confirmError}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full mt-2"
          disabled={!valid || loading}
        >
          {loading ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            "Update password"
          )}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ResetPasswordPage;
