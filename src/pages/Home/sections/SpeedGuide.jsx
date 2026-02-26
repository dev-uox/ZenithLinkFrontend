import { TiTick } from "react-icons/ti";

export default function SpeedGuide() {
  const speeds = [
    {
      label: "25+ Mbps",
      tag: "Basic",
      uses: ["Email", "HD streaming", "1–2 users"],
    },
    {
      label: "100+ Mbps",
      tag: "Recommended",
      uses: ["4K streaming", "Gaming", "3–5 users"],
    },
    {
      label: "1 Gig",
      tag: "Premium",
      uses: ["Multiple 4K", "No lag", "6+ users"],
    },
  ];

  return (
   <section className="py-8 sm:py-12 md:py-16 bg-white">
         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-8 sm:mb-12 animate-slideUp">
             <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 transition-colors duration-300">
               How much speed do you need?
             </h2>
             <p className="text-gray-600 text-sm sm:text-base transition-colors duration-300">
               Choose the right speed for your business needs
             </p>
           </div>
 
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
             <div className="bg-gray-50 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md animate-slideUp">
               <div className="mb-4 sm:mb-6">
                 <div className="flex items-center justify-between mb-2">
                   <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 transition-colors duration-300">
                     25+ Mbps
                   </h3>
                   <span className="text-xs sm:text-sm bg-yellow-100 text-yellow-800 px-2 sm:px-3 py-1 rounded-full transition-all duration-300">
                     Basic
                   </span>
                 </div>
                 <div className="w-full bg-gray-200 rounded-full h-2 sm:h-2.5">
                   <div
                     className="bg-yellow-500 h-2 sm:h-2.5 rounded-full transition-all duration-500"
                     style={{ width: "30%" }}
                   ></div>
                 </div>
               </div>
               <ul className="space-y-2 sm:space-y-3">
                 {[
                   "Web surfing & email",
                   "HD streaming",
                   "Supports 1–2 devices",
                   "Ideal for 1–2 people",
                 ].map((item, idx) => (
                   <li
                     key={item}
                     className="flex items-center gap-2 transition-all duration-300 hover:translate-x-1"
                     style={{ transitionDelay: `${idx * 50}ms` }}
                   >
                     <TiTick className="text-green-600 text-sm sm:text-base transition-transform duration-300 hover:scale-110" />
                     <span className="text-xs sm:text-sm transition-colors duration-300">
                       {item}
                     </span>
                   </li>
                 ))}
               </ul>
             </div>
 
             <div
               className="bg-gray-50 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md animate-slideUp"
               style={{ animationDelay: "0.1s" }}
             >
               <div className="mb-4 sm:mb-6">
                 <div className="flex items-center justify-between mb-2">
                   <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 transition-colors duration-300">
                     100+ Mbps
                   </h3>
                   <span className="text-xs sm:text-sm bg-green-100 text-green-800 px-2 sm:px-3 py-1 rounded-full transition-all duration-300">
                     Recommended
                   </span>
                 </div>
                 <div className="w-full bg-gray-200 rounded-full h-2 sm:h-2.5">
                   <div
                     className="bg-green-500 h-2 sm:h-2.5 rounded-full transition-all duration-500"
                     style={{ width: "70%" }}
                   ></div>
                 </div>
               </div>
               <ul className="space-y-2 sm:space-y-3">
                 {[
                   "Ultra HD (4K) streaming",
                   "Low-lag online gaming",
                   "Supports 3–5 devices",
                   "Ideal for 2–6 people",
                 ].map((item, idx) => (
                   <li
                     key={item}
                     className="flex items-center gap-2 transition-all duration-300 hover:translate-x-1"
                     style={{ transitionDelay: `${idx * 50}ms` }}
                   >
                     <TiTick className="text-green-600 text-sm sm:text-base transition-transform duration-300 hover:scale-110" />
                     <span className="text-xs sm:text-sm transition-colors duration-300">
                       {item}
                     </span>
                   </li>
                 ))}
               </ul>
             </div>
 
             <div
               className="bg-gray-50 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md animate-slideUp"
               style={{ animationDelay: "0.2s" }}
             >
               <div className="mb-4 sm:mb-6">
                 <div className="flex items-center justify-between mb-2">
                   <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 transition-colors duration-300">
                     1 Gig
                   </h3>
                   <span className="text-xs sm:text-sm bg-blue-100 text-blue-800 px-2 sm:px-3 py-1 rounded-full transition-all duration-300">
                     Premium
                   </span>
                 </div>
                 <div className="w-full bg-gray-200 rounded-full h-2 sm:h-2.5">
                   <div
                     className="bg-blue-600 h-2 sm:h-2.5 rounded-full transition-all duration-500"
                     style={{ width: "100%" }}
                   ></div>
                 </div>
               </div>
               <ul className="space-y-2 sm:space-y-3">
                 {[
                   "Multi 4K streaming",
                   "No-lag gaming",
                   "5+ devices",
                   "Ideal for 6+ people",
                 ].map((item, idx) => (
                   <li
                     key={item}
                     className="flex items-center gap-2 transition-all duration-300 hover:translate-x-1"
                     style={{ transitionDelay: `${idx * 50}ms` }}
                   >
                     <TiTick className="text-green-600 text-sm sm:text-base transition-transform duration-300 hover:scale-110" />
                     <span className="text-xs sm:text-sm transition-colors duration-300">
                       {item}
                     </span>
                   </li>
                 ))}
               </ul>
             </div>
           </div>
         </div>
       </section>
  );
}
