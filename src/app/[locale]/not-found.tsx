import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-32 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-semibold">
        পাতাটি খুঁজে পাওয়া যায়নি · Page not found
      </h1>
      <p className="text-zinc-600">
        হোমপেজে ফিরে যান · Head back to the homepage.
      </p>
      <Link
        href="/bn"
        className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary-700"
      >
        হোমপেজ · Home
      </Link>
    </main>
  );
}
