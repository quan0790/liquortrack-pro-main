import { useState, useEffect } from "react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Mail, Lock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [users, setUsers] = useState([]);

  // Load users from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      const user = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        alert(`Login successful! Welcome ${user.name}`);
        navigate("/");
      } else {
        alert("Invalid email or password");
      }
    } else {
      const loggedInUser = JSON.parse(localStorage.getItem("user"));
      if (!loggedInUser || loggedInUser.role !== "Admin") {
        const hasAdmin = users.some((u) => u.role === "Admin");
        if (!hasAdmin) {
          if (!formData.name || !formData.email || !formData.password) {
            alert("Please fill all fields to register Admin!");
            return;
          }
          const adminUser = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            role: "Admin",
          };
          const updatedUsers = [...users, adminUser];
          localStorage.setItem("users", JSON.stringify(updatedUsers));
          alert("Admin account created! Please login.");
          setIsLogin(true);
          setUsers(updatedUsers);
        } else {
          alert("Only Admin can add new users!");
        }
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      const newUser = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: "User",
      };
      const updatedUsers = [...users, newUser];
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      setUsers(updatedUsers);

      alert(`User ${newUser.name} added successfully!`);
      setIsLogin(true);
    }

    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen p-4 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1590080872831-d0a91c8b05d8?auto=format&fit=crop&w=1470&q=80')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-md">
        {/* App Name & Tagline */}
        <div className="text-center mb-8 text-white">
          <h1 className="text-4xl font-bold">LiquorMIS</h1>
          <p className="mt-2 text-lg">Smart Management for Your Liquor Store</p>
        </div>

        {/* Login/Register Card */}
        <Card className="p-8 shadow-lg bg-white/90 backdrop-blur-md">
          <h1 className="text-2xl font-bold text-center mb-6">
            {isLogin
              ? "Login"
              : users.length === 0
              ? "Register Admin"
              : "Add New User"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="password"
                  placeholder="********"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {!isLogin && (
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Confirm Password</label>
                <Input
                  type="password"
                  placeholder="********"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  required
                />
              </div>
            )}

            <Button className="w-full" type="submit">
              {isLogin
                ? "Login"
                : users.length === 0
                ? "Register Admin"
                : "Add User"}
            </Button>
          </form>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              {isLogin ? "Don't have an account?" : "Back to login?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-700 font-medium hover:underline"
              >
                {isLogin
                  ? users.length === 0
                    ? "Register Admin"
                    : "Add User (Admin only)"
                  : "Login"}
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
