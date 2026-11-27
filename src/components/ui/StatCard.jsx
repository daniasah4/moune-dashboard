const StatCard = ({ title, value, icon, bgColor, textColor }) => {
  return (
    <div className={`rounded-xl p-5 flex items-center justify-between shadow-sm ${bgColor} ${textColor}`}>
      <div>
        <p className="text-sm font-medium opacity-90 mb-1">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
      </div>
      <div className="text-3xl opacity-30">
        {icon}
      </div>
    </div>
  );
};

export default StatCard;