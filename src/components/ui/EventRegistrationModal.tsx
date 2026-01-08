import { useState } from "react";
import { X, Calendar, MapPin, Clock, Users, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface EventRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: {
    id: string;
    title: string;
    date: string;
    time: string;
    venue: string;
    description: string;
  };
  onConfirm: (requiresHostel: boolean) => void;
}

type Step = "confirm" | "hostel" | "success";

const EventRegistrationModal = ({
  isOpen,
  onClose,
  event,
  onConfirm,
}: EventRegistrationModalProps) => {
  const [step, setStep] = useState<Step>("confirm");
  const [hostelRequired, setHostelRequired] = useState<boolean | null>(null);

  const handleConfirmRegistration = () => {
    setStep("hostel");
  };

  const handleHostelDecision = (requiresHostel: boolean) => {
    setHostelRequired(requiresHostel);
    onConfirm(requiresHostel);
    setStep("success");
  };

  const handleClose = () => {
    setStep("confirm");
    setHostelRequired(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {step === "confirm" && "Confirm Registration"}
            {step === "hostel" && "Hostel Accommodation"}
            {step === "success" && "Registration Successful!"}
          </DialogTitle>
        </DialogHeader>

        {step === "confirm" && (
          <div className="space-y-6">
            <div className="bg-muted rounded-xl p-4 space-y-3">
              <h4 className="font-semibold text-card-foreground">{event.title}</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{event.venue}</span>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground text-center">
              Are you sure you want to register for this event?
            </p>

            <div className="flex gap-3">
              <Button variant="outline" onClick={handleClose} className="flex-1">
                Cancel
              </Button>
              <Button variant="hero" onClick={handleConfirmRegistration} className="flex-1">
                Confirm Registration
              </Button>
            </div>
          </div>
        )}

        {step === "hostel" && (
          <div className="space-y-6">
            <div className="bg-primary-light rounded-xl p-4 text-center">
              <Building className="w-12 h-12 text-primary mx-auto mb-3" />
              <h4 className="font-semibold text-card-foreground mb-2">
                Do you require hostel accommodation for this event period?
              </h4>
              <p className="text-sm text-muted-foreground">
                Hostel allocation is time-based. One room covers all events during the same period.
              </p>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => handleHostelDecision(false)} 
                className="flex-1"
              >
                No, I don't need
              </Button>
              <Button 
                variant="hero" 
                onClick={() => handleHostelDecision(true)} 
                className="flex-1"
              >
                Yes, I need hostel
              </Button>
            </div>
          </div>
        )}

        {step === "success" && (
          <div className="space-y-6 text-center py-4">
            <div className="w-20 h-20 rounded-full bg-accent-light mx-auto flex items-center justify-center">
              <svg
                className="w-10 h-10 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <div>
              <h4 className="text-xl font-bold text-card-foreground mb-2">
                You're Registered!
              </h4>
              <p className="text-muted-foreground">
                You have successfully registered for <strong>{event.title}</strong>.
              </p>
            </div>

            {hostelRequired && (
              <div className="bg-warning-light rounded-xl p-4 text-left">
                <p className="text-sm text-warning font-medium">
                  🏨 Hostel request submitted. Allocation is in progress.
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Check your dashboard for status updates.
                </p>
              </div>
            )}

            <Button variant="hero" onClick={handleClose} className="w-full">
              View My Dashboard
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EventRegistrationModal;
