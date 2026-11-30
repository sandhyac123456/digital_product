// import { useEffect, useState } from "react";
// import { Check, ShieldCheck, Download, Zap } from "lucide-react";
// import { useNavigate, useParams } from "react-router-dom";
// import useCartStore from "../../stores/cartStore";
// import productService from "../../services/productService";

// function ProductDetails() {
//   const { slug } = useParams();
//   const navigate = useNavigate();

//   const addToCart = useCartStore((state) => state.addToCart);

//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Fetch product details from backend
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await productService.getProductById(slug);

//         const fetchedProduct =
//           response.product ||
//           response.data?.product ||
//           response.data ||
//           response;

//         setProduct(fetchedProduct);
//       } catch (error) {
//         console.error("Error fetching product details:", error);

//         setError(
//           error.response?.data?.message ||
//             "Failed to load product details."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [slug]);

//   // Loading State
//   if (loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <p className="text-lg text-gray-500">
//           Loading product details...
//         </p>
//       </div>
//     );
//   }

//   // Error State
//   if (error) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center px-4">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-red-600">
//             Something went wrong
//           </h2>

//           <p className="mt-3 text-gray-500">{error}</p>

//           <button
//             onClick={() => navigate("/products")}
//             className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
//           >
//             Back to Products
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Product Not Found
//   if (!product) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <h2 className="text-2xl font-bold text-gray-800">
//           Product not found
//         </h2>
//       </div>
//     );
//   }

//   // Category can be string or populated object
//   const categoryName =
//     typeof product.category === "object"
//       ? product.category?.name
//       : product.category;

//   // Support different image formats
//   const productImage =
//     product.image ||
//     product.images?.[0]?.url ||
//     product.images?.[0] ||
//     "https://placehold.co/800x800?text=Digital+Product";

//   // Features from backend (if available)
//   const features = Array.isArray(product.features)
//     ? product.features
//     : [];

//   return (
//     <div className="bg-gray-50">
//       <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
//         <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

//           {/* LEFT - PRODUCT IMAGE */}
//           <div className="w-full">
//             <div className="relative overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200">
//               <div className="aspect-square w-full">
//                 <img
//                   src={productImage}
//                   alt={product.name}
//                   className="h-full w-full object-cover"
//                 />
//               </div>

//               {categoryName && (
//                 <div className="absolute left-5 top-5">
//                   <span className="rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
//                     {categoryName}
//                   </span>
//                 </div>
//               )}
//             </div>

//             {/* Small Info Cards */}
//             <div className="mt-5 grid grid-cols-2 gap-4">

//               <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
//                 <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
//                   <Download size={20} />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-gray-900">
//                     Instant Access
//                   </p>

//                   <p className="text-xs text-gray-500">
//                     After purchase
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
//                 <div className="rounded-xl bg-green-100 p-3 text-green-600">
//                   <ShieldCheck size={20} />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-gray-900">
//                     Secure Payment
//                   </p>

//                   <p className="text-xs text-gray-500">
//                     Safe checkout
//                   </p>
//                 </div>
//               </div>

//             </div>
//           </div>

//           {/* RIGHT - PRODUCT INFORMATION */}
//           <div className="flex flex-col">

//             {categoryName && (
//               <span className="mb-4 w-fit rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
//                 {categoryName}
//               </span>
//             )}

//             <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
//               {product.name}
//             </h1>

//             <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
//               {product.description}
//             </p>

//             {/* PRICE */}
//             <div className="mt-7 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
//               <p className="text-sm text-gray-500">
//                 One-time purchase
//               </p>

//               <div className="mt-1 flex items-baseline gap-2">
//                 <span className="text-4xl font-extrabold text-indigo-600">
//                   ₹{product.price}
//                 </span>

//                 <span className="text-sm text-gray-500">
//                   / Lifetime access
//                 </span>
//               </div>
//             </div>

//             {/* FEATURES */}
//             {features.length > 0 && (
//               <div className="mt-8">
//                 <h2 className="text-xl font-bold text-gray-900">
//                   What's Included?
//                 </h2>

//                 <ul className="mt-5 space-y-4">
//                   {features.map((feature, index) => (
//                     <li
//                       key={index}
//                       className="flex items-center gap-3 text-gray-700"
//                     >
//                       <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
//                         <Check size={16} />
//                       </span>

//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )}

