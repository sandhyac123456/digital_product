
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import downloadService from "../../services/downloadService";

// function MyDownloads() {
//   const [downloads, setDownloads] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
// const [downloadingId, setDownloadingId] = useState(null);
// const [downloadErrors, setDownloadErrors] = useState({});

//   // Fetch user's purchased downloads
//   useEffect(() => {
//     const fetchDownloads = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await downloadService.getMyDownloads();

//         setDownloads(response.downloads || []);
//       } catch (error) {
//         console.error("Fetch Downloads Error:", error);

//         setError(
//           error.response?.data?.message ||
//             "Failed to load your downloads."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDownloads();
//   }, []);

//   // Summary calculation
//   const totalProducts = downloads.length;

//   // Format date
//   const formatDate = (date) => {
//     if (!date) return "Not downloaded yet";

//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const handleDownload = async (item) => {
//   try {
//     setDownloadingId(item._id);

//     setDownloadErrors((prev) => ({
//       ...prev,
//       [item._id]: "",
//     }));

//     const response = await downloadService.downloadProduct(
//       item.product._id,
//       item.order._id
//     );

//     const files = response.data.files;

//     if (!files || files.length === 0) {
//       throw new Error("No downloadable files found.");
//     }

//     for (const file of files) {
//       const fileResponse = await fetch(file.downloadUrl);

//       if (!fileResponse.ok) {
//         throw new Error(`Failed to download ${file.fileName}`);
//       }

//       const blob = await fileResponse.blob();

//       const blobUrl = window.URL.createObjectURL(blob);

//       const link = document.createElement("a");
//       link.href = blobUrl;
//       link.download = file.fileName;

//       document.body.appendChild(link);
//       link.click();
//       link.remove();

//       window.URL.revokeObjectURL(blobUrl);
//     }

//     // Update download counts in UI
//     setDownloads((prev) =>
//       prev.map((download) =>
//         download._id === item._id
//           ? {
//               ...download,
//                 totalDownloads: response.data.totalDownloads,
//                 downloadsRemaining: response.data.downloadsRemaining,
//                 lastDownloadedAt: new Date().toISOString(),
//                 isAvailable:
//                   response.data.downloadsRemaining > 0,
//             }
//           : download
//       )
//     );
//   } catch (error) {
//     console.error("Download Error:", error);

//     setDownloadErrors((prev) => ({
//       ...prev,
//       [item._id]:
//         error.response?.data?.message ||
//         error.message ||
//         "Download failed. Please try again.",
//     }));
//   } finally {
//     setDownloadingId(null);
//   }
// };

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl">

//         {/* Header */}
//         <div className="mb-8">
//           <Link
//             to="/customer/myaccount"
//             className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
//           >
//             ← Back to Account
//           </Link>

//           <div className="mt-5">
//             <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
//               <span>📥</span>
//               Digital Library
//             </div>

//             <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
//               My Downloads
//             </h1>

//             <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
//               All your purchased digital products are stored here.
//               Download your files and access your learning resources anytime.
//             </p>
//           </div>
//         </div>

//         {/* Summary Card */}
//         {!loading && !error && (
//           <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

//             {/* Purchased Products */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
//               <div className="flex items-center gap-4">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl">
//                   📚
//                 </div>

//                 <div>
//                   <p className="text-sm text-gray-500">
//                     Purchased Products
//                   </p>

//                   <h2 className="mt-1 text-3xl font-bold text-gray-900">
//                     {totalProducts}
//                   </h2>
//                 </div>
//               </div>
//             </div>

//           </div>
//         )}

//         {/* Downloads Library */}
//         <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">

//           {/* Section Header */}
//           <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <h2 className="text-xl font-semibold text-gray-900">
//                 Your Download Library
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Manage and download your purchased digital products.
//               </p>
//             </div>

//             <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
//               🔒 Secure Access
//             </span>
//           </div>

//           {/* Loading */}
//           {loading && (
//             <div className="flex flex-col items-center justify-center py-20">
//               <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600"></div>

//               <p className="mt-4 text-sm text-gray-500">
//                 Loading your digital library...
//               </p>
//             </div>
//           )}

//           {/* Error */}
//           {!loading && error && (
//             <div className="py-14 text-center">
//               <div className="text-4xl">⚠️</div>

