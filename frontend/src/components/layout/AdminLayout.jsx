
// import { useState, useEffect } from "react";
// import { Outlet, useLocation } from "react-router-dom";
// import AdminSidebar from "./AdminSidebar";

// function AdminLayout() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const location = useLocation();

//   // Close mobile sidebar when route changes
//   useEffect(() => {
//     setSidebarOpen(false);
//   }, [location.pathname]);

//   return (
//     <div className="min-h-screen bg-gray-100">

//       {/* Mobile Header */}
//       <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
//         <button
//           type="button"
//           onClick={() => setSidebarOpen(!sidebarOpen)}
//           className="rounded-lg border border-gray-200 px-3 py-2 text-xl text-gray-700"
//           aria-label="Toggle sidebar"
//         >
//           ☰
//         </button>

//         <h1 className="text-lg font-bold text-gray-900">
//           Admin Panel
//         </h1>

//         <div className="w-10" />
//       </header>

//       <div className="flex min-h-screen">

//         {/* Desktop Sidebar */}
//         <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
//           <AdminSidebar />
//         </aside>

//         {/* Mobile Sidebar */}
//         {sidebarOpen && (
//           <>
//             {/* Overlay */}
//             <div
//               className="fixed inset-0 z-40 bg-black/50 lg:hidden"
//               onClick={() => setSidebarOpen(false)}
//             />

//             {/* Sidebar Drawer */}
//             <aside className="fixed inset-y-0 left-0 z-50 h-screen lg:hidden">
//               <AdminSidebar
//                 onNavigate={() => setSidebarOpen(false)}
//               />
//             </aside>
//           </>
//         )}

//         {/* Main Content */}
//         <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
//           <div className="mx-auto w-full max-w-7xl">
//             <Outlet />
//           </div>
//         </main>

//       </div>
//     </div>
//   );
// }

// export default AdminLayout;

import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import AdminSidebar from "./AdminSidebar";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close mobile sidebar when route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#241b1d]">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#e8e2df] bg-white/95 px-4 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5d9d5] bg-white text-zinc-700 transition hover:bg-[#f6f3f1] hover:text-[#4A2530]"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <span className="text-sm font-bold tracking-tight text-[#241b1d]">
          Admin Console
        </span>

        <div className="w-9" />
      </header>

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
          <AdminSidebar />
        </aside>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 z-40 bg-zinc-950/50 backdrop-blur-xs lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar Drawer */}
            <aside className="fixed inset-y-0 left-0 z-50 h-screen lg:hidden">
              <AdminSidebar
                onNavigate={() => setSidebarOpen(false)}
              />
            </aside>
          </>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;