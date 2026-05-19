import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-24 h-24 rounded-full bg-brand-light flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-brand-primary">404</span>
        </div>
        <h1 className="text-2xl font-semibold text-brand-dark mb-2">Page not found</h1>
        <p className="text-sm text-gray-400 mb-8 max-w-xs mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-brand-primary text-white font-medium rounded-lg px-6 py-3 hover:bg-brand-hover transition-all"
          >
            Go Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center border border-brand-primary text-brand-primary font-medium rounded-lg px-6 py-3 hover:bg-brand-light transition-all"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
