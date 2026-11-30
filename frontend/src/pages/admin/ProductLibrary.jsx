import { useEffect, useState } from "react";
import {
  Search,
  Eye,
  Download,
  FileText,
  Archive,
  Image as ImageIcon,
  File,
  Package,
  FolderOpen,
  X,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import productService from "../../services/productService";

function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} Bytes`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileIcon(mimeType = "") {
  if (mimeType.includes("pdf")) return FileText;
  if (mimeType.includes("zip")) return Archive;
  if (mimeType.includes("image")) return ImageIcon;
  return File;
}

function ProductLibrary() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const limit = 8;
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewFileName, setPreviewFileName] = useState("");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");

  useEffect(() => {
    const fetchLibrary = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await productService.getProductLibrary({
          page,
          limit,
          search,
        });
        console.log("Product Library Response:", response);
        if (response.success) {
          setProducts(response.products || []);
          setTotalProducts(response.totalProducts || 0);
          setTotalPages(response.totalPages || 1);
          setPage(response.currentPage || page);
        }
      } catch (err) {
        console.error("Product library error:", err);
        setError(
          err.response?.data?.message || "Failed to load product library"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLibrary();
  }, [page, search]);

  const filteredProducts = products;

  const handlePreview = async (productId, fileIndex, fileName) => {
    try {
      setPreviewLoading(true);
      setPreviewError("");
      setPreviewUrl("");
      setPreviewFileName(fileName);

      const response = await productService.previewProductFile(
        productId,
        fileIndex
      );

      if (response.success && response.previewUrl) {
        setPreviewUrl(response.previewUrl);
      } else {
        setPreviewError("Preview URL could not be generated.");
      }
    } catch (error) {
      console.error("PDF preview error:", error);
      setPreviewError(
        error.response?.data?.message || "Failed to load PDF preview."
      );
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleDownload = async (productId, fileIndex, fileName) => {
    try {
      const response = await productService.downloadProductFile(
        productId,
        fileIndex
      );

      if (response.success && response.downloadUrl) {
        const link = document.createElement("a");
        link.href = response.downloadUrl;
        link.download = fileName;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        throw new Error("Download URL not received");
      }
    } catch (error) {
      console.error("Download error:", error);
      alert(error.response?.data?.message || "Failed to download file");
    }
  };

  const closePreview = () => {
    setPreviewUrl("");
    setPreviewFileName("");
    setPreviewError("");
  };

  const totalFiles = products.reduce(
    (total, product) => total + (product.digitalFiles?.length || 0),
    0
  );

  const publishedProducts = products.filter(
    (product) => product.status === "published"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Product Library
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Preview PDFs, inspect digital assets, and download files.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-2 text-xs font-semibold text-indigo-700">
          <FolderOpen size={15} />
          Digital Vault
        </span>
      </div>

      {/* Stats */}
      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Total Products
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-zinc-950">
              {totalProducts}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Products in your library
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Files on Page
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-indigo-600">
              {totalFiles}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Digital files on current page
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:col-span-2 xl:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Published on Page
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-emerald-600">
              {publishedProducts}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Published products displayed
            </p>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search products by name..."
            className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
          />
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-zinc-200/90 bg-white py-16 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-indigo-600" />
          <p className="mt-3 text-xs font-medium text-zinc-500">
            Loading product library...
          </p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50/80 p-5">
          <p className="text-sm font-semibold text-red-700">
            Something went wrong
          </p>
          <p className="mt-1 text-xs text-red-600">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredProducts.length === 0 && (
        <div className="rounded-2xl border border-zinc-200/90 bg-white py-16 text-center">
          <FolderOpen size={30} className="mx-auto text-zinc-300" />
          <h3 className="mt-3 text-sm font-semibold text-zinc-800">
            {search ? "No products found" : "Your library is empty"}
          </h3>
          <p className="mt-1 text-xs text-zinc-500">
            {search
              ? "Try searching with another product name."
              : "Uploaded digital products will appear here."}
          </p>
        </div>
      )}

      {/* Product Cards */}
      {!loading && !error && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition hover:border-zinc-300"
            >
              {/* Product Header */}
              <div className="flex gap-4 border-b border-zinc-100 p-4 sm:p-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100">
                  {product.images?.[0]?.url ? (
                    <img
                      src={product.images[0].url}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-zinc-400">
                      <Package size={22} />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold capitalize ${
                        product.status === "published"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {product.status}
                    </span>

                    {product.isActive === false && (
                      <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
                        Inactive
                      </span>
                    )}
                  </div>

                  <h2 className="mt-1.5 line-clamp-1 text-base font-bold text-zinc-950">
                    {product.name}
                  </h2>

                  <p className="text-xs text-zinc-500">
                    {product.category?.name || "Uncategorized"}
                  </p>

                  <p className="mt-1.5 font-mono text-xs font-bold text-zinc-900">
                    ₹{product.price}
                  </p>
                </div>
              </div>

              {/* Digital Files */}
              <div className="p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Digital Files
                  </h3>

                  <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-700">
                    {product.digitalFiles?.length || 0} Files
                  </span>
                </div>

                {product.digitalFiles?.length > 0 ? (
                  <div className="space-y-2.5">
                    {product.digitalFiles.map((file, index) => {
                      const FileIcon = getFileIcon(file.mimeType);
                      return (
                        <div
                          key={file._id || index}
                          className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3"
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600">
                              <FileIcon size={17} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="break-all text-xs font-semibold text-zinc-900">
                                {file.originalName}
                              </p>

                              <div className="mt-0.5 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-500">
                                <span>{file.mimeType}</span>
                                <span>•</span>
                                <span>{formatFileSize(file.size)}</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handlePreview(
                                  product._id,
                                  index,
                                  file.originalName
                                )
                              }
                              disabled={previewLoading}
                              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 transition hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Eye size={14} />
                              Preview
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDownload(
                                  product._id,
                                  index,
                                  file.originalName
                                )
                              }
                              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white transition hover:bg-zinc-800"
                            >
                              <Download size={14} />
                              Download
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl bg-zinc-50 p-4 text-center">
                    <p className="text-xs text-zinc-500">
                      No digital files uploaded for this product.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page === 1}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={14} />
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`h-9 min-w-9 rounded-xl px-3 font-mono text-xs font-semibold transition ${
                  page === pageNumber
                    ? "bg-zinc-950 text-white"
                    : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {pageNumber}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <ChevronRight size={14} />
          </button>
        </div>
      )}

      {/* PDF Preview Modal */}
      {(previewLoading || previewUrl || previewError) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/70 p-3 backdrop-blur-xs sm:p-6">
          <div className="flex h-[90vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-4 sm:px-6">
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-zinc-950">
                  File Preview
                </h2>
                <p className="truncate text-xs text-zinc-500">
                  {previewFileName}
                </p>
              </div>

              <button
                type="button"
                onClick={closePreview}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 bg-zinc-100">
              {previewLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-zinc-50">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-indigo-600" />
                  <p className="mt-3 text-xs font-medium text-zinc-500">
                    Loading preview...
                  </p>
                </div>
              )}

              {previewError && !previewLoading && (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <AlertTriangle size={28} className="text-red-500" />
                  <h3 className="mt-2.5 text-sm font-bold text-red-700">
                    Preview Failed
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">{previewError}</p>
                  <button
                    type="button"
                    onClick={closePreview}
                    className="mt-4 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                  >
                    Close
                  </button>
                </div>
              )}

              {previewUrl && !previewLoading && (
                <iframe
                  src={`${previewUrl}#toolbar=1&navpanes=0&view=FitH`}
                  title={previewFileName}
                  className="h-full w-full border-0 bg-white"
                  style={{
                    display: "block",
                    minHeight: "500px",
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductLibrary;