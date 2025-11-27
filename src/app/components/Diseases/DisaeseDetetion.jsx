
// "use client";
// import React, { useState } from "react";
// import { UploadCloud } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const DetectionPage = () => {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const sampleResults = [
//     {
//       disease: "Wheat Leaf Rust",
//       description:
//         "Wheat Leaf Rust is a fungal disease caused by *Puccinia triticina*. It appears as orange pustules on leaves, reducing photosynthesis and yield.",
//       suggestion:
//         "Apply Mancozeb fungicide. Avoid excessive nitrogen fertilizer and ensure proper irrigation.",
//     },
//     {
//       disease: "Wheat Septoria Leaf Blotch",
//       description:
//         "This disease causes irregular brown lesions with yellow edges on wheat leaves, reducing grain quality.",
//       suggestion:
//         "Use resistant varieties and apply Tebuconazole-based fungicide if needed.",
//     },
//     {
//       disease: "Cotton Leaf Curl Virus",
//       description:
//         "A viral disease transmitted by whiteflies that causes upward curling of leaves and stunted growth in cotton.",
//       suggestion:
//         "Use virus-resistant cotton varieties and control whitefly population using Imidacloprid.",
//     },
//     {
//       disease: "Cotton Alternaria Leaf Spot",
//       description:
//         "Caused by *Alternaria macrospora*, it leads to small dark brown spots with concentric rings, affecting leaf health.",
//       suggestion:
//         "Apply a copper-based fungicide and avoid overhead irrigation.",
//     },
//   ];

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setSelectedImage(file);
//       setPreview(URL.createObjectURL(file));
//       setResult(null);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!selectedImage) {
//       alert("Please upload an image first!");
//       return;
//     }

//     setLoading(true);
//     setResult(null);

//     setTimeout(() => {
//       const randomResult =
//         sampleResults[Math.floor(Math.random() * sampleResults.length)];
//       setResult(randomResult);
//       setLoading(false);
//     }, 2500);
//   };

//   return (
//     <section className="relative flex flex-col items-center justify-center min-h-[100vh] bg-gradient-to-tr from-green-50 to-yellow-50 py-16 overflow-hidden">
//       {/* Decorative background */}
//       <img
//         src="/assets/cotton.png"
//         alt="Cotton"
//         className="absolute top-10 right-10 w-64 opacity-40 md:opacity-70 transform rotate-12 z-0"
//       />
//       <img
//         src="/assets/wheat.png"
//         alt="Wheat"
//         className="absolute bottom-10 left-10 w-64 opacity-40 md:opacity-70 transform -rotate-12 z-0"
//       />

//       {/* Upload Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="relative bg-white shadow-xl rounded-3xl p-10 w-[85%] md:w-[60%] text-center border border-gray-200 z-10"
//       >
//         <h1 className="text-3xl md:text-4xl font-extrabold text-green-800 mb-4">
//           🌿 AI Crop Disease Detection
//         </h1>
//         <p className="text-gray-600 mb-6 text-base md:text-lg">
//           Upload a leaf image of your{" "}
//           <span className="font-semibold text-green-700">Wheat</span> or{" "}
//           <span className="font-semibold text-green-700">Cotton</span> crop to
//           identify diseases and get intelligent treatment recommendations.
//         </p>

//         <label
//           htmlFor="imageUpload"
//           className="cursor-pointer border-2 border-dashed border-green-300 rounded-2xl h-64 flex flex-col items-center justify-center hover:bg-green-50 transition"
//         >
//           {preview ? (
//             <img
//               src={preview}
//               alt="Preview"
//               className="rounded-xl h-64 w-full object-cover"
//             />
//           ) : (
//             <>
//               <UploadCloud className="w-12 h-12 text-green-500 mb-3" />
//               <p className="text-gray-700 font-semibold text-lg">
//                 Upload Crop Leaf Image
//               </p>
//               <p className="text-sm text-gray-500 mt-1">
//                 (Supports Wheat or Cotton)
//               </p>
//             </>
//           )}
//         </label>

//         <input
//           type="file"
//           id="imageUpload"
//           accept="image/*"
//           className="hidden"
//           onChange={handleImageChange}
//         />

//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition disabled:opacity-50"
//         >
//           {loading ? "Analyzing..." : "Detect Disease"}
//         </button>

//         {loading && (
//           <div className="mt-6 flex flex-col items-center">
//             <div className="w-10 h-10 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div>
//             <p className="mt-3 text-gray-600 font-medium">
//               Detecting disease in your crop...
//             </p>
//           </div>
//         )}
//       </motion.div>

