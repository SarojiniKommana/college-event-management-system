import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, Calendar, CreditCard, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { requestAndSaveFcmToken } from "@/lib/messaging";

type Step = "account" | "profile" | "confirm";

const StudentSignup = () => {
  const [step, setStep] = useState<Step>("account");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    college: "",
    course: "",
    branch: "",
    collegeId: "",
  });

  const colleges = [
    "National Institute of Technology",
    "Indian Institute of Technology",
    "State Engineering College",
    "University of Technology",
    "Central College of Science",
  ];

  const courses = ["B.Tech", "B.Sc", "B.Com", "BBA", "M.Tech", "M.Sc", "MBA", "Ph.D"];
  const branches = ["Computer Science", "Electronics", "Mechanical", "Civil", "Electrical", "Information Technology", "Chemical"];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match. Please try again.",
        variant: "destructive",
      });
      return;
    }
    setStep("profile");
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmDialog(true);
  };

  // ✅ Fixed: Profile creation before navigation
  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      if (!user?.uid) throw new Error("User creation failed");

      // Create main user document
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: formData.email,
        role: "student",
        createdAt: new Date(),
      });

      // ✅ Ensure student profile exists before navigating
      await setDoc(doc(db, "studentProfiles", user.uid), {
        name: formData.name,
        college: formData.college,
        course: formData.course,
        branch: formData.branch,
        collegeId: formData.collegeId,
        createdAt: new Date(),
      });

      // Request FCM token (non-blocking)
      try {
        await requestAndSaveFcmToken(user.uid);
      } catch (e) {
        console.warn("FCM token save failed:", e);
      }

      toast({
        title: "Account Created Successfully!",
        description: "Welcome to CampusEvents. Redirecting to your dashboard...",
      });

      setShowConfirmDialog(false);

      // ✅ Navigate AFTER profile creation
      navigate("/student/dashboard");
    } catch (err: any) {
      toast({
        title: "Signup Error",
        description: err?.message || "Could not create account",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const stepIndicators = [
    { key: "account", label: "Account", number: 1 },
    { key: "profile", label: "Profile", number: 2 },
    { key: "confirm", label: "Confirm", number: 3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light via-background to-secondary-light flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
            <Calendar className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-2xl text-foreground">CampusEvents</span>
        </Link>

        {/* Signup Card */}
        <div className="bg-card rounded-3xl border border-border shadow-xl p-8">
          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {stepIndicators.map((s, idx) => (
              <div key={s.key} className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    step === s.key || (step === "profile" && s.key === "account")
                      ? "bg-gradient-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {s.number}
                </div>
                <span
                  className={`text-sm font-medium hidden sm:inline ${
                    step === s.key ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </span>
                {idx < stepIndicators.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground mx-2" />}
              </div>
            ))}
          </div>

          {/* Step 1: Account */}
          {step === "account" && (
            <form onSubmit={handleAccountSubmit} className="space-y-5">
              {/* ... your existing account step inputs ... */}
              <Button type="submit" variant="hero" size="lg" className="w-full flex items-center justify-center">
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          )}

          {/* Step 2: Profile */}
          {step === "profile" && (
            <form onSubmit={handleProfileSubmit} className="space-y-5">
              {/* ... your existing profile step inputs ... */}
              <div className="flex gap-3">
                <Button type="button" variant="outline" size="lg" className="flex-1" onClick={() => setStep("account")}>
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Back
                </Button>
                <Button type="submit" variant="hero" size="lg" className="flex-1">
                  Review & Submit
                </Button>
              </div>
            </form>
          )}

          {/* Already have account */}
          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link to="/student/login" className="text-primary font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Confirm Your Details</DialogTitle>
          </DialogHeader>
          
          <div className="py-4 space-y-4">
            <p className="text-muted-foreground">Please review your information before submitting:</p>
            <div className="bg-muted rounded-xl p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium text-card-foreground">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium text-card-foreground">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">College:</span>
                <span className="font-medium text-card-foreground">{formData.college}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Course & Branch:</span>
                <span className="font-medium text-card-foreground">{formData.course} - {formData.branch}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">College ID:</span>
                <span className="font-medium text-card-foreground">{formData.collegeId}</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">Are you sure you want to submit these details?</p>
          </div>

          <DialogFooter className="gap-3">
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>Edit</Button>
            <Button variant="hero" onClick={handleConfirm} disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Confirm & Create Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentSignup;
