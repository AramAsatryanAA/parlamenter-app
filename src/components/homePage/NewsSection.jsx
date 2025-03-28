import { cn } from "@/lib/utils/cn";

import { newsItems } from "@/lib/data";
import formatIsoDate from "@/lib/utils/formatIsoDate";

import SectionContentBg from "@/components/ui/SectionContentBg";

import LogoIcon from "@/components/icons/Logo";
import dateTimeIcon from "@/assets/date-time.svg";
import headingFoldIcon from "@/assets/heading-fold.svg";

function NewsSection({ className }) {
  return (
    <section className={cn("section-padding", className)}>
      <div className="relative h-full px-3 py-4">
        {/* Background */}
        <SectionContentBg />

        {/* Content */}
        <div className="relative mb-2 flex items-center gap-3.5">
          <LogoIcon className="h-8 w-6 flex-shrink-0 text-[#FF7F1F]" />
          <h3 className="font-bebas text-[38px] font-bold uppercase leading-none">
            news
          </h3>
        </div>
        <div className="relative pb-2 pr-1 pt-4">
          {/* Bg cover */}
          <div className="absolute right-0 top-0 h-full w-[calc(100%-8px)] rounded-[14px] bg-[#4933D9]/25 backdrop-blur-lg" />
          {/* News list */}
          <ul className="custom-scrollbar relative flex max-h-96 flex-col gap-3 overflow-y-auto pb-3 pl-3 pr-3 pt-1 md:gap-5">
            {newsItems.map((item) => (
              <li key={item.id}>
                <NewsItem {...item} className="" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default NewsSection;

function NewsItem({ createdAt, title, description, className }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {/* Date and title */}
      <div className="flex items-start gap-2 max-xsm:flex-col xsm:items-center">
        <div className="relative flex flex-shrink-0 -translate-x-3 items-center gap-2 rounded-br-md rounded-tl-sm rounded-tr-md bg-[#6E57FF] py-1.5 pl-7 pr-2">
          <span className="text-[12px] text-[#CCC3FF]">
            {formatIsoDate(createdAt)}
          </span>
          <span className="inline-block h-6 w-6">
            <img src={dateTimeIcon} alt="date time icon" />
          </span>
          <div className="absolute left-0 top-full h-2 w-2">
            <img src={headingFoldIcon} alt="heading fold icon" />
          </div>
        </div>
        <span className="text-[15px] font-bold max-xsm:self-center xsm:-translate-x-3">
          {title}
        </span>
      </div>

      {/* Description */}
      <p className="pl-2 text-[15px] font-medium leading-normal xsm:pl-3">
        {description}
      </p>
    </div>
  );
}
