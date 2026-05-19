"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth.store";
import api from "@/lib/axios";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({
    phoneNumber: "", email: "", password: "", passwordConfirm: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.phoneNumber) errs.phoneNumber = "Phone number is required";
    if (!form.password) errs.password = "Password is required";
    if (form.password.length < 8) errs.password = "Password must be at least 8 characters";
    if (form.password !== form.passwordConfirm) errs.passwordConfirm = "Passwords do not match";
    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await api.post("/api/accounts/register/", form);
      // Auto-login after register
      const loginRes = await api.post("/api/accounts/login/", {
        phoneNumber: form.phoneNumber, password: form.password,
      });
      setAuth(loginRes.data);
      toast.success("Account created! Welcome to Kitu Safi.");
      router.push("/");
    } catch (err: any) {
      const data = err.response?.data;
      if (typeof data === "object") {
        const fieldErrors: Record<string, string> = {};
        Object.entries(data).forEach(([k, v]) => {
          fieldErrors[k] = Array.isArray(v) ? v[0] : String(v);
        });
        setErrors(fieldErrors);
      } else {
        toast.error("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-brand-light/30">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center">
              <span className="text-brand-accent font-semibold text-xl">K</span>
            </div>
            <div className="leading-tight text-left">
              <span className="block text-base font-semibold text-brand-primary">Kitu</span>
              <span className="block text-sm text-brand-hover -mt-1">Safi</span>
            </div>
          </div>
          <h1 className="text-2xl font-semibold text-brand-dark">Create account</h1>
          <p className="text-sm text-gray-400 mt-1">Join Kitu Safi — quality products await</p>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-8 space-y-4">
          <Input label="Phone Number *" id="phoneNumber" name="phoneNumber"
            type="tel" placeholder="e.g. 254712345678"
            value={form.phoneNumber} onChange={handle} error={errors.phoneNumber}
          />
          <Input label="Email (optional)" id="email" name="email"
            type="email" placeholder="your@email.com"
            value={form.email} onChange={handle} error={errors.email}
          />
          <Input label="Password *" id="password" name="password"
            type="password" placeholder="At least 8 characters"
            value={form.password} onChange={handle} error={errors.password}
          />
          <Input label="Confirm Password *" id="passwordConfirm" name="passwordConfirm"
            type="password" placeholder="Repeat your password"
            value={form.passwordConfirm} onChange={handle} error={errors.passwordConfirm}
          />

          <Button variant="primary" size="lg" className="w-full" loading={loading} onClick={submit}>
            Create Account
          </Button>

          <p className="text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-primary font-medium hover:text-brand-hover">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
