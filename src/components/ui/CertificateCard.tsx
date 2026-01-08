import { Download, Calendar, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CertificateCardProps {
  id: string;
  eventName: string;
  eventDate: string;
  issuedDate: string;
  type: "participation" | "winner" | "organizer";
}

const CertificateCard = ({
  id,
  eventName,
  eventDate,
  issuedDate,
  type,
}: CertificateCardProps) => {
  const typeConfig = {
    participation: {
      label: "Participation",
      color: "bg-primary-light text-primary",
    },
    winner: {
      label: "Winner",
      color: "bg-accent-light text-accent",
    },
    organizer: {
      label: "Organizer",
      color: "bg-secondary-light text-secondary",
    },
  };

  const config = typeConfig[type];

  return (
    <div className="bg-card rounded-2xl border border-border p-5 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
          <Award className="w-6 h-6 text-primary-foreground" />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${config.color}`}>
          {config.label}
        </span>
      </div>

      <h4 className="font-bold text-card-foreground mb-2 line-clamp-2">
        {eventName}
      </h4>

      <div className="space-y-1 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Event: {eventDate}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Issued: {issuedDate}
        </p>
      </div>

      <Button variant="outline" size="sm" className="w-full gap-2">
        <Download className="w-4 h-4" />
        Download Certificate
      </Button>
    </div>
  );
};

export default CertificateCard;
