import Marquee from "./fx/Marquee";
import { useLang } from "../context/LanguageContext";
import { skillAreas } from "../data/skills";
import { ICONS } from "./tech/icons";

const items = skillAreas.flatMap((a) => a.items).filter((s) => s.icon);

export default function TechStrip() {
  const { tr } = useLang();
  return (
    <div aria-hidden="true" className="border-y border-ink-200 bg-white/50 py-5 dark:border-ink-800 dark:bg-ink-900/30">
      <Marquee speed={48}>
        {items.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <span key={s.icon} className="mx-7 flex items-center gap-3 whitespace-nowrap text-lg font-semibold">
              <Icon className="h-7 w-7" />
              {tr(s.name)}
            </span>
          );
        })}
      </Marquee>
    </div>
  );
}
