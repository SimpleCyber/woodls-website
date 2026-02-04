"use client";

import { useEffect, useState } from "react";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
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

export default function AuthDesktopPage() {
  const [status, setStatus] = useState("idle"); // idle, logging-in, success, error
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleLogin = async () => {
    setStatus("logging-in");
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const idToken = credential?.idToken;
      const accessToken = credential?.accessToken;

      if (!idToken) {
        throw new Error("Failed to obtain Google ID Token.");
      }

      const deepLink = `woodls://auth?idToken=${idToken}${accessToken ? `&accessToken=${accessToken}` : ""}`;
      setStatus("success");
      window.location.href = deepLink;
    } catch (err: any) {
      console.error("Login failed", err);
      setStatus("error");
      setError(err.message || "Authentication failed");
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setStatus("logging-in");
    try {
      // We don't sign in on the client if we're bridging to desktop.
      // Instead, we pass the credentials to the app.
      const encodedEmail = btoa(email);
      const encodedPassword = btoa(password);

      const deepLink = `woodls://auth?email=${encodedEmail}&password=${encodedPassword}`;
      setStatus("success");
      window.location.href = deepLink;
    } catch (err: any) {
      console.error("Email login failed", err);
      setStatus("error");
      setError(err.message || "Invalid email or password");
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
            Join thousands of individuals and teams using Woodls to transform
            their voice into perfectly formatted notes, code, and messages.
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
              Welcome back
            </h2>
            <p className="text-slate-500 font-medium">
              Enter your details to access your workspace.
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
                  Successfully Authenticated
                </h3>
                <p className="text-slate-500 font-medium">
                  Redirecting you back to the app...
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <form onSubmit={handleEmailLogin} className="space-y-5">
                <div className="space-y-4">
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
                    <div className="flex justify-between items-center px-1">
                      <label className="text-sm font-bold text-slate-900">
                        Password
                      </label>
                      <a
                        href="#"
                        className="text-xs font-bold text-black hover:text-gray-600 transition-colors"
                      >
                        Forgot?
                      </a>
                    </div>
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
                      <span>Processing...</span>
                    </>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest text-slate-500">
                  <span className="px-4 bg-slate-50">Or continue with</span>
                </div>
              </div>

              {/* Google Provider */}
              <button
                onClick={handleGoogleLogin}
                type="button"
                className="w-full h-12 bg-white border border-slate-300 hover:border-slate-400 text-slate-900 rounded-xl font-bold text-base hover:bg-slate-50 flex items-center justify-center gap-3 transition-all shadow-sm active:scale-[0.98]"
              >
                <img
                  src="https://www.google.com/favicon.ico"
                  className="w-5 h-5"
                  alt="Google"
                />
                Sign in with Google
              </button>

              <p className="text-center text-sm font-medium text-slate-500">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="font-bold text-black underline underline-offset-4 hover:text-gray-600 transition-colors"
                >
                  Sign up
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
