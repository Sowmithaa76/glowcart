function Topbar() {
  return (
    <div className="bg-[#F5EDE8] shadow p-4 flex justify-around items-center">
      <h2 className="text-xl font-sans text-[#BC6C7A] flex gap-2">
        Welcome to
        <span className="text-[#542630] font-extrabold font-serif text-2xl">
           GlowCart
          </span>
      </h2>

      <input
        type="text"
        placeholder="Search..."
        className="border rounded-lg p-2 border-[#D4AF77] bg-[#FFF9F5]"     
      />
        <h2 className="font-semibold">You 👤</h2>

    </div>
  );
}

export default Topbar;