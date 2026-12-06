"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import LiveCountdown from "../../_components/LiveCountdown";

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
  state?: string | null;
  pincode?: string | null;
  harvestDate?: string | null;
  availableUntil: string;
  status: string;
  pickupNotes?: string | null;
  imageUrl?: string;
  imageUrls?: string[];
  category?: { name: string };
  seller?: { name: string; businessName?: string | null; city?: string | null; state?: string | null; phone?: string | null };
  isOwner?: boolean;
  canRequest?: boolean;
};

const STATUS_LABELS: Record<string, string> = {
  AVAILABLE: "Available",
  RESERVED: "Reserved",
  SOLD: "Sold",
  EXPIRED: "Expired",
};

export default function ProduceDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [produce, setProduce] = useState<Produce | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/produce/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setProduce(data.produce);
        else setNotFound(true);
      });
  }, [params.id]);

  if (notFound) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-muted text-[32px]">error</span>
          </div>
          <h1 className="font-serif text-2xl font-semibold text-earth-brown mb-2">Produce not found</h1>
          <p className="text-sm text-muted mb-6">This listing may have been removed or is no longer available.</p>
          <Link href="/browse" className="hl-btn-primary inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back to browse
          </Link>
        </div>
      </main>
    );
  }

  if (!produce) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-muted">Loading...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream">
      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
        {/* Back link */}
        <Link href="/browse" className="inline-flex items-center gap-1 text-sm text-olive hover:text-olive-hover font-medium mb-6">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to browse
        </Link>

        {/* Two-column layout: photo | info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT — Large product photo */}
          <div className="hl-card overflow-hidden">
            <div className="aspect-square overflow-hidden bg-surface-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={produce.imageUrl || produce.imageUrls?.[0]}
                alt={produce.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT — Product info */}
          <div className="flex flex-col">
            {/* Category + status */}
            <div className="flex items-center gap-3 mb-2">
              {produce.category && (
                <span className="text-xs text-muted uppercase tracking-wide">{produce.category.name}</span>
              )}
              <span className={`hl-pill ${produce.status === "AVAILABLE" ? "hl-status-available" : produce.status === "RESERVED" ? "hl-status-reserved" : produce.status === "SOLD" ? "hl-status-sold" : "hl-status-expired"}`}>
                {STATUS_LABELS[produce.status] || produce.status}
              </span>
            </div>

            {/* Name — Fraunces serif */}
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-earth-brown mb-3">{produce.name}</h1>

            {/* Description */}
            {produce.description && (
              <p className="text-sm text-muted mb-6 leading-relaxed">{produce.description}</p>
            )}

            {/* Price + quantity — prominent */}
            <div className="hl-card p-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-muted uppercase tracking-wide mb-1">Price</div>
                  <div className="font-serif text-2xl font-semibold text-earth-brown">
                    {produce.currency} {produce.pricePerUnit}
                    <span className="text-sm text-muted font-sans font-normal"> / {produce.quantityUnit}</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wide mb-1">Available</div>
                  <div className="font-serif text-2xl font-semibold text-earth-brown">
                    {produce.quantityAvailable}
                    <span className="text-sm text-muted font-sans font-normal"> {produce.quantityUnit}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown — prominent */}
            {produce.status === "AVAILABLE" && (
              <div className="mb-4">
                <LiveCountdown availableUntil={produce.availableUntil} variant="large" />
              </div>
            )}

            {/* Location + harvest date */}
            <div className="space-y-2 mb-6 text-sm">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-olive mt-0.5">location_on</span>
                <div>
                  <div className="text-earth-brown">{produce.locationText}</div>
                  {(produce.city || produce.state || produce.pincode) && (
                    <div className="text-xs text-muted">
                      {[produce.city, produce.state, produce.pincode].filter(Boolean).join(", ")}
                    </div>
                  )}
                </div>
              </div>
              {produce.harvestDate && (
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] text-olive mt-0.5">agriculture</span>
                  <div>
                    <div className="text-earth-brown">Harvested {new Date(produce.harvestDate).toLocaleDateString()}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Pickup notes */}
            {produce.pickupNotes && (
              <div className="mb-6">
                <div className="text-xs text-muted uppercase tracking-wide mb-2">Pickup notes</div>
                <div className="hl-card p-3 text-sm text-earth-brown">{produce.pickupNotes}</div>
              </div>
            )}

            {/* Seller info */}
            {produce.seller && (
              <div className="mb-6">
                <div className="text-xs text-muted uppercase tracking-wide mb-2">Seller</div>
                <div className="hl-card p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-olive-tint flex items-center justify-center">
                    <span className="material-symbols-outlined text-olive text-[20px]">person</span>
                  </div>
                  <div>
                    <div className="font-medium text-earth-brown">{produce.seller.businessName || produce.seller.name}</div>
                    {produce.seller.city && (
                      <div className="text-xs text-muted">{produce.seller.city}{produce.seller.state ? `, ${produce.seller.state}` : ""}</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons — depends on user role */}
            <div className="mt-auto">
              {produce.isOwner ? (
                <Link
                  href={`/dashboard/seller/listings/${produce.id}/edit`}
                  className="hl-btn-ghost w-full inline-flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                  Edit this listing
                </Link>
              ) : produce.canRequest ? (
                <Link
                  href={`/produce/${produce.id}/request`}
                  className="hl-btn-primary w-full inline-flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                  Send Request
                </Link>
              ) : (
                <button
                  onClick={() => router.push("/login?next=" + encodeURIComponent(`/produce/${produce.id}`))}
                  className="hl-btn-primary w-full inline-flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">login</span>
                  Log in to send a request
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
