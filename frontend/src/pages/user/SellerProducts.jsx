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
    <div className="min-h-full bg-[#202020] text-white p-5 md:p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Products</h1>

        <p className="text-sm text-gray-400 mt-1">
          Everything you sell, in one list.
        </p>
      </div>

      {/* PRODUCT TYPE SELECTION */}
      <div className="bg-[#171717] border border-[#363636]
        rounded-2xl p-5 md:p-8">

        <h2 className="text-lg font-semibold text-center mb-6">
          What do you want to sell?
        </h2>

        <div className="max-w-3xl mx-auto grid grid-cols-1
          md:grid-cols-2 gap-4">

          {/* DIGITAL PRODUCT */}
          <button
            onClick={handleDigitalProduct}
            className="group text-left border border-[#383838]
            bg-[#202020] hover:border-[#b34f80]
            hover:bg-[#252025] rounded-xl p-5
            transition-all duration-200"
          >
            <div className="flex items-center justify-between">

              <div>
                <h3 className="font-semibold text-white">
                  Digital product
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  Ebook, PDF, presets, templates
                </p>
              </div>

              <ArrowRight
                size={20}
                className="text-gray-400 group-hover:text-[#b34f80]
                group-hover:translate-x-1 transition-all"
              />

            </div>
          </button>

          {/* COURSE */}
          <button
            onClick={handleCourse}
            className="group text-left border border-[#383838]
            bg-[#202020] hover:border-[#b34f80]
            hover:bg-[#252025] rounded-xl p-5
            transition-all duration-200"
          >
            <div className="flex items-center justify-between">

              <div>
                <h3 className="font-semibold text-white">
                  Course
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  Lessons, video, quizzes
                </p>
              </div>

              <ArrowRight
                size={20}
                className="text-gray-400 group-hover:text-[#b34f80]
                group-hover:translate-x-1 transition-all"
              />

            </div>
          </button>

        </div>
      </div>

    </div>
  );
}