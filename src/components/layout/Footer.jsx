import { Link } from "react-router-dom";

import TitleWithLogoBlock from "@/components/ui/TitleWithLogoBlock";

function Footer() {
  return (
    <footer className="section-padding">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <TitleWithLogoBlock />

        <div className="flex items-center justify-between gap-9">
          <Link
            to="#"
            className="text-[16px] font-medium leading-none underline"
          >
            Rules page
          </Link>
          <button
            className="content-card hover:text-text-primary px-10 pb-3.5 pt-1.5 text-[33px] font-bold leading-none text-[#AB9FFF] transition-all"
            onClick={() => window.scrollTo({ top: 0, left: 0 })}
          >
            up
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
