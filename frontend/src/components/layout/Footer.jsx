// import { useEffect, useState } from "react";
// import { getStoreSettings } from "../../services/storeSettingsService";

// function Footer() {
//   const [settings, setSettings] = useState({
//     storeName: "DigitalMarket",
//     storeDescription: "Discover and purchase premium digital products.",
//     contactEmail: "",
//     contactPhone: "",
//     socialLinks: {
//       instagram: "",
//       facebook: "",
//       twitter: "",
//       website: "",
//     },
//   });

//   useEffect(() => {
//     const fetchSettings = async () => {
//       try {
//         const response = await getStoreSettings();

//         if (response.success && response.settings) {
//           setSettings(response.settings);
//         }
//       } catch (error) {
//         console.error("Failed to fetch footer settings:", error);
//       }
//     };

//     fetchSettings();
//   }, []);

//   const socialLinks = settings.socialLinks || {};

//   return (
//     <footer className="border-t border-gray-200 bg-gray-50">
//       <div className="mx-auto max-w-7xl px-6 py-10">

//         {/* Footer Content */}
//         <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

//           {/* Store Information */}
//           <div>
//             <h2 className="text-xl font-bold text-indigo-600">
//               {settings.storeName || "DigitalMarket"}
//             </h2>

//             <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
//               {settings.storeDescription ||
//                 "Discover and purchase premium digital products."}
//             </p>
//           </div>

//           {/* Contact Information */}
//           <div>
//             <h3 className="mb-3 font-semibold text-gray-800">
//               Contact Us
//             </h3>

//             <div className="space-y-2 text-sm text-gray-500">
//               {settings.contactEmail && (
//                 <p>
//                   Email:{" "}
//                   <a
//                     href={`mailto:${settings.contactEmail}`}
//                     className="transition hover:text-indigo-600"
//                   >
//                     {settings.contactEmail}
//                   </a>
//                 </p>
//               )}

//               {settings.contactPhone && (
//                 <p>
//                   Phone:{" "}
//                   <a
//                     href={`tel:${settings.contactPhone}`}
//                     className="transition hover:text-indigo-600"
//                   >
//                     {settings.contactPhone}
//                   </a>
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Social Links */}
//           <div>
//             <h3 className="mb-3 font-semibold text-gray-800">
//               Follow Us
//             </h3>

//             <div className="flex flex-wrap gap-4 text-sm">
//               {socialLinks.instagram && (
//                 <a
//                   href={socialLinks.instagram}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-gray-500 transition hover:text-indigo-600"
//                 >
//                   Instagram
//                 </a>
//               )}

//               {socialLinks.facebook && (
//                 <a
//                   href={socialLinks.facebook}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-gray-500 transition hover:text-indigo-600"
//                 >
//                   Facebook
//                 </a>
//               )}

//               {socialLinks.twitter && (
//                 <a
//                   href={socialLinks.twitter}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-gray-500 transition hover:text-indigo-600"
//                 >
//                   Twitter / X
//                 </a>
//               )}

//               {socialLinks.website && (
//                 <a
//                   href={socialLinks.website}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-gray-500 transition hover:text-indigo-600"
//                 >
//                   Website
//                 </a>
//               )}

//               {!socialLinks.instagram &&
//                 !socialLinks.facebook &&
//                 !socialLinks.twitter &&
//                 !socialLinks.website && (
//                   <p className="text-gray-400">
//                     Social links coming soon.
//                   </p>
//                 )}
//             </div>
//           </div>
//         </div>

//         {/* Copyright */}
//         <div className="mt-8 border-t border-gray-200 pt-5 text-center">
//           <p className="text-sm text-gray-400">
//             © {new Date().getFullYear()} {settings.storeName || "DigitalMarket"}.
//             All rights reserved.
//           </p>
//         </div>
//       </div>
// </footer>
//   );
// }

// export default Footer;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { getStoreSettings } from "../../services/storeSettingsService";

function Footer() {
  const [settings, setSettings] = useState({
    storeName: "DigitalMarket",
    storeDescription: "Discover and purchase premium digital products.",
    contactEmail: "",
    contactPhone: "",
    socialLinks: {
      instagram: "",
      facebook: "",
      twitter: "",
      website: "",
    },
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await getStoreSettings();

        if (response.success && response.settings) {
          setSettings(response.settings);
        }
      } catch (error) {
        console.error("Failed to fetch footer settings:", error);
      }
    };

    fetchSettings();
  }, []);

  const socialLinks = settings.socialLinks || {};
  const hasSocialLinks =
    socialLinks.instagram ||
    socialLinks.facebook ||
    socialLinks.twitter ||
    socialLinks.website;

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-xs font-bold text-white">
                {(settings.storeName || "D").charAt(0).toUpperCase()}
              </span>
              <span className="text-lg font-bold tracking-tight text-zinc-950">
                {settings.storeName || "DigitalMarket"}
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
              {settings.storeDescription ||
                "Discover and purchase premium digital products."}
            </p>
          </div>

          {/* Marketplace Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
              <li>
                <Link to="/products" className="transition hover:text-zinc-950">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="transition hover:text-zinc-950">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition hover:text-zinc-950">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/my-downloads" className="transition hover:text-zinc-950">
                  My Downloads
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Support & Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-600">
              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-2 transition hover:text-indigo-600"
                >
                  <Mail size={15} className="shrink-0 text-zinc-400" />
                  <span className="break-all">{settings.contactEmail}</span>
                </a>
              )}

              {settings.contactPhone && (
                <a
                  href={`tel:${settings.contactPhone}`}
                  className="flex items-center gap-2 transition hover:text-indigo-600"
                >
                  <Phone size={15} className="shrink-0 text-zinc-400" />
                  <span>{settings.contactPhone}</span>
                </a>
              )}

              {!settings.contactEmail && !settings.contactPhone && (
                <p className="text-zinc-400">
                  Instant digital delivery after verified payment.
                </p>
              )}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Connect
            </h3>
            <div className="mt-4 flex flex-col space-y-2.5 text-sm text-zinc-600">
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-zinc-950"
                >
                  Instagram <ArrowUpRight size={14} className="text-zinc-400" />
                </a>
              )}

              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-zinc-950"
                >
                  Facebook <ArrowUpRight size={14} className="text-zinc-400" />
                </a>
              )}

              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-zinc-950"
                >
                  Twitter / X <ArrowUpRight size={14} className="text-zinc-400" />
                </a>
              )}

              {socialLinks.website && (
                <a
                  href={socialLinks.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-zinc-950"
                >
                  Website <ArrowUpRight size={14} className="text-zinc-400" />
                </a>
              )}

              {!hasSocialLinks && (
                <p className="text-zinc-400">Follow our latest releases.</p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-100 pt-6 text-xs text-zinc-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.storeName || "DigitalMarket"}.
            All rights reserved.
          </p>
          <p>Secured payments powered by Razorpay</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;