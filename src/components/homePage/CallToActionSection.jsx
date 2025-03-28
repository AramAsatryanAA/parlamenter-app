import { cn } from "@/lib/utils/cn";

import SectionContentBg from "@/components/ui/SectionContentBg";
import EmphasizeBlock from "@/components/ui/EmphasizeBlock";

function CallToActionSection({ className }) {
  return (
    <section className={cn("section-padding", className)}>
      <div className="relative h-full p-2.5 lg:px-4">
        {/* Background */}
        <SectionContentBg />

        {/* Content */}
        <div className="content-card relative p-1 pt-2 sm:p-4 sm:pt-2 lg:p-7 lg:pt-2">
          <h3 className="mb-2.5 px-2 text-center text-[20px] font-bold leading-none xsm:text-[27px]">
            Don’t lose Access to our service!
          </h3>
          <div className="">
            <span className="text-[16px] font-medium xsm:text-[20px]">
              Due to the increasing blocking of our contacts, we strongly
              recommend adding this site to your
            </span>
            <EmphasizeBlock
              className="mx-2"
              text="favorites"
              textClassName="text-[16px] uppercase xsm:text-[20px] "
              logoClassName="w-3 h-5"
            />
            <span className="text-[16px] font-medium xsm:text-[20px]">
              to Ensure uninterrupted access. This way, you’ll always stay
              connected with us, and the most up-to-date contact information
              will be available here at all times.
            </span>
            <EmphasizeBlock
              className="ml-2"
              text="Save this page now and never lose touch!"
              textClassName="xsm:text-[20px] text-[16px] text-center"
              logoClassName="w-5 h-[34px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CallToActionSection;
