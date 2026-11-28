import InputField from '../../../../components/ui/InputField';

const VoiceMessageForm = ({ onSubmit, onCancel, submitText }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <InputField 
        label="عنوان الرسالة الصوتية" 
        name="title" 
        placeholder="مثال: وصية أم أحمد لصندوق شتاء الشام" 
      />
      
      <InputField 
        label="مدة التسجيل (بالثواني)" 
        type="number" 
        name="durationSec" 
        placeholder="12" 
      />

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">الملف الصوتي</label>
        <input type="file" accept="audio/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-moune-beige/30 file:text-moune-brown hover:file:bg-moune-beige/50" />
      </div>

      <div className="pt-4 flex gap-3">
        <button type="button" onClick={onCancel} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition">إلغاء</button>
        <button type="submit" className="flex-1 bg-moune-green text-white py-2 rounded-lg hover:bg-green-800 transition">{submitText}</button>
      </div>
    </form>
  );
};

export default VoiceMessageForm;