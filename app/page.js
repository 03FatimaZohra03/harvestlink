import Link from "next/link";

// Verified Unsplash photos (HTTP 200, landscape, visually checked)
const HERO_PHOTO_URL =
  "https://images.unsplash.com/photo-1762192449336-3192d8b0e086?auto=format&fit=crop&w=1600&q=80";
const COUNTRYSIDE_PHOTO_URL =
  "https://images.unsplash.com/photo-1721202279878-e2630376e0e0?auto=format&fit=crop&w=1600&q=80";

// Fetch real produce from the API for the "Fresh from the harvest" section
async function getFeaturedProduce() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/produce?pageSize=4`, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });
    const data = await res.json();
    // The API caps pageSize internally, so trim here to keep the row at 4 cards.
    return data.ok ? data.produce.slice(0, 4) : [];
  } catch {
    return [];
  }
}

export default async function LandingPage() {
  const featuredProduce = await getFeaturedProduce();

  return (
    <main className="min-h-screen bg-cream">
      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-50 bg-warm-white/85 backdrop-blur-xl border-b border-border-beige">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-olive flex items-center justify-center">
              <span className="material-symbols-outlined text-warm-white text-[20px]">potted_plant</span>
            </div>
            <span className="font-serif font-semibold text-lg text-earth-brown">HarvestLink</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/browse" className="text-sm text-earth-brown/80 hover:text-olive transition-colors">Browse Produce</Link>
            <Link href="/#how-it-works" className="text-sm text-earth-brown/80 hover:text-olive transition-colors">How It Works</Link>
            <Link href="/#about" className="text-sm text-earth-brown/80 hover:text-olive transition-colors">About Us</Link>
            <Link href="/login" className="text-sm text-earth-brown/80 hover:text-olive transition-colors">Login</Link>
            <Link href="/register" className="hl-btn-primary text-sm">Get Started</Link>
          </nav>
          {/* Mobile: just show the Get Started button */}
          <Link href="/register" className="hl-btn-primary text-sm md:hidden">Get Started</Link>
        </div>
      </header>

      {/* ============ HERO (Option 1 — centered text over farm photo) ============ */}
      <section
        className="relative min-h-[600px] flex items-center justify-center text-center px-4 py-20"
        style={{
          backgroundImage: `linear-gradient(rgba(64, 55, 46, 0.55), rgba(64, 55, 46, 0.65)), url("${HERO_PHOTO_URL}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warm-white/15 backdrop-blur-sm border border-warm-white/20 text-warm-white text-xs mb-6">
            <span className="material-symbols-outlined text-[14px]">spa</span>
            Direct from local fields
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-semibold text-warm-white mb-4 tracking-tight leading-tight">
            Sell your harvest before it spoils
          </h1>
          <p className="text-base md:text-lg text-warm-white/90 max-w-xl mx-auto mb-8">
            HarvestLink connects small growers with nearby buyers, transporters, and storage — before freshness slips away.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/browse" className="hl-btn-primary inline-flex items-center justify-center gap-1.5">
              Browse Produce
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <Link href="/register" className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg border border-warm-white/40 text-warm-white hover:bg-warm-white/10 transition-colors font-medium text-sm">
              Become a Member
            </Link>
          </div>
          <div className="flex items-center justify-center gap-2 mt-6 text-warm-white/80 text-xs">
            <span className="material-symbols-outlined text-[14px]">check_circle</span>
            <span>Free for small farms</span>
            <span className="text-warm-white/40">•</span>
            <span>Set up in 2 mins</span>
          </div>
        </div>
      </section>

      {/* ============ HOW HARVESTLINK WORKS ============ */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 lg:px-6 py-20">
        <div className="text-center mb-12">
          <span className="text-xs text-olive uppercase tracking-wider font-semibold">3 simple steps</span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-2 text-earth-brown">How HarvestLink works</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-olive-tint flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-olive text-[32px]">inventory_2</span>
            </div>
            <h3 className="font-serif font-semibold text-xl text-earth-brown mb-2">1. List</h3>
            <p className="text-sm text-muted max-w-xs mx-auto">
              Farmers share their available produce — what, how much, where, and until when.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gold-tint flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-gold-tint-text text-[32px]">handshake</span>
            </div>
            <h3 className="font-serif font-semibold text-xl text-earth-brown mb-2">2. Connect</h3>
            <p className="text-sm text-muted max-w-xs mx-auto">
              Buyers discover available listings nearby and send requests for what they need.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-terracotta-tint flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-terracotta-tint-text text-[32px]">local_shipping</span>
            </div>
            <h3 className="font-serif font-semibold text-xl text-earth-brown mb-2">3. Coordinate</h3>
            <p className="text-sm text-muted max-w-xs mx-auto">
              Buyers and farmers arrange pickup — and the produce reaches its destination in time.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FRESH FROM THE HARVEST ============ */}
      <section id="about" className="bg-warm-white border-y border-border-beige py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs text-olive uppercase tracking-wider font-semibold">Available now</span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-2 text-earth-brown">Fresh from the harvest</h2>
              <p className="text-sm text-muted mt-2">Discover what&apos;s available from producers near you.</p>
            </div>
            <Link href="/browse" className="hidden sm:inline-flex items-center gap-1 text-sm text-olive hover:text-olive-hover font-medium">
              Browse all
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>

          {featuredProduce.length === 0 ? (
            <div className="text-center py-12 text-muted">
              <p className="mb-2">No produce available yet.</p>
              <Link href="/register" className="text-olive hover:text-olive-hover text-sm font-medium">Become a seller →</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProduce.map((p) => (
                <Link
                  key={p.id}
                  href={`/produce/${p.id}`}
                  className="hl-card hl-card-hover overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.imageUrl || p.imageUrls?.[0]}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-xs text-muted uppercase tracking-wide">{p.category?.name || "Produce"}</span>
                    <h3 className="font-serif font-semibold text-lg text-earth-brown mt-1 mb-2">{p.name}</h3>
                    <div className="text-sm text-earth-brown mt-auto">
                      <span className="font-medium">{p.currency} {p.pricePerUnit}</span>
                      <span className="text-muted"> / {p.quantityUnit}</span>
                    </div>
                    <div className="text-xs text-muted mt-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      {p.city || p.locationText}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="sm:hidden text-center mt-6">
            <Link href="/browse" className="inline-flex items-center gap-1 text-sm text-olive hover:text-olive-hover font-medium">
              Browse all produce
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ COUNTRYSIDE BRAND SECTION ============ */}
      <section
        className="relative h-[400px] flex items-center justify-center text-center px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(64, 55, 46, 0.5), rgba(64, 55, 46, 0.6)), url("${COUNTRYSIDE_PHOTO_URL}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-warm-white mb-4 tracking-tight">
            From local fields to local tables.
          </h2>
          <p className="text-warm-white/85 text-base md:text-lg max-w-lg mx-auto">
            Every listing on HarvestLink comes from a real grower near you. No middlemen, no waste — just fresh produce finding its destination.
          </p>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-earth-brown text-warm-white/70 py-12">
        <div className="max-w-6xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-olive flex items-center justify-center">
                  <span className="material-symbols-outlined text-warm-white text-[18px]">potted_plant</span>
                </div>
                <span className="font-serif font-semibold text-lg text-warm-white">HarvestLink</span>
              </div>
              <p className="text-sm max-w-xs">
                A time-sensitive marketplace connecting small farmers with local buyers before produce spoils.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-warm-white mb-3 text-sm uppercase tracking-wide">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/browse" className="hover:text-warm-white transition-colors">Browse Produce</Link></li>
                <li><Link href="/#how-it-works" className="hover:text-warm-white transition-colors">How It Works</Link></li>
                <li><Link href="/#about" className="hover:text-warm-white transition-colors">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-warm-white mb-3 text-sm uppercase tracking-wide">Account</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/login" className="hover:text-warm-white transition-colors">Login</Link></li>
                <li><Link href="/register" className="hover:text-warm-white transition-colors">Become a Member</Link></li>
                <li><Link href="/admin/login" className="hover:text-warm-white transition-colors">Admin</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-warm-white/10 pt-6 text-xs text-warm-white/50">
            <p>© {new Date().getFullYear()} HarvestLink. Built for farmers, by farmers.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
