import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, User as UserIcon, Eye, EyeOff, ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AccountPage() {
  const { user, login, register, logout } = useAuth();
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
    } catch (err) {
      setError(err.details?.[0]?.message || err.message || 'Authentication failed');
    } finally {
      setSubmitting(false);
    }
  }

  if (user) {
    return (
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#ECECE9] bg-white shadow-sm md:grid-cols-12">
          <div className="bg-[#F5F5F3] p-8 md:col-span-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D7EFE0] text-[#143D28]">
              <UserIcon className="h-6 w-6" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#1B4332]">
              Member Profile
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#111111]">{user.name}</h1>
            <p className="mt-1 text-sm text-[#666666]">{user.email}</p>
            {user.phone && <p className="mt-0.5 text-sm text-[#666666]">{user.phone}</p>}

            <button
              type="button"
              onClick={logout}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>

          <div className="flex flex-col justify-between p-8 md:col-span-7">
            <div>
              <h2 className="text-lg font-extrabold uppercase tracking-tight">
                Quick Access
              </h2>
              <p className="mt-1 text-sm text-[#666666]">
                Manage your saved jerseys and jump back into the collection.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Link
                  to="/wishlist"
                  className="flex items-center justify-between rounded-xl border border-[#ECECE9] bg-[#FAFAFA] p-4 transition-colors hover:border-[#111111]"
                >
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-[#1B4332]" />
                    <span className="text-sm font-bold">Saved Wishlist</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#666666]" />
                </Link>

                <Link
                  to="/cart"
                  className="flex items-center justify-between rounded-xl border border-[#ECECE9] bg-[#FAFAFA] p-4 transition-colors hover:border-[#111111]"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="h-5 w-5 text-[#1B4332]" />
                    <span className="text-sm font-bold">Shopping Bag</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#666666]" />
                </Link>
              </div>
            </div>

            <Link
              to="/shop"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#2D6A4F]"
            >
              Explore New Drops <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-10 sm:px-8">
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#ECECE9] bg-white shadow-[0_16px_48px_rgba(0,0,0,0.05)] lg:grid-cols-12">
        {/* Left Editorial Image */}
        <div className="relative hidden min-h-[560px] bg-[#F5F5F3] lg:col-span-6 lg:block">
          <img
            src="/images/hero/slide-2.jpg"
            alt="WHITE HOUSE Football Culture"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <span className="inline-block rounded-full bg-[#D7EFE0] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#143D28]">
              WHITE HOUSE // MEMBER
            </span>
            <h2 className="mt-3 text-3xl font-extrabold uppercase leading-tight">
              More Than A Game.
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Sign in to sync your saved wishlist and speed through checkout.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:col-span-6">
          <div className="mb-6 flex border-b border-[#ECECE9]">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`border-b-2 pb-3 pr-6 text-xs font-extrabold uppercase tracking-[0.16em] transition-colors ${
                mode === 'login'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#888888] hover:text-[#111111]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`border-b-2 px-6 pb-3 text-xs font-extrabold uppercase tracking-[0.16em] transition-colors ${
                mode === 'register'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#888888] hover:text-[#111111]'
              }`}
            >
              Create Account
            </button>
          </div>

          <h1 className="text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            {mode === 'login' ? 'Welcome Back' : 'Join WHITE HOUSE'}
          </h1>
          <p className="mt-1.5 text-sm text-[#666666]">
            {mode === 'login'
              ? 'Enter your credentials to access your saved pieces.'
              : 'Create your account to save jerseys and manage enquiries.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#555555]">
                  Full Name *
                </label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-4 py-3 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#555555]">
                Email Address *
              </label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-4 py-3 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#555555]">
                Password *
              </label>
              <div className="relative">
                <input
                  required
                  minLength={8}
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-4 py-3 pr-11 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#111111]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#555555]">
                  Phone Number (Optional)
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 ..."
                  className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-4 py-3 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1B4332] disabled:opacity-50"
            >
              {submitting
                ? 'Please wait...'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
