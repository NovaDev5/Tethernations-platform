import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import InputField from "@/components/auth/InputField";
import PasswordInput from "@/components/auth/PasswordInput";
import PasswordStrength from "@/components/auth/PasswordStrength";
import { SignUp } from "@/lib/api";
import SocialButtons from "@/components/auth/SocialButtons";
import { Button } from "@/components/ui/button";
import { isValidEmail, passwordErrors } from "@/lib/validation";

const SignupPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  const valid =
    isValidEmail(email) && passwordErrors(password).length === 0 && agreed;

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      if (!isValidEmail(email)) {
        setEmailError("Please enter a valid email");
        return;
      }
      setLoading(true);
      const SignUpresponse = await SignUp(email, password);
      if (SignUpresponse.stat === false) {
        setLoading(false);
      navigate("/verify-email", { state: { email } });
      }
      setLoading(false);
      navigate("/verify-email", { state: { email } });
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground mt-1.5">
          Get started in just a few steps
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
        <div className="space-y-2">
          <PasswordInput
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
          />
          <PasswordStrength password={password} />
        </div>

        <label className="flex items-start gap-3 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
            aria-label="Agree to terms and privacy policy"
          />
          <span className="text-xs text-muted-foreground leading-relaxed">
            I agree to the{" "}
            <a href="#" className="text-foreground hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-foreground hover:underline">
              Privacy Policy
            </a>
          </span>
        </label>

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
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-foreground font-medium hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default SignupPage;
