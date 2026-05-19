"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth.store";
import api from "@/lib/axios";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ phoneNumber: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.phoneNumber) errs.phoneNumber = "Phone number is required";
    if (!form.password) errs.password = "Password is required";
    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await api.post("/api/accounts/login/", form);
      setAuth(res.data);
      toast.success("Welcome back!");
      router.push("/");
    } catch (err: any) {
      const msg = err.response?.data?.detail
        ?? err.response?.data?.nonFieldErrors?.[0]
        ?? "Invalid phone number or password.";
      toast.error(msg);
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
          <h1 className="text-2xl font-semibold text-brand-dark">Welcome back</h1>
          <p className="text-sm text-gray-400 mt-1">Sign in to your account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-8 space-y-5">
          <Input label="Phone Number" id="phoneNumber" name="phoneNumber"
            type="tel" placeholder="e.g. 0712 345 678"
            value={form.phoneNumber} onChange={handle} error={errors.phoneNumber}
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-brand-dark">Password</label>
            <div className="relative">
              <input
                id="password" name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password} onChange={handle}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm pr-10 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-colors"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
          </div>
          <Button variant="primary" size="lg" className="w-full" loading={loading} onClick={submit}>
            Sign In
          </Button>
          <p className="text-center text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-brand-primary font-medium hover:text-brand-hover">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
