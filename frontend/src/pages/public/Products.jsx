// import { useEffect, useState } from "react";
// import ProductGrid from "../../components/product/ProductGrid";
// import productService from "../../services/productService";
// import { useSearchParams } from "react-router-dom";
// import { getAllCategories } from "../../services/categoryService";

// function Products() {
//   const [searchParams] = useSearchParams();
//   const categorySlug = searchParams.get("category");
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
// const [categoriesList, setCategoriesList] = useState([]);
//   const [search, setSearch] = useState(searchParams.get("q") || "");
// const [category, setCategory] = useState(
//   searchParams.get("category") || "All"
// );
//   const [sort, setSort] = useState("default");
//   const [maxPrice, setMaxPrice] = useState("all");

//   // Fetch products from backend
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await productService.getAllProducts();

//         const fetchedProducts = response.products || response.data || [];

//         setProducts(fetchedProducts);
//       } catch (error) {
//         console.error("Error fetching products:", error);

//         setError(
//           error.response?.data?.message ||
//           "Failed to load products. Please try again."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   useEffect(() => {
//   setSearch(searchParams.get("q") || "");
//   setCategory(searchParams.get("category") || "All");
// }, [searchParams]);

//  useEffect(() => {
//   const fetchCategories = async () => {
//     try {
//       const response = await getAllCategories();

//       setCategoriesList(response.categories || []);
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//     }
//   };

//   fetchCategories();
// }, []);


//   // Categories dynamically generated from products
//  const categories = [
//   { name: "All", value: "All" },
//   ...categoriesList.map((item) => ({
//     name: item.name,
//     value: item.name,
//   })),
// ];

//   // Search, category, price filter and sorting
//   const filteredProducts = products
//     .filter((product) => {
//       const productName = product.name || "";

//       const matchesSearch = productName
//         .toLowerCase()
//         .includes(search.toLowerCase());

//       const productCategory =
//         product.category?.name || product.category;

//       const matchesCategory =
//         category === "All" || productCategory === category;

//       const matchesPrice =
//         maxPrice === "all" ||
//         product.price <= Number(maxPrice);

//       return matchesSearch && matchesCategory && matchesPrice;
//     })
//     .sort((a, b) => {
//       if (sort === "low-high") {
//         return a.price - b.price;
//       }

//       if (sort === "high-low") {
//         return b.price - a.price;
//       }

//       return 0;
//     });

//   return (
//     <div className="min-h-screen bg-gray-50">

//       {/* Page Header */}
//       <section className="bg-white px-6 py-12">
//         <div className="mx-auto max-w-7xl">
//           <h1 className="text-4xl font-bold text-gray-900">
//             Explore Digital Products
//           </h1>

//           <p className="mt-3 text-gray-500">
//             Discover resources to boost your creativity and productivity.
//           </p>
//         </div>
//       </section>

//       {/* Products Content */}
//       <section className="mx-auto max-w-7xl px-6 py-12">

//         {/* Search and Filter */}
//         <div className="mb-8 flex flex-col gap-4 md:flex-row">

//           {/* Search */}
//           <input
//             type="text"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search products..."
//             className="w-full rounded-xl border border-gray-200 bg-white px-5 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//           />

//           {/* Category Filter */}
//           <select
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="rounded-xl border border-gray-200 bg-white px-5 py-3 outline-none focus:ring-2 focus:ring-indigo-500 md:w-64"
//           >
//            {categories.map((item) => (
//   <option key={item.value} value={item.value}>
//     {item.name}
//   </option>
// ))}
//           </select>

        

//         </div>

//         {/* Loading State */}
//         {loading && (
//           <div className="py-20 text-center">
//             <p className="text-lg text-gray-600">
//               Loading products...
//             </p>
//           </div>
//         )}

//         {/* Error State */}
//         {!loading && error && (
//           <div className="rounded-2xl bg-red-50 py-16 text-center">
//             <h3 className="text-xl font-semibold text-red-600">
//               Something went wrong
//             </h3>

//             <p className="mt-2 text-red-500">
//               {error}
//             </p>
//           </div>
//         )}

//         {/* Products */}
//         {!loading && !error && (
//           <>
//             <p className="mb-6 text-sm text-gray-500">
//               Showing {filteredProducts.length} products
//             </p>

//             {filteredProducts.length > 0 ? (
//               <ProductGrid products={filteredProducts} />
//             ) : (
//               <div className="rounded-2xl bg-white py-20 text-center">
//                 <h3 className="text-xl font-semibold text-gray-700">
//                   No products found
//                 </h3>

