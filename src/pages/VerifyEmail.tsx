import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { maskEmail } from "@/lib/validation";

const COOLDOWN = 60;

const VerifyEmailPage = () => {
  const location = useLocation();
  const email =
    (location.state as { email?: string })?.email || "user@example.com";
  const [cooldown, setCooldown] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleResend = () => {
    setCooldown(COOLDOWN);
    setSent(true);
  };

  return (
    <AuthLayout>
      <div className="text-center space-y-4">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Mail className="text-primary" size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Verify your email
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            We've sent a verification link to
          </p>
          <p className="text-sm font-medium text-foreground mt-1">
            {maskEmail(email)}
          </p>
        </div>

        {sent && (
          <p className="text-sm text-auth-success">
            Verification email resent!
          </p>
        )}

        <Button
          size="lg"
          className="w-full"
          onClick={handleResend}
          disabled={cooldown > 0}
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend email"}
        </Button>

        <Link
          to="/signup"
          className="inline-block text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Change email
        </Link>
      </div>
    </AuthLayout>
  );
};

export default VerifyEmailPage;
