import Link from "next/link";

export default function SiteHeader({ showLogin = true }: { showLogin?: boolean }) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <Link href="/">
        <img src="https://digifine.in/images/logo/digi-logo.svg" alt="Digifine Academy" className="h-12 w-auto" />
      </Link>
      {showLogin && (
        <Link href="/login" className="rounded-md bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700">
          Login
        </Link>
      )}
    </header>
  );
}