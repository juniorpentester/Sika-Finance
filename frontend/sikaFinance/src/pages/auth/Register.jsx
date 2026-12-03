import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const Register = () => {
  // 1. State for all fields
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    profession: "",
    gender: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // 2. Generic change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Send the full payload to our backend
      await api.post("/auth/register", formData);

      toast.success("Account created! Please log in.");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-base-200">
      {/* LEFT SIDE (Same as before) */}
      <div className="hidden lg:flex lg:w-5/12 bg-primary flex-col justify-between p-12 text-white relative overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary font-bold text-xl">
              S
            </div>
            <span className="text-2xl font-bold tracking-tight">Sika</span>
          </div>
          <div className="flex items-center gap-2 text-secondary mb-4 font-medium text-sm tracking-wide">
            <Sparkles size={16} />
            <span>YOUR MONEY, FINALLY CLEARER</span>
          </div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Build a financial life that looks like you.
          </h1>
          <p className="text-lg text-white/80 max-w-md">
            Personal or business, Sika helps you make better decisions without
            the jargon or pressure.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-sm w-fit">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="font-semibold text-sm">Your data stays yours.</p>
            <p className="text-xs text-white/60">
              Secure, private, and never sold.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-2xl bg-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-base-300/50">
          <div className="mb-8">
            <p className="text-secondary font-semibold text-sm tracking-wide mb-2">
              WELCOME TO SIKA
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-base-content mb-3">
              Create your account
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="form-control w-full">
                <label className="label pt-0 pb-2">
                  <span className="label-text font-medium">First name</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  onChange={handleChange}
                  placeholder="Ama"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div className="form-control w-full">
                <label className="label pt-0 pb-2">
                  <span className="label-text font-medium">Last name</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  onChange={handleChange}
                  placeholder="Mensah"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
            </div>

            <div className="form-control w-full">
              <label className="label pt-0 pb-2">
                <span className="label-text font-medium">Email address</span>
              </label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="ama@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="form-control w-full">
                <label className="label pt-0 pb-2">
                  <span className="label-text font-medium">Profession</span>
                </label>
                <input
                  type="text"
                  name="profession"
                  onChange={handleChange}
                  placeholder="Ex. Merchant"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div className="form-control w-full">
                <label className="label pt-0 pb-2">
                  <span className="label-text font-medium">Gender</span>
                </label>
                <select
                  name="gender"
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="form-control w-full">
                <label className="label pt-0 pb-2">
                  <span className="label-text font-medium">Password</span>
                </label>
                <input
                  type="password"
                  name="password"
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div className="form-control w-full">
                <label className="label pt-0 pb-2">
                  <span className="label-text font-medium">
                    Confirm password
                  </span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  onChange={handleChange}
                  placeholder="Enter it again"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full mt-6 rounded-xl h-12 text-base font-semibold group disabled:opacity-70"
            >
              {isLoading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <>
                  Create my account
                  <ArrowRight
                    size={18}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-base-content/60 mt-8">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-primary hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