//               <h3 className="mt-4 font-semibold text-gray-900">
//                 Unable to load downloads
//               </h3>

//               <p className="mt-2 text-sm text-red-500">
//                 {error}
//               </p>
//             </div>
//           )}

//           {/* Empty State */}
//           {!loading && !error && downloads.length === 0 && (
//             <div className="py-16 text-center">
//               <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 text-4xl">
//                 📂
//               </div>

//               <h3 className="mt-5 text-lg font-semibold text-gray-900">
//                 Your library is empty
//               </h3>

//               <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
//                 You haven't purchased any digital products yet.
//                 Once you complete a purchase, your products will
//                 automatically appear here.
//               </p>

//               <Link
//                 to="/products"
//                 className="mt-6 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
//               >
//                 Explore Products →
//               </Link>
//             </div>
//           )}

//           {/* Download Products */}
//           {!loading && !error && downloads.length > 0 && (
//             <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">

//               {downloads.map((item) => {
//                 const product = item.product;

//                 if (!product) return null;

//                 return (
//                   <div
//                     key={item._id}
//                     className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-200 hover:shadow-md"
//                   >
//                     {/* Product Image & Info */}
//                     <div className="flex gap-4 p-4 sm:p-5">

//                       <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-28 sm:w-28">
//                         {product.images?.[0]?.url ? (
//                           <img
//                             src={product.images[0].url}
//                             alt={product.name}
//                             className="h-full w-full object-cover"
//                           />
//                         ) : (
//                           <div className="flex h-full items-center justify-center text-3xl">
//                             📚
//                           </div>
//                         )}
//                       </div>

//                       {/* Product Info */}
//                       <div className="min-w-0 flex-1">
//                         <h3 className="line-clamp-2 font-semibold text-gray-900">
//                           {product.name}
//                         </h3>

//                         <p className="mt-2 line-clamp-2 text-sm text-gray-500">
//                           {product.description}
//                         </p>

//                         <div className="mt-3">
//                           {item.isAvailable ? (
//                             <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
//                               ✓ Available for download
//                             </span>
//                           ) : (
//                             <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
//                               Access unavailable
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Download Stats */}
//                     <div className="border-t border-gray-100 bg-gray-50 px-4 py-4 sm:px-5">
//                       <div className="grid grid-cols-2 gap-3">

//                         <div>
//                           <p className="text-xs text-gray-500">
//                             Downloads Used
//                           </p>

//                           <p className="mt-1 font-semibold text-gray-900">
//                             {item.totalDownloads} / {item.maxDownloads}
//                           </p>
//                         </div>

//                         <div>
//                           <p className="text-xs text-gray-500">
//                             Remaining
//                           </p>

//                           <p className="mt-1 font-semibold text-green-600">
//                             {item.downloadsRemaining}
//                           </p>
//                         </div>

//                       </div>

//                       {/* Progress Bar */}
//                       <div className="mt-4">
//                         <div className="mb-1.5 flex justify-between text-xs text-gray-500">
//                           <span>Download limit</span>

//                           <span>
//                             {item.totalDownloads}/{item.maxDownloads}
//                           </span>
//                         </div>

//                         <div className="h-2 overflow-hidden rounded-full bg-gray-200">
//                           <div
//                             className="h-full rounded-full bg-indigo-600 transition-all"
//                             style={{
//                               width: `${Math.min(
//                                 100,
//                                 (item.totalDownloads / item.maxDownloads) * 100
//                               )}%`,
//                             }}
//                           />
//                         </div>
//                       </div>

//                       {/* Last Download */}
//                       <p className="mt-3 text-xs text-gray-500">
//                         Last download: {formatDate(item.lastDownloadedAt)}
//                       </p>

//                       {/* Download Button */}
//                       {/* Download Button */}
// <button
//   onClick={() => handleDownload(item)}
//   disabled={!item.isAvailable || downloadingId === item._id}
//   className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition ${
//     !item.isAvailable
//       ? "cursor-not-allowed bg-gray-400"
//       : downloadingId === item._id
//       ? "cursor-not-allowed bg-indigo-400"
//       : "bg-indigo-600 hover:bg-indigo-700"
//   }`}
// >
//   {downloadingId === item._id ? (
//     <>
//       <span className="animate-spin">⏳</span>
//       Preparing Download...
//     </>
//   ) : !item.isAvailable ? (
//     <>
//       <span>🔒</span>
//       Download Unavailable
//     </>
//   ) : (
//     <>
//       <span>⬇️</span>
//       Download Product
//     </>
//   )}
// </button>

