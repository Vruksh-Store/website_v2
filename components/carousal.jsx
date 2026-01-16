// "use client";

// import { useEffect, useRef, useState } from "react";
// import { motion } from "framer-motion";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// import Image1 from "../images/DSC06056.jpg";
// import Image2 from "../images/DSC06068.jpg";
// import Image3 from "../images/DSC06063.jpg";
// import Image4 from "../images/DSC06068.jpg";
// import Image5 from "../images/SENSORY-WALK.jpg";

// const images = [Image1, Image2, Image3, Image4, Image5];
// const STACK_SIZE = 3;

// export default function HeroCarousel() {
//   const [index, setIndex] = useState(0);
//   const timerRef = useRef(null);

//   const next = () => setIndex((i) => (i + 1) % images.length);
//   const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

//   useEffect(() => {
//     timerRef.current = setInterval(next, 4000);
//     return () => timerRef.current && clearInterval(timerRef.current);
//   }, []);

//   return (
//     <div className="relative w-full max-w-[420px] mx-auto h-[420px]">
//       {/* Card Stack */}
//       {Array.from({ length: STACK_SIZE }).map((_, i) => {
//         const imageIndex = (index + i) % images.length;
//         const isTop = i === 0;

//         return (
//           <motion.div
//             key={imageIndex}
//             className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-white shadow-2xl"
//             animate={{
//               y: i * 18,
//               scale: 1 - i * 0.05,
//               zIndex: STACK_SIZE - i,
//               opacity: 1 - i * 0.15,
//             }}
//             transition={{ duration: 0.5, ease: "easeInOut" }}
//             style={{ pointerEvents: isTop ? "auto" : "none" }}
//           >
//             <Image
//               src={images[imageIndex]}
//               alt={`image-${imageIndex}`}
//               fill
//               className="object-cover"
//               priority={isTop}
//             />
//           </motion.div>
//         );
//       })}

//       {/* Navigation */}
//       <div className="absolute inset-0 flex items-center justify-between px-4 z-50">
//         <button
//           onClick={prev}
//           className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:scale-110 transition"
//         >
//           <ChevronLeft className="w-6 h-6 text-white" />
//         </button>
//         <button
//           onClick={next}
//           className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:scale-110 transition"
//         >
//           <ChevronRight className="w-6 h-6 text-white" />
//         </button>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Image1 from "../images/DSC06056.jpg";
import Image2 from "../images/DSC06068.jpg";
import Image3 from "../images/DSC06063.jpg";
import Image4 from "../images/DSC06068.jpg";
import Image5 from "../images/SENSORY-WALK.jpg";

const images = [Image1, Image2, Image3, Image4, Image5];
const STACK_SIZE = 3;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 4500);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div
      className="
        relative w-full mx-auto
        max-w-[420px] h-[380px]
        lg:max-w-[520px] lg:h-[460px]
        xl:max-w-[560px] xl:h-[480px]
      "
    >
      {/* Card Stack */}
      {Array.from({ length: STACK_SIZE }).map((_, i) => {
        const imageIndex = (index + i) % images.length;
        const isTop = i === 0;

        return (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-white shadow-2xl"
            animate={{
              y: i * 18,
              scale: 1 - i * 0.05,
            }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 18,
            }}
            style={{
              zIndex: STACK_SIZE - i,
              pointerEvents: isTop ? "auto" : "none",
            }}
          >
            <Image
              src={images[imageIndex]}
              alt={`carousel-image-${imageIndex}`}
              fill
              className="object-cover"
              priority={isTop}
            />
          </motion.div>
        );
      })}

      {/* Navigation */}
      <div className="absolute inset-0 flex items-center justify-between px-4 z-50">
        <button
          onClick={prev}
          className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:scale-110 transition"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={next}
          className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:scale-110 transition"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
}
