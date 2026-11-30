
import { useEffect, useState } from "react";
import productService from "../../services/productService";

function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} Bytes`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileIcon(mimeType = "") {
  if (mimeType.includes("pdf")) return "📕";
  if (mimeType.includes("zip")) return "📦";
  if (mimeType.includes("image")) return "🖼️";
  return "📄";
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
        err.response?.data?.message ||
          "Failed to load product library"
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

    alert(
      error.response?.data?.message ||
        "Failed to download file"
    );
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
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Product Library
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage, preview and access your digital product files.
          </p>
        </div>

        <div className="rounded-xl bg-indigo-50 px-4 py-3">
          <p className="text-sm font-medium text-indigo-700">
            Digital Assets
          </p>
          <p className="mt-1 text-xs text-indigo-500">
            Secure file management
          </p>
        </div>
      </div>

      {/* Stats */}
      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Products</p>
           <h2 className="mt-2 text-3xl font-bold text-gray-900">
  {totalProducts}
</h2>
            <p className="mt-1 text-xs text-gray-400">
              Products in your library
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
           <p className="text-sm text-gray-500">
  Digital Files on Current Page
</p>
            <h2 className="mt-2 text-3xl font-bold text-indigo-600">
              {totalFiles}
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Files across currently displayed products
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
           <p className="text-sm text-gray-500">
  Published on Current Page
</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {publishedProducts}
            </h2>
            <p className="mt-1 text-xs text-gray-400">
             Published products currently displayed
            </p>
          </div>

        </div>
      )}

      {/* Search */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>

          <input
            type="text"
            value={search}
            onChange={(e) => {
  setSearch(e.target.value);
  setPage(1);
}}
            placeholder="Search products by name..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-gray-200 bg-white py-20 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="mt-4 text-sm text-gray-500">
            Loading your product library...
          </p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="font-medium text-red-700">
            Something went wrong
          </p>
          <p className="mt-1 text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredProducts.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white py-20 text-center shadow-sm">
          <div className="text-5xl">📚</div>
          <h3 className="mt-4 text-lg font-semibold text-gray-800">
            {search ? "No products found" : "Your library is empty"}
          </h3>
          <p className="mt-2 text-sm text-gray-500">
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
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >

              {/* Product Header */}
              <div className="flex gap-4 border-b border-gray-100 p-4 sm:p-5">

                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                  {product.images?.[0]?.url ? (
                    <img
                      src={product.images[0].url}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-3xl">
                      📦
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        product.status === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {product.status}
                    </span>

                    {product.isActive === false && (
                      <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
                        Inactive
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 line-clamp-2 text-base font-semibold text-gray-900">
                    {product.name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {product.category?.name || "Uncategorized"}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-gray-800">
                    ₹{product.price}
                  </p>
                </div>
              </div>

              {/* Digital Files */}
              <div className="p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-800">
                    Digital Files
                  </h3>

                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
                    {product.digitalFiles?.length || 0} Files
                  </span>
                </div>

                {product.digitalFiles?.length > 0 ? (
                  <div className="space-y-3">
                    {product.digitalFiles.map((file, index) => (
                      <div
                        key={file._id || index}
                        className="rounded-xl border border-gray-200 bg-gray-50 p-3"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-2xl shadow-sm">
                            {getFileIcon(file.mimeType)}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="break-all text-sm font-medium text-gray-800">
                              {file.originalName}
                            </p>

                            <div className="mt-1 flex flex-wrap gap-2 text-xs text-gray-500">
                              <span>{file.mimeType}</span>
                              <span>•</span>
                              <span>{formatFileSize(file.size)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Action buttons - will be connected next */}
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
  className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50"
>
  👁 Preview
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
  className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
>
  ⬇ Download
</button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl bg-gray-50 p-5 text-center">
                    <p className="text-sm text-gray-500">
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
  <div className="flex flex-wrap items-center justify-center gap-2">

    {/* Previous Button */}
    <button
      type="button"
      onClick={() => setPage((prev) => prev - 1)}
      disabled={page === 1}
      className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
    >
      ← Previous
    </button>

    {/* Page Numbers */}
    {Array.from({ length: totalPages }, (_, index) => index + 1).map(
      (pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          onClick={() => setPage(pageNumber)}
          className={`h-10 min-w-10 rounded-lg px-3 text-sm font-medium transition ${
            page === pageNumber
              ? "bg-indigo-600 text-white"
              : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          {pageNumber}
        </button>
      )
    )}

    {/* Next Button */}
    <button
      type="button"
      onClick={() => setPage((prev) => prev + 1)}
      disabled={page === totalPages}
      className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Next →
    </button>

  </div>
)}

{/* PDF Preview Modal */}
{(previewLoading || previewUrl || previewError) && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 sm:p-6">

    {/* Modal Container */}
    <div className="flex h-[90vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

      {/* Fixed Header */}
      <div className="flex h-[70px] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">

        <div className="min-w-0">
          <h2 className="text-base font-semibold text-gray-900">
            PDF Preview
          </h2>

          <p className="truncate text-xs text-gray-500">
            {previewFileName}
          </p>
        </div>

        <button
          type="button"
          onClick={closePreview}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xl text-gray-600 transition hover:bg-gray-200"
          aria-label="Close preview"
        >
          ×
        </button>
      </div>

      {/* PDF Viewer Area */}
      <div className="min-h-0 flex-1 bg-gray-200">

        {/* Loading */}
        {previewLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gray-100">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

            <p className="mt-4 text-sm text-gray-500">
              Loading PDF preview...
            </p>
          </div>
        )}

        {/* Error */}
        {previewError && !previewLoading && (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <span className="text-4xl">⚠️</span>

            <h3 className="mt-3 font-semibold text-red-600">
              Preview Failed
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {previewError}
            </p>

            <button
              type="button"
              onClick={closePreview}
              className="mt-5 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800"
            >
              Close
            </button>
          </div>
        )}

        {/* PDF */}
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
