import { QrCode, Calendar, MapPin, User, Building } from "lucide-react";

interface EntryPassProps {
  studentName: string;
  college: string;
  eventName: string;
  eventDate: string;
  venue: string;
  passId: string;
  qrCode?: string;
}

const EntryPass = ({
  studentName,
  college,
  eventName,
  eventDate,
  venue,
  passId,
}: EntryPassProps) => {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Pass Container */}
      <div className="bg-gradient-primary rounded-3xl p-1 shadow-xl">
        <div className="bg-card rounded-[22px] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-primary px-6 py-4 text-center">
            <h3 className="text-primary-foreground font-bold text-lg">
              Campus Event Pass
            </h3>
            <p className="text-primary-foreground/80 text-sm">
              {passId}
            </p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Event Name */}
            <div className="text-center pb-4 border-b border-border">
              <h4 className="text-xl font-bold text-card-foreground">
                {eventName}
              </h4>
            </div>

            {/* Details */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Student Name</p>
                  <p className="font-semibold text-card-foreground">{studentName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-light flex items-center justify-center">
                  <Building className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">College</p>
                  <p className="font-semibold text-card-foreground">{college}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-semibold text-card-foreground">{eventDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-warning-light flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Venue</p>
                  <p className="font-semibold text-card-foreground">{venue}</p>
                </div>
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="pt-4 border-t border-border">
              <div className="w-32 h-32 mx-auto bg-muted rounded-xl flex items-center justify-center">
                <QrCode className="w-20 h-20 text-muted-foreground" />
              </div>
              <p className="text-center text-xs text-muted-foreground mt-2">
                Scan for verification
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-muted px-6 py-3 text-center">
            <p className="text-xs text-muted-foreground">
              Present this pass at the event entrance
            </p>
          </div>
        </div>
      </div>

      {/* Decorative holes */}
      <div className="absolute left-0 top-1/2 -translate-x-1/2 w-6 h-6 bg-background rounded-full" />
      <div className="absolute right-0 top-1/2 translate-x-1/2 w-6 h-6 bg-background rounded-full" />
    </div>
  );
};

export default EntryPass;
