import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-dark-950">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-2xl text-dark-400 mb-8">Page not found</p>
        <Link
          href="/"
          className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors inline-block"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
