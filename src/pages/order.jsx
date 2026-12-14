const orders = [
  { id: "GC101", customer: "Priya", product: "Lipstick", amount: 499, status: "Delivered" },
  { id: "GC102", customer: "Sneha", product: "Foundation", amount: 799, status: "Pending" },
  { id: "GC103", customer: "Divya", product: "Face Powder", amount: 399, status: "Shipped" },
  { id: "GC104", customer: "Meena", product: "Mascara", amount: 299, status: "Delivered" },
  { id: "GC105", customer: "Kavya", product: "Blush", amount: 349, status: "Pending" },
  { id: "GC106", customer: "Nila", product: "Perfume", amount: 999, status: "Shipped" },
];

function Order() {
  return (
    <div className="min-h-screen bg-[#FFF9F5] p-6">

      <h1 className="text-2xl font-bold text-[#542630] mb-6">
        Orders
      </h1>

      <div className="bg-[#F5E8E5] rounded-2xl p-5 border border-[#E8D5C4] overflow-x-auto">

        <table className="w-full text-left">
          <thead>
            <tr className="text-[#542630] border-b border-[#D9B8B8]">
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Product</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-[#E8D5C4] text-[#6B454B] hover:bg-[#F9EFEC]"
              >
                <td className="p-4">{order.id}</td>
                <td className="p-4">{order.customer}</td>
                <td className="p-4">{order.product}</td>
                <td className="p-4">₹{order.amount}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    order.status === "Delivered"
                      ? "bg-[#E2EDE1] text-[#426747]"
                      : order.status === "Pending"
                      ? "bg-[#F4E1C5] text-[#8A5B25]"
                      : "bg-[#E7DDEB] text-[#674B75]"
                  }`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Order;