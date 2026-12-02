import React from "react";
import { useNavigate } from "react-router-dom";
import { FileText, GraduationCap, ArrowRight } from "lucide-react";

export default function SellerProducts({ onDigitalProductClick }) {
  const navigate = useNavigate();

 const handleDigitalProduct = () => {
  if (onDigitalProductClick) {
    onDigitalProductClick();
  }
};

  const handleCourse = () => {
    navigate("/seller/products/new?type=course");
  };

  return (
    <div className="mx-auto min-h-full max-w-[1000px] bg-[#faf9f8] text-[#241b1d]">

      {/* HEADER */}
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
          Catalog
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#241b1d] md:text-3xl">
          Products
        </h1>

        <p className="mt-1 text-sm text-zinc-500">
          Everything you sell, in one list.
        </p>
      </div>

      {/* PRODUCT TYPE SELECTION */}
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs md:p-10">

        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full border border-[#e5d9d5] bg-[#f5efed] px-3 py-1 text-xs font-semibold text-[#4A2530]">
            Create New Listing
          </span>
          <h2 className="mt-3 text-xl font-bold text-[#241b1d]">
            What do you want to sell?
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Choose a product format to configure your storefront listing.
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">

          {/* DIGITAL PRODUCT */}
          <button
            onClick={handleDigitalProduct}
            className="group rounded-2xl border border-zinc-200 bg-[#faf9f8] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A2530] hover:bg-[#f5efed]/50 hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-4">

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530] transition group-hover:bg-[#4A2530] group-hover:text-white">
                  <FileText size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-[#241b1d]">
                    Digital product
                  </h3>

                  <p className="mt-1 text-sm text-zinc-500">
                    Ebook, PDF, presets, templates
                  </p>
                </div>
              </div>

              <ArrowRight
                size={19}
                className="shrink-0 text-zinc-400 transition-all group-hover:translate-x-1 group-hover:text-[#4A2530]"
              />

            </div>
          </button>

          {/* COURSE */}
          <button
            onClick={handleCourse}
            className="group rounded-2xl border border-zinc-200 bg-[#faf9f8] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A2530] hover:bg-[#f5efed]/50 hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-4">

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530] transition group-hover:bg-[#4A2530] group-hover:text-white">
                  <GraduationCap size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-[#241b1d]">
                    Course
                  </h3>

                  <p className="mt-1 text-sm text-zinc-500">
                    Lessons, video, quizzes
                  </p>
                </div>
              </div>

              <ArrowRight
                size={19}
                className="shrink-0 text-zinc-400 transition-all group-hover:translate-x-1 group-hover:text-[#4A2530]"
              />

            </div>
          </button>

        </div>
      </div>

    </div>
  );
}