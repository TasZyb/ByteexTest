import { Icon } from "./Icon";
import type { LandingPageContent } from "./types";

type ImpactSectionProps = {
  content: LandingPageContent["impact"];
};

export function ImpactSection({ content }: ImpactSectionProps) {
  const items = [
    {
      value: "3,927 kg",
      label: "of CO2 saved",
      icon: "cloud",
    },
    {
      value: "2,546,167 days",
      label: "of drinking water saved",
      icon: "water",
    },
    {
      value: "7,321 kWh",
      label: "of energy saved",
      icon: "lightning",
    },
  ] as const;

  return (
    <section className="bg-[#F0EEEF] px-3 py-[3.1rem] font-sofia md:py-[2.65rem]">
      <div className="mx-auto max-w-[92rem] px-5 text-center md:px-[5rem] xl:px-[7.5rem]">
        <h2 className="text-[1.55rem] font-semibold capitalize leading-tight text-[#2A2996] md:text-[#07045c]">
          {content.eyebrow}
        </h2>

        <div className="mx-auto mt-8 grid max-w-[13.8rem] gap-0 md:mt-5 md:max-w-[42rem] md:grid-cols-3">
          {items.map((item, index) => (
            <article
              className={`px-5 py-6 text-center md:px-10 md:py-2.5 ${
                index > 0 ? "border-t border-[#ded9d4] md:border-l md:border-t-0" : ""
              } ${
                index === 2 ? "hidden md:block" : ""
              }`}
              key={item.value}
            >
              <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#e4e1e3]">
                <Icon
                  alt=""
                  className="h-5 w-5 object-contain"
                  name={item.icon}
                />
              </span>
              <p className="mt-3 text-[1.2rem] font-semibold leading-none text-[#07045c]">
                {item.value}
              </p>
              <p className="mt-1 text-[0.78rem] leading-tight text-[#07045c]">
                {item.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
