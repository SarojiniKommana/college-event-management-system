import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [adminType, setAdminType] = useState("event"); // "event" or "hostel"
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // 🔹 Replace this with real Firebase login later
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: "Login Successful",
        description: `Welcome to ${
          adminType === "event" ? "Event" : "Hostel"
        } Admin Portal!`,
      });

      // 🔹 Navigate to correct dashboard
      navigate(
        adminType === "event"
          ? "/admin/event-dashboard"
          : "/admin/hostel-dashboard",
        { replace: true }
      );
    } catch (error: any) {
      toast({ title: "Login Failed", description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-light via-background to-primary-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-2xl text-foreground">Admin Portal</span>
        </Link>

        {/* Card */}
        <div className="bg-card rounded-3xl border border-border shadow-xl p-8">
          {/* 🔹 Clickable Tabs */}
          <div className="mb-4">
            <span className="block mb-2 text-sm text-muted-foreground">
              Select Admin Type:
            </span>
            <Tabs value={adminType} onValueChange={setAdminType} className="w-full">
              <TabsList className="grid w-full grid-cols-2 rounded-xl border border-border">
                <TabsTrigger
                  value="event"
                  className={`text-center py-2 font-medium ${
                    adminType === "event" ? "bg-primary text-primary-foreground" : ""
                  }`}
                >
                  Event Admin
                </TabsTrigger>
                <TabsTrigger
                  value="hostel"
                  className={`text-center py-2 font-medium ${
                    adminType === "hostel" ? "bg-primary text-primary-foreground" : ""
                  }`}
                >
                  Hostel Admin
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* 🔹 Admin Type Label */}
          <p className="text-center text-sm text-muted-foreground mb-4">
            You are logging in as:{" "}
            <span className="font-semibold text-primary">
              {adminType === "event" ? "Event Admin" : "Hostel Admin"}
            </span>
          </p>

          {/* 🔹 Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Admin Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@campus.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </div>

        {/* Student Login Link */}
        <p className="text-center mt-6 text-sm text-muted-foreground">
          <Link to="/student/login" className="text-primary hover:underline">
            Student Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
