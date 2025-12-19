// import Sidebar from "./compoenets/Sidebar";
// import Navbar from "./compoenets/Navbar";
// import React, { useEffect, useState } from "react";
// import {
//   Search,
//   Plus,
//   ChevronLeft,
//   ChevronRight,
//   Settings,
//   Filter,
//   ArrowUpDown,
//   Save,
//   Download,
//   EllipsisVertical,
// } from "lucide-react";
// import FilterDropdown from "./compoenets/Dropdown";
// import axios from "axios";

// export default function Mainlayout() {
//   const [tables, setTables] = useState([]);
//   const [activeTab, setActiveTab] = useState(0);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [tabFilters, setTabFilters] = useState([]);
//   const [selectedRows, setSelectedRows] = useState([]);

//   const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
//   const userKey = `${loggedInUser.email || "guest"}`;
//   const token = loggedInUser.token;
//   useEffect(() => {
//   restoreTabsFromBackend()
//   }, []);

//   const restoreTabsFromBackend = async () => {
//   try {
//     const userId = loggedInUser?.user?.id;

//     // 1️⃣ Fetch all filters of this user from backend
//     const res = await axios.get(
//       `http://192.168.1.15:8001/api/my-filters`,
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     const filters = res.data.data || [];

//     // 2️⃣ Get unique tab IDs
//     const uniqueTabIds = [...new Set(filters.map((f) => f.tab_id))];

//     // 3️⃣ Prepare tabs array
//     const generatedTabs = uniqueTabIds.map((tabId) => ({
//       id: tabId,
//       name: `Tab ${tabId + 1}`,
//     }));

//     // 4️⃣ Set tabFilters state in proper format
//     const filtersByTab = {};
//     filters.forEach((f) => {
//       if (!filtersByTab[f.tab_id]) filtersByTab[f.tab_id] = {
//         owners: [],
//         companies: [],
//         times: []
//       };

//       if (f.filter_type === "owner") filtersByTab[f.tab_id].owners.push(f.filter_name);
//       if (f.filter_type === "company") filtersByTab[f.tab_id].companies.push(f.filter_name);
//       if (f.filter_type === "time") filtersByTab[f.tab_id].times.push(f.filter_name);
//     });

//     setTabFilters(filtersByTab);

