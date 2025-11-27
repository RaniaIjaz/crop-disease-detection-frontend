// import Image from "next/image";

// export default function Works() {
//   return (
//     <>
//       <section className="py-16 px-10  overflow-hidden">
//         <div className="mx-auto flex flex-col px-4">
//           <h2 className="text-[48px] font-semibold text-center text-[#2F5F48] mb-16 md:mb-6">
//             How It Works
//           </h2>

//           <div className="flex flex-col md:flex-row items-center  relative ">
//             <div className="md:w-1/2 px-0 lg:px-10 mb-8 md:mb-0 z-10 ">
//               <div className="flex items-start space-x-6 mb-4">
//                 <div className="bg-[#aec597] rounded-full p-2 w-[58px] h-[58px] ">
//                   <Image
//                     src="/assets/leaf.png"
//                     alt="happy face"
//                     width={80}
//                     height={80}
//                     className="w-full object-cover"
//                   />
//                 </div>
//                 <div className="flex flex-col  mt-4">
//                   <p className="text-[17px] text-black font-semibold">Step 1</p>
//                 </div>
//               </div>

//               <h3 className="text-[30px] text-black lg:pl-20 font-semibold mb-4">
//                 Upload Picture
//               </h3>
//               <p className="text-[#545454]  lg:pl-20 text-[16px] max-w-md mb-4">
//                Upload a clear photo of a wheat or cotton leaf (good lighting, close-up of
//   the affected area). High-quality images yield more accurate results. 
//   Make sure the leaf is not blurry or covered with dust, as this can reduce
//   accuracy. Try to capture the affected portion of the leaf from different
//   angles so the system can analyze the symptoms properly. Avoid taking photos
//   from too far away, since smaller spots or color changes might be missed.
//               </p>
//             </div>
//             <div className="md:w-1/2 sm:pl-8 lg:pl-[10vh] z-10">
//               <div className="overflow-hidden">
//                 <Image
//                   src="/assets/work1.png"
//                   alt="Job listings on desktop and mobile"
//                   width={400}
//                   height={100}
//                   className="object-contain"
//                 />
//               </div>
//             </div>
//                {/* <Image
//                 src="/assets/arow.svg"
//                 alt="arrow to step 2"
//                 width={9000}
//                 height={120}
//               /> */}
//             {/* <div className="hidden md:block absolute -bottom-126 left-[31.9%] transform -translate-x-1/2 z-0">
           
//               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" className="w-[800px] h-[1000px]">
//   <defs>
//     <marker id="arrowhead" markerWidth="100" markerHeight="90" refX="9" refY="3.5" orient="auto">
//       <polygon points="0 0, 10 3.5, 0 7" fill="#2F5F48" />
//     </marker>
//   </defs>
//   <path d="M50 10 V100 H300 V200"
//         fill="none"
//         stroke="#2F5F48"
//         strokeWidth="3"
//         strokeDasharray="8 6"
//         markerEnd="url(#arrowhead)" />
// </svg>

//             </div> */}
//           </div>

//           {/* Step 2 */}
//           <div className="flex flex-col  z-10 mb-10 lg:gap-4 md:flex-row-reverse items-center ">
//             <div className="md:w-1/2 mb-8 md:mb-0 md:pl-12">
//               <div className="flex items-start space-x-6 mb-4">
//                 <div className="bg-[#aec597] rounded-full p-2 w-[58px] h-[58px] ">
//                   <Image
//                     src="/assets/leaf.png"
//                     alt="happy face"
//                     width={50}
//                     height={50}
//                     className="w-full object-cover"
//                   />
//                 </div>
//                 <div className="flex flex-col  mt-4">
//                   <p className="text-[17px] text-black font-semibold">Step 2</p>
//                 </div>
//                 <div></div>
//               </div>

//               <h3 className="text-[30px] lg:pl-20 text-black font-semibold mb-4">
//                 AI-Powered Disease Detection
//               </h3>
//               <p className="text-[#545454] lg:pl-20 text-[16px] max-w-md sm:max-w-[500px] mb-4">
//                                 Our model analyzes the uploaded image and identifies the disease by
//                 comparing it with thousands of trained samples. You will instantly
//                 receive the disease name along with a short description. <br />
//                 The AI system uses cutting-edge image recognition to highlight
//                 patterns such as leaf discoloration, fungal spots, or texture
//                 variations. By processing multiple features at once, it ensures high
//                 accuracy even for early-stage infections. This helps farmers detect
//                 problems before they spread widely across the field.
//               </p>
//             </div>

//             <div className="md:w-1/2">
//               <div className="overflow-hidden">
//                 <Image
//                   src="/assets/work2.png"
//                   alt="Job listings on desktop and mobile"
//                   width={450}
//                   height={450}
//                   className="object-contain"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-col  lg:gap-4 md:flex-row items-center relative">
         

//             <div className="md:w-1/2 px-0 lg:px-10  mb-8 md:mb-0 z-10">
//               <div className="flex items-start space-x-6 mb-4">
//                 <div className="bg-[#aec597] rounded-full p-2 w-[58px] h-[58px] ">
//                   <Image
//                     src="/assets/leaf.png"
//                     alt="happy face"
//                     width={50}
//                     height={50}
//                     className="w-full object-cover"
//                   />
//                 </div>
//                 <div className="flex flex-col mt-4">
//                   <p className="text-[17px] text-black font-semibold">Step 3</p>
//                 </div>
//               </div>

