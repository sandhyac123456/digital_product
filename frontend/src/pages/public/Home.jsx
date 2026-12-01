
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
  Sparkles,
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
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 4);

  // User Name
  const userName =
    user?.name || user?.fullName || user?.firstName || "";

  return (
    <div className="min-h-screen bg-[#faf9f8] text-zinc-900">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#f6f3f1]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Hero Left */}
            <div className="max-w-2xl">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5d9d5] bg-white px-4 py-2 text-xs font-medium text-[#4A2530]">
                <Sparkles size={14} />
                Digital products for everyday creativity
              </div>

              {/* Heading */}
              <h1 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-[#241b1d] sm:text-5xl lg:text-6xl">
                Discover digital products that
                <span className="mt-2 block text-[#4A2530]">
                  inspire your next idea.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-lg text-base leading-7 text-zinc-600 sm:text-lg">
                Explore templates, tools, ebooks and digital resources
                designed to make your work easier and your ideas better.
              </p>

              {/* Search */}
              <form
                onSubmit={handleSearch}
                className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="What are you looking for today?"
                    className="h-14 w-full rounded-xl border border-zinc-200 bg-white pl-12 pr-4 text-sm outline-none transition focus:border-[#4A2530] focus:ring-2 focus:ring-[#4A2530]/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex h-14 items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-7 font-semibold text-white transition hover:bg-[#351923]"
                >
                  Search
                  <ArrowRight size={17} />
                </button>
              </form>

              {/* Trust Info */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-zinc-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#4A2530]" />
                  Secure checkout
                </div>

                <div className="flex items-center gap-2">
                  <Download size={17} className="text-[#4A2530]" />
                  Instant downloads
                </div>

                <div className="flex items-center gap-2">
                  <Zap size={17} className="text-[#4A2530]" />
                  Easy access
                </div>
              </div>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap gap-8 border-t border-[#e6dedb] pt-7">
                <div>
                  <p className="text-2xl font-bold text-[#241b1d]">
                    {loadingProducts ? "—" : products.length}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Products available
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-[#241b1d]">
                    {loadingCategories ? "—" : categories.length}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Categories
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-[#241b1d]">
                    Instant
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Digital delivery
                  </p>
                </div>
              </div>

            </div>

            {/* Hero Right */}
            <div className="relative">

              <div className="rounded-[28px] bg-[#4A2530] p-5 sm:p-7">

                {/* Preview Header */}
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-white/60">
                      YOUR NEXT FAVORITE
                    </p>
                    <h2 className="mt-1 text-xl font-semibold text-white">
                      Explore the collection
                    </h2>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
                    <Sparkles size={18} />
                  </div>
                </div>

                {/* Product Preview */}
                {loadingProducts ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="h-[88px] animate-pulse rounded-xl bg-white/10"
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
                          className="group flex items-center gap-4 rounded-xl bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-lg"
                        >
                          <img
                            src={img}
                            alt={item.name}
                            className="h-[68px] w-[68px] shrink-0 rounded-lg bg-zinc-100 object-cover"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-zinc-900 transition group-hover:text-[#4A2530]">
                              {item.name}
                            </p>

                            <p className="mt-1 truncate text-xs text-zinc-500">
                              {cat || "Digital Resource"}
                            </p>
                          </div>

                          <div className="shrink-0">
                            <span className="rounded-lg bg-[#f5f1ef] px-3 py-1.5 text-sm font-bold text-[#4A2530]">
                              ₹{item.price}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl bg-white p-8 text-center">
                    <FolderOpen
                      size={30}
                      className="mx-auto text-zinc-400"
                    />

                    <p className="mt-3 font-semibold text-zinc-800">
                      New products coming soon
                    </p>

                    <p className="mt-1 text-sm text-zinc-500">
                      Our digital collection is growing.
                    </p>
                  </div>
                )}

                {/* Preview Footer */}
                <Link
                  to="/products"
                  className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-white font-semibold text-[#4A2530] transition hover:bg-[#f3ece9]"
                >
                  Explore All Products
                  <ArrowRight size={17} />
                </Link>
              </div>

              {/* Decorative */}
              <div className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-full bg-[#e7d9d4] blur-3xl" />
            </div>

          </div>
        </div>
      </section>

      {/* ================= CATEGORY SECTION ================= */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
              Find what you need
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900">
              Explore Categories
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Discover digital resources by category.
            </p>
          </div>

          <Link
            to="/categories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A2530] transition hover:gap-3"
          >
            View all categories
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* Category Loading */}
        {loadingCategories && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        )}

        {/* Categories */}
        {!loadingCategories && categories.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category, index) => (
              <button
                key={category._id}
                onClick={() => handleCategoryClick(category)}
                className="group relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[#c7aab0] hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-[#f5efed] text-[#4A2530] transition group-hover:bg-[#4A2530] group-hover:text-white">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <FolderOpen size={20} />
                  )}
                </div>

                <div className="mt-5">
                  <h3 className="truncate text-sm font-semibold text-zinc-900">
                    {category.name}
                  </h3>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-zinc-400">
                      Explore
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="text-zinc-400 transition group-hover:text-[#4A2530]"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Empty Categories */}
        {!loadingCategories && categories.length === 0 && (
          <div className="rounded-2xl border border-zinc-200 bg-white py-12 text-center">
            <FolderOpen
              size={30}
              className="mx-auto text-zinc-400"
            />

            <p className="mt-3 font-medium text-zinc-700">
              No categories available
            </p>
          </div>
        )}

      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="border-y border-zinc-200 bg-white">

        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
                Fresh from the store
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900">
                Latest Products
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Find your next favorite digital resource.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A2530] transition hover:gap-3"
            >
              View all products
              <ArrowRight size={16} />
            </Link>

          </div>

          {/* Products Loading */}
          {loadingProducts ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-2xl bg-zinc-100"
                />
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <ProductGrid products={featuredProducts} />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-[#faf9f8] py-16 text-center">
              <Layers
                size={32}
                className="mx-auto text-zinc-400"
              />

              <h3 className="mt-4 text-lg font-semibold text-zinc-800">
                No products available yet
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                Products will appear here once they are published.
              </p>
            </div>
          )}

        </div>
      </section>

  {/* ================= PLATFORM FEATURES ================= */}
  <section className="bg-[#faf9f8] py-16 sm:py-20">

    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-2xl text-center">

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
          Shop with confidence
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900">
          A better way to discover digital products
        </h2>

        <p className="mt-4 text-sm leading-6 text-zinc-500">
          Everything you need for a smooth and secure digital shopping experience.
        </p>

      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Feature 1 */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530]">
            <Zap size={21} />
          </div>

          <h3 className="mt-5 text-base font-semibold text-zinc-900">
            Instant Access
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Get access to your purchased digital products immediately
            after successful payment.
          </p>

        </div>

        {/* Feature 2 */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530]">
            <ShieldCheck size={21} />
          </div>

          <h3 className="mt-5 text-base font-semibold text-zinc-900">
            Secure Payments
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Your payments are securely processed and verified
            through our payment system.
          </p>

        </div>

        {/* Feature 3 */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530]">
            <Download size={21} />
          </div>

          <h3 className="mt-5 text-base font-semibold text-zinc-900">
            Protected Downloads
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Download your purchased files through secure access
            whenever they are available.
          </p>

        </div>

        {/* Feature 4 */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530]">
            <Layers size={21} />
          </div>

          <h3 className="mt-5 text-base font-semibold text-zinc-900">
            Organized Library
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Keep your purchased products, orders and downloads
            organized in one place.
          </p>

        </div>

      </div>

    </div>
  </section>

  {/* ================= SELLER CTA ================= */}
  {!isAuthenticated && (
    <section className="bg-white px-5 py-16 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#4A2530] px-7 py-12 sm:px-12 sm:py-16">

        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
              <Sparkles size={14} />
              Become a creator
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Have something valuable to sell?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              Create your store, upload your digital products
              and start sharing your work with the world.
            </p>

          </div>

          <Link
            to="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#4A2530] transition hover:bg-[#f5efed]"
          >
            Start selling
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>

    </section>
  )}

    </div>
  );
}

export default Home;
