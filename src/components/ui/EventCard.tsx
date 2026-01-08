import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  image: string;
  category: string;
  attendees?: number;
  maxAttendees?: number;
  onRegister?: (id: string) => void;
}

const EventCard = ({
  id,
  title,
  description,
  date,
  time,
  venue,
  image,
  category,
  attendees = 0,
  maxAttendees = 100,
  onRegister,
}: EventCardProps) => {
  const spotsLeft = maxAttendees - attendees;
  const isAlmostFull = spotsLeft <= 10;

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        
        {/* Category Badge */}
        <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
          {category}
        </Badge>
        
        {/* Spots Left */}
        {isAlmostFull && (
          <Badge className="absolute top-4 right-4 bg-warning text-warning-foreground">
            Only {spotsLeft} spots left!
          </Badge>
        )}
      </div>

      {/* Event Details */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-card-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        {/* Event Meta */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{venue}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            <span>{attendees} / {maxAttendees} registered</span>
          </div>
        </div>

        {/* Register Button */}
        <Button
          onClick={() => onRegister?.(id)}
          className="w-full"
          variant="hero"
        >
          Register Now
        </Button>
      </div>
    </div>
  );
};

export default EventCard;
