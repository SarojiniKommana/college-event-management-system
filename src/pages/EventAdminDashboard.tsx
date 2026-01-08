import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  Users,
  CheckCircle,
  Bell,
  QrCode,
  Award,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Search,
  Send,
  Download,
  RefreshCw,
  UserCheck,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import StatCard from "@/components/ui/StatCard";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const events = [
  { id: "1", name: "Tech Innovation Hackathon 2026", date: "January 15-17, 2026" },
  { id: "2", name: "AI & Machine Learning Workshop", date: "January 20, 2026" },
  { id: "3", name: "Cultural Fest - Rhythms 2026", date: "January 25-27, 2026" },
];

const registrationsData: Record<string, Array<{ id: string; name: string; college: string; email: string; status: "registered" | "attended" | "absent"; checkInTime?: string }>> = {
  "1": [
    { id: "r1", name: "Alex Johnson", college: "NIT", email: "alex@nit.edu", status: "attended", checkInTime: "9:05 AM" },
    { id: "r2", name: "Sarah Smith", college: "NIT", email: "sarah@nit.edu", status: "attended", checkInTime: "9:12 AM" },
    { id: "r3", name: "Mike Chen", college: "IIT", email: "mike@iit.edu", status: "registered" },
    { id: "r4", name: "Emily Davis", college: "State Engineering", email: "emily@sec.edu", status: "registered" },
    { id: "r5", name: "John Wilson", college: "NIT", email: "john@nit.edu", status: "absent" },
  ],
  "2": [
    { id: "r6", name: "Lisa Brown", college: "IIT", email: "lisa@iit.edu", status: "registered" },
    { id: "r7", name: "David Lee", college: "NIT", email: "david@nit.edu", status: "registered" },
  ],
  "3": [
    { id: "r8", name: "Anna White", college: "Central College", email: "anna@cc.edu", status: "registered" },
  ],
};

const EventAdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("registrations");
  const [selectedEvent, setSelectedEvent] = useState<string>("");
  const [showQRModal, setShowQRModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [notificationTitle, setNotificationTitle] = useState("");
  const [notificationMessage, setNotificationMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [registrations, setRegistrations] = useState(registrationsData);
  const navigate = useNavigate();
  const { toast } = useToast();

  const currentEvent = events.find((e) => e.id === selectedEvent);
  const currentRegistrations = selectedEvent ? registrations[selectedEvent] || [] : [];
  
  const filteredRegistrations = currentRegistrations.filter(
    (r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: currentRegistrations.length,
    attended: currentRegistrations.filter((r) => r.status === "attended").length,
    pending: currentRegistrations.filter((r) => r.status === "registered").length,
    absent: currentRegistrations.filter((r) => r.status === "absent").length,
  };

  const handleMarkAttendance = (regId: string) => {
    setRegistrations((prev) => ({
      ...prev,
      [selectedEvent]: prev[selectedEvent].map((r) =>
        r.id === regId
          ? { ...r, status: "attended" as const, checkInTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
          : r
      ),
    }));
    toast({
      title: "Attendance Marked",
      description: "Student attendance has been recorded.",
    });
  };

  const handleSendNotification = () => {
    if (!notificationTitle || !notificationMessage) {
      toast({
        title: "Missing Fields",
        description: "Please fill in both title and message.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Notification Sent",
      description: `Notification sent to ${stats.total} registered students.`,
    });
    setShowNotificationModal(false);
    setNotificationTitle("");
    setNotificationMessage("");
  };

  const handleIssueCertificates = () => {
    toast({
      title: "Certificates Issued",
      description: `Certificates issued to ${stats.attended} attendees.`,
    });
    setShowCertificateModal(false);
  };

  const sidebarLinks = [
    { icon: Users, label: "Registrations", value: "registrations" },
    { icon: CheckCircle, label: "Attendance", value: "attendance" },
    { icon: QrCode, label: "Generate QR", value: "qr" },
    { icon: Award, label: "Certificates", value: "certificates" },
    { icon: Bell, label: "Notifications", value: "notifications" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 lg:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">Event Admin</span>
            </Link>
          </div>

          {/* Event Selector */}
          <div className="p-4 border-b border-border">
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              Select Event
            </label>
            <Select value={selectedEvent} onValueChange={setSelectedEvent}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose an event" />
              </SelectTrigger>
              <SelectContent>
                {events.map((event) => (
                  <SelectItem key={event.id} value={event.id}>
                    {event.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {sidebarLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setActiveSection(link.value);
                  setSidebarOpen(false);
                }}
                disabled={!selectedEvent}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeSection === link.value && selectedEvent
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                } ${!selectedEvent ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-border">
            <button
              onClick={() => navigate("/admin/login")}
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
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-xl border-b border-border px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2">
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div>
              <h1 className="text-lg font-bold text-foreground">
                {currentEvent ? currentEvent.name : "Select an Event"}
              </h1>
              {currentEvent && (
                <p className="text-sm text-muted-foreground">{currentEvent.date}</p>
              )}
            </div>
          </div>
          {selectedEvent && (
            <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          )}
        </header>

        <main className="flex-1 p-4 lg:p-6 space-y-6">
          {!selectedEvent ? (
            <div className="flex flex-col items-center justify-center h-96 text-center">
              <Calendar className="w-16 h-16 text-muted-foreground mb-4" />
              <h2 className="text-xl font-bold text-foreground mb-2">No Event Selected</h2>
              <p className="text-muted-foreground mb-4">
                Please select an event from the sidebar to view its dashboard.
              </p>
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Registrations" value={stats.total} icon={Users} variant="primary" />
                <StatCard title="Checked In" value={stats.attended} icon={CheckCircle} variant="accent" />
                <StatCard title="Pending Check-in" value={stats.pending} icon={Clock} variant="secondary" />
                <StatCard title="Certificates Issued" value={0} icon={Award} variant="default" />
              </div>

              {/* Quick Actions */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="text-lg font-bold text-foreground mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Button variant="hero" onClick={() => setShowQRModal(true)}>
                    <QrCode className="w-4 h-4 mr-2" />
                    Generate Feedback QR
                  </Button>
                  <Button variant="outline" onClick={() => setShowCertificateModal(true)}>
                    <Award className="w-4 h-4 mr-2" />
                    Issue Certificates
                  </Button>
                  <Button variant="outline" onClick={() => setShowNotificationModal(true)}>
                    <Bell className="w-4 h-4 mr-2" />
                    Send Notification
                  </Button>
                </div>
              </div>

              {/* Registrations / Attendance Section */}
              {(activeSection === "registrations" || activeSection === "attendance") && (
                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                  <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <h2 className="text-lg font-bold text-foreground">
                      {activeSection === "attendance" ? "Attendance Portal" : "Registrations"}
                    </h2>
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search students..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                            Student
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                            College
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                            Status
                          </th>
                          {activeSection === "attendance" && (
                            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                              Check-in Time
                            </th>
                          )}
                          <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {filteredRegistrations.map((reg) => (
                          <tr key={reg.id} className="hover:bg-muted/50">
                            <td className="px-4 py-4">
                              <div>
                                <p className="font-medium text-card-foreground">{reg.name}</p>
                                <p className="text-sm text-muted-foreground">{reg.email}</p>
                              </div>
                            </td>
                            <td className="px-4 py-4 text-sm text-muted-foreground">
                              {reg.college}
                            </td>
                            <td className="px-4 py-4">
                              <StatusBadge
                                status={
                                  reg.status === "attended"
                                    ? "confirmed"
                                    : reg.status === "absent"
                                    ? "notAvailable"
                                    : "pending"
                                }
                                label={
                                  reg.status === "attended"
                                    ? "Attended"
                                    : reg.status === "absent"
                                    ? "Absent"
                                    : "Registered"
                                }
                              />
                            </td>
                            {activeSection === "attendance" && (
                              <td className="px-4 py-4 text-sm text-muted-foreground">
                                {reg.checkInTime || "-"}
                              </td>
                            )}
                            <td className="px-4 py-4 text-right">
                              {reg.status === "registered" && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleMarkAttendance(reg.id)}
                                >
                                  <UserCheck className="w-4 h-4 mr-1" />
                                  Mark Present
                                </Button>
                              )}
                              {reg.status === "attended" && (
                                <span className="text-sm text-accent font-medium">✓ Checked In</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredRegistrations.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">
                      No registrations found.
                    </div>
                  )}
                </div>
              )}

              {/* QR Section */}
              {activeSection === "qr" && (
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="text-lg font-bold text-foreground mb-4">QR Code Management</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-muted rounded-xl p-6 text-center">
                      <div className="w-48 h-48 mx-auto bg-background rounded-xl flex items-center justify-center mb-4 border-2 border-dashed border-border">
                        <QrCode className="w-32 h-32 text-foreground" />
                      </div>
                      <p className="font-medium text-card-foreground">Feedback QR Code</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Students scan to submit feedback
                      </p>
                      <Button variant="hero" onClick={() => setShowQRModal(true)}>
                        <Download className="w-4 h-4 mr-2" />
                        Download QR
                      </Button>
                    </div>
                    <div className="bg-muted rounded-xl p-6 text-center">
                      <div className="w-48 h-48 mx-auto bg-background rounded-xl flex items-center justify-center mb-4 border-2 border-dashed border-border">
                        <QrCode className="w-32 h-32 text-foreground" />
                      </div>
                      <p className="font-medium text-card-foreground">Attendance QR Code</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Auto-marks attendance on scan
                      </p>
                      <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Download QR
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Certificates Section */}
              {activeSection === "certificates" && (
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="text-lg font-bold text-foreground mb-4">Certificate Management</h2>
                  <div className="bg-muted rounded-xl p-6 text-center">
                    <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-card-foreground mb-2">
                      Issue Certificates
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Generate and send certificates to {stats.attended} attendees
                    </p>
                    <Button variant="hero" onClick={() => setShowCertificateModal(true)}>
                      <Award className="w-4 h-4 mr-2" />
                      Issue All Certificates
                    </Button>
                  </div>
                </div>
              )}

              {/* Notifications Section */}
              {activeSection === "notifications" && (
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="text-lg font-bold text-foreground mb-4">Send Notification</h2>
                  <div className="max-w-xl space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Title
                      </label>
                      <Input
                        placeholder="Notification title..."
                        value={notificationTitle}
                        onChange={(e) => setNotificationTitle(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Message
                      </label>
                      <Textarea
                        placeholder="Type your message here..."
                        value={notificationMessage}
                        onChange={(e) => setNotificationMessage(e.target.value)}
                        rows={4}
                      />
                    </div>
                    <div className="bg-muted rounded-xl p-4">
                      <p className="text-sm text-muted-foreground">
                        This notification will be sent to <strong>{stats.total}</strong> registered students.
                      </p>
                    </div>
                    <Button variant="hero" onClick={handleSendNotification}>
                      <Send className="w-4 h-4 mr-2" />
                      Send Notification
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* QR Modal */}
      <Dialog open={showQRModal} onOpenChange={setShowQRModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Feedback QR Code</DialogTitle>
          </DialogHeader>
          <div className="py-6 text-center">
            <div className="w-64 h-64 mx-auto bg-muted rounded-xl flex items-center justify-center mb-4">
              <QrCode className="w-48 h-48 text-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">
              Students scan this QR to submit feedback. Attendance is auto-marked upon submission.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowQRModal(false)}>
              Close
            </Button>
            <Button variant="hero">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Notification Modal */}
      <Dialog open={showNotificationModal} onOpenChange={setShowNotificationModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Notification</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Title</label>
              <Input
                placeholder="Notification title..."
                value={notificationTitle}
                onChange={(e) => setNotificationTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
              <Textarea
                placeholder="Type your message..."
                value={notificationMessage}
                onChange={(e) => setNotificationMessage(e.target.value)}
                rows={4}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Sending to {stats.total} registered students.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNotificationModal(false)}>
              Cancel
            </Button>
            <Button variant="hero" onClick={handleSendNotification}>
              <Send className="w-4 h-4 mr-2" />
              Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Certificate Modal */}
      <Dialog open={showCertificateModal} onOpenChange={setShowCertificateModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Issue Certificates</DialogTitle>
          </DialogHeader>
          <div className="py-6 text-center">
            <Award className="w-16 h-16 text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">
              Are you sure you want to issue certificates to <strong>{stats.attended}</strong> attendees?
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCertificateModal(false)}>
              Cancel
            </Button>
            <Button variant="hero" onClick={handleIssueCertificates}>
              <Award className="w-4 h-4 mr-2" />
              Issue Certificates
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EventAdminDashboard;