//             {/* BUY NOW */}
//             <button
//               onClick={() => {
//                 addToCart(product);
//                 navigate("/cart");
//               }}
//               className="mt-9 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl"
//             >
//               <Zap size={20} />
//               Buy Now – ₹{product.price}
//             </button>

//             {/* SECURITY INFO */}
//             <div className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500">
//               <ShieldCheck size={18} className="text-green-600" />
//               Secure payment · Instant digital delivery
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetails;

import { useEffect, useState } from "react";
import {
  Check,
  ShieldCheck,
  Download,
  ShoppingBag,
  ArrowLeft,
  FileCheck2,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useCartStore from "../../stores/cartStore";
import productService from "../../services/productService";

function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const addToCart = useCartStore((state) => state.addToCart);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  // Fetch product details from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await productService.getProductById(slug);

        const fetchedProduct =
          response.product ||
          response.data?.product ||
          response.data ||
          response;

        setProduct(fetchedProduct);
      } catch (error) {
        console.error("Error fetching product details:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load product details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="aspect-[4/3] animate-pulse rounded-2xl border border-zinc-200 bg-white lg:col-span-7" />
            <div className="h-96 animate-pulse rounded-2xl border border-zinc-200 bg-white lg:col-span-5" />
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FAFAFA] px-4">
        <div className="max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <h2 className="text-xl font-bold text-zinc-950">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm text-zinc-500">{error}</p>
          <button
            onClick={() => navigate("/products")}
            className="mt-6 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FAFAFA]">
        <h2 className="text-xl font-bold text-zinc-900">Product not found</h2>
      </div>
    );
  }

  // Category can be string or populated object
  const categoryName =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  // Build gallery array safely
  const galleryImages = [
    ...(product.image ? [product.image] : []),
    ...(Array.isArray(product.images)
      ? product.images.map((img) => (typeof img === "object" ? img.url : img))
      : []),
  ].filter(Boolean);

  const uniqueImages = [...new Set(galleryImages)];
  const activeImage =
    selectedImage ||
    uniqueImages[0] ||
    "https://placehold.co/800x600?text=Digital+Product";

  // Features from backend (if available)
  const features = Array.isArray(product.features) ? product.features : [];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Top Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
          >
            <ArrowLeft size={16} />
            Back to Products
          </Link>

          {categoryName && (
            <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700">
              {categoryName}
            </span>
          )}
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT - Media Gallery & Description */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <div className="aspect-[16/11] w-full bg-zinc-100">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Thumbnail Strip if multiple images exist */}
              {uniqueImages.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto border-t border-zinc-100 p-3">
                  {uniqueImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        activeImage === imgUrl
                          ? "border-indigo-600"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} preview ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description & Included Features Card */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-zinc-950">
                Overview
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-zinc-600 sm:text-base">
                {product.description}
              </p>

              {features.length > 0 && (
                <div className="mt-8 border-t border-zinc-100 pt-6">
                  <h3 className="text-base font-bold text-zinc-950">
                    What&apos;s Included
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-zinc-700"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                          <Check size={13} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT - Sticky Purchase Panel */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              {categoryName && (
                <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  {categoryName}
                </span>
              )}

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                {product.name}
              </h1>

              {/* Price Box */}
              <div className="mt-6 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    One-time License
                  </span>
                  <span className="text-xs font-medium text-emerald-700">
                    Instant Digital Delivery
                  </span>
                </div>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tabular-nums text-zinc-950 sm:text-4xl">
                    ₹{product.price}
                  </span>
                  <span className="text-xs text-zinc-500">
                    inclusive of all taxes
                  </span>
                </div>
              </div>

              {/* Primary CTA */}
              <button
                onClick={() => {
                  addToCart(product);
                  navigate("/cart");
                }}
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                <ShoppingBag size={18} />
                Buy Now — ₹{product.price}
              </button>

              {/* Product Highlights */}
              <div className="mt-6 space-y-3 border-t border-zinc-100 pt-6 text-sm">
                <div className="flex items-center gap-3 text-zinc-600">
                  <Download size={17} className="shrink-0 text-indigo-600" />
                  <span>Immediate access in My Downloads after payment</span>
                </div>

                <div className="flex items-center gap-3 text-zinc-600">
                  <ShieldCheck size={17} className="shrink-0 text-indigo-600" />
                  <span>Encrypted checkout & server-verified payment</span>
                </div>

                <div className="flex items-center gap-3 text-zinc-600">
                  <FileCheck2 size={17} className="shrink-0 text-indigo-600" />
                  <span>Protected private storage download links</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;