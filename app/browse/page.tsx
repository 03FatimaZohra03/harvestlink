"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import LiveCountdown from "../_components/LiveCountdown";

type Category = { id: number; name: string };
type Produce = {
  id: string;
  name: string;
  description?: string | null;
  quantityAvailable: string;
  quantityUnit: string;
  pricePerUnit: string;
  currency: string;
  locationText: string;
  city?: string | null;
  availableUntil: string;
  status: string;
  imageUrl?: string;
  imageUrls?: string[];
  category?: { name: string } | null;
  seller?: { name: string; businessName?: string | null; city?: string | null };
};

const STATUS_COLORS: Record<string, string> = {
  AVAILABLE: "hl-status-available",
  RESERVED: "hl-status-reserved",
  SOLD: "hl-status-sold",
  EXPIRED: "hl-status-expired",
};

function BrowseContent() {
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [produce, setProduce] = useState<Produce[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [categoryId, setCategoryId] = useState(searchParams.get("categoryId") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [pincode, setPincode] = useState(searchParams.get("pincode") || "");

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then((d) => {
      if (d.ok) setCategories(d.categories);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (categoryId) params.set("categoryId", categoryId);
    if (city) params.set("city", city);
    if (pincode) params.set("pincode", pincode);
    params.set("page", String(currentPage));
    fetch(`/api/produce?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          setProduce(data.produce);
          setTotalPages(data.pagination.totalPages);
        }
        setLoading(false);
      });
  }, [search, categoryId, city, pincode, currentPage]);

  function clearAll() {
    setSearch("");
    setCategoryId("");
    setCity("");
    setPincode("");
    setCurrentPage(1);
  }

  const hasActiveFilters = search || categoryId || city || pincode;

  return (
    <main className="min-h-screen bg-cream">
      {/* Page header */}
      <div className="bg-warm-white border-b border-border-beige">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-earth-brown">Browse available produce</h1>
          <p className="text-sm text-muted mt-2">Fresh batches harvested locally — claim before time runs out.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        {/* Mobile filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden hl-btn-ghost w-full mb-4 flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">tune</span>
          {showFilters ? "Hide Filters" : "Show Filters"}
        </button>

        {/* Filter bar — horizontal on desktop, collapsible on mobile */}
        <div className={`${showFilters ? "block" : "hidden"} md:block mb-8`}>
          <div className="hl-card p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                type="search"
                placeholder="Search produce..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                className="hl-input"
              />
              <select
                value={categoryId}
                onChange={(e) => { setCategoryId(e.target.value); setCurrentPage(1); }}
                className="hl-input"
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => { setCity(e.target.value); setCurrentPage(1); }}
                className="hl-input"
              />
              <input
                type="text"
                placeholder="Pincode"
                value={pincode}
                onChange={(e) => { setPincode(e.target.value); setCurrentPage(1); }}
                className="hl-input"
              />
            </div>
            {hasActiveFilters && (
              <div className="mt-3">
                <button onClick={clearAll} className="text-xs text-olive hover:text-olive-hover font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">close</span>
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Produce grid */}
        {loading ? (
          <div className="text-center py-16 text-muted">Loading produce...</div>
        ) : produce.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-muted text-[32px]">search_off</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-earth-brown mb-1">No produce found</h3>
            <p className="text-sm text-muted">Try adjusting your filters or browse all available listings.</p>
            {hasActiveFilters && (
              <button onClick={clearAll} className="mt-4 hl-btn-ghost">Clear all filters</button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {produce.map((p) => (
                <Link
                  key={p.id}
                  href={`/produce/${p.id}`}
                  className="hl-card hl-card-hover overflow-hidden flex flex-col group"
                >
                  {/* Produce photo — 4:3 aspect ratio */}
                  <div className="aspect-[4/3] overflow-hidden bg-surface-container relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.imageUrl || p.imageUrls?.[0]}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Status badge — top right of photo */}
                    {p.status !== "AVAILABLE" && (
                      <span className={`absolute top-2 right-2 hl-pill ${STATUS_COLORS[p.status] || "hl-pill-gray"}`}>
                        {p.status}
                      </span>
                    )}
                    {/* Countdown badge — bottom left of photo */}
                    <div className="absolute bottom-2 left-2">
                      <LiveCountdown availableUntil={p.availableUntil} />
                    </div>
                  </div>
                  {/* Card body */}
                  <div className="p-4 flex-1 flex flex-col">
                    {p.category && (
                      <span className="text-xs text-muted uppercase tracking-wide">{p.category.name}</span>
                    )}
                    <h3 className="font-serif font-semibold text-lg text-earth-brown mt-1 mb-2">{p.name}</h3>
                    <div className="text-sm text-earth-brown mt-auto">
                      <span className="font-medium">{p.currency} {p.pricePerUnit}</span>
                      <span className="text-muted"> / {p.quantityUnit}</span>
                    </div>
                    <div className="text-xs text-muted mt-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">scale</span>
                      {p.quantityAvailable} {p.quantityUnit} available
                    </div>
                    <div className="text-xs text-muted mt-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      {p.city || p.locationText}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex gap-2 justify-center mt-12">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setCurrentPage(n)}
                    className={`w-10 h-10 rounded-lg border text-sm font-medium transition-colors ${
                      n === currentPage
                        ? "bg-olive text-warm-white border-olive"
                        : "bg-warm-white text-earth-brown border-border-beige hover:border-olive"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center text-muted">Loading...</div>}>
      <BrowseContent />
    </Suspense>
  );
}
