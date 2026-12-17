import Container from "@/components/ui/Container";
import CollectionSection from "@/components/collections/CollectionSection";
import { COLLECTIONS_DATA } from "@/data/collectionsData";

function CapsAndBagsPage() {
  return (
    <Container className="pb-8">
      <>
        <CollectionSection
          collection={COLLECTIONS_DATA.caps}
          initialCount={6}
        />
        <CollectionSection
          collection={COLLECTIONS_DATA.bags}
          initialCount={6}
        />
      </>
    </Container>
  );
}
export default CapsAndBagsPage;
