const OrderForm = ({ initialData, onSubmit, onCancel, submitText }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">حالة الطلب</label>
        <select 
          defaultValue={initialData?.status}
          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white"
        >
          <option value="قيد التجهيز">قيد التجهيز</option>
          <option value="قيد التوصيل">قيد التوصيل</option>
          <option value="مكتمل">مكتمل</option>
          <option value="ملغي">ملغي</option>
        </select>
      </div>

      <div className="pt-4 flex gap-3">
        <button type="button" onClick={onCancel} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition">
          إلغاء
        </button>
        <button type="submit" className="flex-1 bg-moune-green text-white py-2 rounded-lg hover:bg-green-800 transition">
          {submitText}
        </button>
      </div>
    </form>
  );
};

export default OrderForm;