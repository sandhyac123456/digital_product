

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  FileUp,
  FileText,
  Archive,
  X,
  Loader2,
  Check,
  Eye,
  ShoppingBag,
  LayoutGrid,
} from "lucide-react";
import productService from "../../services/productService";
import { getAllCategories } from "../../services/categoryService";
import { toast } from "react-toastify";


const steps = ["Basics", "File & cover", "Price", "Page details", "Review"];


function AddProduct({
  isSeller = false,
  onBack,
  onProductCreated,
}) {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [previewTab, setPreviewTab] = useState("Product page");


  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    category: "",
    images: [],
    maxDownloads: 5,
    status: "draft",
    isActive: true,
  });
  const [coverImage, setCoverImage] = useState(null);
  const [productMediaFiles, setProductMediaFiles] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategories();
        setCategories(response.categories || []);
      } catch (error) {
        console.error("Category fetch error:", error);
        toast.error("Failed to load categories");
      } finally {
        setCategoryLoading(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    return () => {
      if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
      productMediaFiles.forEach((item) => {
        if (item.preview) URL.revokeObjectURL(item.preview);
      });
    };
  }, [coverImage, productMediaFiles]);


  const generateSlug = (value) =>
    value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      setFormData((prev) => ({ ...prev, name: value, slug: generateSlug(value) }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCoverSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image for the cover");
      e.target.value = "";
      return;
    }
    if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
    setCoverImage({ file, preview: URL.createObjectURL(file) });
    e.target.value = "";
  };

  const handleRemoveCover = () => {
    if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
    setCoverImage(null);
  };

  const handleProductMediaSelect = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const validFiles = selectedFiles.filter((file) => {
      const isImage = file.type.startsWith("image/");
      const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
      const isZip = file.type === "application/zip" || file.type === "application/x-zip-compressed" || file.name.toLowerCase().endsWith(".zip");
      return isImage || isPdf || isZip;
    });
    if (validFiles.length !== selectedFiles.length) toast.warning("Only images, PDF, and ZIP files are allowed");
    const filesWithPreview = validFiles.map((file) => ({ file, preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : null }));
    setProductMediaFiles((prev) => [...prev, ...filesWithPreview]);
    e.target.value = "";
  };

  const handleRemoveProductMedia = (index) => {
    setProductMediaFiles((prev) => {
      const removed = prev[index];
      if (removed?.preview) URL.revokeObjectURL(removed.preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} Bytes`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${(bytes / (1024 * 1024 * 1024).toFixed(2))} GB`;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return toast.error("Product name is required");
    if (!formData.slug.trim()) return toast.error("Product slug is required");
    if (!formData.description.trim()) return toast.error("Description is required");
    if (formData.description.trim().length < 30) return toast.error("Description must be at least 30 characters");
    if (formData.price === "" || Number(formData.price) < 0 || isNaN(Number(formData.price))) return toast.error("Please enter a valid product price");
    if (!formData.category) return toast.error("Please select a category");
    if (!coverImage) return toast.error("Please upload a cover image");

    try {
      setLoading(true);
      const coverResponse = await productService.uploadProductImages([coverImage.file]);
      const uploadedCover = coverResponse.images || [];
      let uploadedDigitalFiles = [];
      if (productMediaFiles.length > 0) {
        const files = productMediaFiles.map((item) => item.file);
        const digitalFileResponse = await productService.uploadDigitalFiles(files);
        uploadedDigitalFiles = digitalFileResponse.files || [];
      }
      const payload = {
        ...formData,
        price: Number(formData.price),
        maxDownloads: Number(formData.maxDownloads),
        images: uploadedCover,
        digitalFiles: uploadedDigitalFiles,
      };
     const response = await productService.createProduct(payload);

toast.success("Product created successfully!");

// Refresh seller dashboard products
if (isSeller && onProductCreated) {
  await onProductCreated();
}

if (isSeller) {
  onBack?.();
} else {
  navigate("/admin/products");
}
    } catch (error) {
      console.error("Create product error:", error);
      toast.error(error.response?.data?.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };


  const inputClass = "w-full rounded-lg border border-[#3a3a3a] bg-[#171717] px-3.5 py-3 text-sm text-white placeholder:text-[#737373] outline-none transition focus:border-[#a85580]";
  const labelClass = "mb-2 block text-xs font-medium text-[#c9c9c9]";
  const cardClass = "rounded-xl border border-[#303030] bg-[#1b1b1b] p-5 sm:p-6";
  const goNext = () => setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  const goBackStep = () => setCurrentStep((step) => Math.max(step - 1, 0));
  const handleBackToProducts = () => (isSeller ? onBack?.() : navigate("/admin/products"));


  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-0 overflow-x-hidden rounded-xl bg-[#141414] text-white">
      {/* Header */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#2b2b2b] bg-[#141414] px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button type="button" onClick={handleBackToProducts} className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3a3a3a] text-[#aaa] transition hover:bg-[#242424] hover:text-white" aria-label="Back to products">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-lg font-semibold">New product</h1>
            <p className="text-xs text-[#8a8a8a]">Download</p>
          </div>
        </div>
        {currentStep < steps.length - 1 ? (
          <button type="button" onClick={goNext} className="inline-flex items-center gap-2 rounded-lg bg-[#a34e79] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b65c89]">
            Continue <ArrowRight size={16} />
          </button>
        ) : (
          <button type="submit" form="add-product-form" disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-[#a34e79] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b65c89] disabled:opacity-60">
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Create product"} <ArrowRight size={16} />
          </button>
        )}
      </div>


      <form id="add-product-form" onSubmit={handleSubmit} className="p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[180px_minmax(0,1fr)_320px]">
          {/* Step Navigation */}
          <aside className="flex gap-3 overflow-x-auto pb-2 xl:block xl:overflow-visible">
            {steps.map((step, index) => (
              <button key={step} type="button" onClick={() => setCurrentStep(index)} className={`flex shrink-0 items-center gap-3 border-l-2 px-3 py-3 text-left text-sm transition xl:w-full ${currentStep === index ? "border-[#a34e79] text-white" : "border-transparent text-[#777] hover:text-[#ccc]"}`}>
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${index < currentStep ? "bg-[#a34e79] text-white" : currentStep === index ? "bg-[#292929] text-white" : "bg-[#222] text-[#777]"}`}>{index < currentStep ? <Check size={12} /> : index + 1}</span>
                {step}
              </button>
            ))}
          </aside>


          {/* Main step content */}
          <div className="min-w-0 space-y-5">
            {currentStep === 0 && (
              <section className={cardClass}>
                <h2 className="mb-5 text-base font-semibold">Basics</h2>
                <div className="space-y-5">
                  <div>
                    <label className={labelClass}>Type</label>
                    <div className="grid grid-cols-3 overflow-hidden rounded-lg border border-[#3a3a3a] text-xs">
                      {[
                        ["Download", "Download"],
                        ["1:1 call", "1:1 call"],
                        ["Course", "Course"],
                      ].map(([label]) => <button key={label} type="button" className={`border-r border-[#3a3a3a px-2 py-3 last:border-0 ${label === "Download" ? "bg-[#2b2629] text-white" : "bg-[#171717] text-[#888]"}`}>{label}</button>)}
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2"><label className={labelClass}>Name *</label><span className="text-[11px] text-[#777]">At least 3 characters</span></div>
                    <input name="name" value={formData.name} onChange={handleChange} minLength={3} placeholder="e.g. Monthly Budget Planner" className={inputClass} />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2"><label className={labelClass}>Description *</label><span className="text-[11px] text-[#777]">At least 30 characters</span></div>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows={7} placeholder="What's inside, and how it helps" className={`${inputClass} min-h-[180px] resize-y`} />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Category *</label>
                      <select name="category" value={formData.category} onChange={handleChange} disabled={categoryLoading} className={inputClass}>
                        <option value="">{categoryLoading ? "Loading categories..." : "Choose a category"}</option>
                        {categories.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Tags (optional)</label>
                      <input placeholder="e.g. notion, budgeting" className={inputClass} />
                      <p className="mt-1 text-right text-[11px] text-[#777]">0/5</p>
                    </div>
                  </div>
                  <details className="border-t border-[#303030] pt-4">
                    <summary className="cursor-pointer text-sm text-[#aaa]">Advanced</summary>
                    <div className="mt-4">
                      <label className={labelClass}>Product slug</label>
                      <input name="slug" value={formData.slug} onChange={handleChange} className={`${inputClass} font-mono`} />
                    </div>
                  </details>
                </div>
              </section>
            )}


            {currentStep === 1 && (
              <section className={cardClass}>
                <h2 className="mb-5 text-base font-semibold">File & cover</h2>
                <div className="space-y-6">
                  <div>
                    <label className={labelClass}>Your cover</label>
                    {!coverImage ? (
                      <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#444] bg-[#171717] p-6 text-center hover:border-[#a34e79]">
                        <ImagePlus size={24} className="mb-3 text-[#aaa]" /><span className="text-sm font-medium">Upload cover image</span><span className="mt-1 text-xs text-[#777]">PNG, JPG, JPEG, WEBP</span>
                        <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
                      </label>
                    ) : (
                      <div className="relative max-w-md overflow-hidden rounded-lg border border-[#333]">
                        <img src={coverImage.preview} alt="Product cover preview" className="h-56 w-full object-cover" />
                        <div className="flex items-center justify-between gap-3 border-t border-[#333] bg-[#171717] px-3 py-2"><div className="min-w-0"><p className="truncate text-sm">{coverImage.file.name}</p><p className="text-xs text-[#777]">{formatFileSize(coverImage.file.size)}</p></div><button type="button" onClick={handleRemoveCover} className="rounded-md p-2 text-[#888] hover:bg-[#292929] hover:text-white"><X size={16}/></button></div>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Digital files / assets</label>
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#444] bg-[#171717] p-6 text-center hover:border-[#a34e79]">
                      <FileUp size={24} className="mb-3 text-[#aaa]"/><span className="text-sm font-medium">Upload your files</span><span className="mt-1 text-xs text-[#777]">PDF, ZIP, or image files · Multiple files supported</span>
                      <input type="file" accept=".pdf,.zip,application/pdf,application/zip,image/*" multiple onChange={handleProductMediaSelect} className="hidden" />
                    </label>
                    {productMediaFiles.length > 0 && <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">{productMediaFiles.map((item, index) => <div key={`${item.file.name}-${index}`} className="relative flex items-center gap-3 rounded-lg border border-[#333] bg-[#171717] p-3">{item.preview ? <img src={item.preview} alt={item.file.name} className="h-12 w-12 rounded object-cover"/> : <div className="flex h-12 w-12 items-center justify-center rounded bg-[#252525] text-[#aaa]">{item.file.name.toLowerCase().endsWith(".pdf") ? <FileText size={22}/> : <Archive size={22}/>}</div>}<div className="min-w-0 flex-1"><p className="truncate text-xs font-medium">{item.file.name}</p><p className="text-[11px] text-[#777]">{formatFileSize(item.file.size)}</p></div><button type="button" onClick={() => handleRemoveProductMedia(index)} className="rounded p-1 text-[#777] hover:text-white"><X size={14}/></button></div>)}</div>}
                  </div>
                </div>
              </section>
            )}


            {currentStep === 2 && (
              <section className={cardClass}>
                <h2 className="mb-5 text-base font-semibold">Price</h2>
                <div className="max-w-sm">
                  <label className={labelClass}>Price (INR / ₹) *</label>
                  <div className="flex overflow-hidden rounded-lg border border-[#3a3a3a] bg-[#171717]"><span className="flex items-center border-r border-[#3a3a3a] px-4 text-[#888]">₹</span><input type="number" name="price" min="0" step="0.01" value={formData.price} onChange={handleChange} placeholder="0.00" className="w-full bg-transparent px-4 py-3 text-white outline-none"/></div>
                </div>
              </section>
            )}


            {currentStep === 3 && (
              <section className={cardClass}>
                <h2 className="mb-5 text-base font-semibold">Page details</h2>
                <div className="space-y-5">
                  <div><label className={labelClass}>Product URL / Slug</label><input name="slug" value={formData.slug} onChange={handleChange} placeholder="product-url" className={`${inputClass} font-mono`}/><p className="mt-1 text-xs text-[#777]">This is generated from your product name. You can edit it.</p></div>
                  <div><label className={labelClass}>Publication status</label><select name="status" value={formData.status} onChange={handleChange} className={inputClass}><option value="draft">Draft</option><option value="published">Published</option></select></div>
                  <label className="flex items-center justify-between rounded-lg border border-[#333] bg-[#171717] p-4"><div><p className="text-sm font-medium">Active listing</p><p className="text-xs text-[#777]">Show product in catalog</p></div><input type="checkbox" checked={formData.isActive} onChange={(e) => setFormData((prev) => ({...prev, isActive: e.target.checked}))} className="h-4 w-4 accent-[#a34e79]"/></label>
                  <div><label className={labelClass}>Maximum downloads per buyer</label><input type="number" min="1" name="maxDownloads" value={formData.maxDownloads} onChange={handleChange} className={inputClass}/><p className="mt-1 text-xs text-[#777]">Maximum allowed downloads per purchased digital order.</p></div>
                </div>
              </section>
            )}


            {currentStep === 4 && (
              <section className={cardClass}>
                <h2 className="mb-5 text-base font-semibold">Review your product</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#303030] py-3"><span className="text-[#888]">Name</span><span className="text-right">{formData.name || "—"}</span></div>
                  <div className="flex justify-between gap-4 border-b border-[#303030] py-3"><span className="text-[#888]">Category</span><span className="text-right">{categories.find((c) => c._id === formData.category)?.name || "—"}</span></div>
                  <div className="flex justify-between gap-4 border-b border-[#303030] py-3"><span className="text-[#888]">Price</span><span className="text-right">₹{formData.price || "0"}</span></div>
                  <div className="flex justify-between gap-4 border-b border-[#303030] py-3"><span className="text-[#888]">Cover</span><span className="text-right">{coverImage?.file.name || "Not uploaded"}</span></div>
                  <div className="flex justify-between gap-4 border-b border-[#303030] py-3"><span className="text-[#888]">Digital files</span><span className="text-right">{productMediaFiles.length} file(s)</span></div>
                  <div className="flex justify-between gap-4 py-3"><span className="text-[#888]">Status</span><span className="capitalize text-right">{formData.status}</span></div>
                </div>
              </section>
            )}


            {/* Step controls */}
            <div className="flex items-center justify-between gap-3">
              <button type="button" onClick={currentStep === 0 ? handleBackToProducts : goBackStep} className="inline-flex items-center gap-2 rounded-lg border border-[#3a3a3a] px-4 py-2.5 text-sm text-[#bbb] hover:bg-[#222] hover:text-white"><ArrowLeft size={15}/>{currentStep === 0 ? "Back to products" : "Back"}</button>
              {currentStep < steps.length - 1 ? <button type="button" onClick={goNext} className="inline-flex items-center gap-2 rounded-lg bg-[#a34e79] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b65c89]">Continue <ArrowRight size={16}/></button> : <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-[#a34e79] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{loading ? <Loader2 size={16} className="animate-spin"/> : "Create product"}<Check size={16}/></button>}
            </div>
          </div>


          {/* Preview panel */}
          <aside className="min-w-0 space-y-3 xl:sticky xl:top-24 xl:self-start">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#aaa]">
              <div className="flex items-center gap-2"><Eye size={15}/> Preview</div>
              <div className="inline-flex rounded-lg border border-[#333] bg-[#1a1a1a] p-1">
                {[["Product page", Eye], ["Store card", LayoutGrid]].map(([tab, Icon]) => <button key={tab} type="button" onClick={() => setPreviewTab(tab)} className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 ${previewTab === tab ? "bg-[#303030] text-white" : "text-[#777] hover:text-white"}`}><Icon size={13}/>{tab}</button>)}
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#333] bg-[#1b1b1b]">
              {previewTab === "Product page" ? (
                <div className="overflow-hidden">
                  <div className="flex min-h-[210px] items-center justify-center bg-[#222]">{coverImage?.preview ? <img src={coverImage.preview} alt="Cover preview" className="h-[210px] w-full object-cover"/> : <div className="text-center text-xs text-[#777]"><ImagePlus size={18} className="mx-auto mb-2"/>Your cover</div>}</div>
                  <div className="space-y-3 p-4"><h3 className="break-words text-base font-semibold">{formData.name || "Your product name"}</h3><p className="text-xs text-[#888]">by seller</p><p className="line-clamp-3 whitespace-pre-wrap text-xs text-[#aaa]">{formData.description || "Your product description will appear here."}</p><p className="text-base font-semibold">{formData.price ? `₹${formData.price}` : "Price"}</p><button type="button" className="w-full rounded-lg bg-[#a34e79] py-3 text-sm font-semibold text-white">Buy now</button></div>
                </div>
              ) : (
                <div className="p-3"><div className="overflow-hidden rounded-lg border border-[#333] bg-[#202020]"><div className="flex min-h-[160px] items-center justify-center bg-[#292929]">{coverImage?.preview ? <img src={coverImage.preview} alt="Store card preview" className="h-40 w-full object-cover"/> : <ImagePlus size={20} className="text-[#777]"/>}</div><div className="space-y-2 p-3"><p className="line-clamp-2 text-sm font-semibold">{formData.name || "Your product name"}</p><p className="text-xs text-[#777]">{categories.find((c) => c._id === formData.category)?.name || "Category"}</p><p className="text-sm font-semibold">{formData.price ? `₹${formData.price}` : "Price"}</p></div></div></div>
              )}
            </div>
          </aside>
        </div>
      </form>
    </div>
  );
}


export default AddProduct;