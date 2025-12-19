import React, { useState } from "react";
import { ChevronDown, User, Building, Clock } from "lucide-react";

const FilterDropdown = ({ label, options, selectedValue, onChange, icon = "user" }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = () => {
    switch(icon) {
      case "user": return <User size={16} />;
      case "building": return <Building size={16} />;
      case "clock": return <Clock size={16} />;
      default: return <User size={16} />;
    }
  };

  return (
  <div className="relative">
  <button
    onClick={() => setIsOpen(!isOpen)}
    className={`flex items-center gap-2 px-2 text-black  transition-all duration-200 ${
      selectedValue
        ? "bg-blue-50 border-blue-200 text-blue-700"
        : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
    }`}
  >
    <div className="flex items-center gap-2">
      {getIcon()} {/* Sirf original icon rahe */}
      <span className="font-bold text-[17px] text-black">{label}</span> {/* Text md */}
      {selectedValue && (
        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full">
          ✓
        </span>
      )}
    </div>
    <ChevronDown 
      size={20}   /* Arrow icon thoda bada */
      className={`font-bold transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} 
    />
  </button>

  {isOpen && (
    <>
      <div 
        className="fixed inset-0 z-40" 
        onClick={() => setIsOpen(false)}
      />
      <div className="absolute z-50 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
        <div className="px-3 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
          Select {label}
        </div>
        <button
          onClick={() => {
            onChange("");
            setIsOpen(false);
          }}
          className={`w-full text-left px-3 py-2.5 text-sm hover:bg-gray-50 ${
            !selectedValue ? "text-blue-600 bg-blue-50" : "text-gray-700"
          }`}
        >
          All {label}s
        </button>
        <div className="border-t border-gray-100 my-1"></div>
        {options.map((option) => (
          <button
            key={option}
            onClick={() => {
              onChange(option);
              setIsOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 text-sm hover:bg-gray-50 ${
              selectedValue === option
                ? "text-blue-600 bg-blue-50 font-medium"
                : "text-gray-700"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </>
  )}
</div>

  );
};

export default FilterDropdown;