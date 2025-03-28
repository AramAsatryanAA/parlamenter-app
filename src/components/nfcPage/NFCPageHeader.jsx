import LanguageSelectBlock from "@/components/ui/LanguageSelectBlock";
import BackButton from "@/components/ui/BackButton";
import TitleWithLogoBlock from "@/components/ui/TitleWithLogoBlock";

function NFCPageHeader() {
  return (
    <header className="section-padding">
      <div className="relative flex flex-col items-center justify-between gap-3.5 md:flex-row-reverse">
        <LanguageSelectBlock />
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
          <BackButton />
          <TitleWithLogoBlock />
        </div>
      </div>
    </header>
  );
}

export default NFCPageHeader;
