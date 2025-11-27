// "use client";
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Search, Calendar } from "lucide-react";

// const HistoryPage = () => {
//   // 🧩 Mock detection history data
//   const mockHistory = [
//     {
//       id: 1,
//       imageUrl: "/assets/wheat.png",
//       disease: "Wheat Leaf Rust",
//       description:
//         "Wheat Leaf Rust is a fungal disease caused by *Puccinia triticina*. It appears as orange pustules on leaves, reducing photosynthesis and yield.",
//       suggestion:
//         "Apply Mancozeb fungicide. Avoid excessive nitrogen fertilizer and ensure proper irrigation. Use virus-resistant cotton varieties and control whitefly population using Imidacloprid.", 
        
//       date: "2025-10-14",
//     },
//     {
//       id: 2,
//       imageUrl: "/assets/cotton.png",
//       disease: "Cotton Leaf Curl Virus",
//       description:
//         "A viral disease transmitted by whiteflies that causes upward curling of leaves and stunted growth in cotton.",
//       suggestion:
//         "Use virus-resistant cotton varieties and control whitefly population using Imidacloprid.",
//       date: "2025-10-15",
//     },
//     {
//       id: 3,
//       imageUrl: "/images/wheat2.jpg",
//       disease: "Wheat Septoria Leaf Blotch",
//       description:
//         "This disease causes irregular brown lesions with yellow edges on wheat leaves, reducing grain quality.",
//       suggestion:
//         "Use resistant varieties and apply Tebuconazole-based fungicide if needed.",
//       date: "2025-10-10",
//     },
//   ];

//   const [history, setHistory] = useState(mockHistory);
//   const [filtered, setFiltered] = useState(mockHistory);

//   // 🔍 Filters
//   const [search, setSearch] = useState("");
//   const [diseaseFilter, setDiseaseFilter] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // 🧮 Filter logic
//   useEffect(() => {
//     let results = history;

//     if (search.trim()) {
//       results = results.filter((item) =>
//         item.disease.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     if (diseaseFilter) {
//       results = results.filter((item) => item.disease === diseaseFilter);
//     }

//     if (startDate && endDate) {
//       results = results.filter(
//         (item) =>
//           new Date(item.date) >= new Date(startDate) &&
//           new Date(item.date) <= new Date(endDate)
//       );
//     }

//     setFiltered(results);
//   }, [search, diseaseFilter, startDate, endDate, history]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-16 px-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl font-bold text-gray-900 mb-3">
//             Detection History
//           </h1>
//           <p className="text-gray-600 text-lg">
//             View and filter your previously analyzed crop images
//           </p>
//         </motion.div>

//         {/* Filters Section */}
//         <div className="bg-white shadow-lg rounded-3xl p-6 mb-10 border border-gray-100">
//           <div className="grid md:grid-cols-4 gap-4">
//             {/* Search */}
//             <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-gray-50 shadow-sm">
//               <Search className="text-gray-500 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Search disease..."
//                 className="bg-transparent outline-none w-full text-gray-700"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//               />
//             </div>

//             {/* Disease Filter */}
//             <select
//               className="border rounded-xl px-3 py-2 bg-gray-50 text-gray-700 w-full shadow-sm"
//               value={diseaseFilter}
//               onChange={(e) => setDiseaseFilter(e.target.value)}
//             >
//               <option value="">All Diseases</option>
//               {[...new Set(history.map((h) => h.disease))].map((disease, i) => (
//                 <option key={i} value={disease}>
//                   {disease}
//                 </option>
//               ))}
//             </select>

//             {/* Date Filters */}
//             <input
//               type="date"
//               className="border rounded-xl px-3 py-2 bg-gray-50 text-gray-700 w-full shadow-sm"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//             />

//             <input
//               type="date"
//               className="border rounded-xl px-3 py-2 bg-gray-50 text-gray-700 w-full shadow-sm"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//             />
//           </div>
//         </div>

//         {/* Results Section */}
//         {filtered.length === 0 ? (
//           <p className="text-center text-gray-500 text-lg">
//             No results found.
//           </p>
//         ) : (
//           <div className="grid md:grid-cols-2 gap-6">
//             {filtered.map((item, index) => (
//               <motion.div
//                 key={item.id}
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 className="bg-white border-t-4 border-green-500 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row"
//               >
//                 <img
//                   src={item.imageUrl}
//                   alt={item.disease}
//                   className="w-full md:w-48 h-48 object-cover rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none"
//                 />
//                 <div className="p-6 flex flex-col justify-between">
//                   <div>
//                     <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full mb-2">
//                       {item.disease}
//                     </span>
//                     <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
//                       {item.description}
//                     </h2>
//                     <p className="text-green-700 text-sm font-medium mt-2">
//                       💧 Treatment:{" "}
//                       <span className="text-gray-700">{item.suggestion}</span>
//                     </p>
//                   </div>
//                   <div className="flex items-center gap-2 mt-4 text-gray-500 text-sm">
//                     <Calendar className="w-4 h-4" />
//                     {new Date(item.date).toLocaleDateString()}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default HistoryPage;



