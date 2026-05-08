export default function RadioGroup({ label, name, options, value, onChange }) {
  return (
    <div className="mb-4 bg-blue-100 p-4 flex flex-col items-center justify-center">
      {label && <p className="mb-1 font-semibold text-gray-700 text-[20px]">{label}</p>}
      <div className="flex gap-4">
        {options.map((opt, i) => (
          <label key={i} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={onChange}
              className="h-4 w-4 text-blue-500"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}