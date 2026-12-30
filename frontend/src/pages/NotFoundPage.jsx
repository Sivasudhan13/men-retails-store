import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-36 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1B4332]">404</p>
      <h1 className="mt-2 text-4xl font-extrabold uppercase sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[#666666]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-[#111111] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#1B4332]"
      >
        Back to Home
      </Link>
    </div>
  );
}
