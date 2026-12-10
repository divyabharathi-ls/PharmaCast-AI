import React from 'react';
import { DrugData, DRUG_CATEGORIES } from '../types';
import { format } from 'date-fns';

interface DataTableProps {
  data: DrugData[];
  title: string;
}

const DataTable: React.FC<DataTableProps> = ({ data, title }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-[#B2B2B2]">No data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-[#EAEAEA] rounded-lg">
          <thead className="bg-[#EAEAEA]">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-800 border-b border-[#B2B2B2]">
                Date
              </th>
              {DRUG_CATEGORIES.map((category) => (
                <th
                  key={category.value}
                  className="px-4 py-3 text-left text-sm font-semibold text-gray-800 border-b border-[#B2B2B2]"
                >
                  {category.label}
                </th>
              ))}
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-800 border-b border-[#B2B2B2]">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => {
              const total = DRUG_CATEGORIES.reduce((sum, category) => sum + row[category.value], 0);
              
              return (
                <tr
                  key={index}
                  className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
                >
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-[#EAEAEA]">
                    {format(new Date(row.datum), 'MMM dd, yyyy')}
                  </td>
                  {DRUG_CATEGORIES.map((category) => (
                    <td
                      key={category.value}
                      className="px-4 py-3 text-sm text-gray-800 border-b border-[#EAEAEA]"
                    >
                      {row[category.value].toLocaleString()}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-sm font-semibold text-[#068FFF] border-b border-[#EAEAEA]">
                    {total.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;