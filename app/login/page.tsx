import { login } from "./actions";
import SubmitButton from "@/components/ui/SubmitButton";

export const metadata = { title: "Admin login", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 px-6">
      <h1 className="font-display text-3xl font-bold">Admin login</h1>
      <form action={login} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2 text-sm">Password
          <input name="password" type="password" required autoFocus autoComplete="current-password" className="rounded-lg border border-line bg-panel px-3 py-2.5 outline-none focus:border-acc" />
        </label>
        {error && <p role="alert" className="text-sm text-acc2">Wrong password. Try again.</p>}
        <SubmitButton className="rounded-lg bg-acc px-4 py-2.5 font-semibold text-on">Log in</SubmitButton>
      </form>
    </main>
  );
}
