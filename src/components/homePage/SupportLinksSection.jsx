import { cn } from "@/lib/utils/cn";

import { supportLinkItems } from "@/lib/data";

function SupportLinksSection({ className }) {
  return (
    <section className={cn("section-padding", className)}>
      <div className="content-card flex p-2 pb-4 sm:px-6 sm:py-4 lg:px-12 xl:px-16">
        <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {supportLinkItems.map((item) => (
            <li key={item.id}>
              <SupportLinkItem {...item} className="" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SupportLinkItem({ title, icon, bgIcon, href, className }) {
  return (
    <a
      href={href}
      target="_blank"
      className={cn(
        "block h-full rounded-lg bg-[#4560E3] p-1 transition-all hover:bg-[#5773FF]",
        className,
      )}
    >
      <span className="relative block h-full rounded-lg border border-white">
        <span className="absolute inset-0">
          <img src={bgIcon} alt={`${title} background icon`} />
        </span>
        <span className="relative flex h-full items-center gap-4 p-2.5">
          <span className="inline-block">
            <img src={icon} alt={`${title} icon`} />
          </span>
          <span className="text-[18px] font-semibold xsm:text-[20px]">
            {title}
          </span>
        </span>
      </span>
    </a>
  );
}

export default SupportLinksSection;

// 4560E3 5773FF
