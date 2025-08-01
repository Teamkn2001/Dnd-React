import PDFdocument from "@/components/documents/PDFdocument";
import { lazy, Suspense } from "react";

// prevent PDF  Eo is not function error
const PDFDownload = lazy(() => import("@/components/pdfs/PDFDownload"));

const mockUsers = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@email.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    role: "User",
    status: "Active",
    joinDate: "2023-02-20",
  },
  {
    id: 3,
    name: "Mike Davis",
    email: "mike.davis@email.com",
    role: "Manager",
    status: "Inactive",
    joinDate: "2023-01-08",
  },
  {
    id: 4,
    name: "Emily Chen",
    email: "emily.chen@email.com",
    role: "User",
    status: "Active",
    joinDate: "2023-03-12",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.w@email.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-02-28",
  },
  {
    id: 6,
    name: "Lisa Brown",
    email: "lisa.brown@email.com",
    role: "User",
    status: "Pending",
    joinDate: "2023-04-05",
  },
  {
    id: 7,
    name: "Tom Anderson",
    email: "tom.anderson@email.com",
    role: "Manager",
    status: "Active",
    joinDate: "2023-01-22",
  },
  {
    id: 8,
    name: "Anna Martinez",
    email: "anna.m@email.com",
    role: "User",
    status: "Active",
    joinDate: "2023-03-18",
  },
  {
    id: 9,
    name: "James Taylor",
    email: "james.taylor@email.com",
    role: "User",
    status: "Inactive",
    joinDate: "2023-02-14",
  },
  {
    id: 10,
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-04-01",
  },
];

export default function PDFTest() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          User Management
        </h1>

        {/* Download Button from PDFDownload component */}
        <Suspense
          fallback={
            <div className="inline-flex items-center px-4 py-2 bg-gray-400 text-white font-medium rounded-lg">
              Loading PDF...
            </div>
          }
        >
          <PDFDownload users={mockUsers} />
        </Suspense>
      </div>

      {/* Preview Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            User List Preview
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Join Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.role}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : user.status === "Inactive"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.joinDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PDFdocument />
    </div>
  );
}
