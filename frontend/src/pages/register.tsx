import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/auth-context";
import api from "@/lib/api";
import { log } from "node:console";

export default function Register() {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "teacher", // Default role for registration
  });

  useEffect(() => {
    if (user) {
      // Redirect based on user role
      if (user.role === "teacher") {
        navigate("/teacher/board");
      } else if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    }
  }, [user, navigate]);

  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const res = await api.post("/users/login", {
          email: formData.email,
          password: formData.password,
        });

        // Check if email verification is required
        if (res.data.isConfirmed === false) {
          alert(
            "❌ Please verify your email before logging in. Check your inbox for the verification link."
          );
          setError("Please verify your email before logging in.");
          return;
        }

        setError("");

        // Store token and user data
        login(res.data.token, res.data.user);
        
        // Get user role from the response data (more reliable than parsing token)
        const userRole = res.data.user?.role;
        
        // Redirect based on user role
        if (userRole === "admin") {
          navigate("/admin/dashboard");
          alert("✅ Welcome Admin! Redirecting to Admin Dashboard");
        } else if (userRole === "teacher") {
          navigate("/teacher/board");
          alert("✅ Welcome Teacher! Redirecting to Teacher Dashboard");
        } else if (userRole === "user") {
          navigate("/");
          alert("✅ Welcome! Redirecting to Home Page");
        } else {
          // Fallback - redirect to home if role is not recognized
          navigate("/");
          alert("✅ Login successful! Redirecting to Home Page");
        }
      } else {
        // Validate password confirmation
        if (formData.password !== formData.confirmPassword) {
          alert("❌ Passwords do not match");
          setError("Passwords do not match");
          return;
        }

        await api.post("/users/register", {
          firstName: formData.firstName,
          lastName: formData.lastName,
          birthDate: formData.birthDate,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        });

        setError("");
        alert(
          "✅ User Registered Successfully, please check your email to verify your account."
        );
        setFormData({
          firstName: "",
          lastName: "",
          birthDate: "",
          email: "",
          password: "",
          confirmPassword: "",
          role: "teacher",
        });
        setIsLogin(true);
      }
    } catch (err: any) {
      console.error("Error:", err);

      if (err.response) {
        if (err.response.status === 409) {
          alert("❌ This email already exists, please login instead");
          setError("This email already exists, please login instead");
        } else if (err.response.status === 403) {
          alert("❌ This email is not verified, please verify your email");
          setError("This email is not verified, please verify your email");
        } else if (err.response.status === 404) {
          if (isLogin) {
            alert("❌ Account doesn't exist! Please register first.");
            setError("Account doesn't exist! Please register first.");
            // Switch to registration mode to help user
            setIsLogin(false);
          } else {
            alert("❌ User not found, please register");
            setError("User not found, please register");
          }
        } else if (err.response.status === 401) {
          alert("❌ Invalid email or password");
          setError("Invalid email or password");
        } else {
          alert("❌ Something went wrong, please try again");
          setError("Something went wrong, please try again");
        }
      } else {
        alert("⚠️ Connection problem with server");
        setError("⚠️ Connection problem with server");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a66c2] via-[#1b3686] to-[#00d5be] p-6">
      <div className="w-full max-w-md">
        <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
          <div className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-white">Login</h2>
              <p className="text-white/80 text-sm mt-1">Welcome back! Please sign in to continue.</p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl border border-red-400/40 bg-red-500/10 text-red-100">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmitForm} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-1">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/15 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#00d5be]"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1">Password</label>
                <input
                  required
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/15 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#00d5be]"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-[#00d5be] to-[#155dfc] hover:from-[#00cbb4] hover:to-[#2b6dfd] transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
        <div className="text-center mt-4 text-white/80 text-sm">
          Need an account? Contact your administrator.
        </div>
      </div>
    </div>
  );
}
