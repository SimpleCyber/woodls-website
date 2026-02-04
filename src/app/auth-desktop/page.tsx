"use client";

import { useEffect, useState } from "react";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import { initializeApp } from "firebase/app";

// Initialize Firebase (Using the config provided by user)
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
  const [status, setStatus] = useState("initializing"); // initializing, logging-in, success, error
  const [error, setError] = useState("");

  useEffect(() => {
    // We cannot auto-trigger signInWithPopup due to browser security blocking popups
    // that aren't result of user interaction.
    // Instead we wait for user to click.
    setStatus("idle");
  }, []);

  const handleLogin = async () => {
    setStatus("logging-in");
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      // Get the Google ID token (raw JWT from Google)
      // and the access token just in case
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const idToken = credential?.idToken;
      const accessToken = credential?.accessToken;

      if (!idToken) {
        // Fallback: try to see if it's anywhere else in the result
        const fallbackIdToken = (result as any)._tokenResponse?.idToken;
        console.log("Using fallback token discovery");
        // Note: result.user.getIdToken() gives the Firebase token,
        // but _tokenResponse.idToken usually gives the one from the provider in some flows.
        // However, credential.idToken is the officially supported way.
      }

      if (!idToken) {
        throw new Error(
          "Failed to obtain Google ID Token. Please ensure you are signing in with a Google account.",
        );
      }

      // Redirect back to desktop app
      // Using custom protocol: woodls://auth?idToken=...&accessToken=...
      const deepLink = `woodls://auth?idToken=${idToken}${accessToken ? `&accessToken=${accessToken}` : ""}`;

      setStatus("success");
      console.log("Deep link prepared:", deepLink.substring(0, 50) + "...");

      // Attempt to open the deep link
      window.location.href = deepLink;
    } catch (err: any) {
      console.error("Login failed", err);
      setStatus("error");
      setError(err.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-900 text-white p-4 font-sans">
      <div className="w-full max-w-md bg-zinc-800 rounded-2xl p-8 shadow-2xl border border-zinc-700 text-center">
        {/* Logo Placeholder */}
        <div className="w-16 h-16 bg-blue-600 rounded-xl mx-auto mb-6 flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-500/20">
          W
        </div>

        <h1 className="text-2xl font-bold mb-2">Woodls Desktop Login</h1>

        {status === "initializing" && (
          <p className="text-zinc-400">Loading...</p>
        )}

        {status === "idle" && (
          <div className="animate-in fade-in zoom-in duration-300">
            <p className="text-zinc-400 mb-6">
              Click below to authorize Woodls.
            </p>
            <button
              onClick={handleLogin}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                className="w-5 h-5 bg-white rounded-full p-0.5"
                alt="Google"
              />
              Sign in with Google
            </button>
          </div>
        )}

        {status === "logging-in" && (
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-zinc-400">Waiting for Google Sign In...</p>
          </div>
        )}

        {status === "success" && (
          <div className="space-y-4 animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto text-3xl">
              ✓
            </div>
            <div>
              <h3 className="text-lg font-medium text-white">
                Successfully Authenticated
              </h3>
              <p className="text-zinc-400 text-sm mt-2">
                We are redirecting you back to Woodls.
              </p>
            </div>

            <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-700 mt-6">
              <p className="text-xs text-zinc-500 mb-2">Did nothing happen?</p>
              <button
                onClick={() => handleLogin()}
                className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
              >
                Click here to try again
              </button>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto text-3xl">
              !
            </div>
            <div>
              <h3 className="text-lg font-medium text-white">Login Failed</h3>
              <p className="text-red-400 text-sm mt-2">{error}</p>
            </div>
            <button
              onClick={handleLogin}
              className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      <p className="mt-8 text-zinc-600 text-xs">
        Secure authentication powered by Google Firebase
      </p>
    </div>
  );
}
