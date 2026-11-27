import InputField from '../../../components/ui/InputField';

const GrandmaForm = ({ initialData, onSubmit, onCancel, submitText }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <InputField 
        label="الاسم الكامل" 
        name="name"
        placeholder="مثال: أم أحمد" 
        defaultValue={initialData?.name} 
      />
      <InputField 
        label="البريد الإلكتروني" 
        type="email"
        name="email"
        placeholder="example@mail.com" 
        defaultValue={initialData?.email} 
      />
      <InputField 
        label="رقم الهاتف" 
        name="phone"
        placeholder="09xxxxxxxx" 
        defaultValue={initialData?.phone} 
      />
      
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

export default GrandmaForm;