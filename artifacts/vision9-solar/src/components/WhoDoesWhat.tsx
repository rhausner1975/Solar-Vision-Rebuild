import { CheckCircle2, Sun, Zap, ClipboardList } from "lucide-react";
import { Reveal } from "@/components/motion";

/* Who does what on a Vision9 solar project. One source for the wording, so the
   Services page, the Estimates page and the short line elsewhere always agree.
   Vision9 does no electrical work: that is the licensed electrician's part. */

export const SCOPE_LINE =
  "We design, supply and physically install your solar system. The electrical work is done by a local licensed electrician, one we recommend or one you choose. Final electrical sizing and specifications come from the electrician. Electrician's fees and permits are not part of our quote.";

const COLUMNS = [
  {
    icon: Sun,
    title: "Vision9 does",
    items: [
      "Designs the system for your site and your loads",
      "Supplies the hardware: racking, modules, inverters, batteries",
      "Installs the physical side: racking, modules and equipment mounting",
    ],
  },
  {
    icon: Zap,
    title: "A local licensed electrician does",
    items: [
      "The electrical work and connections",
      "Final electrical sizing and specifications",
      "The ESA permit and inspection",
    ],
  },
  {
    icon: ClipboardList,
    title: "You look after",
    items: [
      "Hiring and paying the electrician, one we recommend or your own",
      "Permits and fees",
      "Site preparation and trenching",
    ],
  },
] as const;

export function ScopeLine({ className }: { className?: string }) {
  return (
    <p
      className={`border-l-4 border-primary bg-primary/5 rounded-r px-4 py-3 text-foreground leading-relaxed ${className ?? ""}`}
      data-testid="scope-line"
    >
      {SCOPE_LINE}
    </p>
  );
}

export function WhoDoesWhat({ heading = "How we work" }: { heading?: string }) {
  return (
    <Reveal>
      <div
        className="border-2 border-primary/30 rounded-lg bg-background shadow-sm p-6 md:p-8"
        data-testid="who-does-what"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight mb-6">{heading}</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {COLUMNS.map(({ icon: Icon, title, items }) => (
            <div key={title} className="border border-border rounded-md p-5 bg-muted/40">
              <div className="flex items-center gap-3 mb-4">
                <span className="shrink-0 h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-foreground leading-tight">{title}</h3>
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                    <span className="text-secondary text-sm md:text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-secondary leading-relaxed mt-6">
          We work with electricians across Ontario and can recommend one near you, or you can use your own.
        </p>
      </div>
    </Reveal>
  );
}
