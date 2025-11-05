export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="max-w-sm space-y-3">
          <h3 className="text-lg font-semibold text-zinc-900">
            Atelier Collective
          </h3>
          <p className="text-sm text-zinc-600">
            Elevated essentials designed in-house with a focus on timeless
            silhouettes, responsible materials, and radical transparency.
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-8 text-sm text-zinc-600 md:grid-cols-3">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-900">
              Shop
            </h4>
            <ul className="space-y-1.5">
              <li>Women</li>
              <li>Men</li>
              <li>Accessories</li>
              <li>Lookbooks</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-900">
              Company
            </h4>
            <ul className="space-y-1.5">
              <li>About</li>
              <li>Careers</li>
              <li>Press</li>
              <li>Affiliates</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-900">
              Support
            </h4>
            <ul className="space-y-1.5">
              <li>Contact</li>
              <li>Shipping & Returns</li>
              <li>Size Guide</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>
        <form className="max-w-sm space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-900">
            Stay Updated
          </h4>
          <p className="text-sm text-zinc-600">
            Sign up for early access to limited releases and studio events.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 rounded-full border border-zinc-300 px-4 py-2 text-sm focus:border-zinc-900 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Join
            </button>
          </div>
        </form>
      </div>
      <div className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Atelier Collective. Built for the future of
        considered wardrobes.
      </div>
    </footer>
  );
}
