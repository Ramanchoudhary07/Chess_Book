import { Lock, LogIn, Mail } from "lucide-react";
import React from "react";

const LoginPage = () => {
  return (
    // Main background matching the app's deep navy/slate color
    <div className="min-h-screen flex items-center justify-center bg-[#0f131f] p-4 font-sans">
      {/* Login Card matching the sidebar panel colors */}
      <div className="w-full max-w-md bg-[#161b28] border border-slate-700/50 rounded-xl shadow-2xl p-8">
        {/* Header / Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#e5b567] mb-2 tracking-wide">
            ChessBook App
          </h1>
          <p className="text-slate-400 text-sm">
            Log in to access your saved openings
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          {/* Email Input */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300 ml-1">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="text-slate-500" />
              </div>
              <input
                type="email"
                placeholder="grandmaster@example.com"
                className="w-full pl-10 pr-4 py-3 bg-[#0f131f] border border-slate-700 text-slate-200 rounded-lg focus:outline-none focus:border-[#e5b567] focus:ring-1 focus:ring-[#e5b567] transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between ml-1">
              <label className="text-sm font-medium text-slate-300">
                Password
              </label>
              <a href="#" className="text-xs text-[#e5b567] hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="text-slate-500" />
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#0f131f] border border-slate-700 text-slate-200 rounded-lg focus:outline-none focus:border-[#e5b567] focus:ring-1 focus:ring-[#e5b567] transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-6 py-3 px-4 flex items-center justify-center gap-2 bg-[#e5b567] text-[#161b28] font-bold rounded-lg hover:bg-[#f3c87a] transition-colors shadow-[0_0_15px_rgba(229,181,103,0.15)] hover:shadow-[0_0_20px_rgba(229,181,103,0.3)]"
          >
            <LogIn size={20} className="stroke-[2.5]" />
            Sign In
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm">
            Don't have an account?{" "}
            <a
              href="/sign-up"
              className="text-[#e5b567] hover:underline font-medium"
            >
              Create one
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
