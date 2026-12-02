// import { Link } from "react-router-dom";
// import { ShoppingCart } from "lucide-react";

// function ProductCard({ product }) {
//   const categoryName =
//     typeof product.category === "object"
//       ? product.category?.name
//       : product.category;

//   const productImage =
//     product.image ||
//     product.images?.[0]?.url ||
//     product.images?.[0] ||
//     "https://placehold.co/600x400?text=Digital+Product";

//   return (
//     <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">

//       {/* Product Image */}
//       <div className="relative h-52 overflow-hidden bg-gray-100">
//         <img
//           src={productImage}
//           alt={product.name}
//           className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
//         />

//         {categoryName && (
//           <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
//             {categoryName}
//           </span>
//         )}
//       </div>

//       {/* Product Details */}
//       <div className="p-5">
//         <h3 className="text-lg font-semibold text-gray-900">
//           {product.name}
//         </h3>

//         <p className="mt-2 line-clamp-2 text-sm text-gray-500">
//           {product.description}
//         </p>

//         {/* Price & Button */}
//         <div className="mt-5 flex items-center justify-between">
//           <span className="text-xl font-bold text-indigo-600">
//             ₹{product.price}
//           </span>

//          <Link
//   to={`/products/${product._id}`}
//             className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
//           >
//             <ShoppingCart size={16} />
//             View
//           </Link>
//         </div>
//       </div>

//     </div>
//   );
// }

// export default ProductCard;

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function ProductCard({ product }) {
  const categoryName =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  const productImage =
    product.image ||
    product.images?.[0]?.url ||
    product.images?.[0] ||
    "https://placehold.co/600x400?text=Digital+Product";

  return (
    <Link
      to={`/products/${product._id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c7aab0] hover:shadow-md"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f6f3f1]">
        <img
          src={productImage}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {categoryName && (
          <span className="absolute left-3 top-3 rounded-lg border border-[#e5d9d5] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#4A2530] backdrop-blur-sm">
            {categoryName}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h3 className="line-clamp-1 text-base font-semibold text-[#241b1d] transition-colors group-hover:text-[#4A2530]">
            {product.name}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-500">
            {product.description}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3.5">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
              Price
            </span>
            <p className="text-lg font-bold tabular-nums text-[#241b1d]">
              ₹{product.price}
            </p>
          </div>

          <span className="inline-flex items-center gap-1 rounded-xl bg-[#4A2530] px-3.5 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-[#351923]">
            View Details
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;