const customers = [
    {
        id: 1,
        name: "Ayush",
        email: "ayush@example.com",
        phone: "+91 9876543210",
    },
    {
        id: 2,
        name: "Rahul",
        email: "rahul@example.com",
        phone: "+91 9123456789",
    },
    {
        id: 3,
        name: "Anjali",
        email: "anjali@example.com",
        phone: "+91 9988776655",
    },
];

export default function CustomersPage() {
    return (
        <main className="min-h-screen bg-gray-100 p-10">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-4xl font-bold text-orange-500 mb-8">
                    👥 Customers
                </h1>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-orange-100">

                        <tr>

                            <th className="p-4 text-left">ID</th>

                            <th className="p-4 text-left">Name</th>

                            <th className="p-4 text-left">Email</th>

                            <th className="p-4 text-left">Phone</th>

                            <th className="p-4 text-left">Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {customers.map((customer) => (

                            <tr
                                key={customer.id}
                                className="border-t"
                            >

                                <td className="p-4">
                                    {customer.id}
                                </td>

                                <td className="p-4">
                                    {customer.name}
                                </td>

                                <td className="p-4">
                                    {customer.email}
                                </td>

                                <td className="p-4">
                                    {customer.phone}
                                </td>

                                <td className="p-4">

                                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg">
                                        View Profile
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
