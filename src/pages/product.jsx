const products = [
  { id: 1, name: "Lipstick", price: 499, emoji: "💄" },
  { id: 2, name: "Foundation", price: 799, emoji: "🧴" },
  { id: 3, name: "Face Powder", price: 399, emoji: "✨" },
  { id: 4, name: "Mascara", price: 299, emoji: "👁️" },
  { id: 5, name: "Blush", price: 349, emoji: "🌸" },
  { id: 6, name: "Eyeshadow", price: 599, emoji: "🎨" },
  { id: 7, name: "Moisturizer", price: 449, emoji: "🧴" },
  { id: 8, name: "Perfume", price: 999, emoji: "🌷" },
  { id: 9, name: "Nail Polish", price: 199, emoji: "💅" },
];

function Product() {
  return (
    <div className="min-h-screen bg-[#FFF9F5] p-6">

      <h1 className="text-2xl font-bold text-[#542630] mb-6">
        Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-[#F5E8E5] border border-[#E8D5C4] rounded-2xl p-6 hover:shadow-md transition"
          >
            <div className="bg-[#F9EFEC] rounded-xl h-32 flex items-center justify-center text-6xl">
              {product.emoji}
            </div>

            <h2 className="text-lg font-semibold text-[#542630] mt-4">
              {product.name}
            </h2>

            <p className="text-[#6B454B] mt-2">
              Price: ₹{product.price}
            </p>

            <button className="bg-[#713642] hover:bg-[#E8A0A8] text-white px-4 py-2 rounded-lg mt-4 w-full">
              Add Product
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Product;