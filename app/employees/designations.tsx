import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const mockDesignations = [
  { id: 1, designation: 'Account Executive', branch: 'Head Office', department: 'Sales & Marketing', description: 'Manages client accounts, maintains relationships, and ensures satisfaction', employees: 0, status: 'Active' },
  { id: 2, designation: 'Accountant', branch: 'Head Office', department: 'Finance', description: 'Handles financial transactions, bookkeeping, and account reconciliation', employees: 0, status: 'Active' },
  { id: 3, designation: 'Accounts Payable Clerk', branch: 'Head Office', department: 'Finance', description: 'Processes vendor invoices, payments, and maintains supplier records', employees: 0, status: 'Active' },
  { id: 4, designation: 'Accounts Receivable Clerk', branch: 'Head Office', department: 'Finance', description: 'Manages customer billing, collections, and receivables tracking', employees: 0, status: 'Active' },
  { id: 5, designation: 'Administrative Assistant', branch: 'Head Office', department: 'Administration', description: 'Provides administrative support, scheduling, and office coordination', employees: 0, status: 'Active' },
  { id: 6, designation: 'Administrative Manager', branch: 'Head Office', department: 'Administration', description: 'Oversees administrative functions and office management', employees: 0, status: 'Active' },
  { id: 7, designation: 'Business Development Officer', branch: 'Head Office', department: 'Sales & Marketing', description: 'Identifies new business opportunities and develops strategic partnerships', employees: 0, status: 'Active' },
  { id: 8, designation: 'Database Administrator', branch: 'Head Office', department: 'Information Technology', description: 'Manages database systems, backup, recovery, and optimization', employees: 0, status: 'Active' },
  { id: 9, designation: 'Executive Secretary', branch: 'Head Office', department: 'Administration', description: 'Supports executives with scheduling, correspondence, and meeting coordinati...', employees: 0, status: 'Active' },
  { id: 10, designation: 'Finance Manager', branch: 'Head Office', department: 'Finance', description: 'Oversees financial planning, analysis, and reporting activities', employees: 0, status: 'Active' },
];

