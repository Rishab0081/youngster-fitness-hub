import { Dumbbell, MapPin, Phone } from "lucide-react";
import { brand, navItems, phoneLinks, socialLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-iron-950">
      <div className="container-premium py-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.9fr]">
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="Youngster Fitness Hub home">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ember-600 shadow-soft-red">
                <Dumbbell className="h-6 w-6 text-white" />
              </span>
              <span>
                <span className="block font-display text-xl font-black uppercase text-white">
                  {brand.name}
                </span>
                <span className="mt-1 block text-xs font-bold uppercase tracking-[0.28em] text-white/42">
                  Train bold. Live strong.
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/58">
              Premium fitness training, cardio, crossfit, strength and transformation programs
              for members who want a serious upgrade.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.045] text-white/70 transition hover:border-ember-400/50 hover:bg-ember-600 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.22em] text-white">
              Quick Links
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-white/58 transition hover:text-ember-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.22em] text-white">
              Contact
            </h2>
            <div className="mt-5 space-y-4 text-sm text-white/62">
              {phoneLinks.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 text-ember-300" />
                  {phone.label}
                </a>
              ))}
              <p className="flex items-start gap-3 leading-6">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-ember-300" />
                Chandansar Branch and Gaskopri Branch, Maharashtra
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/42 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) {new Date().getFullYear()} Youngster Fitness Hub. All rights reserved.</p>
          <p>Built for premium transformation experiences.</p>
        </div>
      </div>
    </footer>
  );
}
