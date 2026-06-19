import { Icon } from "./Icon";

type CtaButtonProps = {
  className?: string;
  href?: string;
  label?: string;
};

export function CtaButton({
  className = "",
  href = "#customize",
  label = "Customize Your Outfit",
}: CtaButtonProps) {
  return (
    <a
      className={`group mx-auto flex h-[3.55rem] w-full max-w-[24rem] items-center justify-center gap-7 rounded-[0.22rem] bg-[#01005B] px-6 font-suisse text-[1.05rem] text-white shadow-[0_0.55rem_1.25rem_rgba(1,0,91,0.14)] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#1713A0] hover:shadow-[0_0.85rem_1.8rem_rgba(1,0,91,0.24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A2996] active:translate-y-0 ${className}`}
      href={href}
    >
      <span>{label}</span>
      <Icon
        alt=""
        className="h-3 w-5 object-contain brightness-0 invert transition-transform duration-200 group-hover:translate-x-1"
        name="arrow"
      />
    </a>
  );
}