export default function Designations() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.pageTitle}>Designations</Text>
          <View style={styles.breadcrumbs}>
            <MaterialCommunityIcons name="home-outline" size={14} color="#9ca3af" />
            <Text style={styles.breadcrumbText}> / Employee / </Text>
            <Text style={styles.breadcrumbActive}>Designations</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.btnPrimary}>
            <MaterialCommunityIcons name="plus-circle-outline" size={16} color="#fff" />
            <Text style={styles.btnPrimaryText}>Add Designation</Text>
          </Pressable>
          <Pressable style={styles.btnIcon}>
            <MaterialCommunityIcons name="chevron-double-up" size={16} color="#374151" />
          </Pressable>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={styles.mainCard}>
        {/* Dark Teal Header Row */}
        <View style={styles.cardHeader}>
          <Text style={styles.cardHeaderTitle}>Designation List</Text>
          <View style={styles.filtersGroup}>
            {['All Branches', 'All Departments', 'All Statuses', 'All Sort By'].map((filter, index) => (
              <View key={index} style={styles.dropdownInput}>
                <Text style={styles.dropdownText}>{filter}</Text>
                <MaterialCommunityIcons name="chevron-down" size={16} color="#4b5563" />
              </View>
            ))}
          </View>
        </View>

        {/* Table Controls */}
        <View style={styles.tableControls}>
          <View style={styles.rowsPerPage}>
            <Text style={styles.controlsText}>Row Per Page</Text>
            <View style={styles.rowDropdown}>
              <Text style={styles.rowDropdownText}>10</Text>
              <MaterialCommunityIcons name="chevron-down" size={16} color="#6b7280" />
            </View>
            <Text style={styles.controlsText}>Entries</Text>
          </View>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Data Table */}
        <View style={styles.tableContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ minWidth: '100%' }}>
            <View style={styles.table}>
              {/* Headers */}
              <View style={styles.tableHeader}>
                {['Designation', 'Branch', 'Department', 'Job Description', 'No of Employees', 'Status', 'Action'].map((header, index) => (
                  <View key={index} style={[styles.th,
                  index === 0 ? { flex: 1, minWidth: 200 } :
                    index === 1 ? { width: 120 } :
                      index === 2 ? { width: 160 } :
                        index === 3 ? { flex: 2, minWidth: 350 } :
                          index === 4 ? { width: 130 } :
                            index === 5 ? { width: 90 } :
                              { width: 90, alignItems: 'center' }]}>
                    <Text style={styles.thText}>{header}</Text>
                    {index !== 6 && <MaterialCommunityIcons name="arrow-up-down" size={14} color="#d1d5db" style={{ marginLeft: 4 }} />}
                  </View>
                ))}
              </View>
              {/* Rows */}
              {mockDesignations.map((item, index) => (
                <View key={item.id} style={[styles.tr, index % 2 === 0 ? styles.trEven : styles.trOdd]}>
                  <View style={[styles.td, { flex: 1, minWidth: 200 }]}>
                    <Text style={[styles.tdText, styles.tdTextBold]}>{item.designation}</Text>
                  </View>
                  <View style={[styles.td, { width: 120 }]}>
                    <Text style={styles.tdText}>{item.branch}</Text>
                  </View>
                  <View style={[styles.td, { width: 160 }]}>
                    <Text style={styles.tdText}>{item.department}</Text>
                  </View>
                  <View style={[styles.td, { flex: 2, minWidth: 350 }]}>
                    <Text style={styles.tdText}>{item.description}</Text>
                  </View>
                  <View style={[styles.td, { width: 130, alignItems: 'center' }]}>
                    <Text style={styles.tdText}>{item.employees}</Text>
                  </View>
                  <View style={[styles.td, { width: 90 }]}>
                    <View style={styles.statusBadge}>
                      <View style={styles.statusDot} />
                      <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                  </View>
                  <View style={[styles.td, { width: 90, flexDirection: 'row', gap: 12, justifyContent: 'center' }]}>
                    <Pressable>
                      <MaterialCommunityIcons name="pencil-outline" size={16} color="#6b7280" />
                    </Pressable>
                    <Pressable>
                      <MaterialCommunityIcons name="trash-can-outline" size={16} color="#6b7280" />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Footer Pagination */}
        <View style={styles.pagination}>
          <Text style={styles.paginationText}>Showing 1 - 10 of 28 entries</Text>
          <View style={styles.paginationControls}>
            <Pressable style={styles.pageBtn}><MaterialCommunityIcons name="chevron-left" size={16} color="#9ca3af" /></Pressable>
            <Pressable style={[styles.pageBtn, styles.pageBtnActive]}>
              <Text style={styles.pageBtnActiveText}>1</Text>
            </Pressable>
            <Pressable style={styles.pageBtn}>
              <Text style={styles.pageBtnText}>2</Text>
            </Pressable>
            <Pressable style={styles.pageBtn}>
              <Text style={styles.pageBtnText}>3</Text>
            </Pressable>
            <Pressable style={styles.pageBtn}><MaterialCommunityIcons name="chevron-right" size={16} color="#9ca3af" /></Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  contentContainer: {
    padding: 24,
  },
  header: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'flex-start',
    marginBottom: 24,
    gap: 16,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  breadcrumbs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  breadcrumbText: {
    color: '#9ca3af',
    fontSize: 13,
  },
  breadcrumbActive: {
    color: '#1f2937',
    fontSize: 13,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f3f4e',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    gap: 8,
  },
  btnPrimaryText: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 13,
  },
  btnIcon: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 10,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'stretch',
    padding: 16,
    backgroundColor: '#0f3f4e',
    gap: 16,
  },
  cardHeaderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  filtersGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    flex: 1,
    justifyContent: 'flex-end',
  },
  dropdownInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    minWidth: 130,
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 12,
    color: '#4b5563',
  },
  tableControls: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'stretch',
    padding: 16,
    gap: 16,
  },
  rowsPerPage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  rowDropdownText: {
    fontSize: 13,
    color: '#4b5563',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 200,
    fontSize: 13,
    color: '#1f2937',
  },
  controlsText: {
    fontSize: 13,
    color: '#6b7280',
  },
  tableContainer: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  table: {
    width: '100%',
    minWidth: 1200,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#e2e8f0',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  th: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  thText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  tr: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  trEven: {
    backgroundColor: '#fff',
  },
  trOdd: {
    backgroundColor: '#f9fafb',
  },
  td: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  tdText: {
    fontSize: 13,
    color: '#6b7280',
  },
  tdTextBold: {
    fontWeight: '600',
    color: '#374151',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
  },
  statusText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  pagination: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  paginationText: {
    fontSize: 13,
    color: '#6b7280',
  },
  paginationControls: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  pageBtn: {
    padding: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    backgroundColor: '#fff',
    minWidth: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageBtnText: {
    fontSize: 13,
    color: '#4b5563',
  },
  pageBtnActive: {
    backgroundColor: '#0f3f4e',
    borderColor: '#0f3f4e',
  },
  pageBtnActiveText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  }
});
