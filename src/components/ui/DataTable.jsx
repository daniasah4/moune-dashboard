import { useState } from 'react';

const DataTable = ({ columns, data, itemsPerPage = 5 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIndex, startIndex + itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-moune-bg/50 text-moune-brown text-sm">
            <tr>
              {columns.map((col, index) => (
                <th key={index} className="py-4 px-6 font-bold whitespace-nowrap">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {currentData.length > 0 ? (
              currentData.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-moune-bg/30 transition">
                  {columns.map((col, colIndex) => (
                    <td key={colIndex} className="py-4 px-6 text-gray-700 whitespace-nowrap">
                      {col.accessor(row)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="py-8 text-center text-gray-500">
                  لا توجد بيانات لعرضها
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-between items-center p-4 border-t border-gray-100 bg-gray-50/50">
          <button 
            onClick={handlePrevPage} 
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium text-moune-brown bg-white border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
          >
            السابق
          </button>
          <span className="text-sm text-gray-600 font-medium">
            صفحة {currentPage} من {totalPages}
          </span>
          <button 
            onClick={handleNextPage} 
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-sm font-medium text-moune-brown bg-white border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
          >
            التالي
          </button>
        </div>
      )}
    </div>
  );
};

export default DataTable;