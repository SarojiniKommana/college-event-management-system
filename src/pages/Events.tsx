import { useState } from "react";
import { Search, Filter, Calendar, MapPin } from "lucide-react";
import Layout from "@/components/ui/Layout";
import EventCard from "@/components/ui/EventCard";
import EventRegistrationModal from "@/components/ui/EventRegistrationModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import eventWorkshop from "@/assets/event-workshop.jpg";
import eventHackathon from "@/assets/event-hackathon.jpg";
import eventCultural from "@/assets/event-cultural.jpg";
import eventSports from "@/assets/event-sports.jpg";
import eventSeminar from "@/assets/event-seminar.jpg";
import eventExhibition from "@/assets/event-exhibition.jpg";

const allEvents = [
  {
    id: "1",
    title: "Tech Innovation Hackathon 2026",
    description: "48-hour coding marathon to build innovative solutions for real-world problems. Teams compete for cash prizes and internship opportunities.",
    date: "January 15-17, 2026",
    time: "9:00 AM - 9:00 PM",
    venue: "Main Auditorium, Tech Block",
    image: eventHackathon,
    category: "Hackathon",
    attendees: 142,
    maxAttendees: 200,
  },
  {
    id: "2",
    title: "AI & Machine Learning Workshop",
    description: "Hands-on workshop on building ML models with Python and TensorFlow. Learn from industry experts.",
    date: "January 20, 2026",
    time: "10:00 AM - 4:00 PM",
    venue: "Computer Lab 3, IT Building",
    image: eventWorkshop,
    category: "Workshop",
    attendees: 45,
    maxAttendees: 50,
  },
  {
    id: "3",
    title: "Cultural Fest - Rhythms 2026",
    description: "Annual cultural extravaganza featuring music, dance, and art performances from colleges across the state.",
    date: "January 25-27, 2026",
    time: "5:00 PM - 10:00 PM",
    venue: "Open Air Theatre",
    image: eventCultural,
    category: "Cultural",
    attendees: 350,
    maxAttendees: 500,
  },
  {
    id: "4",
    title: "Inter-College Sports Meet",
    description: "Annual sports tournament featuring basketball, football, cricket, and athletics. Compete for glory!",
    date: "February 1-3, 2026",
    time: "8:00 AM - 6:00 PM",
    venue: "University Sports Complex",
    image: eventSports,
    category: "Sports",
    attendees: 280,
    maxAttendees: 400,
  },
  {
    id: "5",
    title: "Entrepreneurship Summit 2026",
    description: "Hear from successful entrepreneurs, pitch your startup ideas, and network with investors.",
    date: "February 10, 2026",
    time: "9:00 AM - 5:00 PM",
    venue: "Business School Auditorium",
    image: eventSeminar,
    category: "Seminar",
    attendees: 120,
    maxAttendees: 150,
  },
  {
    id: "6",
    title: "Science & Innovation Exhibition",
    description: "Showcase your research projects and innovations. Best projects get funding for further development.",
    date: "February 15-16, 2026",
    time: "10:00 AM - 6:00 PM",
    venue: "Science Block Exhibition Hall",
    image: eventExhibition,
    category: "Exhibition",
    attendees: 85,
    maxAttendees: 100,
  },
];

const categories = ["All", "Workshop", "Hackathon", "Cultural", "Sports", "Seminar", "Exhibition"];

const Events = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState<typeof allEvents[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const filteredEvents = allEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || event.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRegister = (id: string) => {
    const event = allEvents.find((e) => e.id === id);
    if (event) {
      setSelectedEvent(event);
      setIsModalOpen(true);
    }
  };

  const handleConfirmRegistration = (requiresHostel: boolean) => {
    toast({
      title: "Registration Successful!",
      description: requiresHostel
        ? "You're registered and hostel request has been submitted."
        : "You're registered for the event.",
    });
  };

  return (
    <Layout>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-light via-background to-secondary-light pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Explore Campus Events
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover workshops, hackathons, cultural fests, and more happening across campuses
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search events by name or venue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg rounded-xl border-2 border-border focus:border-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Category Tabs */}
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              {categories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="px-6 py-2 rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredEvents.length}</span> events
            </p>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  {...event}
                  onRegister={handleRegister}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">No events found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or category filter
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Registration Modal */}
      {selectedEvent && (
        <EventRegistrationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          event={selectedEvent}
          onConfirm={handleConfirmRegistration}
        />
      )}
    </Layout>
  );
};

export default Events;
