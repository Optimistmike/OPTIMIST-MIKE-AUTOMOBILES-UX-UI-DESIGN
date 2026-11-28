import { useMemo, useState } from "react";
import heroImage from "./assets/optimist-hero.png";
import hondaAccordImage from "./assets/vehicles/honda-accord.jpg";
import lexusRxImage from "./assets/vehicles/lexus-rx350.jpg";
import mercedesActrosImage from "./assets/vehicles/mercedes-actros.jpg";
import toyotaCamryImage from "./assets/vehicles/toyota-camry.jpg";
import toyotaCoasterImage from "./assets/vehicles/toyota-coaster.jpg";
import toyotaHiaceImage from "./assets/vehicles/toyota-hiace.jpg";
import toyotaHighlanderImage from "./assets/vehicles/toyota-highlander.jpg";
import toyotaHiluxImage from "./assets/vehicles/toyota-hilux.jpg";
import toyotaPradoImage from "./assets/vehicles/toyota-prado.jpg";

type Vehicle = {
  name: string;
  type: "Cars" | "Buses" | "Trucks";
  price: string;
  detail: string;
  image: string;
  tag: string;
};

const vehicles: Vehicle[] = [
  {
    name: "Toyota Camry XSE",
    type: "Cars",
    price: "₦39,500,000",
    detail: "2020 · Automatic · Petrol",
    tag: "Foreign used",
    image: toyotaCamryImage,
  },
  {
    name: "Lexus RX 350",
    type: "Cars",
    price: "₦48,500,000",
    detail: "2019 · Automatic · Petrol",
    tag: "Luxury SUV",
    image: lexusRxImage,
  },
  {
    name: "Honda Accord",
    type: "Cars",
    price: "₦32,800,000",
    detail: "2020 · Automatic · Petrol",
    tag: "Foreign used",
    image: hondaAccordImage,
  },
  {
    name: "Toyota Prado VX",
    type: "Cars",
    price: "₦92,000,000",
    detail: "2022 · Automatic · 4WD",
    tag: "Convoy ready",
    image: toyotaPradoImage,
  },
  {
    name: "Toyota Highlander XSE",
    type: "Cars",
    price: "₦68,500,000",
    detail: "2021 · Automatic · AWD",
    tag: "Family SUV",
    image: toyotaHighlanderImage,
  },
  {
    name: "Toyota Hilux",
    type: "Trucks",
    price: "₦57,000,000",
    detail: "2022 · Automatic · 4×4",
    tag: "Work & lifestyle",
    image: toyotaHiluxImage,
  },
  {
    name: "Toyota Hiace Commuter",
    type: "Buses",
    price: "₦62,000,000",
    detail: "2020 · 15 seats · Diesel",
    tag: "Ready for business",
    image: toyotaHiaceImage,
  },
  {
    name: "Toyota Coaster",
    type: "Buses",
    price: "₦118,000,000",
    detail: "2019 · 30 seats · Diesel",
    tag: "Executive transport",
    image: toyotaCoasterImage,
  },
  {
    name: "Mercedes Actros",
    type: "Trucks",
    price: "₦79,500,000",
    detail: "2018 · 6×4 · Diesel",
    tag: "Heavy duty",
    image: mercedesActrosImage,
  },
];

function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 ${dark ? "text-[#161616]" : "text-current"}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