//       {/* Result Section */}
//       <AnimatePresence>
//         {result && !loading && (
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.7 }}
//             className="mt-10 grid md:grid-cols-3 gap-6 w-[85%] md:w-[80%] z-10"
//           >
//             {/* Disease Card */}
//             <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-green-500 hover:shadow-2xl transition">
//               <h2 className="text-2xl font-bold text-green-700 mb-2">
//                 {result.disease}
//               </h2>
//               <p className="text-gray-500 font-medium">Detected Disease</p>
//             </div>

//             {/* Description Card */}
//             <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-yellow-500 hover:shadow-2xl transition">
//               <h3 className="text-xl font-semibold text-yellow-700 mb-2">
//                 Description
//               </h3>
//               <p className="text-gray-700 text-sm leading-relaxed">
//                 {result.description}
//               </p>
//             </div>

//             {/* Treatment Card */}
//             <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-green-600 hover:shadow-2xl transition">
//               <h3 className="text-xl font-semibold text-green-700 mb-2">
//                 Suggested Treatment
//               </h3>
//               <p className="text-gray-700 text-sm leading-relaxed">
//                 {result.suggestion}
//               </p>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default DetectionPage;



"use client";
import React, { useState } from "react";
import { UploadCloud, Leaf, Droplets, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DetectionPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const sampleResults = [
    {
      disease: "Wheat Leaf Rust",
      description:
        "Wheat Leaf Rust is a fungal disease caused by *Puccinia triticina*. It appears as orange pustules on leaves, reducing photosynthesis and yield.",
      suggestion:
        "Apply Mancozeb fungicide. Avoid excessive nitrogen fertilizer and ensure proper irrigation.",
    },
    {
      disease: "Wheat Septoria Leaf Blotch",
      description:
        "This disease causes irregular brown lesions with yellow edges on wheat leaves, reducing grain quality.",
      suggestion:
        "Use resistant varieties and apply Tebuconazole-based fungicide if needed.",
    },
    {
      disease: "Cotton Leaf Curl Virus",
      description:
        "A viral disease transmitted by whiteflies that causes upward curling of leaves and stunted growth in cotton.",
      suggestion:
        "Use virus-resistant cotton varieties and control whitefly population using Imidacloprid.",
    },
    {
      disease: "Cotton Alternaria Leaf Spot",
      description:
        "Caused by *Alternaria macrospora*, it leads to small dark brown spots with concentric rings, affecting leaf health.",
      suggestion:
        "Apply a copper-based fungicide and avoid overhead irrigation.",
    },
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleSubmit = async () => {
    if (!selectedImage) {
      alert("Please upload an image first!");
      return;
    }

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const randomResult =
        sampleResults[Math.floor(Math.random() * sampleResults.length)];
      setResult(randomResult);
      setLoading(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Disease Detection
          </h1>
          <p className="text-gray-600 text-lg">
            Upload a crop leaf image for instant analysis
          </p>
        </motion.div>

        {/* Upload Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8"
        >
          <label
            htmlFor="imageUpload"
            className={`block cursor-pointer border-2 border-dashed rounded-2xl transition-all ${
              preview
                ? "border-green-500"
                : "border-gray-300 hover:border-green-400"
            }`}
          >
            {preview ? (
              <div className="relative w-full h-96">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20">
                <UploadCloud className="w-16 h-16 text-green-500 mb-4" />
                <p className="text-xl font-semibold text-gray-700 mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm text-gray-500">
                  Supports JPG, PNG (Max 10MB)
                </p>
              </div>
            )}
          </label>

          <input
            type="file"
            id="imageUpload"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />

          <button
            onClick={handleSubmit}
            disabled={loading || !selectedImage}
            className="w-full mt-8 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
          >
            {loading ? "Analyzing..." : "Detect Disease"}
          </button>

          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 flex flex-col items-center"
            >
              <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
              <p className="mt-4 text-gray-600 font-medium">
                Analyzing your crop...
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {result && !loading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              {/* Disease Name */}
              <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-7 h-7 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">Detected Disease</p>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {result.disease}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Description */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Leaf className="w-6 h-6 text-blue-600" />
                    <h3 className="text-xl font-bold text-gray-900">
                      Description
                    </h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {result.description}
                  </p>
                </div>

                {/* Treatment */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Droplets className="w-6 h-6 text-green-600" />
                    <h3 className="text-xl font-bold text-gray-900">
                      Treatment
                    </h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {result.suggestion}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DetectionPage;