"use client";
import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SignInPage() {
  const [email, setEmail] = useState("alice@eventplanner.com");
  const [password, setPassword] = useState("g00dD@y$");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });
    if (res?.error) {
      setError(res.error);
    } else {
      router.push(callbackUrl);
    }
  }
  return (
    <main className="mx-auto mt-28 max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
      <h1 className="mb-4 text-2xl font-semibold">Sign In</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="block text-sm text-gray-700">Email</label>
          <input className="w-full rounded-md border px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="block text-sm text-gray-700">Password</label>
          <input type="password" className="w-full rounded-md border px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">Sign In</button>
      </form>
    </main>
  );
}