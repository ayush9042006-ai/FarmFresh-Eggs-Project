const orders = [
    {
        id: "102541",
        customer: "Ayush",
        amount: 540,
        status: "Delivered",
    },
    {
        id: "102337",
        customer: "Rahul",
        amount: 300,
        status: "Processing",
    },
    {
        id: "102120",
        customer: "Anjali",
        amount: 180,
        status: "Shipped",
    },
];

export default function AdminOrdersPage() {
    return (
        <main className="min-h-screen bg-gray-100 p-10">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-4xl font-bold text-orange-500 mb-8">
                    📦 Manage Orders
                </h1>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-orange-100">

                        <tr>

                            <th className="p-4 text-left">Order ID</th>
                            <th className="p-4 text-left">Customer</th>
                            <th className="p-4 text-left">Amount</th>
                            <th className="p-4 text-left">Status</th>
                            <th className="p-4 text-left">Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {orders.map((order) => (

                            <tr
                                key={order.id}
                                className="border-t"
                            >

                                <td className="p-4">
                                    #{order.id}
                                </td>

                                <td className="p-4">
                                    {order.customer}
                                </td>

                                <td className="p-4">
                                    ₹{order.amount}
                                </td>

                                <td className="p-4">

                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                                            {order.status}

                                        </span>

                                </td>

                                <td className="p-4">

                                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
                                        View
                                    </button>

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </main>
    );
}