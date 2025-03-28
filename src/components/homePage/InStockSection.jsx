import { Link } from "react-router-dom";

import { cn } from "@/lib/utils/cn";

import LogoIcon from "@/components/icons/Logo";

const navLinkItems = [
  {
    title: "Credit",
    href: "#",
  },
  {
    title: "Debit",
    href: "#",
  },
  {
    title: "NFC",
    href: "nfc",
  },
];

function InStockSection({ className }) {
  return (
    <section className={cn("section-padding", className)}>
      <div className="content-card px-3 py-7 md:p-5">
        <h3 className="mb-3.5 text-center text-[20px] font-bold uppercase leading-none sm:text-[24px]">
          In stock
        </h3>
        <nav className="grid grid-cols-1 gap-2 md:grid-cols-3 lg:gap-5">
          {navLinkItems.map(({ title, href }) => (
            <Link
              key={title}
              to={href}
              className="bg-emphasize-gradient hover:bg-emphasize-gradient-hover group flex items-center justify-center gap-2.5 rounded-lg py-4 transition-all"
            >
              <LogoIcon className="h-8 w-6 text-[#FFA856] transition-all group-hover:text-[#231969]" />
              <span className="text-[20px] font-semibold transition-all group-hover:text-[#231969]">
                {title}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

export default InStockSection;
