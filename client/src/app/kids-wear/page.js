import Container from "@/components/ui/Container";
import CollectionSection from "@/components/collections/CollectionSection";
import { COLLECTIONS_DATA } from "@/data/collectionsData";

function KidsWearPage() {
  return (
    <Container className="pb-8">
      <CollectionSection collection={COLLECTIONS_DATA.kids} initialCount={15} />
    </Container>
  );
}
export default KidsWearPage;
