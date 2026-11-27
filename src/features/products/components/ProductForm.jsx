import InputField from '../../../components/ui/InputField';

const ProductForm = ({ initialData, onSubmit, onCancel, submitText }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <InputField 
        label="اسم المنتج أو الوجبة" 
        name="name"
        placeholder="مثال: كبة مقلية، مربى سفرجل" 
        defaultValue={initialData?.name} 
      />
      
      <div className="grid grid-cols-2 gap-4">
        <InputField 
          label="السعر (ل.س)" 
          type="number"
          name="price"
          placeholder="0" 
          defaultValue={initialData?.price} 
        />
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">الجدات (صاحبة المنتج)</label>
          <select className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white">
            <option>أم أحمد</option>
            <option>أم محمد</option>
            <option>أم خالد</option>
          </select>
        </div>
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

export default ProductForm;