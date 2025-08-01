import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import { Download } from "lucide-react";

// PDF Styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
    fontSize: 10,
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  table: {
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableColHeader: {
    width: "16.66%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: "#f0f0f0",
    padding: 8,
  },
  tableCol: {
    width: "16.66%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 8,
  },
  tableCellHeader: {
    fontSize: 10,
    fontWeight: "bold",
  },
  tableCell: {
    fontSize: 9,
  },
  footer: {
    position: "absolute",
    fontSize: 8,
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: "center",
    color: "grey",
  },
});

// PDF Document Component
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
        Generated on {new Date().toLocaleDateString()} | Total Users:{" "}
        {users.length}
      </Text>
    </Page>
  </Document>
);

interface PDFDownloadProps {
  users: any[];
}

const PDFDownload: React.FC<PDFDownloadProps> = ({ users }) => {
  return (
    <PDFDownloadLink
      document={<UserManagementPDF users={users} />}
      fileName="user-management-report.pdf"
      className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
    >
      {({ loading }) => (
        <>
          <Download className="w-4 h-4 mr-2" />
          {loading ? "Generating PDF..." : "Download User Report"}
        </>
      )}
    </PDFDownloadLink>
  );
};

export default PDFDownload;