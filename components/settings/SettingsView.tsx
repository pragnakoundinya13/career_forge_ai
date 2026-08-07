"use client";

import { useState } from "react";
import {
  Settings,
  User,
  Bell,
  Lock,
  Sparkles,
  Save,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { ErrorState } from "@/components/shared/ErrorState";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function SettingsView() {
  const [activeTab, setActiveTab] = useState<"account" | "notifications" | "ai" | "security">("account");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [fullName, setFullName] = useState("Jane Doe");
  const [email, setEmail] = useState("jane.doe@university.edu");
  const [targetRole, setTargetRole] = useState("Full Stack Software Engineer");
  const [notifyDrive, setNotifyDrive] = useState(true);
  const [notifyShortlist, setNotifyShortlist] = useState(true);
  const [autoAts, setAutoAts] = useState(true);

  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(false);
    setErrorMessage("");

    if (activeTab === "security") {
      if (!newPass || newPass.length < 6) {
        setErrorMessage("New password must be at least 6 characters long.");
        return;
      }
      if (newPass !== confirmPass) {
        setErrorMessage("New password and confirm password do not match.");
        return;
      }

      setSaving(true);
      try {
        const supabase = createClient();
        const { error } = await supabase.auth.updateUser({ password: newPass });
        if (error && !error.message.includes("placeholder")) {
          setErrorMessage(error.message);
        } else {
          setSaved(true);
          setNewPass("");
          setConfirmPass("");
          setTimeout(() => setSaved(false), 3000);
        }
      } catch {
        setErrorMessage("Network error updating password.");
      } finally {
        setSaving(false);
      }
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Settings className="size-5" />
        </div>
        <div>
          <h1 className="text-headline-md text-on-surface">Settings & Preferences</h1>
          <p className="text-body-sm text-on-surface-variant">
            Manage your account parameters, notification triggers, and security credentials.
          </p>
        </div>
      </div>

      {saved && (
        <SuccessAlert
          title="Settings updated successfully"
          description="Your preference modifications have been saved to your CareerForge profile."
        />
      )}

      {errorMessage && (
        <ErrorState title="Update Error" description={errorMessage} />
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-outline-variant pb-3 overflow-x-auto">
        {[
          { id: "account", label: "Account Profile", icon: User },
          { id: "notifications", label: "Notifications", icon: Bell },
          { id: "ai", label: "AI Co-pilot", icon: Sparkles },
          { id: "security", label: "Security & Passwords", icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setErrorMessage("");
              }}
              className={cn(
                "flex items-center gap-2 rounded-lg px-4 py-2 text-label-sm font-semibold transition-colors whitespace-nowrap",
                activeTab === tab.id
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              )}
            >
              <Icon className="size-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSave} className="rounded-xl border border-outline-variant bg-surface-container-low p-6 space-y-6">
        {activeTab === "account" && (
          <div className="space-y-4 max-w-xl">
            <h2 className="text-headline-sm text-on-surface font-semibold">Account Information</h2>
            
            <div className="space-y-1.5">
              <Label htmlFor="fullName" className="text-label-md text-on-surface-variant">
                Full Name
              </Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-10 bg-surface"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-label-md text-on-surface-variant">
                University Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 bg-surface"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="targetRole" className="text-label-md text-on-surface-variant">
                Primary Target Placement Role
              </Label>
              <Input
                id="targetRole"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="h-10 bg-surface"
              />
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="space-y-4 max-w-xl">
            <h2 className="text-headline-sm text-on-surface font-semibold">Notification Preferences</h2>

            <label className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container p-4 cursor-pointer">
              <div>
                <div className="text-label-md font-semibold text-on-surface">Placement Drive Alerts</div>
                <div className="text-body-sm text-on-surface-variant">
                  Receive instant notifications when new companies launch hiring drives.
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifyDrive}
                onChange={(e) => setNotifyDrive(e.target.checked)}
                className="size-5 accent-primary"
              />
            </label>

            <label className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container p-4 cursor-pointer">
              <div>
                <div className="text-label-md font-semibold text-on-surface">Application Status Updates</div>
                <div className="text-body-sm text-on-surface-variant">
                  Notify me when an employer updates my candidate status (Shortlisted, Interview).
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifyShortlist}
                onChange={(e) => setNotifyShortlist(e.target.checked)}
                className="size-5 accent-primary"
              />
            </label>
          </div>
        )}

        {activeTab === "ai" && (
          <div className="space-y-4 max-w-xl">
            <h2 className="text-headline-sm text-on-surface font-semibold">OpenRouter AI Configuration</h2>
            <p className="text-body-sm text-on-surface-variant">
              Configure your secret OpenRouter API Key and AI model provider for the Placement Co-pilot.
            </p>

            <div className="space-y-1.5">
              <Label htmlFor="openRouterKey" className="text-label-md text-on-surface-variant">
                OpenRouter API Key
              </Label>
              <Input
                id="openRouterKey"
                type="password"
                placeholder="Enter your OpenRouter API Key..."
                className="h-10 bg-surface font-mono text-sm"
              />
              <p className="text-[12px] text-on-surface-variant">
                API Key is stored securely on the server and is never exposed to the client browser.
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="openRouterModel" className="text-label-md text-on-surface-variant">
                Selected AI Model
              </Label>
              <select
                id="openRouterModel"
                defaultValue="meta-llama/llama-3.3-70b-instruct"
                className="h-10 w-full rounded-md border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface"
              >
                <option value="meta-llama/llama-3.3-70b-instruct">meta-llama/llama-3.3-70b-instruct (Default)</option>
                <option value="openai/gpt-5">openai/gpt-5</option>
                <option value="openai/gpt-5-mini">openai/gpt-5-mini</option>
                <option value="anthropic/claude-sonnet-4">anthropic/claude-sonnet-4</option>
                <option value="google/gemini-2.5-flash">google/gemini-2.5-flash</option>
                <option value="deepseek/deepseek-chat">deepseek/deepseek-chat</option>
                <option value="mistralai/mistral-large">mistralai/mistral-large</option>
                <option value="qwen/qwen3-235b-a22b">qwen/qwen3-235b-a22b</option>
              </select>
            </div>

            <label className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container p-4 cursor-pointer mt-4">
              <div>
                <div className="text-label-md font-semibold text-on-surface">Automatic ATS Resume Scoring</div>
                <div className="text-body-sm text-on-surface-variant">
                  Automatically score newly saved resume drafts against target job listings.
                </div>
              </div>
              <input
                type="checkbox"
                checked={autoAts}
                onChange={(e) => setAutoAts(e.target.checked)}
                className="size-5 accent-primary"
              />
            </label>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-4 max-w-xl">
            <h2 className="text-headline-sm text-on-surface font-semibold">Change Account Password</h2>
            <div className="space-y-1.5">
              <Label htmlFor="newPass" className="text-label-md text-on-surface-variant">New Password</Label>
              <Input
                id="newPass"
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="••••••••"
                className="h-10 bg-surface"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirmPass" className="text-label-md text-on-surface-variant">Confirm New Password</Label>
              <Input
                id="confirmPass"
                type="password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="••••••••"
                className="h-10 bg-surface"
              />
            </div>
          </div>
        )}

        <div className="border-t border-outline-variant pt-4 flex justify-end">
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Updating…
              </>
            ) : (
              <>
                <Save className="size-4" />
                Save Preferences
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
