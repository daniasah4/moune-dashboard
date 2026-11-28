const InputField = ({ label, type = "text", name, value, onChange, placeholder, icon }) => {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-2">{label}</label>
      <div className="relative">
        {icon && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}
        <input 
          type={type} 
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-2 focus:ring-moune-green/20 transition-all bg-gray-50 focus:bg-white ${icon ? 'pr-10' : ''}`}
        />
      </div>
    </div>
  );
};

export default InputField;