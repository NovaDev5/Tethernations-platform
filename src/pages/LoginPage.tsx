import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import InputField from "@/components/auth/InputField";
import PasswordInput from "@/components/auth/PasswordInput";
import { LogIn } from "@/lib/api";
import SocialButtons from "@/components/auth/SocialButtons";
import { Button } from "@/components/ui/button";
import { isValidEmail } from "@/lib/validation";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");

  const valid = isValidEmail(email) && password.length > 0;

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      if (!isValidEmail(email)) {
        setEmailError("Please enter a valid email");
        return;
      }
      setLoading(true);
      const LogInresponse = await LogIn(email, password);
      setLoading(false);
      setError("Invalid email or password. Please try again.");
    } catch (error) {
      console.error(error);
      setLoading(false)
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-foreground">Welcome back</h1>
        <p className="text-sm text-muted-foreground mt-1.5">
          Enter your credentials to continue
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-destructive/8 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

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
        <div>
          <PasswordInput
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
          />
          <div className="mt-1.5 text-right">
            <Link
              to="/forgot-password"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full mt-2"
          disabled={!valid || loading}
        >
          {loading ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            "Continue"
          )}
        </Button>
      </form>

      <SocialButtons />

      <p className="text-center text-sm text-muted-foreground mt-8">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="text-foreground font-medium hover:underline"
        >
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
