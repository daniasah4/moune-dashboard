import InputField from '../../../../components/ui/InputField';

const GrandmaProductForm = ({ onSubmit, onCancel, submitText }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <InputField label="اسم المنتج" name="name" placeholder="مثال: مربى سفرجل" />
      <InputField label="الوصف" name="description" placeholder="وصف قصير للمنتج" />
      
      <div className="grid grid-cols-2 gap-4">
        <InputField label="السعر (ل.س)" type="number" name="price" placeholder="12.50" />
        <InputField label="الكمية المتوفرة" type="number" name="stockQuantity" placeholder="50" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">الحجم</label>
          <select name="size" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green bg-white">
            <option value="SMALL">صغير</option>
            <option value="MEDIUM">وسط</option>
            <option value="LARGE">كبير</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">الموسم</label>
          <select name="season" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green bg-white">
            <option value="WINTER">شتاء</option>
            <option value="SPRING">ربيع</option>
            <option value="SUMMER">صيف</option>
            <option value="AUTUMN">خريف</option>
            <option value="EID">العيد</option>
            <option value="ALL_YEAR">طوال السنة</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">صورة المنتج</label>
        <input type="file" accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-moune-beige/30 file:text-moune-brown hover:file:bg-moune-beige/50" />
      </div>

      <div className="pt-4 flex gap-3">
        <button type="button" onClick={onCancel} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition">إلغاء</button>
        <button type="submit" className="flex-1 bg-moune-green text-white py-2 rounded-lg hover:bg-green-800 transition">{submitText}</button>
      </div>
    </form>
  );
};

export default GrandmaProductForm;