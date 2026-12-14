const dashboardData = [
  {
    title: "Total Products",
    count: "120",
    icon: "💄",
    color: "bg-[#F5E8E5]",
  },
  {
    title: "Total Orders",
    count: "85",
    icon: "🛍️",
    color: "bg-[#F9EFEC]",
  },
  {
    title: "Customers",
    count: "65",
    icon: "👩",
    color: "bg-[#F5E8E5]",
  },
  {
    title: "Total Revenue",
    count: "₹45,000",
    icon: "💰",
    color: "bg-[#F9EFEC]",
  },
];

const recentOrders = [
  { id: "GC101", customer: "Priya", product: "Lipstick", amount: "₹499", status: "Delivered" },
  { id: "GC102", customer: "Sneha", product: "Foundation", amount: "₹799", status: "Pending" },
  { id: "GC103", customer: "Divya", product: "Mascara", amount: "₹299", status: "Shipped" },
  { id: "GC104", customer: "Meena", product: "Blush", amount: "₹349", status: "Delivered" },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-[#FFF9F5] p-6">

      <h1 className="text-2xl font-bold text-[#542630]">
        Dashboard
      </h1>

      <p className="text-[#8F4654] mt-2 mb-8">
        Welcome back! Here's your store overview.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {dashboardData.map((item) => (
          <div
            key={item.title}
            className={`${item.color} border border-[#E8D5C4] rounded-2xl p-6 shadow-sm`}
          >
            <div className="flex justify-between items-center">
              <p className="text-[#6B454B] font-medium">
                {item.title}
              </p>
              <span className="text-3xl">{item.icon}</span>
            </div>

            <h2 className="text-2xl font-bold text-[#542630] mt-4">
              {item.count}
            </h2>
          </div>
        ))}

      </div>

      {/* Recent Orders */}
      <div className="mt-10 bg-[#F5E8E5] rounded-2xl p-6 border border-[#E8D5C4] overflow-x-auto">

        <h2 className="text-xl font-bold text-[#542630] mb-5">
          Recent Orders
        </h2>

        <table className="w-full text-left">
          <thead>
            <tr className="text-[#542630] border-b border-[#D9B8B8]">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Product</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {recentOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-[#E8D5C4] text-[#6B454B]"
              >
                <td className="p-3">{order.id}</td>
                <td className="p-3">{order.customer}</td>
                <td className="p-3">{order.product}</td>
                <td className="p-3">{order.amount}</td>
                <td className="p-3">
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

export default Dashboard;