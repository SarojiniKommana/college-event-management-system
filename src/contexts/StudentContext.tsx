import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, db } from "../firebase"; // make sure paths are correct
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  course: string;
  branch: string;
  collegeId: string;
}

interface StudentContextType {
  student: StudentProfile | null;
  setStudent: (student: StudentProfile) => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  isLoggedIn: boolean;
  logout: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const StudentProvider = ({ children }: { children: ReactNode }) => {
  const [student, setStudentState] = useState<StudentProfile | null>(null);

  // Fetch profile from Firestore on login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        const profileDoc = await getDoc(doc(db, "studentProfiles", user.uid));
        if (profileDoc.exists()) {
          setStudentState({ id: user.uid, ...profileDoc.data() } as StudentProfile);
        } else {
          console.warn("No profile found for user", user.uid);
          setStudentState(null);
        }
      } else {
        setStudentState(null); // logged out
      }
    });

    return () => unsubscribe();
  }, []);

  const setStudent = (newStudent: StudentProfile) => {
    setStudentState(newStudent);
  };

  const updateProfile = (updates: Partial<StudentProfile>) => {
    if (student) {
      setStudentState({ ...student, ...updates });
    }
  };

  const logout = async () => {
    await auth.signOut(); // sign out from Firebase
    setStudentState(null);
  };

  return (
    <StudentContext.Provider
      value={{
        student,
        setStudent,
        updateProfile,
        isLoggedIn: !!student,
        logout,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudent must be used within a StudentProvider");
  }
  return context;
};
