import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/ui/Layout";
import EventCard from "@/components/ui/EventCard";
import { Calendar, Users, Award, Building, ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import eventWorkshop from "@/assets/event-workshop.jpg";
import eventHackathon from "@/assets/event-hackathon.jpg";
import eventCultural from "@/assets/event-cultural.jpg";

const featuredEvents = [
  {
    id: "1",
    title: "Tech Innovation Hackathon 2026",
    description: "48-hour coding marathon to build innovative solutions for real-world problems.",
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
    description: "Hands-on workshop on building ML models with Python and TensorFlow.",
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
    description: "Annual cultural extravaganza featuring music, dance, and art performances.",
    date: "January 25-27, 2026",
    time: "5:00 PM - 10:00 PM",
    venue: "Open Air Theatre",
    image: eventCultural,
    category: "Cultural",
    attendees: 350,
    maxAttendees: 500,
  },
];

const features = [
  {
    icon: Calendar,
    title: "Easy Registration",
    description: "Register for events in just a few clicks with our streamlined process.",
  },
  {
    icon: Building,
    title: "Hostel Allocation",
    description: "Time-based hostel allocation for out-of-campus students attending events.",
  },
  {
    icon: Award,
    title: "Digital Certificates",
    description: "Receive instant digital certificates after event completion.",
  },
  {
    icon: Users,
    title: "Entry Management",
    description: "QR-based entry passes for seamless event check-in and attendance.",
  },
];

const stats = [
  { value: "500+", label: "Events Hosted" },
  { value: "15K+", label: "Students Registered" },
  { value: "50+", label: "Partner Colleges" },
  { value: "98%", label: "Satisfaction Rate" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Campus events"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-foreground/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center pt-20">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm text-primary-foreground font-medium">
                New: AI-powered event recommendations
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Discover & Register for{" "}
              <span className="bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">
                Amazing Campus Events
              </span>
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Your centralized platform for discovering workshops, hackathons, cultural fests, 
              and more. Register, get hostel allocation, and receive digital entry passes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/events" className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Explore Events
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="xl" 
                className="bg-white/20 backdrop-blur-sm border-2 border-white/40 text-white hover:bg-white/30"
              >
                <Link to="/student/login" className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Student Login
                </Link>
              </Button>
            </div>

            {/* Admin Login Button */}
            <div className="mt-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-transparent border-2 border-white/30 text-white/90 hover:bg-white/10 hover:text-white"
              >
                <Link to="/admin/login" className="flex items-center">
                  <Building className="w-4 h-4 mr-2" />
                  Admin Login
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-primary-foreground/20">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-primary-foreground/70 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need in One Place
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform simplifies campus event management for students and administrators alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Featured Events
              </h2>
              <p className="text-muted-foreground">
                Don't miss out on these upcoming events
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/events">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard
                key={event.id}
                {...event}
                onRegister={() => {}}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes with our simple registration process
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

              {[
                {
                  step: "1",
                  title: "Create Your Account",
                  description: "Sign up with your college details and create your student profile.",
                },
                {
                  step: "2",
                  title: "Browse & Register",
                  description: "Explore events and register for the ones that interest you.",
                },
                {
                  step: "3",
                  title: "Request Hostel (Optional)",
                  description: "If you need accommodation, request hostel allocation for the event period.",
                },
                {
                  step: "4",
                  title: "Get Your Entry Pass",
                  description: "Receive a digital entry pass with QR code for seamless check-in.",
                },
              ].map((item, index) => (
                <div key={item.step} className="relative flex gap-6 mb-8 last:mb-0">
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0">
                    <span className="text-2xl font-bold text-primary-foreground">
                      {item.step}
                    </span>
                  </div>
                  <div className="flex-1 pt-3">
                    <h3 className="text-xl font-bold text-card-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-primary rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Join the Community?
              </h2>
              <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
                Create your account today and start exploring hundreds of campus events 
                happening near you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  asChild 
                  size="xl" 
                  className="bg-white text-primary hover:bg-white/90"
                >
                  <Link to="/student/signup" className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button 
                  asChild 
                  size="xl"
                  className="bg-white/20 border-2 border-white/40 text-white hover:bg-white/30"
                >
                  <Link to="/admin/login" className="flex items-center">
                    <Building className="w-5 h-5 mr-2" />
                    Admin Portal
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
