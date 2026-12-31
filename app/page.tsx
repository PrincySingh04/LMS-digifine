import BannerSlider from "@/components/BannerSlider";
import SiteHeader from "@/components/SiteHeader";

const points = ["100% placement assistance", "Industry expert trainers", "Hands-on training", "Global exposure"];

export default function Home() {
  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-10 lg:grid-cols-2">
        <section>
          <p className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
            Digifine student portal
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-tight text-blue-600 lg:text-6xl">
            Learn today, Grow tomorrow, with Digifine.
          </h1>
          <p className="mt-6 text-xl text-slate-600">Redefining Digital Space, One Course at a Time.</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {points.map((p) => (
              <li key={p} className="rounded-md border border-slate-200 px-4 py-2.5">{p}</li>
            ))}
          </ul>
        </section>

        <BannerSlider />
      </main>
    </div>
  );
}