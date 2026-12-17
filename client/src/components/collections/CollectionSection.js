import ProductGrid from "../shop/ProductGrid";
import CollectionHero from "./CollectionHero";

function CollectionSection({ collection, initialCount = 1 }) {
  return (
    <>
      <CollectionHero
        title={collection.title}
        subtitle={collection.subtitle}
        heroImage={collection.heroImage}
        heroAlt={collection.heroAlt}
      />
      <ProductGrid
        products={collection.products}
        initialCount={initialCount}
        showLoadMore={true}
      />
    </>
  );
}
export default CollectionSection;
