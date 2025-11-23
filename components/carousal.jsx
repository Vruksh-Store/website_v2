// "use client";

// import { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// import Image1 from "../images/DSC06056.jpg";
// import Image2 from "../images/DSC06068.jpg";
// import Image3 from "../images/DSC06063.jpg";
// import Image4 from "../images/DSC06068.jpg";
// import Image5 from "../images/SENSORY-WALK.jpg";

// export default function HeroCarousel() {
//   // Use first image as main by default and rest as thumbnails (we'll show 4 thumbnails below)
//   const images = [Image1, Image2, Image3, Image4, Image5];

//   const [index, setIndex] = useState(0); // current main image index
//   const [isPaused, setIsPaused] = useState(false);
//   const intervalRef = useRef(null);

//   const next = () => setIndex((i) => (i + 1) % images.length);
//   const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
//   const goTo = (i) => setIndex(i % images.length);

//   // Auto-advance with pause & reset on manual actions
//   useEffect(() => {
//     // clear any existing interval
//     if (intervalRef.current) clearInterval(intervalRef.current);

//     if (!isPaused) {
//       intervalRef.current = setInterval(() => {
//         setIndex((i) => (i + 1) % images.length);
//       }, 3000);
//     }

//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, [isPaused]);

//   // Reset interval when user manually changes image to provide smooth UX
//   useEffect(() => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = setInterval(() => {
//         setIndex((i) => (i + 1) % images.length);
//       }, 3000);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [index]);

//   // Choose which thumbnails to show (4 thumbnails below main).
//   // Strategy: show next 4 images starting after current index. If you prefer different ordering, change this logic.
//   const thumbnails = [];
//   for (let i = 1; i <= 4; i++) {
//     thumbnails.push(images[(index + i) % images.length]);
//   }

//   return (
//     <div
//       className="w-full max-w-[520px] md:max-w-[640px] lg:max-w-[720px] mx-auto flex flex-col items-center"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//     >
//       {/* Main image area */}
//       <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/5">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 20, scale: 0.98 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -20, scale: 0.98 }}
//             transition={{ duration: 0.6, ease: "easeInOut" }}
//             className="absolute inset-0"
//           >
//             <Image
//               src={images[index]}
//               alt={`hero-${index}`}
//               fill
//               className="object-cover"
//               priority
//             />
//           </motion.div>
//         </AnimatePresence>

//         {/* Prev/Next controls */}
//         <button
//           onClick={() => {
//             prev();
//           }}
//           aria-label="Previous"
//           className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-2 rounded-full z-20"
//         >
//           <ChevronLeft className="w-5 h-5 text-white" />
//         </button>

//         <button
//           onClick={() => {
//             next();
//           }}
//           aria-label="Next"
//           className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-2 rounded-full z-20"
//         >
//           <ChevronRight className="w-5 h-5 text-white" />
//         </button>
//       </div>

//       {/* Thumbnails row */}
//       <div className="mt-6 w-full flex items-center justify-center gap-4 px-2">
//         {thumbnails.map((thumb, idx) => {
//           // Find original index of thumbnail to allow clicking to that exact image
//           const originalIndex = (index + 1 + idx) % images.length;
//           const isActive = originalIndex === index;

//           return (
//             <button
//               key={idx}
//               onClick={() => goTo(originalIndex)}
//               className={`relative w-20 h-14 md:w-24 md:h-16 lg:w-28 lg:h-18 rounded-md overflow-hidden border ${
//                 originalIndex === index
//                   ? "border-primary ring-2 ring-primary/30"
//                   : "border-white/10"
//               } shadow-sm transition-transform hover:scale-105`}
//               aria-label={`Thumbnail ${originalIndex + 1}`}
//             >
//               <Image
//                 src={thumb}
//                 alt={`thumb-${idx}`}
//                 fill
//                 className="object-cover"
//               />
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import Image1 from "../images/DSC06056.jpg";
import Image2 from "../images/DSC06068.jpg";
import Image3 from "../images/DSC06063.jpg";
import Image4 from "../images/DSC06068.jpg";
import Image5 from "../images/SENSORY-WALK.jpg";

export default function HeroCarouselCircle() {
  const images = [Image1, Image2, Image3, Image4, Image5];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const goTo = (i) => setIndex(i);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!paused) {
      timerRef.current = setInterval(() => next(), 3000);
    }
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const thumbnails = [];
  for (let i = 1; i <= 4; i++) {
    thumbnails.push(images[(index + i) % images.length]);
  }

  return (
    <div
      className="flex flex-col items-center justify-center md:max-w-[400px] lg:max-w-[500px] mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Main Circle Image */}
      <div className="relative w-full pb-[100%]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border-4 border-white overflow-hidden shadow-md"
          >
            <Image
              src={images[index]}
              alt={`main-${index}`}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      <div className="mt-4 w-full flex gap-3 justify-between">
        {thumbnails.map((thumb, idx) => {
          const actualIndex = (index + 1 + idx) % images.length;
          return (
            <button
              key={idx}
              onClick={() => goTo(actualIndex)}
              className={`relative flex-1 rounded-md overflow-hidden border ${
                actualIndex === index
                  ? "border-primary ring-1 ring-primary/30"
                  : "border-white/10"
              } shadow-sm transition-transform hover:scale-105 aspect-video`}
            >
              <Image
                src={thumb}
                alt={`thumb-${idx}`}
                fill
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
