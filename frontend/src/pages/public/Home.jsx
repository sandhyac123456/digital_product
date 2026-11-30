
// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import ProductGrid from "../../components/product/ProductGrid";
// import productService from "../../services/productService";
// import { getAllCategories } from "../../services/categoryService";
// import { toast } from "react-toastify";
// import useAuthStore from "../../stores/authStore";

// function Home() {
//   const navigate = useNavigate();

//   const user = useAuthStore((state) => state.user);
//   const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loadingProducts, setLoadingProducts] = useState(true);
//   const [loadingCategories, setLoadingCategories] = useState(true);
//   const [search, setSearch] = useState("");

//   // Fetch Products
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoadingProducts(true);

//         const response = await productService.getAllProducts();

//         const fetchedProducts =
//           response.products || response.data || [];

//         setProducts(fetchedProducts);
//       } catch (error) {
//         console.error("Fetch Home Products Error:", error);

//         toast.error(
//           error.response?.data?.message ||
//             "Failed to load products"
//         );
//       } finally {
//         setLoadingProducts(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // Fetch Categories
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const response = await getAllCategories();

//         setCategories(response.categories || []);
//       } catch (error) {
//         console.error("Fetch Home Categories Error:", error);

//         toast.error(
//           error.response?.data?.message ||
//             "Failed to load categories"
//         );
//       } finally {
//         setLoadingCategories(false);
//       }
//     };

//     fetchCategories();
//   }, []);

//   // Search Products
//   const handleSearch = (e) => {
//     e.preventDefault();

//     const searchValue = search.trim();

//     if (!searchValue) {
//       toast.info("Please enter a product name to search");
//       return;
//     }

//     navigate(`/products?q=${encodeURIComponent(searchValue)}`);
//   };

//   // Category Navigation
//   const handleCategoryClick = (category) => {
//     navigate(
//       `/products?category=${encodeURIComponent(category.name)}`
//     );
//   };

//   // Latest Products
//   const featuredProducts = [...products]
//     .sort(
//       (a, b) =>
//         new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
//     )
//     .slice(0, 4);

//   // User Name
//   const userName =
//     user?.name || user?.fullName || user?.firstName || "";

//   return (
//     <div>

//       {/* Hero Section */}
//       <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50">
//         <div className="mx-auto grid max-w-7xl items-center gap-12
//         px-6 py-20 md:grid-cols-2 md:py-28">

//           {/* Left Content */}
//           <div>
//             <span className="inline-block rounded-full bg-indigo-100
//             px-4 py-2 text-sm font-medium text-indigo-600">
//               Your Digital Marketplace
//             </span>

//              {/* Welcome User */}
//             {isAuthenticated && userName && (
//               <p className="mt-6 text-sm text-indigo-600">
//                 Welcome back, {userName}! 👋
//               </p>
//             )}

//             <h1 className="mt-6 text-4xl font-bold leading-tight
//             text-gray-900 md:text-6xl">
//               Discover Digital Products
//               <span className="text-indigo-600">
//                 {" "}Made for You.
//               </span>
//             </h1>

//             <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
//               Explore digital resources, templates and products
//               designed to help you work smarter.
//             </p>

//             {/* Buttons */}
//             <div className="mt-8 flex flex-wrap gap-4">
//               <Link
//                 to="/products"
//                 className="rounded-xl bg-indigo-600 px-6 py-3
//                 font-semibold text-white transition hover:bg-indigo-700"
//               >
//                 Explore Products
//               </Link>

//               {isAuthenticated ? (
//                 <Link
//                   to="/customer/myaccount"
//                   className="rounded-xl border border-indigo-600
//                   bg-white px-6 py-3 font-semibold text-indigo-600
//                   transition hover:bg-indigo-50"
//                 >
//                   My Account
//                 </Link>
//               ) : (
//                 <Link
//                   to="/register"
//                   className="rounded-xl border border-gray-300
//                   bg-white px-6 py-3 font-semibold text-gray-700
//                   transition hover:bg-gray-50"
//                 >
//                   Create Account
//                 </Link>
//               )}
//             </div>

