import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  Home,
  Ticket,
  Building,
  Award,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Clock,
  MapPin,
  ChevronRight,
  QrCode,
  Users,
  Edit,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/ui/StatCard";
import StatusBadge from "@/components/ui/StatusBadge";
import CollegeEntryPass from "@/components/ui/CollegeEntryPass";
import CertificateCard from "@/components/ui/CertificateCard";
import NotificationList from "@/components/ui/NotificationList";
import EditProfileModal from "@/components/ui/EditProfileModal";
import { useStudent } from "@/contexts/StudentContext"; // ✅ Use StudentContext
import eventHackathon from "@/assets/event-hackathon.jpg";
import eventWorkshop from "@/assets/event-workshop.jpg";

// Sample data (kept same as your existing setup)
const registeredEvents = [
  {
    id: "1",
    title: "Tech Innovation Hackathon 2026",
    date: "January 15-17, 2026",
    time: "9:00 AM - 9:00 PM",
    venue: "Main Auditorium, Tech Block",
    image: eventHackathon,
    status: "upcoming",
    daysLeft: 9,
  },
  {
    id: "2",
    title: "AI & Machine Learning Workshop",
    date: "January 20, 2026",
    time: "10:00 AM - 4:00 PM",
    venue: "Computer Lab 3, IT Building",
    image: eventWorkshop,
    status: "upcoming",
    daysLeft: 14,
  },
];

const hostelAllocation = {
  status: "confirmed" as const,
  hostelName: "Central Hostel Block A",
  roomNumber: "A-204",
  period: "January 15-27, 2026",
  checkIn: "January 14, 2026",
  checkOut: "January 28, 2026",
};

const certificates = [
  {
    id: "1",
    eventName: "Web Development Bootcamp 2025",
    eventDate: "November 10, 2025",
    issuedDate: "November 15, 2025",
    type: "participation" as const,
  },
  {
    id: "2",
    eventName: "Hackathon Champions 2025",
    eventDate: "October 5, 2025",
    issuedDate: "October 10, 2025",
    type: "winner" as const,
  },
];

const notifications = [
  {
    id: "1",
    title: "Event Starting Soon!",
    message: "Tech Innovation Hackathon starts in 10 minutes. Don't forget your entry pass!",
    time: "10 min ago",
    type: "warning" as const,
    read: false,
  },
  {
    id: "2",
    title: "Venue Change",
    message: "AI Workshop venue changed from Lab 2 to Lab 3 due to higher registrations.",
    time: "2 hours ago",
    type: "info" as const,
    read: false,
  },
  {
    id: "3",
    title: "Certificate Issued",
    message: "Your participation certificate for Web Development Bootcamp is ready.",
    time: "1 day ago",
    type: "success" as const,
    read: true,
  },
];

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const navigate = useNavigate();
  const [myEvents, setMyEvents] = useState(registeredEvents);
