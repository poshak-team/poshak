import Container from "@/components/ui/Container";
import CollectionSection from "@/components/collections/CollectionSection";
import { COLLECTIONS_DATA } from "@/data/collectionsData";

function WomensWearPage() {
  return (
    <Container className="pb-8">
      <CollectionSection
        collection={COLLECTIONS_DATA.womens}
        initialCount={15}
      />
    </Container>
  );
}
export default WomensWearPage;
