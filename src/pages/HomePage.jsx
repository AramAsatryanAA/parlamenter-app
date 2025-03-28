import HomePageHeader from "@/components/homePage/HomePageHeader";
import SupportLinksSection from "@/components/homePage/SupportLinksSection";
import CallToActionSection from "@/components/homePage/CallToActionSection";
import InStockSection from "@/components/homePage/InStockSection";
import NewsSection from "@/components/homePage/NewsSection";

export default function HomePage() {
  return (
    <>
      <HomePageHeader />
      <main className="mb-10 mt-5 flex-grow lg:mt-10">
        <SupportLinksSection className="mb-1.5" />
        <CallToActionSection className="mb-4 lg:mb-5" />
        <InStockSection className="mb-4 lg:mb-5" />
        <NewsSection />
      </main>
    </>
  );
}
