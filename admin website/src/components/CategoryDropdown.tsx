import React from 'react';
import { ChevronDown } from 'lucide-react';

interface CategoryDropdownProps {
  value: string;
  onChange: (value: string) => void;
  categories: Array<{ value: string; label: string }>;
}

const CategoryDropdown: React.FC<CategoryDropdownProps> = ({ value, onChange, categories }) => {
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
        Drug Category
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#068FFF] focus:border-[#068FFF] transition-colors"
          style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
};

export default CategoryDropdown;