//             {/* Dynamic Stats */}
//             <div className="mt-12 flex flex-wrap gap-10">

//               <div>
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   {loadingProducts ? "..." : products.length}
//                 </h3>

//                 <p className="mt-1 text-sm text-gray-500">
//                   Available Products
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   Secure
//                 </h3>

//                 <p className="mt-1 text-sm text-gray-500">
//                   Payments
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   Instant
//                 </h3>

//                 <p className="mt-1 text-sm text-gray-500">
//                   Digital Access
//                 </p>
//               </div>
//             </div>

           
//           </div>

//           {/* Right Visual */}
//           <div className="relative">
//             <div className="rounded-3xl bg-indigo-600 p-8
//             shadow-2xl shadow-indigo-200">
//               <div className="rounded-2xl bg-white p-6 shadow-lg">

//                 <div className="flex items-center justify-between">
//                   <span className="font-semibold text-gray-800">
//                     Digital Marketplace
//                   </span>

//                   <span className="rounded-full bg-green-100
//                   px-3 py-1 text-sm text-green-700">
//                     Explore
//                   </span>
//                 </div>

//                 <div className="mt-6 grid grid-cols-2 gap-4">

//                   <div className="rounded-xl bg-purple-100 p-6 text-center">
//                     <div className="text-4xl">🎨</div>
//                     <p className="mt-2 font-medium text-gray-700">
//                       Creative
//                     </p>
//                   </div>

//                   <div className="rounded-xl bg-orange-100 p-6 text-center">
//                     <div className="text-4xl">📚</div>
//                     <p className="mt-2 font-medium text-gray-700">
//                       Learning
//                     </p>
//                   </div>

//                   <div className="rounded-xl bg-blue-100 p-6 text-center">
//                     <div className="text-4xl">💻</div>
//                     <p className="mt-2 font-medium text-gray-700">
//                       Digital Tools
//                     </p>
//                   </div>

//                   <div className="rounded-xl bg-pink-100 p-6 text-center">
//                     <div className="text-4xl">⚡</div>
//                     <p className="mt-2 font-medium text-gray-700">
//                       Productivity
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-6 rounded-xl bg-gray-50 p-4">
//                   <p className="text-sm text-gray-500">
//                     Discover digital products made to bring value to your work.
//                   </p>
//                 </div>

//               </div>
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* Search Section */}
//       <section className="mx-auto max-w-7xl px-6 py-12">
//         <div className="mx-auto max-w-2xl">

//           <form
//             onSubmit={handleSearch}
//             className="flex items-center rounded-2xl border
//             border-gray-200 bg-white p-2 shadow-sm
//             focus-within:ring-2 focus-within:ring-indigo-500"
//           >
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search digital products..."
//               className="w-full border-none px-4 py-3 outline-none"
//             />

//             <button
//               type="submit"
//               className="rounded-xl bg-indigo-600 px-6 py-3
//               font-medium text-white transition hover:bg-indigo-700"
//             >
//               Search
//             </button>
//           </form>

//         </div>
//       </section>

//       {/* Categories Section */}
//       <section className="mx-auto max-w-7xl px-6 py-12">

//         <div className="mb-8">
//           <h2 className="text-3xl font-bold text-gray-900">
//             Explore Categories
//           </h2>

//           <p className="mt-2 text-gray-500">
//             Find the perfect digital resource for your needs.
//           </p>
//         </div>

//         {/* Loading Categories */}
//         {loadingCategories && (
//           <div className="py-10 text-center text-gray-500">
//             Loading categories...
//           </div>
//         )}

//         {/* Dynamic Categories */}
//         {!loadingCategories && categories.length > 0 && (
//           <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">

//             {categories.map((category) => (
//               <button
//                 key={category._id}
//                 onClick={() => handleCategoryClick(category)}
//                 className="rounded-2xl border border-gray-200 bg-white
//                 p-6 text-center transition hover:-translate-y-1
//                 hover:border-indigo-300 hover:shadow-lg"
//               >
//                 <div className="text-4xl">📁</div>