"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Calendar, Filter } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const HistoryPage = () => {
  const mockHistory = [
    {
      id: 1,
      imageUrl: "/assets/cotton.png",
      disease: "Wheat Leaf Rust",
      crop: "Wheat",
      description:
        "Wheat Leaf Rust is a fungal disease caused by Puccinia triticina.",
      suggestion:
        "Apply Mancozeb fungicide and ensure proper irrigation.",
      date: "2025-10-14",
    },
    {
      id: 2,
      imageUrl: "/assets/cotton1.png",
      disease: "Cotton Leaf Curl Virus",
      crop: "Cotton",
      description:
        "A viral disease transmitted by whiteflies causing leaf curling.",
      suggestion:
        "Use resistant varieties and control whitefly population.",
      date: "2025-10-15",
    },
    {
      id: 3,
      imageUrl: "/assets/wheat2.png",
      disease: "Wheat Septoria Leaf Blotch",
      crop: "Wheat",
      description:
        "Irregular brown lesions with yellow edges on wheat leaves.",
      suggestion:
        "Use resistant varieties and apply Tebuconazole-based fungicide.",
      date: "2025-10-10",
    },
      {
      id: 4,
      imageUrl: "/assets/cotton1.png",
      disease: "Cotton Leaf Curl Virus",
      crop: "Cotton",
      description:
        "A viral disease transmitted by whiteflies causing leaf curling.",
      suggestion:
        "Use resistant varieties and control whitefly population.",
      date: "2025-10-12",
    },
       {
      id: 4,
      imageUrl: "/assets/cotton1.png",
      disease: "Cotton Leaf Curl Virus",
      crop: "Cotton",
      description:
        "A viral disease transmitted by whiteflies causing leaf curling.",
      suggestion:
        "Use resistant varieties and control whitefly population.",
      date: "2025-10-12",
    },
  ];

  const [history, setHistory] = useState(mockHistory);
  const [filtered, setFiltered] = useState(mockHistory);
  const [search, setSearch] = useState("");
  const [diseaseFilter, setDiseaseFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Filter logic
  useEffect(() => {
    let results = history;

    if (search.trim()) {
      results = results.filter((item) =>
        item.disease.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (diseaseFilter) {
      results = results.filter((item) => item.disease === diseaseFilter);
    }

    if (startDate && endDate) {
      results = results.filter(
        (item) =>
          new Date(item.date) >= new Date(startDate) &&
          new Date(item.date) <= new Date(endDate)
      );
    }

    setFiltered(results);
  }, [search, diseaseFilter, startDate, endDate, history]);

  // Stats data
  const totalDetections = filtered.length;
  const mostCommonDisease =
    filtered.length > 0
      ? [...filtered]
          .sort(
            (a, b) =>
              filtered.filter((x) => x.disease === b.disease).length -
              filtered.filter((x) => x.disease === a.disease).length
          )[0].disease
      : "N/A";

  // Charts
  const diseaseFrequency = Object.values(
    filtered.reduce((acc, curr) => {
      acc[curr.disease] = acc[curr.disease] || { name: curr.disease, count: 0 };
      acc[curr.disease].count++;
      return acc;
    }, {})
  );

  const detectionsOverTime = filtered.map((item) => ({
    date: new Date(item.date).toLocaleDateString(),
    detections: 1,
  }));

  const cropDistribution = Object.values(
    filtered.reduce((acc, curr) => {
      acc[curr.crop] = acc[curr.crop] || { name: curr.crop, value: 0 };
      acc[curr.crop].value++;
      return acc;
    }, {})
  );

  const COLORS = ["#16a34a", "#22c55e", "#4ade80", "#86efac"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Detection History
          </h1>
          <p className="text-gray-600 text-lg">
            View and analyze your previous detections
          </p>
        </motion.div>

        {/* Filters */}
        <div className="bg-white shadow-lg rounded-3xl p-6 mb-10">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-gray-50">
              <Search className="text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search disease..."
                className="bg-transparent outline-none w-full text-gray-700"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="border rounded-xl px-3 py-2 bg-gray-50 text-gray-700 w-full"
              value={diseaseFilter}
              onChange={(e) => setDiseaseFilter(e.target.value)}
            >
              <option value="">All Diseases</option>
              {[...new Set(history.map((h) => h.disease))].map((disease, i) => (
                <option key={i} value={disease}>
                  {disease}
                </option>
              ))}
            </select>

            <input
              type="date"
              className="border rounded-xl px-3 py-2 bg-gray-50 text-gray-700 w-full"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <input
              type="date"
              className="border rounded-xl px-3 py-2 bg-gray-50 text-gray-700 w-full"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-sm text-gray-500 mb-1">Total Detections</h3>
            <p className="text-3xl font-bold text-green-600">
              {totalDetections}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-sm text-gray-500 mb-1">Most Common Disease</h3>
            <p className="text-xl font-semibold text-gray-800">
              {mostCommonDisease}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-sm text-gray-500 mb-1">Date Range</h3>
            <p className="text-gray-700">
              {startDate || "—"} → {endDate || "—"}
            </p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Disease Frequency Bar Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Disease Frequency
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={diseaseFrequency}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#16a34a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Detections Over Time Line Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Detections Over Time
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={detectionsOverTime}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="detections"
                  stroke="#16a34a"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Crop Type Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={cropDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#16a34a"
                dataKey="value"
                label
              >
                {cropDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Results Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl shadow-xl p-6 flex flex-col md:flex-row gap-6 hover:shadow-2xl transition-shadow"
            >
              <img
                src={item.imageUrl}
                alt={item.disease}
                className="w-full md:w-48 h-48 object-cover rounded-2xl"
              />
              <div>
                <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full mb-2">
                  {item.crop}
                </span>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.disease}
                </h2>
                <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                  {item.description}
                </p>
                <p className="text-green-700 font-medium">
                  💧 Treatment: {item.suggestion}
                </p>
                <div className="flex items-center gap-2 mt-3 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  {new Date(item.date).toLocaleDateString()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
