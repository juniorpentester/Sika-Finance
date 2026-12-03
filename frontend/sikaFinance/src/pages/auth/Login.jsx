import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext";
import api from "../../api/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Send credentials to the backend
      const response = await api.post("/auth/login", { email, password });

      // Save the user in the global Context
      login(response.data);

      // Show success message
      toast.success(`Welcome back, ${response.data.firstName}!`);

      // Redirect to the Hub
      navigate("/hub");
    } catch (error) {
      // Handle errors (e.g., wrong password)
      toast.error(
        error.response?.data?.message ||
          "Failed to login. Please check your credentials.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-base-200">
      {/* LEFT SIDE: Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col justify-between p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-black/10 blur-3xl rounded-full scale-150"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            {/* We keep the 3-sided border logo here directly */}
            <div className="w-10 h-10 bg-white rounded-tr-xl rounded-tl-xl rounded-br-xl flex items-center justify-center text-primary font-bold text-xl">
              S
            </div>
            <span className="text-2xl font-bold tracking-tight">Sika</span>
          </div>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            Your money has a plan.
          </h1>
          <p className="text-lg text-white/80 max-w-md">
            Join thousands of entrepreneurs and individuals who are taking back
            control of their finances, without stress and without guilt.
          </p>
        </div>

        <div className="relative z-10 text-sm text-white/60">
          © {new Date().getFullYear()} Sika Financial Technologies.
        </div>
      </div>

      {/* RIGHT SIDE: The Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
            <div className="w-10 h-10 bg-primary rounded-tr-xl rounded-tl-xl rounded-br-xl flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <span className="text-2xl font-bold text-primary tracking-tight">
              Sika
            </span>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-base-content mb-2">
              Welcome back!
            </h2>
            <p className="text-base-content/60">
              Log in to get clarity on your finances.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="form-control w-full">
              <label className="label pb-2">
                <span className="label-text font-medium text-base-content/80">
                  Email address
                </span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 text-base-content placeholder-base-content/40 outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            {/* Password Field */}
            <div className="form-control w-full">
              <label className="label pb-2">
                <span className="label-text font-medium text-base-content/80">
                  Password
                </span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 text-base-content placeholder-base-content/40 outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            {/* Remember Me & Forgot Password Row */}
            <div className="flex items-center justify-between mt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-base-300 text-primary focus:ring-primary/20 accent-primary cursor-pointer"
                />
                <span className="text-sm text-base-content/70 hover:text-base-content transition-colors">
                  Remember me
                </span>
              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-medium text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full mt-4 rounded-xl h-12 text-base font-semibold group disabled:opacity-70"
            >
              {isLoading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <>
                  Log in
                  <ArrowRight
                    size={18}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-base-content/60 mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
