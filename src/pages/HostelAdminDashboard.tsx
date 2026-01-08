import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Building,
  Users,
  BedDouble,
  Clock,
  Upload,
  LogOut,
  Menu,
  X,
  Search,
  Check,
  RefreshCw,
  FileUp,
  Home,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

interface HostelRequest {
  id: string;
  name: string;
  college: string;
  collegeId: string;
  period: string;
  status: "pending" | "confirmed" | "inProgress" | "notAvailable";
  room?: string;
}

interface Room {
  id: string;
  number: string;
  hostel: string;
  capacity: number;
  occupied: number;
  occupants: Array<{ name: string; college: string }>;
}

const initialRequests: HostelRequest[] = [
  { id: "1", name: "Alex Johnson", college: "NIT", collegeId: "2024CS042", status: "pending", period: "Jan 15-27" },
  { id: "2", name: "Sarah Smith", college: "NIT", collegeId: "2024EC015", status: "confirmed", period: "Jan 15-27", room: "A-204" },
  { id: "3", name: "Mike Chen", college: "IIT", collegeId: "2024ME028", status: "inProgress", period: "Jan 20-22" },
  { id: "4", name: "Emily Davis", college: "State Engineering", collegeId: "2024CS101", status: "pending", period: "Jan 15-17" },
  { id: "5", name: "John Wilson", college: "NIT", collegeId: "2024CS045", status: "pending", period: "Jan 15-27" },
  { id: "6", name: "Lisa Brown", college: "IIT", collegeId: "2024CS089", status: "pending", period: "Jan 20-22" },
];

const initialRooms: Room[] = [
  { id: "r1", number: "A-201", hostel: "Central Hostel Block A", capacity: 3, occupied: 2, occupants: [{ name: "Tom Lee", college: "NIT" }, { name: "James Park", college: "NIT" }] },
  { id: "r2", number: "A-202", hostel: "Central Hostel Block A", capacity: 3, occupied: 1, occupants: [{ name: "Sara Kim", college: "IIT" }] },
  { id: "r3", number: "A-203", hostel: "Central Hostel Block A", capacity: 3, occupied: 3, occupants: [{ name: "Anna White", college: "State Engineering" }, { name: "Bob Green", college: "State Engineering" }, { name: "Carl Black", college: "State Engineering" }] },
  { id: "r4", number: "A-204", hostel: "Central Hostel Block A", capacity: 3, occupied: 2, occupants: [{ name: "Sarah Smith", college: "NIT" }, { name: "Mary Chen", college: "NIT" }] },
  { id: "r5", number: "B-101", hostel: "Central Hostel Block B", capacity: 2, occupied: 0, occupants: [] },
  { id: "r6", number: "B-102", hostel: "Central Hostel Block B", capacity: 2, occupied: 1, occupants: [{ name: "David Lee", college: "IIT" }] },
];

const HostelAdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("requests");
  const [requests, setRequests] = useState<HostelRequest[]>(initialRequests);
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllocationModal, setShowAllocationModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<HostelRequest | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<string>("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const stats = {
    total: requests.length,
    allocated: requests.filter((r) => r.status === "confirmed").length,
    pending: requests.filter((r) => r.status === "pending" || r.status === "inProgress").length,
    available: rooms.reduce((acc, r) => acc + (r.capacity - r.occupied), 0),
  };

  const filteredRequests = requests.filter(
    (r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.collegeId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableRooms = rooms.filter((r) => r.occupied < r.capacity);

  // Smart allocation: prioritize rooms with same college students
  const getRecommendedRoom = (college: string) => {
    // First, try to find a room with students from the same college
    const sameCollegeRoom = availableRooms.find(
      (r) => r.occupants.length > 0 && r.occupants.some((o) => o.college === college)
    );
    if (sameCollegeRoom) return sameCollegeRoom.id;
    
    // Otherwise, return the first available room
    return availableRooms[0]?.id || "";
  };

  const handleOpenAllocation = (request: HostelRequest) => {
    setSelectedRequest(request);
    setSelectedRoom(getRecommendedRoom(request.college));
    setShowAllocationModal(true);
  };

  const handleAllocateRoom = () => {
    if (!selectedRequest || !selectedRoom) {
      toast({
        title: "Error",
        description: "Please select a room.",
        variant: "destructive",
      });
      return;
    }

    const room = rooms.find((r) => r.id === selectedRoom);
    if (!room) return;

    // Update request status
    setRequests((prev) =>
      prev.map((r) =>
        r.id === selectedRequest.id
          ? { ...r, status: "confirmed" as const, room: room.number }
          : r
      )
    );

    // Update room occupancy
    setRooms((prev) =>
      prev.map((r) =>
        r.id === selectedRoom
          ? {
              ...r,
              occupied: r.occupied + 1,
              occupants: [...r.occupants, { name: selectedRequest.name, college: selectedRequest.college }],
            }
          : r
      )
    );

    toast({
      title: "Room Allocated",
      description: `${selectedRequest.name} has been assigned to Room ${room.number}.`,
    });

    setShowAllocationModal(false);
    setSelectedRequest(null);
    setSelectedRoom("");
  };

  const handleUploadVacancy = () => {
    toast({
      title: "Vacancy Data Updated",
      description: "Room vacancy information has been uploaded successfully.",
    });
    setShowUploadModal(false);
  };

  const sidebarLinks = [
    { icon: Users, label: "Requests", value: "requests" },
    { icon: BedDouble, label: "Room Allocation", value: "rooms" },
    { icon: Upload, label: "Upload Vacancy", value: "upload" },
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
                <Building className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">Hostel Admin</span>
            </Link>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {sidebarLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setActiveSection(link.value);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeSection === link.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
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
            <h1 className="text-lg font-bold text-foreground">Hostel Management</h1>
          </div>
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </header>

        <main className="flex-1 p-4 lg:p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Requests" value={stats.total} icon={Users} variant="primary" />
            <StatCard title="Allocated" value={stats.allocated} icon={BedDouble} variant="accent" />
            <StatCard title="Pending" value={stats.pending} icon={Clock} variant="secondary" />
            <StatCard title="Beds Available" value={stats.available} icon={Building} variant="default" />
          </div>

          {/* Requests Section */}
          {activeSection === "requests" && (
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">Hostel Requests</h2>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search requests..."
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
                        Period
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredRequests.map((req) => (
                      <tr key={req.id} className="hover:bg-muted/50">
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-medium text-card-foreground">{req.name}</p>
                            <p className="text-sm text-muted-foreground">{req.collegeId}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">{req.college}</td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">{req.period}</td>
                        <td className="px-4 py-4">
                          <StatusBadge
                            status={req.status}
                            label={
                              req.status === "confirmed"
                                ? `Room ${req.room}`
                                : req.status === "pending"
                                ? "Pending"
                                : req.status === "inProgress"
                                ? "In Progress"
                                : "Not Available"
                            }
                          />
                        </td>
                        <td className="px-4 py-4 text-right">
                          {req.status === "pending" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleOpenAllocation(req)}
                            >
                              <BedDouble className="w-4 h-4 mr-1" />
                              Allocate
                            </Button>
                          )}
                          {req.status === "confirmed" && (
                            <span className="text-sm text-accent font-medium">✓ Allocated</span>
                          )}
                          {req.status === "inProgress" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleOpenAllocation(req)}
                            >
                              Complete
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredRequests.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">No requests found.</div>
              )}
            </div>
          )}

          {/* Rooms Section */}
          {activeSection === "rooms" && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Room Allocation Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`rounded-xl border p-4 ${
                      room.occupied >= room.capacity
                        ? "border-destructive/30 bg-destructive/5"
                        : room.occupied > 0
                        ? "border-warning/30 bg-warning/5"
                        : "border-accent/30 bg-accent/5"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Home className="w-5 h-5 text-muted-foreground" />
                        <span className="font-bold text-card-foreground">{room.number}</span>
                      </div>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          room.occupied >= room.capacity
                            ? "bg-destructive/20 text-destructive"
                            : room.occupied > 0
                            ? "bg-warning/20 text-warning"
                            : "bg-accent/20 text-accent"
                        }`}
                      >
                        {room.occupied}/{room.capacity}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{room.hostel}</p>
                    {room.occupants.length > 0 ? (
                      <div className="space-y-1">
                        {room.occupants.map((occ, idx) => (
                          <div
                            key={idx}
                            className="text-sm flex items-center justify-between bg-background rounded-lg px-2 py-1"
                          >
                            <span className="text-card-foreground">{occ.name}</span>
                            <span className="text-xs text-muted-foreground">{occ.college}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-accent">Available</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Section */}
          {activeSection === "upload" && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Upload Vacancy Data</h2>
              <div className="max-w-xl">
                <div
                  className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary transition-colors"
                  onClick={() => setShowUploadModal(true)}
                >
                  <FileUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-card-foreground mb-2">
                    Upload Room Vacancy File
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    CSV or Excel file with room numbers, capacity, and availability
                  </p>
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Choose File
                  </Button>
                </div>

                <div className="mt-6 bg-muted rounded-xl p-4">
                  <h4 className="font-medium text-card-foreground mb-2">File Format:</h4>
                  <p className="text-sm text-muted-foreground">
                    Include columns: Room Number, Hostel Name, Capacity, Current Occupancy
                  </p>
                </div>
              </div>
            </div>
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

      {/* Allocation Modal */}
      <Dialog open={showAllocationModal} onOpenChange={setShowAllocationModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Allocate Room</DialogTitle>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-4 py-4">
              <div className="bg-muted rounded-xl p-4">
                <p className="font-semibold text-card-foreground">{selectedRequest.name}</p>
                <p className="text-sm text-muted-foreground">
                  {selectedRequest.college} • {selectedRequest.collegeId}
                </p>
                <p className="text-sm text-muted-foreground">Period: {selectedRequest.period}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Select Room
                </label>
                <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a room" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRooms.map((room) => {
                      const hasSameCollege = room.occupants.some(
                        (o) => o.college === selectedRequest.college
                      );
                      return (
                        <SelectItem key={room.id} value={room.id}>
                          <div className="flex items-center gap-2">
                            <span>{room.number}</span>
                            <span className="text-xs text-muted-foreground">
                              ({room.occupied}/{room.capacity})
                            </span>
                            {hasSameCollege && (
                              <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">
                                Same college
                              </span>
                            )}
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-2">
                  Rooms with students from the same college are recommended.
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAllocationModal(false)}>
              Cancel
            </Button>
            <Button variant="hero" onClick={handleAllocateRoom}>
              <Check className="w-4 h-4 mr-2" />
              Allocate Room
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Modal */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Vacancy Data</DialogTitle>
          </DialogHeader>
          <div className="py-6">
            <div className="border-2 border-dashed border-border rounded-xl p-6 text-center">
              <FileUp className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-4">
                Drag and drop your file here, or click to browse
              </p>
              <Button variant="outline" size="sm">
                Browse Files
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadModal(false)}>
              Cancel
            </Button>
            <Button variant="hero" onClick={handleUploadVacancy}>
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HostelAdminDashboard;
