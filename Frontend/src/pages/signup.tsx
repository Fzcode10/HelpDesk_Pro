import { useState } from 'react';
import {
  ArrowRight,
  AtSign,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthPageLayout } from '../components/layout';
import { Button, Input } from '../components/ui';
import { useSignup } from '../hooks/useSignup';

export function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);
  const { signup, error: signupError, loading } = useSignup();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setPassword('');
      setConfirmPassword('');
      return;
    }

    const result = await signup({
      name: username,
      email,
      password,
    });

    if (result !== null) {
      navigate('/login');
    }
  };

  return (
    <AuthPageLayout
      eyebrow="Get started"
      title="Create your account"
      description="Set up your profile to manage support requests and find helpful answers."
    >
      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <Input
          label="Full name"
          type="text"
          name="username"
          autoComplete="name"
          maxLength={30}
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Your full name"
          leftIcon={<UserRound className="h-4 w-4" aria-hidden="true" />}
          required
        />

        <Input
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          leftIcon={<AtSign className="h-4 w-4" aria-hidden="true" />}
          required
        />

        <Input
          label="Password"
          type={isPasswordVisible ? 'text' : 'password'}
          name="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Create a password"
          leftIcon={<LockKeyhole className="h-4 w-4" aria-hidden="true" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setIsPasswordVisible((visible) => !visible)}
              aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
              className="rounded p-1 text-slate-400 transition-colors hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {isPasswordVisible ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          }
          required
        />

        <Input
          label="Confirm password"
          type={isConfirmationVisible ? 'text' : 'password'}
          name="confirmPassword"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Re-enter your password"
          leftIcon={<LockKeyhole className="h-4 w-4" aria-hidden="true" />}
          rightIcon={
            <button
              type="button"
              onClick={() =>
                setIsConfirmationVisible((visible) => !visible)
              }
              aria-label={
                isConfirmationVisible
                  ? 'Hide confirmation password'
                  : 'Show confirmation password'
              }
              className="rounded p-1 text-slate-400 transition-colors hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {isConfirmationVisible ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          }
          required
        />

        {(error || signupError) && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error ?? String(signupError)}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          fullWidth
          isLoading={loading}
          rightIcon={!loading && <ArrowRight className="h-4 w-4" />}
        >
          {loading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
        >
          Sign in
        </Link>
      </p>
    </AuthPageLayout>
  );
}