function App() {
  const [category, setCategory] = useState("All vehicles");
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleVehicles = useMemo(
    () => (category === "All vehicles" ? vehicles : vehicles.filter((vehicle) => vehicle.type === category)),
    [category],
  );

  const scrollToInventory = () =>
    document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="min-h-screen bg-[#f4f1e9] text-[#181817]">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/15 text-white">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a className="flex items-center gap-3" href="#">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#e6b35a]/60 bg-[#e6b35a] text-sm font-black text-[#151515]">
              OM
            </span>
            <span className="leading-none">
              <strong className="block text-[15px] font-bold tracking-[0.13em]">OPTIMIST MIKE</strong>
              <span className="mt-1 block text-[9px] font-semibold tracking-[0.34em] text-white/55">AUTOMOBILES</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/75 lg:flex">
            <a className="transition hover:text-white" href="#inventory">Inventory</a>
            <a className="transition hover:text-white" href="#services">Services</a>
            <a className="transition hover:text-white" href="#about">Why us</a>
            <a className="transition hover:text-white" href="#contact">Contact</a>
          </nav>

          <a
            className="hidden items-center gap-3 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold transition hover:bg-white hover:text-black sm:flex"
            href="tel:+2348030000000"
          >
            Call our sales team <Arrow />
          </a>
          <button
            aria-label="Toggle navigation"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/25 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span className="h-px bg-white" />
              <span className="h-px bg-white" />
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav className="mx-4 flex flex-col gap-4 rounded-2xl border border-white/15 bg-[#171817]/95 p-6 text-sm lg:hidden">
            <a href="#inventory" onClick={() => setMenuOpen(false)}>Inventory</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Why us</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        )}
      </header>

      <section className="relative min-h-[780px] overflow-hidden bg-[#111] text-white lg:min-h-[840px]">
        <img
          alt="Premium SUV, bus and truck at Optimist Mike Automobiles"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
          src={heroImage}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,12,12,.96)_0%,rgba(11,12,12,.7)_38%,rgba(11,12,12,.08)_72%),linear-gradient(0deg,rgba(11,12,12,.85)_0%,transparent_42%)]" />

        <div className="relative mx-auto flex min-h-[780px] max-w-[1400px] items-center px-5 pb-24 pt-32 sm:px-8 lg:min-h-[840px] lg:px-12">
          <div className="max-w-3xl pt-10">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#e6b35a]">
              <span className="h-px w-9 bg-[#e6b35a]" />
              Your trusted auto partner in Ikorodu
            </div>
            <h1 className="max-w-3xl text-[clamp(3.8rem,8vw,7.6rem)] font-medium leading-[0.88] tracking-[-0.065em]">
              Drive your <span className="font-serif italic text-[#e6b35a]">ambition.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              Quality cars, buses, trucks and dependable auto solutions—all under one roof in Ikorodu, Lagos.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <button
                className="flex items-center gap-7 rounded-full bg-[#e6b35a] px-7 py-4 text-sm font-bold text-[#151515] transition hover:bg-[#f2c775]"
                onClick={scrollToInventory}
              >
                Explore our vehicles <Arrow dark />
              </button>
              <a
                className="rounded-full border border-white/25 px-7 py-4 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/10"
                href="#contact"
              >
                Book an inspection
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 border-t border-white/15 bg-black/20 backdrop-blur-sm">
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-white/15 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
            {[
              ["10+", "Years of trust"],
              ["900+", "Vehicles delivered"],
              ["Nationwide", "Delivery available"],
              ["Ikorodu", "Lagos, Nigeria"],
            ].map(([value, label]) => (
              <div className="py-5 pl-4 first:pl-0 lg:py-6 lg:pl-8" key={label}>
                <p className="text-lg font-semibold">{value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/45">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32" id="inventory">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Selected inventory</p>
              <h2 className="section-title mt-4">Find the one<br />that moves you.</h2>
            </div>
            <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
              {["All vehicles", "Cars", "Buses", "Trucks"].map((item) => (
                <button
                  className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                    category === item
                      ? "bg-[#191919] text-white"
                      : "border border-black/15 text-black/55 hover:border-black/35"
                  }`}
                  key={item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleVehicles.map((vehicle) => (
              <article className="group overflow-hidden rounded-[1.5rem] bg-white" key={vehicle.name}>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#ddd8ce]">
                  <img
                    alt={vehicle.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    src={vehicle.image}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur">
                    {vehicle.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xl font-semibold">{vehicle.name}</p>
                      <p className="mt-2 text-xs text-black/45">{vehicle.detail}</p>
                    </div>
                    <button aria-label={`View ${vehicle.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f0ede5] transition group-hover:bg-[#e6b35a]">
                      <Arrow dark />
                    </button>
                  </div>
                  <p className="mt-7 border-t border-black/10 pt-5 text-base font-bold">{vehicle.price}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <a className="inline-flex items-center gap-3 border-b border-black pb-2 text-sm font-bold" href="#contact">
              Request our full inventory list <Arrow dark />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#191a19] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32" id="services">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="eyebrow text-[#e6b35a]">More than a dealership</p>
              <h2 className="section-title mt-4 text-white">Everything auto.<br />Handled right.</h2>
              <p className="mt-7 max-w-md text-sm leading-7 text-white/50">
                From finding the right vehicle to keeping it road-ready, our team brings clarity and care to every step.
              </p>
            </div>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {[
                ["01", "Vehicle sales", "Clean Nigerian-used and foreign-used cars, buses and trucks."],
                ["02", "Auto sourcing", "Tell us what you need. We inspect, verify and source it for you."],
                ["03", "Trade-in support", "Upgrade with ease through a fair, transparent vehicle valuation."],
                ["04", "Parts & maintenance", "Genuine parts and trusted technical support for the road ahead."],
              ].map(([number, title, text]) => (
                <div className="group grid gap-4 py-7 sm:grid-cols-[56px_1fr_auto] sm:items-center" key={number}>
                  <span className="text-xs text-[#e6b35a]">{number}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-white/45">{text}</p>
                  </div>
                  <span className="hidden h-10 w-10 place-items-center rounded-full border border-white/15 transition group-hover:border-[#e6b35a] group-hover:bg-[#e6b35a] group-hover:text-black sm:grid">
                    <Arrow />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32" id="about">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="aspect-[5/6] overflow-hidden rounded-[1.8rem] bg-[#d8d4ca]">
              <img
                alt="Vehicle inspection at a modern auto dealership"
                className="h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1200&q=85"
              />
            </div>
            <div className="absolute -bottom-7 right-5 max-w-[220px] rounded-2xl bg-[#e6b35a] p-6 text-[#171717] shadow-xl sm:right-[-25px]">
              <p className="font-serif text-4xl italic">100%</p>
              <p className="mt-2 text-xs font-bold uppercase leading-5 tracking-[0.12em]">Inspected before it reaches you</p>
            </div>
          </div>

          <div className="lg:pl-12">
            <p className="eyebrow">The Optimist Mike promise</p>
            <h2 className="section-title mt-4">No stories.<br />Just sound vehicles.</h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-black/55">
              Buying a vehicle should feel exciting, not uncertain. We combine honest advice, careful inspection and local expertise to help every customer buy with confidence.
            </p>
            <div className="mt-10 grid gap-7 sm:grid-cols-2">
              {[
                ["Verified quality", "Every vehicle is checked before listing."],
                ["Fair pricing", "Clear value without hidden surprises."],
                ["Local expertise", "Proudly serving Ikorodu and beyond."],
                ["After-sales care", "We stay available after the keys are yours."],
              ].map(([title, text]) => (
                <div className="border-l border-[#d6a64f] pl-4" key={title}>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-black/45">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 sm:px-8 lg:px-12" id="contact">
        <div className="mx-auto overflow-hidden rounded-[2rem] bg-[#dca94e] max-w-[1400px]">
          <div className="grid gap-10 px-7 py-16 sm:px-12 lg:grid-cols-[1fr_auto] lg:items-end lg:px-20 lg:py-20">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-black/55">Let’s get you moving</p>
              <h2 className="mt-4 max-w-3xl text-[clamp(2.8rem,6vw,5.8rem)] font-medium leading-[.95] tracking-[-0.055em]">
                Your next vehicle is one conversation away.
              </h2>
            </div>
            <a
              className="flex w-fit items-center gap-6 rounded-full bg-[#191919] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#303030]"
              href="https://wa.me/2348030000000"
            >
              Chat on WhatsApp <Arrow />
            </a>
          </div>
        </div>
      </section>

      <footer className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 border-t border-black/15 pt-8 text-xs text-black/45 md:flex-row md:items-center">
          <div>
            <p className="font-bold tracking-[0.12em] text-black">OPTIMIST MIKE AUTOMOBILES</p>
            <p className="mt-2">Ikorodu, Lagos, Nigeria</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <a className="hover:text-black" href="#inventory">Inventory</a>
            <a className="hover:text-black" href="#services">Services</a>
            <a className="hover:text-black" href="tel:+2348030000000">+234 803 000 0000</a>
          </div>
          <div className="text-left md:text-right">
            <p>© 2025 Optimist Mike. All rights reserved.</p>
            <a
              className="mt-2 block text-[10px] hover:text-black"
              href="https://commons.wikimedia.org"
              rel="noreferrer"
              target="_blank"
            >
              Vehicle photography: Wikimedia Commons
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
