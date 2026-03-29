import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import InputField from "@/components/auth/InputField";
import { Button } from "@/components/ui/button";
import { isValidEmail } from "@/lib/validation";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setEmailError("Please enter a valid email");
      return;
    }
    setEmailError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <AuthLayout>
      {submitted ? (
        <div className="text-center space-y-4">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              className="text-primary"
            >
              <path
                d="M22 12h-6l-2 3h-4l-2-3H2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Check your email
            </h1>
            <p className="text-sm text-muted-foreground mt-1.5">
              We've sent password reset instructions to your email address.
            </p>
          </div>
          <Link to="/login">
            <Button variant="ghost" className="mt-2">
              <ArrowLeft size={16} /> Back to login
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-foreground">
              Reset your password
            </h1>
            <p className="text-sm text-muted-foreground mt-1.5">
              Enter your email and we'll send you reset instructions
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <InputField
              id="email"
              type="email"
              label="Email"
              value={email}
              onChange={(v) => {
                setEmail(v);
                setEmailError("");
              }}
              placeholder="you@example.com"
              autoFocus
              autoComplete="email"
              error={emailError}
            />
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={!isValidEmail(email) || loading}
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                "Send reset link"
              )}
            </Button>
          </form>

          <div className="text-center mt-6">
            <Link
              to="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
            >
              <ArrowLeft size={14} /> Back to login
            </Link>
          </div>
        </>
      )}
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
