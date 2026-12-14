import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShoppingBag } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/product");
  };

  return (
    <div className="min-h-screen bg-[#F9EFEC] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-[#8F4654] via-[#713642] to-[#542630] text-white rounded-2xl p-8 flex flex-col justify-between min-h-[420px]">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
              Simplify
              <br />
              management with
              <br />
              <span className="underline decoration-[#E8A0A8] decoration-4 underline-offset-8">
                our dashboard.
              </span>
            </h1>

            <p className="mt-5 text-sm text-[#FCE8E4] max-w-xs leading-relaxed">
              Simplify your beauty e-commerce management with GlowCart&apos;s
              user-friendly admin dashboard.
            </p>
          </div>

          <div className="mt-8 bg-white/10 border border-white/20 rounded-2xl p-5 flex items-center justify-center gap-5">
            <span className="text-5xl">💄</span>
            <span className="text-5xl">🛍️</span>
            <span className="text-5xl">✨</span>
          </div>
        </div>
        <div className="flex flex-col justify-center px-2 sm:px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#713642] text-[#FCE8E4] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-[#542630] font-serif">
              GlowCart
            </span>
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#542630]">
            Welcome Back
          </h2>
          <p className="mt-1 text-sm text-[#8F4654]">
            Please login to your account
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-xl bg-[#F5EDE8] px-4 py-3 text-sm text-[#3F3436] placeholder-[#8F7278] outline-none focus:ring-2 focus:ring-[#BC6C7A]"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full rounded-xl bg-[#F5EDE8] pl-4 pr-10 py-3 text-sm text-[#3F3436] placeholder-[#8F7278] outline-none focus:ring-2 focus:ring-[#BC6C7A]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8F7278] hover:text-[#542630]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="text-right">
              <a
                href="#"
                className="text-xs text-[#8F7278] hover:text-[#713642]"
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#713642] hover:bg-[#542630] text-white font-semibold py-3 text-sm transition cursor-pointer"
            >
              Login
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E8D5C4]" />
            <span className="text-xs text-[#8F7278]">Or Login with</span>
            <div className="h-px flex-1 bg-[#E8D5C4]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#E8D5C4] py-2.5 text-sm font-medium text-[#3F3436] hover:bg-[#FFF9F5] cursor-pointer"
            >
              <span className="font-bold text-[#4285F4]">G</span> Google
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#E8D5C4] py-2.5 text-sm font-medium text-[#3F3436] hover:bg-[#FFF9F5] cursor-pointer"
            >
              <span className="font-bold text-[#1877F2]">f</span> Facebook
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-[#8F7278]">
            Don&apos;t have an account?{" "}
            <a
              href="#"
              className="font-semibold text-[#713642] hover:underline"
            >
              Signup
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
