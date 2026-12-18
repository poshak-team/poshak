import Container from "@/components/ui/Container";
import CollectionSection from "@/components/collections/CollectionSection";
import { COLLECTIONS_DATA } from "@/data/collectionsData";

function MensWearPage() {
  return (
    <Container className="pb-8">
      <CollectionSection collection={COLLECTIONS_DATA.mens} initialCount={15} />
    </Container>
  );
}
export default MensWearPage;
