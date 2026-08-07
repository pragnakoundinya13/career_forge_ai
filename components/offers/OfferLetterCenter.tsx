"use client";

import { useState } from "react";
import { Award, CheckCircle2, Building2, Calendar, MapPin, Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shared/Chip";
import { OfferDetailModal } from "@/components/offers/OfferDetailModal";
import { usePlacementContext, OfferData } from "@/lib/context/PlacementContext";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

export function OfferLetterCenter() {
  const { offers, notification } = usePlacementContext();
  const [activeTab, setActiveTab] = useState<"Pending" | "Accepted" | "Declined">("Pending");
  const [selectedOffer, setSelectedOffer] = useState<OfferData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredOffers = offers.filter((o) => o.status === activeTab);

  return (
    <div className="flex flex-col gap-6">
      {notification && (
        <SuccessAlert title="Offer Notification" description={notification} />
      )}

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <Award className="size-5" />
          </div>
          <h1 className="text-headline-md text-on-surface">Offer Letter Center</h1>
        </div>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          Review, evaluate compensation packages, and digitally accept official campus placement offers.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-outline-variant/60 bg-surface-container px-4 gap-2 rounded-xl">
        {(["Pending", "Accepted", "Declined"] as const).map((tab) => {
          const count = offers.filter((o) => o.status === tab).length;
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 border-b-2 px-4 py-3 text-label-sm font-bold transition-all ${
                isActive
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {tab} Offers
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                  isActive ? "bg-primary text-on-primary" : "bg-surface-variant text-on-surface-variant"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Offer Cards List */}
      {filteredOffers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-12 text-center">
          <Award className="size-8 text-on-surface-variant" />
          <h3 className="mt-2 text-label-lg font-bold text-on-surface">No {activeTab.toLowerCase()} offers found</h3>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Offers will appear here once campus recruiters issue official placement letters.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredOffers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-low p-5 shadow-sm transition-all hover:border-primary/50 space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-container font-extrabold text-primary text-headline-sm">
                      {offer.companyInitial}
                    </div>
                    <div>
                      <h3 className="text-label-lg font-bold text-on-surface">{offer.company}</h3>
                      <p className="text-body-sm text-on-surface-variant">{offer.roleTitle}</p>
                    </div>
                  </div>
                  <Chip variant="primary">{offer.ctcPackage}</Chip>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-body-sm text-on-surface-variant rounded-lg border border-outline-variant/50 bg-surface p-3">
                  <div>
                    <strong className="text-on-surface">Location:</strong> {offer.location}
                  </div>
                  <div>
                    <strong className="text-on-surface">Joining:</strong> {offer.joiningDate}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-outline-variant/60 pt-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedOffer(offer);
                    setModalOpen(true);
                  }}
                >
                  View Offer Details
                  <ArrowRight className="size-3.5" />
                </Button>

                {offer.status === "Pending" && (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-500 font-bold"
                    onClick={() => {
                      setSelectedOffer(offer);
                      setModalOpen(true);
                    }}
                  >
                    <CheckCircle2 className="size-3.5" />
                    Accept Offer
                  </Button>
                )}

                {offer.status === "Accepted" && (
                  <span className="text-label-sm font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="size-3.5" />
                    Offer Accepted
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Offer Detail Modal */}
      {selectedOffer && (
        <OfferDetailModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          offer={selectedOffer}
        />
      )}
    </div>
  );
}
