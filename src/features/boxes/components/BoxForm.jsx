import InputField from '../../../components/ui/InputField';

const BoxForm = ({ initialData, onSubmit, onCancel, submitText }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <InputField 
        label="اسم الصندوق" 
        name="name"
        placeholder="مثال: صندوق شتاء الشام، صندوق العيد" 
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
          <label className="block text-sm font-bold text-gray-700 mb-1">نوع الصندوق</label>
          <select className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white">
            <option>جاهز</option>
            <option>مخصص</option>
            <option>موسمي</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">الجدات (صاحبة الصندوق)</label>
        <select className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white">
          <option>أم أحمد</option>
          <option>أم محمد</option>
          <option>أم خالد</option>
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

export default BoxForm;