//                 <h3 className="mt-3 font-semibold text-gray-800">
//                   {category.name}
//                 </h3>
//               </button>
//             ))}

//           </div>
//         )}

//         {/* Empty Categories */}
//         {!loadingCategories && categories.length === 0 && (
//           <div className="rounded-2xl bg-white py-12 text-center">
//             <p className="text-gray-500">
//               No categories available.
//             </p>
//           </div>
//         )}

//       </section>

//       {/* Featured Products */}
//       <section className="mx-auto max-w-7xl px-6 py-16">

//         {/* Section Header */}
//         <div className="mb-10 flex flex-wrap items-end
//         justify-between gap-4">

//           <div>
//             <span className="text-sm font-semibold text-indigo-600">
//               LATEST PRODUCTS
//             </span>

//             <h2 className="mt-2 text-3xl font-bold text-gray-900">
//               Featured Products
//             </h2>

//             <p className="mt-2 text-gray-500">
//               Explore our latest digital products.
//             </p>
//           </div>

//           <Link
//             to="/products"
//             className="font-semibold text-indigo-600 transition
//             hover:text-indigo-800"
//           >
//             View All Products →
//           </Link>

//         </div>

//         {/* Products */}
//         {loadingProducts ? (
//           <div className="py-16 text-center text-gray-500">
//             Loading products...
//           </div>
//         ) : featuredProducts.length > 0 ? (
//           <ProductGrid products={featuredProducts} />
//         ) : (
//           <div className="rounded-2xl bg-white py-16 text-center">
//             <h3 className="text-xl font-semibold text-gray-700">
//               No products available
//             </h3>

//             <p className="mt-2 text-gray-500">
//               Products will appear here once they are added.
//             </p>
//           </div>
//         )}

//       </section>

//       {/* Why Choose Us */}
//       <section className="bg-gray-50 py-20">
//         <div className="mx-auto max-w-7xl px-6">

//           {/* Heading */}
//           <div className="mb-12 text-center">
//             <span className="text-sm font-semibold uppercase
//             tracking-wider text-indigo-600">
//               Why DigitalMarket
//             </span>

//             <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
//               Everything You Need, All in One Place
//             </h2>

//             <p className="mx-auto mt-4 max-w-2xl text-gray-500">
//               A simple, secure and convenient way to discover
//               and purchase digital products.
//             </p>
//           </div>

//           {/* Features */}
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

//             {/* Feature 1 */}
//             <div className="rounded-2xl border border-gray-200
//             bg-white p-7 text-center transition hover:shadow-lg">
//               <div className="mx-auto flex h-14 w-14 items-center
//               justify-center rounded-2xl bg-indigo-100 text-2xl">
//                 ⚡
//               </div>

//               <h3 className="mt-5 text-lg font-semibold text-gray-900">
//                 Instant Access
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-gray-500">
//                 Get access to your purchased digital products
//                 immediately after successful payment.
//               </p>
//             </div>

//             {/* Feature 2 */}
//             <div className="rounded-2xl border border-gray-200
//             bg-white p-7 text-center transition hover:shadow-lg">
//               <div className="mx-auto flex h-14 w-14 items-center
//               justify-center rounded-2xl bg-green-100 text-2xl">
//                 🔒
//               </div>

//               <h3 className="mt-5 text-lg font-semibold text-gray-900">
//                 Secure Payments
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-gray-500">
//                 Secure payment processing for a safe purchasing experience.
//               </p>
//             </div>

//             {/* Feature 3 */}
//             <div className="rounded-2xl border border-gray-200
//             bg-white p-7 text-center transition hover:shadow-lg">
//               <div className="mx-auto flex h-14 w-14 items-center
//               justify-center rounded-2xl bg-orange-100 text-2xl">
//                 📥
//               </div>

