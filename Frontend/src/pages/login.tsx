import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthPageLayout } from '../components/layout';
import { Button, Input } from '../components/ui';
import { useLogin } from '../hooks/useLogin';
import { fetchCurrentUser, getRoleHomePath } from '../services/auth';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [roleError, setRoleError] = useState<string | null>(null);
  const [isResolvingRole, setIsResolvingRole] = useState(false);
  const { login, error, isLoading } = useLogin();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRoleError(null);
    const result = await login({ email: username, password });

    if (result) {
      setIsResolvingRole(true);
      try {
        const user = await fetchCurrentUser(result.token, username);
        navigate(getRoleHomePath(user.role), { replace: true });
      } catch {
        setRoleError('Unable to load your account. Please try again.');
      } finally {
        setIsResolvingRole(false);
      }
    }
  };

  const forgetPass = () => {
    console.log('Forgot password clicked');
  };

  return (
    <AuthPageLayout
      eyebrow="Welcome back"
      title="Sign in to your account"
      description="Enter your details to continue to your support portal."
    >
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <Input
          label="Username or email"
          type="text"
          name="username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="you@company.com"
          leftIcon={<UserRound className="h-4 w-4" aria-hidden="true" />}
          required
        />

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <label
              htmlFor="login-password"
              className="text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <button
              type="button"
              onClick={forgetPass}
              className="text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Forgot password?
            </button>
          </div>
          <Input
            id="login-password"
            type={isPasswordVisible ? 'text' : 'password'}
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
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
        </div>

        {(error || roleError) && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error ?? roleError}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          fullWidth
          isLoading={isLoading || isResolvingRole}
          rightIcon={
            !isLoading && !isResolvingRole && (
              <ArrowRight className="h-4 w-4" />
            )
          }
        >
          {isLoading || isResolvingRole ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        New to HelpDesk Pro?{' '}
        <Link
          to="/signup"
          className="font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
        >
          Create an account
        </Link>
      </p>
    </AuthPageLayout>
  );
}