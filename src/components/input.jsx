function input({ label, name, value, onChange, placholder, type }) {

    return (
        <>
            <div className="flex flex-col items-center justify-center bg-blue-100 p-4  ">
                <h3 className="text-blue-500 font-semibold text-[20px]">{label}</h3>
                <input className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none w-80 "
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placholder} />
            </div>
        </>
    )
}
export default input;