//               <h3 className="text-[30px] lg:pl-20 text-black lg:w-auto font-semibold mb-4">
//                 Personalized treatment recommendations
//               </h3>
//               <p className="text-[#545454] lg:pl-20 text-[16px] max-w-md sm:max-w-[420px] mb-4">
//                   Receive actionable treatment and prevention suggestions, including both
//   chemical and organic solutions. You’ll also get practical tips on cultural
//   practices and preventive steps to protect your crops and improve long-term
//   harvest health
//               </p>
//             </div>
//             <div className="md:w-1/2 sm:pl-8 lg:pl-[10vh] z-10">
//               <div className="w-full overflow-hidden">
//                 <Image
//                   src="/assets/work3.png"
//                   alt="Job listings on desktop and mobile"
//                   width={500}
//                   height={450}
//                   className="object-contain"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }





"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Works() {
  return (
    <section className="py-16 px-10 overflow-hidden">
      <div className="mx-auto flex flex-col px-4">
        <motion.h2
          className="text-[48px] font-semibold text-center text-[#3d9970] mb-16 md:mb-6"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          How It Works
        </motion.h2>

        {/* Step 1 */}
        <motion.div
          className="flex flex-col md:flex-row items-center relative"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <motion.div
            className="md:w-1/2 px-0 lg:px-10 mb-8 md:mb-0 z-10"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="flex items-start space-x-6 mb-4">
              <div className="bg-[#aec597] rounded-full p-2 w-[58px] h-[58px]">
                <Image
                  src="/assets/leaf.png"
                  alt="leaf"
                  width={80}
                  height={80}
                  className="w-full object-cover"
                />
              </div>
              <div className="flex flex-col mt-4">
                <p className="text-[17px] text-black font-semibold">Step 1</p>
              </div>
            </div>

            <h3 className="text-[30px] text-black lg:pl-20 font-semibold mb-4">
              Upload Picture
            </h3>
            <p className="text-[#545454] lg:pl-20 text-[16px] max-w-md mb-4">
              Upload a clear photo of a wheat or cotton leaf (good lighting, close-up of
              the affected area). High-quality images yield more accurate results.
              Avoid blurry shots and try capturing different angles.
            </p>
          </motion.div>

          <motion.div
            className="md:w-1/2 sm:pl-8 lg:pl-[10vh] z-10"
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            whileHover={{ scale: 1.05, rotate: 1 }}
            transition={{ type: "spring", stiffness: 180 }}
          >
            <Image
              src="/assets/work1.png"
              alt="Work step 1"
              width={400}
              height={100}
              className="object-contain"
            />
          </motion.div>
        </motion.div>

        {/* Step 2 */}
        <motion.div
          className="flex flex-col z-10 mb-10 lg:gap-4 md:flex-row-reverse items-center"
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <motion.div
            className="md:w-1/2 mb-8 md:mb-0 md:pl-12"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="flex items-start space-x-6 mb-4">
              <div className="bg-[#aec597] rounded-full p-2 w-[58px] h-[58px]">
                <Image
                  src="/assets/leaf.png"
                  alt="leaf"
                  width={50}
                  height={50}
                  className="w-full object-cover"
                />
              </div>
              <div className="flex flex-col mt-4">
                <p className="text-[17px] text-black font-semibold">Step 2</p>
              </div>
            </div>

            <h3 className="text-[30px] lg:pl-20 text-black font-semibold mb-4">
              AI-Powered Disease Detection
            </h3>
            <p className="text-[#545454] lg:pl-20 text-[16px] max-w-md sm:max-w-[500px] mb-4">
              Our AI analyzes the uploaded image, compares it with trained samples,
              and instantly identifies the disease. It highlights patterns like
              discoloration, fungal spots, and texture variations with high accuracy.
            </p>
          </motion.div>

          <motion.div
            className="md:w-1/2"
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            whileHover={{ scale: 1.05, rotate: -1 }}
            transition={{ type: "spring", stiffness: 180 }}
          >
            <Image
              src="/assets/work2.png"
              alt="Work step 2"
              width={450}
              height={450}
              className="object-contain"
            />
          </motion.div>
        </motion.div>

        {/* Step 3 */}
        <motion.div
          className="flex flex-col lg:gap-4 md:flex-row items-center relative"
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <motion.div
            className="md:w-1/2 px-0 lg:px-10 mb-8 md:mb-0 z-10"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="flex items-start space-x-6 mb-4">
              <div className="bg-[#aec597] rounded-full p-2 w-[58px] h-[58px]">
                <Image
                  src="/assets/leaf.png"
                  alt="leaf"
                  width={50}
                  height={50}
                  className="w-full object-cover"
                />
              </div>
              <div className="flex flex-col mt-4">
                <p className="text-[17px] text-black font-semibold">Step 3</p>
              </div>
            </div>

            <h3 className="text-[30px] lg:pl-20 text-black font-semibold mb-4">
              Personalized Recommendations
            </h3>
            <p className="text-[#545454] lg:pl-20 text-[16px] max-w-md sm:max-w-[420px] mb-4">
              Receive actionable treatment and prevention tips including chemical,
              organic, and cultural practices to protect your crops and boost long-term
              harvest health.
            </p>
          </motion.div>

          <motion.div
            className="md:w-1/2 sm:pl-8 lg:pl-[10vh] z-10"
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            whileHover={{ scale: 1.05, rotate: 1 }}
            transition={{ type: "spring", stiffness: 180 }}
          >
            <Image
              src="/assets/work3.png"
              alt="Work step 3"
              width={500}
              height={450}
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
