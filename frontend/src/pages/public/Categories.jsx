
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getAllCategories } from "../../services/categoryService";

// function Categories() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//   try {
//     const response = await getAllCategories();

// console.log("Category API Response:", response);

// setCategories(response?.categories || []);
//   } catch (error) {
//     console.error("Error fetching categories:", error);
//   } finally {
//     setLoading(false);
//   }
// };

//   const handleCategoryClick = (category) => {
//     navigate(`/products?category=${category.slug}`);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex justify-center items-center">
//         <p className="text-lg text-gray-600">Loading categories...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-10 md:px-8">

//       {/* Page Header */}
//       <div className="text-center mb-10">
//         <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
//           Explore Categories
//         </h1>

//         <p className="text-gray-500 mt-3">
//           Discover digital products across different categories
//         </p>
//       </div>

//       {/* Categories Grid */}
//       {categories.length === 0 ? (
//         <div className="text-center py-16">
//           <p className="text-gray-500 text-lg">
//             No categories available right now.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">

//           {categories.map((category) => (
//             <div
//               key={category._id}
//               onClick={() => handleCategoryClick(category)}
//               className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition duration-300 cursor-pointer overflow-hidden group"
//             >

//               {/* Category Image */}
//               <div className="h-48 bg-gray-100 overflow-hidden">
//                 {category.image ? (
//                   <img
//                     src={category.image}
//                     alt={category.name}
//                     className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
//                   />
//                 ) : (
//                   <div className="w-full h-full flex items-center justify-center text-gray-400">
//                     No Image Available
//                   </div>
//                 )}
//               </div>

//               {/* Category Content */}
//               <div className="p-5">
//                 <h2 className="text-xl font-semibold text-gray-800">
//                   {category.name}
//                 </h2>

//                 <p className="text-gray-500 text-sm mt-2 line-clamp-3">
//                   {category.description || "Explore products in this category."}
//                 </p>

//                 <div className="mt-4 text-blue-600 font-medium">
//                   Explore Products →
//                 </div>
//               </div>

//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Categories;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { getAllCategories } from "../../services/categoryService";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await getAllCategories();
      setCategories(response?.categories || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${encodeURIComponent(category.name || category.slug)}`);
  };

  return (
    <div className="min-h-screen bg-[#faf9f8]">
      {/* Page Header */}
      <section className="border-b border-[#e8e2df] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
            Collections
          </span>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#241b1d] sm:text-4xl">
            Explore Categories
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-500 sm:text-base">
            Browse curated collections of digital products organized by topic and use case.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-64 animate-pulse rounded-2xl border border-zinc-200 bg-white"
              />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200/90 bg-white py-16 text-center">
            <p className="text-sm font-medium text-zinc-700">
              No categories available right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <div
                key={category._id}
                onClick={() => handleCategoryClick(category)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleCategoryClick(category);
                  }
                }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c7aab0] hover:shadow-md"
              >
                {/* Media */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f6f3f1]">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#f5efed] text-[#4A2530]">
                      <FolderOpen size={28} />
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-lg font-semibold text-[#241b1d] transition-colors group-hover:text-[#4A2530]">
                      {category.name}
                    </h2>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                      {category.description ||
                        "Explore digital resources in this category."}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#4A2530]">
                    Explore Products
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Categories;