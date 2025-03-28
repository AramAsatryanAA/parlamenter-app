import LanguageSelectBlock from "@/components/ui/LanguageSelectBlock";
import EmphasizeBlock from "@/components/ui/EmphasizeBlock";

function HomePageHeader() {
  return (
    <header className="section-padding">
      <div className="relative flex flex-col gap-5">
        <LanguageSelectBlock className="mx-auto lg:absolute lg:right-10 lg:top-0" />
        <div className="flex flex-col items-center lg:pt-4">
          <h1 className="font-bebas text-[60px] uppercase leading-none xsm:text-[76.5px]">
            Parlamenter
          </h1>
          <EmphasizeBlock
            text="Enroll service"
            contentClassName="xsm:gap-6"
            textClassName="xsm:text-[33px] text-[27px]"
          />
        </div>
      </div>
    </header>
  );
}

export default HomePageHeader;
