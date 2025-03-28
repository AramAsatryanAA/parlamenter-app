import NFCPageHeader from "@/components/nfcPage/NFCPageHeader";
import CatalogSection from "@/components/nfcPage/catalogSection/CatalogSection";

export default function NFCPage() {
  return (
    <>
      <NFCPageHeader />
      <main className="my-4 flex-grow lg:my-7">
        <CatalogSection />
      </main>
    </>
  );
}