const [myCertificates, setMyCertificates] = useState(certificates);
const [myNotifications, setMyNotifications] = useState(notifications);
const [myHostel, setMyHostel] = useState(hostelAllocation);


  // ✅ Get student from context
  const { student, updateProfile, logout } = useStudent();

  // If student not loaded yet
  if (!student) {
    return <p className="p-6">Loading student profile...</p>;
  }

  const sidebarLinks = [
    { icon: Home, label: "Overview", value: "overview" },
    { icon: Ticket, label: "My Events", value: "events" },
    { icon: QrCode, label: "Entry Pass", value: "passes" },
    { icon: Building, label: "Hostel", value: "hostel" },
    { icon: Award, label: "Certificates", value: "certificates" },
    { icon: Bell, label: "Notifications", value: "notifications" },
    { icon: User, label: "Profile", value: "profile" },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 lg:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">CampusEvents</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {sidebarLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setActiveTab(link.value);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all relative ${
                  activeTab === link.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
                {link.value === "notifications" && unreadCount > 0 && (
                  <span className="absolute right-3 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-border">
            <button
              onClick={() => {
                logout();
                navigate("/student/login");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-xl border-b border-border px-4 lg:px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="flex items-center gap-4 ml-auto">
            {/* Notification Bell */}
            <button
              onClick={() => setActiveTab("notifications")}
              className="relative p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile */}
            <button
              onClick={() => setActiveTab("profile")}
              className="flex items-center gap-3 hover:bg-muted rounded-xl p-2 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-semibold">
                  {student.name.charAt(0)}
                </span>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-foreground">{student.name}</p>
                <p className="text-xs text-muted-foreground">{student.collegeId}</p>
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">
                  Welcome back, {student.name.split(" ")[0]}! 👋
                </h1>
                <p className="text-muted-foreground">
                  Here's what's happening with your events
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  title="Registered Events"
                  value={registeredEvents.length}
                  icon={Ticket}
                  variant="primary"
                />
                <StatCard
                  title="Upcoming Events"
                  value={2}
                  icon={Calendar}
                  variant="secondary"
                />
                <StatCard
                  title="Certificates"
                  value={certificates.length}
                  icon={Award}
                  variant="accent"
                />
                <StatCard
                  title="Events Attended"
                  value={5}
                  icon={Users}
                  variant="default"
                />
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Button
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2"
                  onClick={() => setActiveTab("passes")}
                >
                  <QrCode className="w-6 h-6 text-primary" />
                  <span className="text-sm">Entry Pass</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2"
                  onClick={() => setActiveTab("hostel")}
                >
                  <Building className="w-6 h-6 text-secondary" />
                  <span className="text-sm">Hostel Status</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2"
                  onClick={() => setActiveTab("certificates")}
                >
                  <Award className="w-6 h-6 text-accent" />
                  <span className="text-sm">Certificates</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2"
                  onClick={() => navigate("/events")}
                >
                  <Calendar className="w-6 h-6 text-warning" />
                  <span className="text-sm">Browse Events</span>
                </Button>
              </div>

              {/* ... keep all other content exactly the same ... */}
            </div>

          )}
          {/* My Events Tab */}
{activeTab === "events" && (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold">My Registered Events</h1>

    <div className="grid md:grid-cols-2 gap-4">
      {registeredEvents.map((event) => (
        <div key={event.id} className="bg-card p-4 rounded-xl border">
          <img src={event.image} className="rounded-lg mb-3" />
          <h3 className="font-semibold">{event.title}</h3>
          <p className="text-sm text-muted-foreground">{event.date}</p>
          <p className="text-sm">{event.venue}</p>
        </div>
      ))}
    </div>
  </div>
)}

{/* Entry Pass Tab */}
{activeTab === "passes" && (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold">My Entry Pass</h1>
    <CollegeEntryPass student={student} events={registeredEvents} />
  </div>
)}

{/* Hostel Tab */}
{activeTab === "hostel" && (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold">Hostel Allocation</h1>
    <StatusBadge status={hostelAllocation.status} />
    <div className="bg-card p-6 rounded-xl border">
      <p><b>Hostel:</b> {hostelAllocation.hostelName}</p>
      <p><b>Room:</b> {hostelAllocation.roomNumber}</p>
      <p><b>Stay:</b> {hostelAllocation.period}</p>
    </div>
  </div>
)}

{/* Certificates Tab */}
{activeTab === "certificates" && (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold">My Certificates</h1>
    <div className="grid md:grid-cols-2 gap-4">
      {certificates.map((cert) => (
        <CertificateCard key={cert.id} {...cert} />
      ))}
    </div>
  </div>
)}

{/* Notifications Tab */}
{activeTab === "notifications" && (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold">Notifications</h1>
    <NotificationList notifications={notifications} />
  </div>
)}


          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
              <div className="max-w-2xl">
                <div className="bg-card rounded-2xl border border-border p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center">
                        <span className="text-3xl font-bold text-primary-foreground">
                          {student.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-card-foreground">
                          {student.name}
                        </h2>
                        <p className="text-muted-foreground">{student.email}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowEditProfile(true)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">College</span>
                      <span className="font-medium text-card-foreground">{student.college}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Course</span>
                      <span className="font-medium text-card-foreground">
                        {student.course} - {student.branch}
                      </span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">College ID</span>
                      <span className="font-medium text-card-foreground">{student.collegeId}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={showEditProfile}
        onClose={() => setShowEditProfile(false)}
        profileData={{
          name: student.name,
          college: student.college,
          course: student.course,
          branch: student.branch,
          collegeId: student.collegeId,
        }}
        onSave={(updates) => updateProfile(updates)}
      />
    </div>
  );
};

export default StudentDashboard;