//               <h3 className="mt-5 text-lg font-semibold text-gray-900">
//                 Easy Downloads
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-gray-500">
//                 Access and download your purchased files whenever you need them.
//               </p>
//             </div>

//             {/* Feature 4 */}
//             <div className="rounded-2xl border border-gray-200
//             bg-white p-7 text-center transition hover:shadow-lg">
//               <div className="mx-auto flex h-14 w-14 items-center
//               justify-center rounded-2xl bg-purple-100 text-2xl">
//                 💎
//               </div>

//               <h3 className="mt-5 text-lg font-semibold text-gray-900">
//                 Quality Products
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-gray-500">
//                 Discover useful digital resources designed to provide real value.
//               </p>
//             </div>

//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }

// export default Home;


import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Zap,
  ShieldCheck,
  Download,
  Layers,
  FolderOpen,
} from "lucide-react";
import ProductGrid from "../../components/product/ProductGrid";
import productService from "../../services/productService";
import { getAllCategories } from "../../services/categoryService";
import { toast } from "react-toastify";
import useAuthStore from "../../stores/authStore";

function Home() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);

        const response = await productService.getAllProducts();

        const fetchedProducts =
          response.products || response.data || [];

        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Fetch Home Products Error:", error);

        toast.error(
          error.response?.data?.message ||
            "Failed to load products"
        );
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategories();

        setCategories(response.categories || []);
      } catch (error) {
        console.error("Fetch Home Categories Error:", error);

        toast.error(
          error.response?.data?.message ||
            "Failed to load categories"
        );
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Search Products
  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = search.trim();

    if (!searchValue) {
      toast.info("Please enter a product name to search");
      return;
    }

    navigate(`/products?q=${encodeURIComponent(searchValue)}`);
  };

  // Category Navigation
  const handleCategoryClick = (category) => {
    navigate(
      `/products?category=${encodeURIComponent(category.name)}`
    );
  };

  // Latest Products
  const featuredProducts = [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 4);

  // User Name
  const userName =
    user?.name || user?.fullName || user?.firstName || "";

  return (
    <div className="bg-[#FAFAFA]">
      {/* Hero Section */}
      <section className="border-b border-zinc-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                {isAuthenticated && userName
                  ? `Welcome back, ${userName}`
                  : "Curated Digital Marketplace"}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                Digital assets & tools built for{" "}
                <span className="text-indigo-600">modern workflows.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                Browse practical templates, study resources, and downloadable
                digital products with instant access right after checkout.
              </p>

              {/* Inline Search Bar */}
              <form
                onSubmit={handleSearch}
                className="mt-8 flex max-w-xl flex-col gap-2.5 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search templates, ebooks, resources..."
                    className="h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 text-sm font-semibold text-white transition hover:bg-zinc-800"
                >
                  Search
                </button>
              </form>

              {/* Secondary Links & Trust Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-zinc-100 pt-7">
                <div>
                  <p className="text-xl font-bold tabular-nums text-zinc-950">
                    {loadingProducts ? "—" : products.length}
                  </p>
                  <p className="text-xs text-zinc-500">Digital Products</p>
                </div>

                <div className="h-8 w-px bg-zinc-200" />

                <div>
                  <p className="text-xl font-bold text-zinc-950">Instant</p>
                  <p className="text-xs text-zinc-500">Library Delivery</p>
                </div>

                <div className="h-8 w-px bg-zinc-200" />

                <div>
                  <p className="text-xl font-bold text-zinc-950">Verified</p>
                  <p className="text-xs text-zinc-500">Razorpay Checkout</p>
                </div>
              </div>
            </div>

            {/* Right Column - Live Latest Catalog Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5">
                <div className="mb-3.5 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Recent Releases
                  </span>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Full Catalog
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                {loadingProducts ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="h-20 animate-pulse rounded-xl border border-zinc-200/70 bg-white"
                      />
                    ))}
                  </div>
                ) : featuredProducts.length > 0 ? (
                  <div className="space-y-3">
                    {featuredProducts.slice(0, 3).map((item) => {
                      const img =
                        item.image ||
                        item.images?.[0]?.url ||
                        item.images?.[0] ||
                        "https://placehold.co/200x200?text=Product";
                      const cat =
                        typeof item.category === "object"
                          ? item.category?.name
                          : item.category;

                      return (
                        <Link
                          key={item._id}
                          to={`/products/${item._id}`}
                          className="group flex items-center gap-3.5 rounded-xl border border-zinc-200/90 bg-white p-3 transition hover:border-zinc-300 hover:shadow-sm"
                        >
                          <img
                            src={img}
                            alt={item.name}
                            className="h-14 w-16 shrink-0 rounded-lg bg-zinc-100 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-zinc-900 group-hover:text-indigo-600">
                              {item.name}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-zinc-500">
                              {cat || "Digital Resource"}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-bold tabular-nums text-zinc-900">
                            ₹{item.price}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center">
                    <p className="text-sm font-medium text-zinc-700">
                      New products arriving soon
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Explore categories or create an account to get started.
                    </p>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                  <Link
                    to="/products"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Explore All Products
                    <ArrowRight size={16} />
                  </Link>

                  {!isAuthenticated && (
                    <Link
                      to="/register"
                      className="inline-flex shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
                    >
                      Join Free
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-zinc-950 sm:text-3xl">
              Browse by Category
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Jump directly into the resource type you need.
            </p>
          </div>

          <Link
            to="/categories"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
          >
            All Categories
            <ArrowRight size={15} />
          </Link>
        </div>

        {loadingCategories && (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-xl border border-zinc-200 bg-white"
              />
            ))}
          </div>
        )}

        {!loadingCategories && categories.length > 0 && (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <button
                key={category._id}
                onClick={() => handleCategoryClick(category)}
                className="group flex flex-col items-start justify-between rounded-xl border border-zinc-200/90 bg-white p-4 text-left transition-all hover:border-indigo-300 hover:shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full rounded-lg object-cover"
                    />
                  ) : (
                    <FolderOpen size={18} />
                  )}
                </div>

                <div className="mt-4 w-full">
                  <h3 className="truncate text-sm font-semibold text-zinc-900 group-hover:text-indigo-600">
                    {category.name}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        )}

        {!loadingCategories && categories.length === 0 && (
          <div className="rounded-xl border border-zinc-200 bg-white py-10 text-center">
            <p className="text-sm text-zinc-500">No categories available.</p>
          </div>
        )}
      </section>

      {/* Featured Products Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Latest Additions
            </span>
            <h2 className="mt-1 text-2xl font-bold text-zinc-950 sm:text-3xl">
              Featured Products
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 transition hover:text-indigo-600"
          >
            View All Products
            <ArrowRight size={15} />
          </Link>
        </div>

        {loadingProducts ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-xl border border-zinc-200 bg-white"
              />
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <ProductGrid products={featuredProducts} />
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white py-14 text-center">
            <h3 className="text-base font-semibold text-zinc-800">
              No products available yet
            </h3>
            <p className="mt-1 text-sm text-zinc-500">
              Products will appear here once they are published.
            </p>
          </div>
        )}
      </section>

      {/* Platform Guarantees */}
      <section className="border-t border-zinc-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              How It Works
            </span>
            <h2 className="mt-2 text-2xl font-bold text-zinc-950 sm:text-3xl">
              Built for simple, secure digital delivery
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600">
                <Zap size={19} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-zinc-950">
                Instant Access
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                Purchases unlock in your account library immediately after payment verification.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600">
                <ShieldCheck size={19} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-zinc-950">
                Verified Payments
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                Every transaction is verified server-side through Razorpay before granting file access.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600">
                <Download size={19} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-zinc-950">
                Protected Downloads
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                Files are served via temporary signed links directly from your My Downloads dashboard.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600">
                <Layers size={19} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-zinc-950">
                Organized Library
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                Track all your orders, invoices, and remaining download allowances in one place.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;