//                 <p className="mt-2 text-gray-500">
//                   Try searching with a different name or category.
//                 </p>
//               </div>
//             )}
//           </>
//         )}

//       </section>
//     </div>
//   );
// }

// export default Products;

import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductGrid from "../../components/product/ProductGrid";
import productService from "../../services/productService";
import { useSearchParams } from "react-router-dom";
import { getAllCategories } from "../../services/categoryService";

function Products() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoriesList, setCategoriesList] = useState([]);
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [sort, setSort] = useState("default");
  const [maxPrice, setMaxPrice] = useState("all");

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await productService.getAllProducts();

        const fetchedProducts = response.products || response.data || [];

        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
    setCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategories();

        setCategoriesList(response.categories || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const categories = [
    { name: "All", value: "All" },
    ...categoriesList.map((item) => ({
      name: item.name,
      value: item.name,
    })),
  ];

  // Search, category, price filter and sorting
  const filteredProducts = products
    .filter((product) => {
      const productName = product.name || "";

      const matchesSearch = productName
        .toLowerCase()
        .includes(search.toLowerCase());

      const productCategory =
        product.category?.name || product.category;

      const matchesCategory =
        category === "All" || productCategory === category;

      const matchesPrice =
        maxPrice === "all" ||
        product.price <= Number(maxPrice);

      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sort === "low-high") {
        return a.price - b.price;
      }

      if (sort === "high-low") {
        return b.price - a.price;
      }

      return 0;
    });

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "All" ||
    sort !== "default" ||
    maxPrice !== "all";

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
    setMaxPrice("all");
  };

  return (
    <div className="min-h-screen bg-[#faf9f8]">
      {/* Page Header */}
      <section className="border-b border-[#e8e2df] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
                Catalog
              </span>
              <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#241b1d] sm:text-4xl">
                Explore Digital Products
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-zinc-500 sm:text-base">
                Discover resources, templates, and downloadable assets crafted
                for your workflow.
              </p>
            </div>

            {!loading && !error && (
              <p className="text-sm font-medium text-zinc-500">
                Showing{" "}
                <span className="font-semibold text-[#241b1d]">
                  {filteredProducts.length}
                </span>{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </p>
            )}
          </div>

          {/* Horizontal Category Pills */}
          {categories.length > 1 && (
            <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((item) => {
                const active = category === item.value;
                return (
                  <button
                    key={item.value}
                    onClick={() => setCategory(item.value)}
                    className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-[#4A2530] text-white"
                        : "border border-[#e5d9d5] bg-[#faf9f8] text-zinc-700 hover:border-[#c7aab0] hover:bg-[#f5efed] hover:text-[#4A2530]"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Filter Bar */}
        <div className="mb-8 rounded-2xl border border-zinc-200/90 bg-white p-3.5 sm:p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            {/* Search Input */}
            <div className="relative sm:col-span-2 lg:col-span-5">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products by name..."
                className="h-10 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] pl-9 pr-8 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-[#4A2530]"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="lg:col-span-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-10 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-3 text-sm text-[#241b1d] outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              >
                {categories.map((item) => (
                  <option key={item.value} value={item.value}>
                    Category: {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="lg:col-span-2">
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="h-10 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-3 text-sm text-[#241b1d] outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              >
                <option value="all">Price: Any</option>
                <option value="299">Under ₹299</option>
                <option value="499">Under ₹499</option>
                <option value="999">Under ₹999</option>
                <option value="2499">Under ₹2,499</option>
              </select>
            </div>

            {/* Sort Filter */}
            <div className="lg:col-span-2">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-10 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-3 text-sm text-[#241b1d] outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              >
                <option value="default">Sort: Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 text-xs">
              <div className="flex items-center gap-1.5 text-zinc-500">
                <SlidersHorizontal size={13} />
                <span>Filters active</span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#4A2530] hover:text-[#351923]"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse rounded-2xl border border-zinc-200 bg-white"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50/70 px-6 py-12 text-center">
            <h3 className="text-base font-semibold text-red-700">
              Unable to load products
            </h3>
            <p className="mt-1 text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <>
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <div className="rounded-2xl border border-zinc-200/90 bg-white px-6 py-16 text-center">
                <h3 className="text-base font-semibold text-[#241b1d]">
                  No matching products found
                </h3>
                <p className="mt-1.5 text-sm text-zinc-500">
                  Try adjusting your search keywords, category, or price range.
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-[#4A2530] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#351923]"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default Products;