//     // 5️⃣ Load contacts data for each tab
//     const tablesData = [];
//     for (let i = 0; i < uniqueTabIds.length; i++) {
//       const tabId = uniqueTabIds[i];
//       const resContacts = await axios.get(
//         "http://192.168.1.15:8001/api/contacts-data",
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       tablesData[tabId] = resContacts.data.map(item => ({
//         ...item,
//         id: Date.now() + Math.random()
//       }));
//     }

//     // 6️⃣ Set tables state
//     setTables(tablesData);

//     // 7️⃣ Auto-select first tab
//     if (generatedTabs.length > 0) setActiveTab(uniqueTabIds[0]);

//   } catch (error) {
//     console.error("Error restoring tabs:", error);
//   }
// };

//   const loadTabData = async (tabIndex) => {
//     setLoading(true);
//     try {
//       const res = await fetch("http://192.168.1.15:8001/api/contacts-data", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       });

//       const contacts = await res.json();
//       const data = contacts.map((item) => ({
//         ...item,
//         id: Date.now() + Math.random(),
//       }));

//       setTables((prev) => {
//         const n = [...prev];
//         n[tabIndex] = data;
//         return n;
//       });
//       setSelectedRows((prev) => {
//         const n = [...prev];
//         n[tabIndex] = [];
//         return n;
//       });
//       setTabFilters((prev) => {
//         const n = [...prev];
//         n[tabIndex] = { owners: [], companies: [], times: [] };
//         return n;
//       });

//       // ✅ Fetch filters from backend after loading data
//       await fetchFilters(tabIndex);
//     } catch (error) {
//       console.error("Failed to load tab data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addNewTable = () => {
//     const newTabIndex = tables.length;
//     loadTabData(newTabIndex);
//     setActiveTab(newTabIndex);
//   };

//   const toggleRowSelection = (tableIndex, rowIndex) => {
//     setSelectedRows((prev) => {
//       const arr = prev[tableIndex] || [];
//       const updated = arr.includes(rowIndex)
//         ? arr.filter((i) => i !== rowIndex)
//         : [...arr, rowIndex];
//       const n = [...prev];
//       n[tableIndex] = updated;
//       return n;
//     });
//   };

//   const toggleSelectAll = (tableIndex) => {
//     const tableData = filteredData(tableIndex);
//     const selected = selectedRows[tableIndex] || [];
//     const all = tableData.map((_, i) => i);
//     const n = [...selectedRows];
//     n[tableIndex] = selected.length === tableData.length ? [] : all;
//     setSelectedRows(n);
//   };

//   const updateFilter = (tabIndex, type, value) => {
//     const n = [...tabFilters];
//     n[tabIndex] = n[tabIndex] || { owners: [], companies: [], times: [] };
//     n[tabIndex][type] = value ? [value] : [];
//     setTabFilters(n);
//   };

//   const filteredData = (tabIndex) => {
//     const filters = tabFilters[tabIndex] || {
//       owners: [],
//       companies: [],
//       times: [],
//     };
//     return (tables[tabIndex] || []).filter((item) => {
//       const s =
//         search === "" ||
//         item.name?.toLowerCase().includes(search.toLowerCase()) ||
//         item.email?.toLowerCase().includes(search.toLowerCase());
//       const o =
//         filters.owners.length === 0 ||
//         filters.owners.includes(item.contact_owner);
//       const c =
//         filters.companies.length === 0 ||
//         filters.companies.includes(item.primary_company);
//       const t =
//         filters.times.length === 0 ||
//         filters.times.includes(item.last_activity);
//       return s && o && c && t;
//     });
//   };

//   const saveData = async () => {
//     if (!tables[activeTab]) return;

//     try {
//       const filters = tabFilters[activeTab] || {
//         owners: [],
//         companies: [],
//         times: [],
//       };

//       const payload = {
//         filter_type: [],
//         filter_name: [],
//         user_id: loggedInUser.user.id, // ✔ correct user
//         tab_id: [activeTab], // ✔ save filters per tab
//       };

//       // convert filters into backend format
//       Object.entries(filters).forEach(([key, arr]) => {
//         arr.forEach((value) => {
//           payload.filter_type.push(key.slice(0, -1)); // owners → owner
//           payload.filter_name.push(value);
//         });
//       });

//       await axios.post("http://192.168.1.15:8001/api/store-filters", payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//     } catch (error) {
//       console.error("Failed to save filters:", error);
//     }
//   };

//   const fetchFilters = async (tabIndex) => {
//     try {
//       const res = await axios.get("http://192.168.1.15:8001/api/my-filters", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const backendFilters = res.data;

//       const n = [...tabFilters];
//       n[tabIndex] = { owners: [], companies: [], times: [] };

//       backendFilters
//         .filter((f) => f.tab_id === tabIndex) // Correct filtering
//         .forEach((f) => {
//           if (f.filter_type === "owner") n[tabIndex].owners.push(f.filter_name);
//           if (f.filter_type === "company")
//             n[tabIndex].companies.push(f.filter_name);
//           if (f.filter_type === "time") n[tabIndex].times.push(f.filter_name);
//         });

//       setTabFilters(n);
//     } catch (error) {
//       console.error("Failed to fetch filters:", error);
//     }
//   };

//   const removeTab = (index) => {
//     if (tables.length === 1) {
//       alert("You cannot delete the last remaining tab.");
//       return;
//     }
//     const newTables = tables.filter((_, i) => i !== index);
//     const newFilters = tabFilters.filter((_, i) => i !== index);
//     const newSelected = selectedRows.filter((_, i) => i !== index);
//     setTables(newTables);
//     setTabFilters(newFilters);
//     setSelectedRows(newSelected);
//     if (activeTab === index) setActiveTab(Math.max(0, index - 1));
//     else if (activeTab > index) setActiveTab(activeTab - 1);
//     localStorage.removeItem(`tabData-${userKey}-${index}`);
//   };

//   // ... rest of your JSX remains exactly the same
//   return (
// <div className="w-full min-h-screen">
//   <div className="fixed top-0 w-full bg-white shadow z-50">
//     <Navbar />
//   </div>
//   <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-16 bg-white shadow z-50">
//     <Sidebar />
//   </div>
//   <div className="ml-20 mt-20 p-5">
//     {/* Tabs */}
//     <div className="flex items-center justify-between mb-4">
//       <div className="flex gap-3">
//         {" "}
//         {/* Tabs ke beech thoda zyada gap */}
//         {tables.map((_, i) => (
//           <div
//             key={i}
//             className={`
//           flex items-center gap-10  /* Text aur close button ka proper spacing */
//           py-2 px-4 rounded-lg border border-gray-200
//           cursor-pointer
//           transition-all duration-200 ease-in-out
//           ${
//             i === activeTab
//               ? "bg-gray-100 text-black shadow-sm" /* Active tab slightly gray */
//               : "bg-white hover:bg-gray-50 text-gray-800" /* Light hover effect */
//           }
//         `}
//             onClick={() => setActiveTab(i)}
//           >
//             <span className="font-medium ">Tab {i + 1}</span>

//             {/* Close Icon */}
//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 removeTab(i);
//               }}
//               className="text-gray-400 hover:text-gray-700 transition "
//             >
//               ✕
//             </button>
//           </div>
//         ))}
//         {/* Add New Tab Button */}
//         <button
//           onClick={addNewTable}
//           className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition duration-200"
//         >
//           <Plus size={16} />
//         </button>
//       </div>

//       <button
//         onClick={saveData}
//         className="px-4 py-2 bg-black text-white rounded-lg shadow transition"
//       >
//         Save
//       </button>
//     </div>

//     {/* Search */}
//     <div className="flex justify-between items-center mb-6 p-1">
//       <div className="flex items-center">
//         <div className="flex items-center gap-2 border border-gray-400 rounded-xl px-2 py-2 shadow-sm bg-white w-160">
//           <Search size={18} className="text-gray-500" />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search..."
//             className="outline-none w-full text-gray-800 placeholder-gray-500 text-sm bg-transparent"
//           />
//         </div>
//       </div>
//       <span className="hidden md:block border-l h-9 text-gray-200" />

//       {/* Buttons Section - Made more compact like in the image */}
//       <div className="flex items-center gap-2">
//         {/* Left group - Made buttons more compact */}
//         <div className="flex items-center gap-1 border-r border-gray-200 pr-2">
//           <button className="flex items-center gap-1 text-gray-700 text-[13px] font-medium hover:text-gray-900 px-4 py-1 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
//             <Settings size={15} />
//             Edit columns
//           </button>

//           <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
//             <Plus size={15} />
//             Add column
//           </button>
//         </div>

//         {/* Middle buttons - Made more compact */}
//         <div className="flex items-center gap-1">
//           <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
//             <Filter size={15} />
//             Filters
//           </button>

//           <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
//             <ArrowUpDown size={15} />
//             Sort
//           </button>

//           <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
//             <Save size={15} />
//             Save View
//           </button>
//         </div>

//         {/* Right group - Made more compact */}
//         <div className="flex items-center gap-1 border-l border-gray-200 pl-2">
//           <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded  bg-white hover:bg-gray-50 shadow-sm">
//             <Download size={15} />
//             Export
//           </button>

//           <div className="flex border border-gray-300 rounded-lg overflow-hidden h-9">
//             <button className="text-gray-600 hover:text-gray-800 p-1.5 bg-white hover:bg-gray-50 border-r border-gray-300 flex items-center justify-center">
//               <ChevronLeft size={15} />
//             </button>
//             <button className="text-gray-600 hover:text-gray-800 p-1.5 bg-white hover:bg-gray-50 flex items-center justify-center">
//               <ChevronRight size={15} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>

//     {/* Filters */}
//     {tables[activeTab] && (
//       <div className="flex gap-4 mb-4 ">
//         <FilterDropdown
//           label="Owner"
//           options={[
//             ...new Set(tables[activeTab].map((i) => i.contact_owner)),
//           ]}
//           selectedValue={tabFilters[activeTab]?.owners[0] || ""}
//           onChange={(v) => updateFilter(activeTab, "owners", v)}
//         />

//         <FilterDropdown
//           label="Company"
//           options={[
//             ...new Set(tables[activeTab].map((i) => i.primary_company)),
//           ]}
//           selectedValue={tabFilters[activeTab]?.companies[0] || ""}
//           onChange={(v) => updateFilter(activeTab, "companies", v)}
//         />

//         <FilterDropdown
//           label="Activity Time"
//           options={[
//             ...new Set(tables[activeTab].map((i) => i.last_activity)),
//           ]}
//           selectedValue={tabFilters[activeTab]?.times[0] || ""}
//           onChange={(v) => updateFilter(activeTab, "times", v)}
//         />
//       </div>
//     )}

//     {/* Table */}
//     <div className="overflow-x-auto border-gray-900">
//       <table className="min-w-[1800px] w-full border rounded-xl overflow-hidden">
//         <thead>
//           <tr className="bg-[#f7f2f7] text-sm">
//             <th className="p-3 border border-gray-300 transition-colors duration-200 sticky left-0 bg-[#f7f2f7] z-10">
//               <div className="flex items-center justify-center">
//                 <input
//                   type="checkbox"
//                   className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
//                   checked={
//                     selectedRows[activeTab]?.length ===
//                       filteredData(activeTab).length &&
//                     filteredData(activeTab).length > 0
//                   }
//                   onChange={() => toggleSelectAll(activeTab)}
//                 />
//               </div>
//             </th>

//             {filteredData(activeTab).length > 0 &&
//               Object.keys(filteredData(activeTab)[0])
//                 .filter((k) => k !== "id")
//                 .map((k, index) => (
//                   <th
//                     key={k}
//                     className={`
//                   p-3 font-medium capitalize text-left
//                   border border-gray-300
//                   transition-colors duration-200
//                   group relative

//                   ${
//                     k === "name"
//                       ? "bg-[#e8dbec]" // Sirf header name active
//                       : "bg-[#f7f2f7] hover:bg-[#e1d8e1]"
//                   }
//                 `}
//                   >
//                     <div className="flex items-center w-full gap-30">
//                       <span className="truncate">
//                         {k.replace(/_/g, " ")}
//                       </span>

//                       <button
//                         className="transition-opacity duration-200 p-1 rounded ml-2 flex-shrink-0"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleColumnMenu(k, index);
//                         }}
//                       >
//                         <svg
//                           className="w-3 h-5 text-gray-400"
//                           fill="currentColor"
//                           viewBox="0 0 16 16"
//                         >
//                           <EllipsisVertical />
//                         </svg>
//                       </button>
//                     </div>
//                   </th>
//                 ))}
//           </tr>
//         </thead>

//         <tbody>
//           {filteredData(activeTab).map((row, rIndex) => (
//             <tr
//               key={rIndex}
//               className=" hover:bg-gray-200 transition-colors"
//             >
//               <td className="p-3  ">
//                 <input
//                   type="checkbox"
//                   className="cursor-pointer"
//                   checked={selectedRows[activeTab]?.includes(rIndex)}
//                   onChange={() => toggleRowSelection(activeTab, rIndex)}
//                 />
//               </td>

//               {Object.entries(row)
//                 .filter(([k]) => k !== "id")
//                 .map(([k, val], cIndex, array) => (
//                   <td
//                     key={k}
//                     className={`
//                   p-3 group relative

//                   ${cIndex < array.length - 1 ? " " : ""}
//                 `}
//                   >
//                     <div className="absolute inset-0 border-2 border-transparent group-hover:border-gray-300 pointer-events-none"></div>

//                     <input
//                       value={val}
//                       className="w-full px-3 border-gray-300
//                     focus:ring-2 focus:bg-gray-200
//                     outline-none transition-colors duration-150
//                     relative z-10 bg-transparent"
//                       onChange={(e) => {
//                         const newTables = [...tables];
//                         newTables[activeTab][rIndex][k] = e.target.value;
//                         setTables(newTables);
//                       }}
//                     />
//                   </td>
//                 ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   </div>
// </div>
//   );
// }

import Sidebar from "./compoenets/Sidebar";
import Navbar from "./compoenets/Navbar";
import React, { useEffect, useState } from "react";
import {
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  Settings,
  Filter,
  ArrowUpDown,
  Save,
  Download,
  EllipsisVertical,
} from "lucide-react";
import FilterDropdown from "./compoenets/Dropdown";
import axios from "axios";

export default function Mainlayout() {
  const [tables, setTables] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [tabFilters, setTabFilters] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
  const userKey = `${loggedInUser.email || "guest"}`;
  const token = loggedInUser.token;

  // Only run once on mount
  useEffect(() => {
    if (tables.length === 0) restoreTabsFromBackend();
  }, []);

  const restoreTabsFromBackend = async () => {
    try {
      const res = await axios.get(`http://192.168.1.47:8001/api/my-filters`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const filters = res.data.data || [];

      // Unique tab IDs
      const uniqueTabIds = [...new Set(filters.map((f) => f.tab_id))];

      // Prepare tabFilters in array format
      const tabFiltersArray = uniqueTabIds.map((tabId) => {
        const f = filters.filter((item) => item.tab_id === tabId);
        return {
          owners: f
            .filter((x) => x.filter_type === "owner")
            .map((x) => x.filter_name),
          companies: f
            .filter((x) => x.filter_type === "company")
            .map((x) => x.filter_name),
          times: f
            .filter((x) => x.filter_type === "time")
            .map((x) => x.filter_name),
        };
      });

      setTabFilters(tabFiltersArray);

      // Load contacts data for each tab
      const tablesData = [];
      for (let i = 0; i < uniqueTabIds.length; i++) {
        const resContacts = await axios.get(
          "http://192.168.1.47:8001/api/contacts-data",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        tablesData[i] = resContacts.data.map((item) => ({
          ...item,
          id: Date.now() + Math.random(),
        }));
      }

      setTables(tablesData);

      // Auto-select first tab
      if (uniqueTabIds.length > 0) setActiveTab(0);
    } catch (error) {
      console.error("Error restoring tabs:", error);
    }
  };

  const loadTabData = async (tabIndex) => {
    setLoading(true);
    try {
      const res = await axios.get(
        "http://192.168.1.47:8001/api/contacts-data",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = res.data.map((item) => ({
        ...item,
        id: Date.now() + Math.random(),
      }));

      setTables((prev) => {
        const n = [...prev];
        n[tabIndex] = data;
        return n;
      });

      setSelectedRows((prev) => {
        const n = [...prev];
        n[tabIndex] = [];
        return n;
      });

      setTabFilters((prev) => {
        const n = [...prev];
        n[tabIndex] = { owners: [], companies: [], times: [] };
        return n;
      });
    } catch (error) {
      console.error("Failed to load tab data:", error);
    } finally {
      setLoading(false);
    }
  };

  const addNewTable = async () => {
    const newTabIndex = tables.length;

    // 1️⃣ Load data
    await loadTabData(newTabIndex);

    // 2️⃣ Fetch filters from backend for this new tab
    try {
      const res = await axios.get("http://192.168.1.47:8001/api/my-filters", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const backendFilters = res.data.data || [];

      const newTabFilters = { owners: [], companies: [], times: [] };

      // Filter only for new tab (agar backend me tab_id assign ho to)
      backendFilters
        .filter((f) => f.tab_id === newTabIndex)
        .forEach((f) => {
          if (f.filter_type === "owner")
            newTabFilters.owners.push(f.filter_name);
          if (f.filter_type === "company")
            newTabFilters.companies.push(f.filter_name);
          if (f.filter_type === "time") newTabFilters.times.push(f.filter_name);
        });

      setTabFilters((prev) => {
        const n = [...prev];
        n[newTabIndex] = newTabFilters;
        return n;
      });
    } catch (error) {
      console.error("Failed to fetch filters for new tab:", error);

      // Fallback: empty filters
      setTabFilters((prev) => {
        const n = [...prev];
        n[newTabIndex] = { owners: [], companies: [], times: [] };
        return n;
      });
    }

    // 3️⃣ Activate the new tab
    setActiveTab(newTabIndex);
  };

  const toggleRowSelection = (tableIndex, rowIndex) => {
    setSelectedRows((prev) => {
      const arr = prev[tableIndex] || [];
      const updated = arr.includes(rowIndex)
        ? arr.filter((i) => i !== rowIndex)
        : [...arr, rowIndex];
      const n = [...prev];
      n[tableIndex] = updated;
      return n;
    });
  };

  const toggleSelectAll = (tableIndex) => {
    const tableData = filteredData(tableIndex);
    const selected = selectedRows[tableIndex] || [];
    const all = tableData.map((_, i) => i);
    const n = [...selectedRows];
    n[tableIndex] = selected.length === tableData.length ? [] : all;
    setSelectedRows(n);
  };

  const updateFilter = (tabIndex, type, value) => {
    const n = [...tabFilters];
    n[tabIndex] = n[tabIndex] || { owners: [], companies: [], times: [] };

    // Toggle value in the array
    const current = n[tabIndex][type];
    if (current.includes(value)) {
      n[tabIndex][type] = current.filter((v) => v !== value); // remove
    } else {
      n[tabIndex][type] = [...current, value]; // add
    }

    setTabFilters(n);
  };

  const filteredData = (tabIndex) => {
    const filters = tabFilters[tabIndex] || {
      owners: [],
      companies: [],
      times: [],
    };
    return (tables[tabIndex] || []).filter((item) => {
      const s =
        search === "" ||
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        item.email?.toLowerCase().includes(search.toLowerCase());
      const o =
        filters.owners.length === 0 ||
        filters.owners.includes(item.contact_owner);
      const c =
        filters.companies.length === 0 ||
        filters.companies.includes(item.primary_company);
      const t =
        filters.times.length === 0 ||
        filters.times.includes(item.last_activity);
      return s && o && c && t;
    });
  };

  const saveData = async () => {
    if (!tables[activeTab]) return;

    try {
      const filters = tabFilters[activeTab] || {
        owners: [],
        companies: [],
        times: [],
      };

      const payload = {
        filter_type: [],
        filter_name: [],
        user_id: loggedInUser.user.id,
        tab_id: activeTab,
      };

      Object.entries(filters).forEach(([key, arr]) => {
        arr.forEach((value) => {
          payload.filter_type.push(key.slice(0, -1)); // owners -> owner
          payload.filter_name.push(value);
        });
      });

      await axios.post("http://192.168.1.47:8001/api/store-filters", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      console.error("Failed to save filters:", error);
    }
  };

  const removeTab = async (index) => {
    if (tables.length === 1) {
      alert("You cannot delete the last remaining tab.");
      return;
    }
    const tabId = index; 

    try {
     
      await axios.delete(`http://192.168.1.47:8001/api/delete-tab/${tabId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const newTables = tables.filter((_, i) => i !== index);
      const newFilters = tabFilters.filter((_, i) => i !== index);
      const newSelected = selectedRows.filter((_, i) => i !== index);
      setTables(newTables);
      setTabFilters(newFilters);
      setSelectedRows(newSelected);

      if (activeTab === index) setActiveTab(Math.max(0, index - 1));
      else if (activeTab > index) setActiveTab(activeTab - 1);
    } catch (error) {
      console.error("Failed to delete tab from backend:", error);
      alert("Failed to delete tab. Please try again.");
    }
  };

  // JSX remains the same as your previous code
  return (
    <div className="w-full min-h-screen">
      <div className="fixed top-0 w-full bg-white shadow z-50">
        <Navbar />
      </div>
      <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-16 bg-white shadow z-50">
        <Sidebar />
      </div>
      <div className="ml-20 mt-20 p-5">
        {/* Tabs */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-3">
            {" "}
            {/* Tabs ke beech thoda zyada gap */}
            {tables.map((_, i) => (
              <div
                key={i}
                className={`
              flex items-center gap-10  /* Text aur close button ka proper spacing */
              py-2 px-4 rounded-lg border border-gray-200
              cursor-pointer 
              transition-all duration-200 ease-in-out
              ${
                i === activeTab
                  ? "bg-gray-100 text-black shadow-sm" /* Active tab slightly gray */
                  : "bg-white hover:bg-gray-50 text-gray-800" /* Light hover effect */
              }
            `}
                onClick={() => setActiveTab(i)}
              >
                <span className="font-medium ">Tab {i + 1}</span>

                {/* Close Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeTab(i);
                  }}
                  className="text-gray-400 hover:text-gray-700 transition "
                >
                  ✕
                </button>
              </div>
            ))}
            {/* Add New Tab Button */}
            <button
              onClick={addNewTable}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition duration-200"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            onClick={saveData}
            className="px-4 py-2 bg-black text-white rounded-lg shadow transition"
          >
            Save
          </button>
        </div>

        {/* Search */}
        <div className="flex justify-between items-center mb-6 p-1">
          <div className="flex items-center">
            <div className="flex items-center gap-2 border border-gray-400 rounded-xl px-2 py-2 shadow-sm bg-white w-160">
              <Search size={18} className="text-gray-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="outline-none w-full text-gray-800 placeholder-gray-500 text-sm bg-transparent"
              />
            </div>
          </div>
          <span className="hidden md:block border-l h-9 text-gray-200" />

          {/* Buttons Section - Made more compact like in the image */}
          <div className="flex items-center gap-2">
            {/* Left group - Made buttons more compact */}
            <div className="flex items-center gap-1 border-r border-gray-200 pr-2">
              <button className="flex items-center gap-1 text-gray-700 text-[13px] font-medium hover:text-gray-900 px-4 py-1 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
                <Settings size={15} />
                Edit columns
              </button>

              <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
                <Plus size={15} />
                Add column
              </button>
            </div>

            {/* Middle buttons - Made more compact */}
            <div className="flex items-center gap-1">
              <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
                <Filter size={15} />
                Filters
              </button>

              <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
                <ArrowUpDown size={15} />
                Sort
              </button>

              <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded bg-white hover:bg-gray-50 shadow-sm">
                <Save size={15} />
                Save View
              </button>
            </div>

            {/* Right group - Made more compact */}
            <div className="flex items-center gap-1 border-l border-gray-200 pl-2">
              <button className="flex items-center gap-1 text-gray-700 text-[13px]  font-medium hover:text-gray-900 px-4 py-1.5 border border-gray-300 rounded  bg-white hover:bg-gray-50 shadow-sm">
                <Download size={15} />
                Export
              </button>

              <div className="flex border border-gray-300 rounded-lg overflow-hidden h-9">
                <button className="text-gray-600 hover:text-gray-800 p-1.5 bg-white hover:bg-gray-50 border-r border-gray-300 flex items-center justify-center">
                  <ChevronLeft size={15} />
                </button>
                <button className="text-gray-600 hover:text-gray-800 p-1.5 bg-white hover:bg-gray-50 flex items-center justify-center">
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        {tables[activeTab] && (
          <div className="flex gap-4 mb-4 ">
            <FilterDropdown
              label="Owner"
              options={[
                ...new Set(tables[activeTab].map((i) => i.contact_owner)),
              ]}
              selectedValue={tabFilters[activeTab]?.owners[0] || ""}
              onChange={(v) => updateFilter(activeTab, "owners", v)}
            />

            <FilterDropdown
              label="Company"
              options={[
                ...new Set(tables[activeTab].map((i) => i.primary_company)),
              ]}
              selectedValue={tabFilters[activeTab]?.companies[0] || ""}
              onChange={(v) => updateFilter(activeTab, "companies", v)}
            />

            <FilterDropdown
              label="Activity Time"
              options={[
                ...new Set(tables[activeTab].map((i) => i.last_activity)),
              ]}
              selectedValue={tabFilters[activeTab]?.times[0] || ""}
              onChange={(v) => updateFilter(activeTab, "times", v)}
            />
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto border-gray-900">
          <table className="min-w-[1800px] w-full border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-[#f7f2f7] text-sm">
                <th className="p-3 border border-gray-300 transition-colors duration-200 sticky left-0 bg-[#f7f2f7] z-10">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                      checked={
                        selectedRows[activeTab]?.length ===
                          filteredData(activeTab).length &&
                        filteredData(activeTab).length > 0
                      }
                      onChange={() => toggleSelectAll(activeTab)}
                    />
                  </div>
                </th>

                {filteredData(activeTab).length > 0 &&
                  Object.keys(filteredData(activeTab)[0])
                    .filter((k) => k !== "id")
                    .map((k, index) => (
                      <th
                        key={k}
                        className={`
                      p-3 font-medium capitalize text-left
                      border border-gray-300
                      transition-colors duration-200
                      group relative

                      ${
                        k === "name"
                          ? "bg-[#e8dbec]" // Sirf header name active
                          : "bg-[#f7f2f7] hover:bg-[#e1d8e1]"
                      }
                    `}
                      >
                        <div className="flex items-center w-full gap-30">
                          <span className="truncate">
                            {k.replace(/_/g, " ")}
                          </span>

                          <button
                            className="transition-opacity duration-200 p-1 rounded ml-2 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleColumnMenu(k, index);
                            }}
                          >
                            <svg
                              className="w-3 h-5 text-gray-400"
                              fill="currentColor"
                              viewBox="0 0 16 16"
                            >
                              <EllipsisVertical />
                            </svg>
                          </button>
                        </div>
                      </th>
                    ))}
              </tr>
            </thead>

            <tbody>
              {filteredData(activeTab).map((row, rIndex) => (
                <tr
                  key={rIndex}
                  className=" hover:bg-gray-200 transition-colors"
                >
                  <td className="p-3  ">
                    <input
                      type="checkbox"
                      className="cursor-pointer"
                      checked={selectedRows[activeTab]?.includes(rIndex)}
                      onChange={() => toggleRowSelection(activeTab, rIndex)}
                    />
                  </td>

                  {Object.entries(row)
                    .filter(([k]) => k !== "id")
                    .map(([k, val], cIndex, array) => (
                      <td
                        key={k}
                        className={`
                      p-3 group relative

                      ${cIndex < array.length - 1 ? " " : ""}
                    `}
                      >
                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-gray-300 pointer-events-none"></div>

                        <input
                          value={val}
                          className="w-full px-3 border-gray-300
                        focus:ring-2 focus:bg-gray-200
                        outline-none transition-colors duration-150
                        relative z-10 bg-transparent"
                          onChange={(e) => {
                            const newTables = [...tables];
                            newTables[activeTab][rIndex][k] = e.target.value;
                            setTables(newTables);
                          }}
                        />
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
