import { Zap, Package, Users, Star, Truck, Shield, Heart, ArrowRight } from "lucide-react";

const stats = [
  { icon: Package, value: "20K+", label: "Products" },
  { icon: Users, value: "50K+", label: "Happy Customers" },
  { icon: Star, value: "4.9", label: "Avg. Rating" },
  { icon: Truck, value: "99%", label: "On-time Delivery" },
];

const values = [
  {
    icon: Shield,
    title: "Trust",
    description: "Every product is verified for quality and authenticity before listing.",
  },
  {
    icon: Truck,
    title: "Speed",
    description: "We obsess over delivery times so your orders arrive when promised.",
  },
  {
    icon: Heart,
    title: "Community",
    description: "Built around real customer feedback, not just business metrics.",
  },
  {
    icon: Star,
    title: "Quality",
    description: "We curate the best — no filler, no junk, just great products.",
  },
];

const team = [
  { initial: "A", name: "Aryan Shah", role: "Founder & CEO", color: "bg-lime-400 text-black" },
  { initial: "P", name: "Priya Mehta", role: "Head of Product", color: "bg-blue-500 text-white" },
  { initial: "R", name: "Rohan Verma", role: "Lead Engineer", color: "bg-purple-500 text-white" },
  { initial: "S", name: "Sneha Kapoor", role: "Design Director", color: "bg-rose-500 text-white" },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400">
            <Zap className="h-7 w-7 fill-black text-black" />
          </div>
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            About <span className="text-lime-400">SkyMart</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-gray-400 sm:text-lg">
            SkyMart is a next-generation e-commerce platform built to make online shopping fast, fair, and enjoyable — for everyone.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-950 px-4 py-7 text-center">
              <Icon className="mb-3 h-5 w-5 text-lime-400" strokeWidth={2} />
              <span className="text-2xl font-bold sm:text-3xl">{value}</span>
              <span className="mt-1 text-sm text-gray-500">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-neutral-800 bg-neutral-950 px-8 py-10 sm:px-12 sm:py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Our Story</h2>
          <div className="mt-5 space-y-4 text-gray-400 leading-relaxed">
            <p>
              SkyMart started in 2022 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves: what if shopping online was actually enjoyable?
            </p>
            <p>
              Three years later, SkyMart serves over 50,000 customers across the country. We stock electronics, fashion, jewelry, and everyday essentials — all at prices that don’t require a second mortgage.
            </p>
            <p>
              We’re still the same team at heart: obsessed with speed, transparency, and making you feel good about every purchase you make here.
            </p>
          </div>
        </div>

        <h2 className="mt-16 text-center text-3xl font-bold">What We Stand For</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-950 px-6 py-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-lime-950">
                <Icon className="h-5 w-5 text-lime-400" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm text-gray-400 leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-center text-3xl font-bold">Meet the Team</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {team.map(({ initial, name, role, color }) => (
            <div key={name} className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-950 px-4 py-8 text-center">
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ${color}`}>
                {initial}
              </div>
              <span className="font-bold">{name}</span>
              <span className="mt-1 text-sm text-gray-500">{role}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center rounded-2xl border border-neutral-800 px-8 py-14 text-center">
          <h2 className="text-3xl font-bold">Ready to shop?</h2>
          <p className="mt-3 text-gray-400">Explore thousands of products at unbeatable prices.</p>
          <button className="mt-7 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300">
            Browse Products
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
