"use client";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";
import { User, MapPin, Lock } from "lucide-react";

type Tab = "profile" | "addresses" | "security";

export default function ProfilePage() {
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("profile");
  const [profile, setProfile] = useState({ firstName: "", lastName: "", email: "" });
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [pwForm, setPwForm] = useState({ oldPassword: "", newPassword: "", newPasswordConfirm: "" });

  useEffect(() => {
    if (!isAuthenticated) { router.push("/login"); return; }
    api.get("/api/accounts/me/").then((res) => {
      const d = res.data;
      setProfile({
        firstName: d.profile?.firstName ?? "",
        lastName:  d.profile?.lastName  ?? "",
        email:     d.email ?? "",
      });
    });
    api.get("/api/accounts/addresses/").then((res) =>
      setAddresses(res.data.results ?? res.data)
    );
  }, [isAuthenticated]);

  const saveProfile = async () => {
    setLoading(true);
    try {
      await api.patch("/api/accounts/me/", profile);
      toast.success("Profile updated.");
    } catch { toast.error("Failed to update profile."); }
    finally { setLoading(false); }
  };

  const changePassword = async () => {
    if (pwForm.newPassword !== pwForm.newPasswordConfirm) {
      toast.error("Passwords do not match."); return;
    }
    setLoading(true);
    try {
      await api.post("/api/accounts/change-password/", pwForm);
      toast.success("Password changed successfully.");
      setPwForm({ oldPassword: "", newPassword: "", newPasswordConfirm: "" });
    } catch (err: any) {
      toast.error(err.response?.data?.detail ?? "Failed to change password.");
    } finally { setLoading(false); }
  };

  const setDefault = async (id: string) => {
    try {
      await api.post(`/api/accounts/addresses/${id}/set-default/`);
      setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
      toast.success("Default address updated.");
    } catch { toast.error("Failed to update."); }
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "profile",   label: "Profile",   icon: <User size={15} /> },
    { key: "addresses", label: "Addresses", icon: <MapPin size={15} /> },
    { key: "security",  label: "Security",  icon: <Lock size={15} /> },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-semibold text-brand-dark mb-6">My Account</h1>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t.key
                ? "bg-white text-brand-primary shadow-sm"
                : "text-gray-500 hover:text-brand-dark"
            }`}
          >
            {t.icon}{t.label}
          </button>
        ))}
      </div>

      {/* Profile tab */}
      {tab === "profile" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
            <div className="w-14 h-14 rounded-full bg-brand-primary flex items-center justify-center">
              <span className="text-white text-xl font-semibold">
                {profile.firstName?.[0] ?? user?.phoneNumber?.[3] ?? "U"}
              </span>
            </div>
            <div>
              <p className="font-medium text-brand-dark">
                {profile.firstName ? `${profile.firstName} ${profile.lastName}` : "Kitu Safi Customer"}
              </p>
              <p className="text-sm text-gray-400">{user?.phoneNumber}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="First Name" value={profile.firstName}
              onChange={(e) => setProfile((p) => ({ ...p, firstName: e.target.value }))}
              placeholder="John" />
            <Input label="Last Name" value={profile.lastName}
              onChange={(e) => setProfile((p) => ({ ...p, lastName: e.target.value }))}
              placeholder="Doe" />
          </div>
          <Input label="Email" type="email" value={profile.email}
            onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
            placeholder="your@email.com" />
          <Button variant="primary" loading={loading} onClick={saveProfile}>
            Save Changes
          </Button>
        </div>
      )}

      {/* Addresses tab */}
      {tab === "addresses" && (
        <div className="space-y-3">
          {addresses.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
              <MapPin size={32} className="mx-auto text-brand-muted mb-3" />
              <p className="text-sm text-gray-400">No saved addresses yet.</p>
              <p className="text-xs text-gray-300 mt-1">Addresses are saved when you checkout.</p>
            </div>
          ) : (
            addresses.map((addr) => (
              <div
                key={addr.id}
                className={`bg-white rounded-2xl border-2 p-5 transition-all ${addr.isDefault ? "border-brand-primary" : "border-gray-100"}`}
              >
                <div className="flex items-start justify-between">
                  <div className="text-sm space-y-0.5">
                    <p className="font-medium text-brand-dark">
                      {addr.recipientName}
                      <span className="text-gray-400 font-normal text-xs ml-2">{addr.label}</span>
                    </p>
                    <p className="text-gray-500">{addr.addressLine}</p>
                    <p className="text-gray-500">{addr.city}, {addr.county}</p>
                    <p className="text-gray-400">{addr.phoneNumber}</p>
                  </div>
                  {!addr.isDefault && (
                    <Button variant="ghost" size="sm" onClick={() => setDefault(addr.id)}>
                      Set Default
                    </Button>
                  )}
                </div>
                {addr.isDefault && (
                  <span className="inline-block mt-2 text-xs font-medium text-brand-primary bg-brand-light px-2 py-0.5 rounded">
                    Default
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Security tab */}
      {tab === "security" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <h2 className="font-medium text-brand-dark">Change Password</h2>
          <Input label="Current Password" type="password"
            value={pwForm.oldPassword}
            onChange={(e) => setPwForm((p) => ({ ...p, oldPassword: e.target.value }))} />
          <Input label="New Password" type="password"
            value={pwForm.newPassword}
            onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))} />
          <Input label="Confirm New Password" type="password"
            value={pwForm.newPasswordConfirm}
            onChange={(e) => setPwForm((p) => ({ ...p, newPasswordConfirm: e.target.value }))} />
          <Button variant="primary" loading={loading} onClick={changePassword}>
            Change Password
          </Button>
        </div>
      )}
    </div>
  );
}
