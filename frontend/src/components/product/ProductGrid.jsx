// import ProductCard from "./ProductCard";

// function ProductGrid({ products }) {
//   return (
//     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//       {products.map((product) => (
//         <ProductCard
//           key={product._id || product.slug}
//           product={product}
//         />
//       ))}
//     </div>
//   );
// }

// export default ProductGrid;

import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product._id || product.slug}
          product={product}
        />
      ))}
    </div>
  );
}

export default ProductGrid;