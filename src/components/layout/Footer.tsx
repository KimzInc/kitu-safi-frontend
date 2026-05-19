import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-brand-primary flex items-center justify-center">
                <span className="text-brand-accent font-semibold text-lg">K</span>
              </div>
              <div className="leading-tight">
                <span className="block text-base font-semibold text-white">Kitu</span>
                <span className="block text-sm text-brand-muted -mt-1">Safi</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Quality electronics and beauty products delivered to your door in Nairobi. Pay securely with M-Pesa.
            </p>
            <p className="text-xs text-gray-500 mt-4">📍 Nairobi, Kenya</p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Shop</h4>
            <ul className="space-y-2">
              {[
                ["Electronics", "/categories/electronics"],
                ["Beauty", "/categories/health-beauty"],
                ["Deals", "/products?hasDiscount=true"],
                ["New Arrivals", "/products?ordering=-createdAt"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-400 hover:text-brand-accent transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Help</h4>
            <ul className="space-y-2">
              {[
                ["My Orders", "/orders"],
                ["Track Order", "/orders"],
                ["Returns", "/help/returns"],
                ["Contact Us", "/help/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-400 hover:text-brand-accent transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">© 2026 Kitu Safi. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">Secured payments via</span>
            <span className="text-xs font-semibold text-brand-accent">M-PESA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
