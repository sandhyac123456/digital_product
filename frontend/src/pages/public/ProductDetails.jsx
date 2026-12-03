
import { useEffect, useState } from "react";
import {
  Check,
  ShieldCheck,
  Download,
  ShoppingBag,
  ArrowLeft,
  FileCheck2,
} from "lucide-react";
import { toast } from "react-toastify";
import { Link, useNavigate, useParams } from "react-router-dom";

import useCartStore from "../../stores/cartStore";
import productService from "../../services/productService";
import { getStoreBySlug } from "../../services/storeService";

function ProductDetails() {
  const { slug, productSlug } = useParams();
  const navigate = useNavigate();

  const addToCart = useCartStore((state) => state.addToCart);

  const setCurrentStore = useCartStore(
    (state) => state.setCurrentStore
  );

  const [product, setProduct] = useState(null);
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  // Fetch product details
  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setStore(null);
        setSelectedImage("");

        // STORE-SPECIFIC PRODUCT PAGE
        if (productSlug) {
          const response = await getStoreBySlug(slug);

          const fetchedStore = response.store;
          const storeProducts = response.products || [];

          if (!fetchedStore?._id) {
            throw new Error("Store not found");
          }

          const fetchedProduct = storeProducts.find(
            (item) => item.slug === productSlug
          );

          if (!fetchedProduct) {
            throw new Error("Product not found in this store");
          }

          if (isMounted) {
            setStore(fetchedStore);
            setCurrentStore(fetchedStore._id);
            setProduct(fetchedProduct);
          }
        } else {
          // EXISTING GLOBAL PRODUCT DETAILS PAGE
          const response = await productService.getProductById(slug);

          const fetchedProduct =
            response.product ||
            response.data?.product ||
            response.data ||
            response;

          if (isMounted) {
            setProduct(fetchedProduct);
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);

        if (isMounted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Failed to load product details."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (slug) {
      fetchProduct();
    }

    return () => {
      isMounted = false;
    };
  }, [slug, productSlug, setCurrentStore]);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf9f8] py-10">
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
      <div className="flex min-h-[60vh] items-center justify-center bg-[#faf9f8] px-4">
        <div className="max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <h2 className="text-xl font-bold text-[#241b1d]">
            Something went wrong
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            {error}
          </p>

          <button
            onClick={() =>
              navigate(
                productSlug ? `/store/${slug}` : "/products"
              )
            }
            className="mt-6 rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
          >
            {productSlug ? "Back to Store" : "Back to Products"}
          </button>
        </div>
      </div>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#faf9f8]">
        <h2 className="text-xl font-bold text-[#241b1d]">
          Product not found
        </h2>

        <button
          onClick={() =>
            navigate(
              productSlug ? `/store/${slug}` : "/products"
            )
          }
          className="mt-5 rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
        >
          Go Back
        </button>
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
      ? product.images.map((img) =>
          typeof img === "object" ? img.url : img
        )
      : []),
  ].filter(Boolean);

  const uniqueImages = [...new Set(galleryImages)];

  const activeImage =
    selectedImage ||
    uniqueImages[0] ||
    "https://placehold.co/800x600?text=Digital+Product";

  // Features from backend
  const features = Array.isArray(product.features)
    ? product.features
    : [];

  // Navigation paths
  const backPath = productSlug
    ? `/store/${slug}`
    : "/products";

  return (
    <div className="min-h-screen bg-[#faf9f8]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">

        {/* Top Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to={backPath}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-[#4A2530]"
          >
            <ArrowLeft size={16} />
            {productSlug ? "Back to Store" : "Back to Products"}
          </Link>

          {categoryName && (
            <span className="rounded-lg border border-[#e5d9d5] bg-white px-3 py-1 text-xs font-medium text-[#4A2530]">
              {categoryName}
            </span>
          )}
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">

          {/* LEFT - Media Gallery & Description */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
              <div className="aspect-[16/11] w-full bg-[#f6f3f1]">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Thumbnail Strip */}
              {uniqueImages.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto border-t border-zinc-100 p-3">
                  {uniqueImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        activeImage === imgUrl
                          ? "border-[#4A2530]"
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
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#241b1d]">
                Overview
              </h2>

              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-zinc-600 sm:text-base">
                {product.description}
              </p>

              {features.length > 0 && (
                <div className="mt-8 border-t border-zinc-100 pt-6">
                  <h3 className="text-base font-bold text-[#241b1d]">
                    What&apos;s Included
                  </h3>

                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-zinc-700"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5efed] text-[#4A2530]">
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

          {/* RIGHT - Purchase Panel */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8">
              {categoryName && (
                <span className="inline-block rounded-lg bg-[#f5efed] px-3 py-1 text-xs font-semibold text-[#4A2530]">
                  {categoryName}
                </span>
              )}

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl">
                {product.name}
              </h1>

              {/* Price Box */}
              <div className="mt-6 rounded-xl border border-[#e5d9d5] bg-[#faf9f8] p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    One-time License
                  </span>

                  <span className="text-xs font-medium text-emerald-700">
                    Instant Digital Delivery
                  </span>
                </div>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tabular-nums text-[#241b1d] sm:text-4xl">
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
                  if (productSlug) {
                    if (!store?._id) return;

                    const result = addToCart(product, store._id);

                    if (result.success) {
                      toast.success(result.message);
                      navigate(`/store/${slug}/cart`);
                    } else {
                      toast.info(result.message);
                    }
                  } else {
                    const result = addToCart(product);

                    if (result.success) {
                      toast.success(result.message);
                      navigate("/cart");
                    } else {
                      toast.info(result.message);
                    }
                  }
                }}
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#4A2530] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
              >
                <ShoppingBag size={18} />
                Buy Now — ₹{product.price}
              </button>

              {/* Product Highlights */}
              <div className="mt-6 space-y-3 border-t border-zinc-100 pt-6 text-sm">
                <div className="flex items-center gap-3 text-zinc-600">
                  <Download size={17} className="shrink-0 text-[#4A2530]" />
                  <span>Immediate access in My Downloads after payment</span>
                </div>

                <div className="flex items-center gap-3 text-zinc-600">
                  <ShieldCheck size={17} className="shrink-0 text-[#4A2530]" />
                  <span>Encrypted checkout & server-verified payment</span>
                </div>

                <div className="flex items-center gap-3 text-zinc-600">
                  <FileCheck2 size={17} className="shrink-0 text-[#4A2530]" />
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