// {/* Download Error */}
// {downloadErrors[item._id] && (
//   <p className="mt-3 text-sm text-red-600">
//     {downloadErrors[item._id]}
//   </p>
// )}

//                     </div>
//                   </div>
//                 );
//               })}

//             </div>
//           )}

//         </div>

//         {/* Download Information */}
//         {/* {!loading && !error && downloads.length > 0 && (
//           <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
//             <h3 className="font-semibold text-indigo-900">
//               📌 Download Information
//             </h3>

//             <ul className="mt-3 space-y-2 text-sm leading-6 text-indigo-800">
//               <li>• Your files are securely stored.</li>
//               <li>• Each product has a limited number of downloads.</li>
//               <li>• Download links are temporary and secure.</li>
//               <li>• Your purchased products are available in this library.</li>
//             </ul>
//           </div>
//         )} */}

//       </div>
//     </div>
//   );
// }

// export default MyDownloads;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Lock,
  Loader2,
  AlertTriangle,
  FolderDown,
  ShieldCheck,
} from "lucide-react";
import downloadService from "../../services/downloadService";

function MyDownloads() {
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadErrors, setDownloadErrors] = useState({});

  // Fetch user's purchased downloads
  useEffect(() => {
    const fetchDownloads = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await downloadService.getMyDownloads();

        setDownloads(response.downloads || []);
      } catch (error) {
        console.error("Fetch Downloads Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load your downloads."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDownloads();
  }, []);

  // Summary calculation (single summary card only)
  const totalProducts = downloads.length;

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not downloaded yet";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleDownload = async (item) => {
    try {
      setDownloadingId(item._id);

      setDownloadErrors((prev) => ({
        ...prev,
        [item._id]: "",
      }));

      const response = await downloadService.downloadProduct(
        item.product._id,
        item.order._id
      );

      const files = response.data.files;

      if (!files || files.length === 0) {
        throw new Error("No downloadable files found.");
      }

      for (const file of files) {
        const fileResponse = await fetch(file.downloadUrl);

        if (!fileResponse.ok) {
          throw new Error(`Failed to download ${file.fileName}`);
        }

        const blob = await fileResponse.blob();

        const blobUrl = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = file.fileName;

        document.body.appendChild(link);
        link.click();
        link.remove();

        window.URL.revokeObjectURL(blobUrl);
      }

      // Update download counts in UI
      setDownloads((prev) =>
        prev.map((download) =>
          download._id === item._id
            ? {
                ...download,
                totalDownloads: response.data.totalDownloads,
                downloadsRemaining: response.data.downloadsRemaining,
                lastDownloadedAt: new Date().toISOString(),
                isAvailable:
                  response.data.downloadsRemaining > 0,
              }
            : download
        )
      );
    } catch (error) {
      console.error("Download Error:", error);

      setDownloadErrors((prev) => ({
        ...prev,
        [item._id]:
          error.response?.data?.message ||
          error.message ||
          "Download failed. Please try again.",
      }));
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f8]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/customer/myaccount"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-[#4A2530]"
          >
            <ArrowLeft size={16} />
            Back to Account
          </Link>

          <div className="mt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5d9d5] bg-[#f5efed] px-3 py-1 text-xs font-semibold text-[#4A2530]">
              <FolderDown size={13} />
              Digital Library
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#241b1d] sm:text-4xl">
              My Downloads
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
              Access and download your purchased digital products anytime using
              protected download links.
            </p>
          </div>
        </div>

        {/* Single Summary Card: Purchased Products */}
        {!loading && !error && (
          <div className="mb-8">
            <div className="inline-flex items-center gap-4 rounded-2xl border border-zinc-200/90 bg-white px-6 py-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530]">
                <FolderDown size={20} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Purchased Products
                </p>
                <h2 className="mt-0.5 text-2xl font-extrabold tabular-nums text-[#241b1d]">
                  {totalProducts}
                </h2>
              </div>
            </div>
          </div>
        )}

        {/* Library Container */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-7">
          <div className="flex flex-col gap-3 border-b border-zinc-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#241b1d]">
                Your Download Library
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500 sm:text-sm">
                Each item tracks remaining downloads and last access date.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <ShieldCheck size={14} />
              Protected Delivery
            </span>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 size={28} className="animate-spin text-[#4A2530]" />
              <p className="mt-3 text-sm text-zinc-500">
                Loading your digital library...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={22} />
              </div>
              <h3 className="mt-3 text-base font-semibold text-[#241b1d]">
                Unable to load downloads
              </h3>
              <p className="mt-1 text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && downloads.length === 0 && (
            <div className="py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#e5d9d5] bg-[#f5efed] text-[#4A2530]">
                <FolderDown size={26} />
              </div>

              <h3 className="mt-4 text-base font-semibold text-[#241b1d]">
                Your library is empty
              </h3>

              <p className="mx-auto mt-1.5 max-w-md text-sm text-zinc-500">
                You haven&apos;t purchased any digital products yet. Completed
                purchases appear here automatically.
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
              >
                Explore Products
              </Link>
            </div>
          )}

          {/* Downloadable Items Grid */}
          {!loading && !error && downloads.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {downloads.map((item) => {
                const product = item.product;

                if (!product) return null;

                const progressPercent =
                  item.maxDownloads > 0
                    ? Math.min(
                        100,
                        (item.totalDownloads / item.maxDownloads) * 100
                      )
                    : 0;

                const productImg =
                  product.images?.[0]?.url ||
                  product.images?.[0] ||
                  product.image ||
                  "";

                return (
                  <div
                    key={item._id}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/90 bg-white transition hover:border-[#c7aab0]"
                  >
                    {/* Top Info */}
                    <div className="flex gap-4 p-4 sm:p-5">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#f6f3f1] sm:h-24 sm:w-28">
                        {productImg ? (
                          <img
                            src={productImg}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#8b626b]">
                            <FolderDown size={22} />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-1 text-base font-semibold text-[#241b1d]">
                          {product.name}
                        </h3>

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:text-sm">
                          {product.description}
                        </p>

                        <div className="mt-2.5">
                          {item.isAvailable ? (
                            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                              Available
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">
                              Unavailable
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Stats & Action */}
                    <div className="border-t border-zinc-100 bg-[#faf9f8] p-4 sm:px-5">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="rounded-lg border border-zinc-200/70 bg-white px-3 py-2">
                          <p className="text-zinc-500">Downloads Used</p>
                          <p className="mt-0.5 text-sm font-bold tabular-nums text-[#241b1d]">
                            {item.totalDownloads} / {item.maxDownloads}
                          </p>
                        </div>

                        <div className="rounded-lg border border-zinc-200/70 bg-white px-3 py-2">
                          <p className="text-zinc-500">Remaining</p>
                          <p className="mt-0.5 text-sm font-bold tabular-nums text-emerald-700">
                            {item.downloadsRemaining}
                          </p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-3.5">
                        <div className="mb-1 flex justify-between text-[11px] text-zinc-500">
                          <span>Quota usage</span>
                          <span className="tabular-nums">
                            {item.totalDownloads}/{item.maxDownloads}
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#f5efed]">
                          <div
                            className="h-full rounded-full bg-[#4A2530] transition-all duration-300"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-zinc-500">
                        Last downloaded: {formatDate(item.lastDownloadedAt)}
                      </p>

                      {/* Download Action */}
                      <button
                        type="button"
                        onClick={() => handleDownload(item)}
                        disabled={!item.isAvailable || downloadingId === item._id}
                        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition ${
                          !item.isAvailable
                            ? "cursor-not-allowed bg-zinc-300 text-zinc-600"
                            : downloadingId === item._id
                            ? "cursor-not-allowed bg-[#8b626b]"
                            : "bg-[#4A2530] hover:bg-[#351923]"
                        }`}
                      >
                        {downloadingId === item._id ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Preparing Download...
                          </>
                        ) : !item.isAvailable ? (
                          <>
                            <Lock size={15} />
                            Download Unavailable
                          </>
                        ) : (
                          <>
                            <Download size={16} />
                            Download Product
                          </>
                        )}
                      </button>

                      {downloadErrors[item._id] && (
                        <p className="mt-2.5 text-xs font-medium text-red-600">
                          {downloadErrors[item._id]}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyDownloads;
