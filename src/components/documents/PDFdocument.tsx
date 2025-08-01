export default function PDFdocument() {
  return (
    <div className="p-5 font-sans">
        <h1 className="text-center mb-8 text-gray-800 text-2xl font-bold">
          React PDF Code Examples
        </h1>

        {/* Styles Section */}
        <div className="mb-10 border-2 border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-blue-500 text-white p-3 text-lg font-bold">
            PDF Styles
          </div>
          <div className="bg-slate-800 text-gray-200 p-5 font-mono text-sm leading-relaxed overflow-auto">
            <pre className="m-0 whitespace-pre-wrap">
              {`const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: 30,
    fontSize: 10,
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  table: {
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    margin: 'auto',
    flexDirection: 'row',
  },
  tableColHeader: {
    width: '16.66%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: '#f0f0f0',
    padding: 8,
  },
  tableCol: {
    width: '16.66%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 8,
  },
  tableCellHeader: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  tableCell: {
    fontSize: 9,
  },
  footer: {
    position: 'absolute',
    fontSize: 8,
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: 'center',
    color: 'grey',
  },
});`}
            </pre>
          </div>
        </div>

        {/* UserManagementPDF Component Section */}
        <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-emerald-500 text-white p-3 text-lg font-bold">
            UserManagementPDF Component
          </div>
          <div className="bg-slate-800 text-gray-200 p-5 font-mono text-sm leading-relaxed overflow-auto">
            <pre className="m-0 whitespace-pre-wrap">
              {`// PDF Document Component
const UserManagementPDF = ({ users }: { users: any[] }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>User Management Report</Text>
      
      <View style={styles.table}>
        {/* Table Header */}
        <View style={styles.tableRow}>
          <View style={styles.tableColHeader}>
            <Text style={styles.tableCellHeader}>ID</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.tableCellHeader}>Name</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.tableCellHeader}>Email</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.tableCellHeader}>Role</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.tableCellHeader}>Status</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.tableCellHeader}>Join Date</Text>
          </View>
        </View>
        
        {/* Table Rows */}
        {users.map((user, index) => (
          <View style={styles.tableRow} key={user.id}>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>{user.id}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>{user.name}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>{user.email}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>{user.role}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>{user.status}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>{user.joinDate}</Text>
            </View>
          </View>
        ))}
      </View>
      
      <Text style={styles.footer}>
        Generated on {new Date().toLocaleDateString()} | Total Users: {users.length}
      </Text>
    </Page>
  </Document>
);`}
            </pre>
          </div>
        </div>

        {/* Copy Instructions */}
        <div className="mt-8 p-4 bg-sky-50 border border-sky-200 rounded-md text-sm text-sky-900">
          <strong>📋 How to use:</strong>
          <ul className="mt-2 pl-5 list-disc">
            <li>
              Copy the styles code and paste it in your React component file
            </li>
            <li>
              Copy the UserManagementPDF component and use it with
              PDFDownloadLink
            </li>
            <li>
              Don't forget to import:{" "}
              <code className="bg-sky-100 px-1 py-0.5 rounded text-xs">
                import &#123; Document, Page, Text, View, StyleSheet &#125; from
                '@react-pdf/renderer';
              </code>
            </li>
          </ul>
        </div>
      </div>
  );
}