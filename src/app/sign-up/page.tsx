"use client";

import { useState } from "react";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { initializeApp } from "firebase/app";

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAvKsK4Qot2xLzzuVO4bOaTJEKR6kUDlDE",
  authDomain: "woodlsvoice.firebaseapp.com",
  projectId: "woodlsvoice",
  storageBucket: "woodlsvoice.firebasestorage.app",
  messagingSenderId: "23072437848",
  appId: "1:23072437848:web:4af878d59838d4e4863c2d",
  measurementId: "G-GXX6NC69LL",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function SignUpPage() {
  const [status, setStatus] = useState("idle"); // idle, logging-in, success, error
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) return;

    setStatus("logging-in");
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      await updateProfile(result.user, { displayName: name });

      // After sign up, redirect to the app via deep link
      const encodedEmail = btoa(email);
      const encodedPassword = btoa(password);

      const deepLink = `woodls://auth?email=${encodedEmail}&password=${encodedPassword}`;
      setStatus("success");
      window.location.href = deepLink;
    } catch (err: any) {
      console.error("Sign up failed", err);
      setStatus("error");
      setError(err.message || "Sign up failed");
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-50 text-slate-900 font-sans selection:bg-primary-100">
      {/* Left Panel: Branding & Visuals */}
      <div className="hidden md:flex relative md:w-[45%] bg-black flex-col justify-between p-12 overflow-hidden h-screen sticky top-0 text-white">
        {/* Background Image with Blur */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-40 blur-sm" />

        {/* Animated Mesh Gradient Overlay */}
        <div className="absolute inset-0 pointer-events-none scale-150 transform-gpu overflow-hidden opacity-60">
          <div className="absolute top-[-20%] left-[-20%] w-[100%] h-[100%] bg-blue-600/30 rounded-full blur-[120px] animate-[pulse_8s_infinite] mix-blend-screen"></div>
          <div className="absolute top-[10%] right-[-10%] w-[80%] h-[80%] bg-purple-600/20 rounded-full blur-[100px] animate-[ping_12s_infinite] mix-blend-screen"></div>

          <style jsx>{`
            @keyframes mesh-move {
              0% {
                transform: translate(0px, 0px) rotate(0deg) scale(1);
              }
              33% {
                transform: translate(10%, -5%) rotate(10deg) scale(1.1);
              }
              66% {
                transform: translate(-5%, 10%) rotate(-5deg) scale(0.9);
              }
              100% {
                transform: translate(0px, 0px) rotate(0deg) scale(1);
              }
            }
            .mesh-animate {
              animation: mesh-move 20s infinite alternate ease-in-out;
            }
          `}</style>
          <div className="absolute inset-0 mesh-animate">
            <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] bg-blue-500/20 rounded-full blur-[100px]"></div>
          </div>

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-transparent"></div>
        </div>

        {/* Content Top */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-lg shadow-white/10">
              <img
                src="/assets/woodls.png"
                alt="Woodls"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-2xl font-black tracking-tight">Woodls</span>
          </div>
        </div>

        {/* Content Middle */}
        <div className="relative z-10 max-w-lg space-y-6">
          <h1 className="text-5xl font-black tracking-tight leading-tight">
            Speech-to-Text <br />
            Reimagined.
          </h1>
          <p className="text-lg text-gray-300 font-medium leading-relaxed">
            Create your account and start transforming your voice into perfectly
            formatted notes, code, and messages.
          </p>
        </div>

        {/* Content Bottom */}
        <div className="relative z-10 flex items-center gap-4 text-sm font-medium text-gray-400">
          <span>© 2026 Woodls Inc.</span>
          <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
        </div>
      </div>

      {/* Right Panel: Auth Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-[420px] space-y-8">
          {/* Mobile Logo */}
          <div className="md:hidden flex justify-center mb-6">
            <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center p-2 shadow-xl shadow-black/10">
              <img
                src="/assets/woodls.png"
                alt="Woodls"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
          </div>

          {/* Header */}
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Create account
            </h2>
            <p className="text-slate-500 font-medium">
              Join Woodls and empower your voice.
            </p>
          </div>

          {/* Success State */}
          {status === "success" ? (
            <div className="space-y-6 text-center animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto text-4xl shadow-sm border border-emerald-100">
                ✓
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-slate-900">
                  Account Created Successfully
                </h3>
                <p className="text-slate-500 font-medium">
                  Redirecting you to the app...
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <form onSubmit={handleSignUp} className="space-y-5">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-900 ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full h-12 px-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all placeholder:text-gray-400 font-medium shadow-sm"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-900 ml-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full h-12 px-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all placeholder:text-gray-400 font-medium shadow-sm"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-900 ml-1">
                      Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-12 px-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all placeholder:text-gray-400 font-medium shadow-sm"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm font-bold border border-red-100 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "logging-in"}
                  className="w-full h-12 bg-black text-white rounded-xl font-bold text-base hover:bg-gray-900 shadow-lg shadow-black/10 active:scale-[0.98] transition-all disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
                >
                  {status === "logging-in" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>

              <p className="text-center text-sm font-medium text-slate-500">
                Already have an account?{" "}
                <a
                  href="/auth-desktop"
                  className="font-bold text-black underline underline-offset-4 hover:text-gray-600 transition-colors"
                >
                  Sign in
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
