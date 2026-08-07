"use client";

import { useState } from "react";
import { X, Award, CheckCircle2, Download, Building2, Calendar, MapPin, DollarSign, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { usePlacementContext, OfferData } from "@/lib/context/PlacementContext";

interface OfferDetailModalProps {
  open: boolean;
  onClose: () => void;
  offer: OfferData;
}

export function OfferDetailModal({
  open,
  onClose,
  offer,
}: OfferDetailModalProps) {
  const { acceptOffer, declineOffer } = usePlacementContext();
  const [acceptedSuccess, setAcceptedSuccess] = useState(false);

  if (!open) return null;

  function handleAccept() {
    acceptOffer(offer.id);
    setAcceptedSuccess(true);
    setTimeout(() => {
      setAcceptedSuccess(false);
      onClose();
    }, 2500);
  }

  function handleDecline() {
    declineOffer(offer.id);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 bg-surface-container">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 font-bold">
              <Award className="size-5" />
            </div>
            <div>
              <h2 className="text-headline-sm font-bold text-on-surface">Official Placement Offer Letter</h2>
              <p className="text-body-sm text-on-surface-variant">{offer.company} • {offer.roleTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {acceptedSuccess && (
            <SuccessAlert
              title="Offer Accepted!"
              description={`Congratulations! You have officially accepted the ${offer.roleTitle} offer from ${offer.company}.`}
            />
          )}

          {/* Letterhead Container */}
          <div className="rounded-xl border border-outline-variant bg-surface p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-container text-headline-md font-extrabold text-primary">
                  {offer.companyInitial}
                </div>
                <div>
                  <h3 className="text-headline-sm font-bold text-on-surface">{offer.company}</h3>
                  <p className="text-body-sm text-on-surface-variant">Global Engineering & Technology Campus Drives</p>
                </div>
              </div>
              <span className="text-label-sm font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Official Offer
              </span>
            </div>

            <p className="text-body-md text-on-surface leading-relaxed">
              Dear Candidate, We are pleased to formally offer you the position of <strong>{offer.roleTitle}</strong> at <strong>{offer.company}</strong>. Your technical performance during our campus placement evaluation was outstanding.
            </p>

            {/* Compensation Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                <span className="text-[11px] text-on-surface-variant uppercase font-bold">Total CTC</span>
                <p className="mt-0.5 text-headline-sm font-extrabold text-primary">{offer.ctcPackage}</p>
              </div>

              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                <span className="text-[11px] text-on-surface-variant uppercase font-bold">Base Pay</span>
                <p className="mt-0.5 text-label-lg font-bold text-on-surface">{offer.baseSalary}</p>
              </div>

              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                <span className="text-[11px] text-on-surface-variant uppercase font-bold">Joining Bonus</span>
                <p className="mt-0.5 text-label-lg font-bold text-on-surface">{offer.bonus}</p>
              </div>
            </div>

            {/* Logistics & Manager */}
            <div className="grid gap-3 text-body-sm sm:grid-cols-2 border-t border-outline-variant/60 pt-4 text-on-surface-variant">
              <div>
                <strong className="text-on-surface">Location:</strong> {offer.location}
              </div>
              <div>
                <strong className="text-on-surface">Expected Joining Date:</strong> {offer.joiningDate}
              </div>
              <div>
                <strong className="text-on-surface">Reporting Manager:</strong> {offer.manager}
              </div>
              <div>
                <strong className="text-on-surface">Offer Valid Until:</strong> {offer.offerDate}
              </div>
            </div>

            {/* Benefits */}
            <div className="rounded-lg border border-outline-variant/60 bg-surface-container-low p-3.5 space-y-1 text-body-sm text-on-surface-variant">
              <strong className="text-on-surface">Included Benefits:</strong>
              <p>• Premium Comprehensive Health Insurance</p>
              <p>• $2,500 Home Office & Tech Equipment Allowance</p>
              <p>• Annual Upskilling & Conference Sponsorship Budget</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-outline-variant p-4 flex flex-wrap justify-between items-center bg-surface-container gap-2">
          <Button variant="outline" size="sm" onClick={() => alert("Downloading PDF Offer Summary...")}>
            <Download className="size-4" />
            Download PDF
          </Button>

          {offer.status === "Pending" && (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleDecline}>
                Decline
              </Button>
              <Button size="sm" onClick={handleAccept} className="bg-emerald-600 hover:bg-emerald-500 font-bold">
                <CheckCircle2 className="size-4" />
                Accept Offer
              </Button>
            </div>
          )}

          {offer.status === "Accepted" && (
            <span className="text-label-md font-bold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-400" />
              Offer Accepted
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
