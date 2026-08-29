"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", label: "Profile", icon: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  )},
  { id: "security", label: "Security", icon: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )},
  { id: "danger", label: "Danger Zone", icon: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )},
];

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      router.push("/login");
      router.refresh();
    } catch {
      setMessage({ type: "error", text: "Failed to logout. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-900">Profile Information</h3>
        <p className="mt-1 text-sm text-zinc-500">Your account details.</p>
      </div>

      <div className="rounded-lg bg-zinc-50 p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700 font-medium text-xl">
            {user?.full_name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "U"}
          </div>
          <div>
            <h4 className="text-lg font-semibold text-zinc-900">{user?.full_name || "User"}</h4>
            <p className="text-sm text-zinc-500">{user?.email}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 border-t border-zinc-200 pt-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider">Full Name</label>
            <p className="mt-1 text-sm text-zinc-900">{user?.full_name || "—"}</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider">Email</label>
            <p className="mt-1 text-sm text-zinc-900">{user?.email || "—"}</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider">Phone Number</label>
            <p className="mt-1 text-sm text-zinc-900">{user?.phone_number || "—"}</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider">Email Verified</label>
            <p className="mt-1 text-sm text-zinc-900">
              <span className={cn(
                "inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium",
                user?.is_email_verified
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              )}>
                {user?.is_email_verified ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Verified
                  </>
                ) : (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Not Verified
                  </>
                )}
              </span>
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider">Member Since</label>
            <p className="mt-1 text-sm text-zinc-900">
              {user?.date_joined ? new Date(user.date_joined).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "—"}
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider">Account Status</label>
            <p className="mt-1 text-sm text-zinc-900">
              <span className={cn(
                "inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium",
                user?.is_active
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              )}>
                {user?.is_active ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Active
                  </>
                ) : (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    Inactive
                  </>
                )}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleLogout}
          disabled={isLoading}
          className="flex-1 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Signing out..." : "Sign Out"}
        </button>
        <Link
          href="/login"
          className="flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50"
        >
          Switch Account
        </Link>
      </div>

      <p className="text-xs text-zinc-500 text-center">
        Profile editing is not available in the current version. Contact support to update your information.
      </p>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-900">Password & Security</h3>
        <p className="mt-1 text-sm text-zinc-500">Manage your account security settings.</p>
      </div>

      <div className="rounded-lg bg-zinc-50 p-6 space-y-4">
        <div className="flex items-center justify-between p-4 rounded-lg bg-white border border-zinc-200">
          <div>
            <p className="font-medium text-zinc-900">Current Password</p>
            <p className="text-sm text-zinc-500">Last changed when you set up your account via email link.</p>
          </div>
          <span className="px-3 py-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">
            Set via Welcome Email
          </span>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-white border border-zinc-200">
          <div>
            <p className="font-medium text-zinc-900">Password Change</p>
            <p className="text-sm text-zinc-500">Change your password using the email link sent during registration.</p>
          </div>
          <Link
            href="/auth/forgot-password"
            className="px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700"
          >
            Reset via Email
          </Link>
        </div>
      </div>

      <div className="border-t border-zinc-200 pt-6">
        <h3 className="text-lg font-medium text-zinc-900">Two-Factor Authentication</h3>
        <p className="mt-1 text-sm text-zinc-500">Add an extra layer of security to your account.</p>
        <div className="mt-4 flex items-center justify-between p-4 rounded-lg bg-zinc-50">
          <div>
            <p className="font-medium text-zinc-900">Authenticator App</p>
            <p className="text-sm text-zinc-500">Use Google Authenticator, Authy, or similar apps.</p>
          </div>
          <button
            disabled
            className="px-4 py-2 text-sm font-medium text-zinc-500 bg-white border border-zinc-300 rounded-lg cursor-not-allowed"
          >
            Coming Soon
          </button>
        </div>
      </div>

      <div className="border-t border-zinc-200 pt-6">
        <h3 className="text-lg font-medium text-zinc-900">Active Sessions</h3>
        <p className="mt-1 text-sm text-zinc-500">Manage your active login sessions.</p>
        <div className="mt-4 p-4 rounded-lg bg-white border border-zinc-200">
          <p className="text-sm text-zinc-500">Session management coming soon.</p>
        </div>
      </div>
    </div>
  );

  const renderDangerTab = () => (
    <div className="space-y-6 border-t border-red-200 pt-6">
      <div>
        <h3 className="text-lg font-medium text-red-600">Danger Zone</h3>
        <p className="mt-1 text-sm text-zinc-500">
          Irreversible and destructive actions.
        </p>
      </div>

      <div className="p-4 rounded-lg bg-red-50 border border-red-200">
        <h4 className="font-medium text-red-700">Account Deletion</h4>
        <p className="mt-1 text-sm text-red-700">
          Account deletion is not available in the current version. 
          Please contact support if you need to delete your account.
        </p>
      </div>

      <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-200">
        <h4 className="font-medium text-zinc-900">Data Export</h4>
        <p className="mt-1 text-sm text-zinc-500">
          Export your account data and order history. Coming soon.
        </p>
      </div>
    </div>
  );

  const tabContent = {
    profile: renderProfileTab,
    security: renderSecurityTab,
    danger: renderDangerTab,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Settings</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage your account settings and preferences.</p>
      </div>

      {message && (
        <div
          className={cn(
            "rounded-lg p-4 text-sm",
            message.type === "success"
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-700 border border-red-200"
          )}
          role="alert"
        >
          {message.text}
        </div>
      )}

      <div className="rounded-xl bg-white border border-zinc-200">
        <nav className="border-b border-zinc-200" aria-label="Settings tabs">
          <ul className="flex flex-wrap -mb-px" role="tablist">
            {tabs.map((tab) => (
              <li key={tab.id} role="presentation">
                <button
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`${tab.id}-panel`}
                  id={`${tab.id}-tab`}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors",
                    activeTab === tab.id
                      ? "border-amber-600 text-amber-600"
                      : "border-transparent text-zinc-500 hover:text-zinc-700 hover:border-zinc-300",
                    tab.id === "danger" && "text-red-600 hover:text-red-700"
                  )}
                >
                  <span className="flex h-5 w-5 items-center justify-center">{tab.icon}</span>
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-6" role="tabpanel" id={`${activeTab}-panel`} aria-labelledby={`${activeTab}-tab`}>
          {tabContent[activeTab as keyof typeof tabContent]?.()}
        </div>
      </div>
    </div>
  );
}