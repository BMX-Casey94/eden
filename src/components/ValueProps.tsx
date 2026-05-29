import { Megaphone, ShieldCheck, Users, type LucideIcon } from "lucide-react";

interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

const valueProps: ValueProp[] = [
  {
    icon: Megaphone,
    title: "Promote Your Business",
    description: "Advertise with the people who share your values.",
  },
  {
    icon: ShieldCheck,
    title: "Find Trusted Services",
    description: "Connect with like-minded professionals.",
  },
  {
    icon: Users,
    title: "Build Your Network",
    description: "Join a community of conscious entrepreneurs.",
  },
];

export default function ValueProps() {
  return (
    <section
      className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      aria-label="Why join Eden and Friends"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {valueProps.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="group flex flex-col items-center rounded-2xl border border-eden-cream-dark bg-eden-card p-7 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-eden-green/40 hover:shadow-lg"
          >
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-eden-green text-white shadow-md transition-transform group-hover:scale-105">
              <Icon size={30} aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-bold text-eden-green-deep">
              {title}
            </h3>
            <p className="font-body mt-2 text-sm text-eden-brown-light">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
