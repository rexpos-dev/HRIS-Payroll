import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AddEmployeeDialog from '../../components/AddEmployeeDialog';
import UploadEmployeeDialog from '../../components/UploadEmployeeDialog';

export default function EmployeeLists() {
  const [activeTab, setActiveTab] = useState('list');
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const StatCard = ({ title, value, color, icon }: { title: string, value: string, color: string, icon: any }) => (
    <View style={[styles.statCard, { backgroundColor: color }]}>
      <View style={styles.statContent}>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statSubtitle}>Employees</Text>
      </View>
      <View style={styles.statIconContainer}>
        <View style={[styles.statIconCircle, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
          <MaterialCommunityIcons name={icon} size={40} color="rgba(255,255,255,0.8)" />
        </View>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.pageTitle}>Employee</Text>
          <View style={styles.breadcrumbs}>
            <MaterialCommunityIcons name="home-outline" size={14} color="#9ca3af" />
            <Text style={styles.breadcrumbText}> / Employee / </Text>
            <Text style={styles.breadcrumbActive}>Employee List</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.btnSecondary}>
            <MaterialCommunityIcons name="file-export-outline" size={16} color="#374151" />
            <Text style={styles.btnSecondaryText}>Export / Download</Text>
            <MaterialCommunityIcons name="chevron-down" size={16} color="#374151" />
          </Pressable>
          <Pressable style={styles.btnPrimary} onPress={() => setIsAddEmployeeOpen(true)}>
            <MaterialCommunityIcons name="plus-circle-outline" size={16} color="#fff" />
            <Text style={styles.btnPrimaryText}>Add Employee</Text>
          </Pressable>
          <Pressable style={styles.btnTeal} onPress={() => setIsUploadOpen(true)}>
            <MaterialCommunityIcons name="upload-outline" size={16} color="#fff" />
            <Text style={styles.btnTealText}>Upload Employee</Text>
          </Pressable>
          <Pressable style={styles.btnIcon}>
            <MaterialCommunityIcons name="chevron-double-up" size={16} color="#374151" />
          </Pressable>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <StatCard title="Total Employee" value="00" color="#168383" icon="account-group-outline" />
        <StatCard title="Active Employees" value="00" color="#28b463" icon="account-check-outline" />
        <StatCard title="Inactive Employees" value="00" color="#952240" icon="account-minus-outline" />
        <StatCard title="New Joiners" value="00" color="#f19800" icon="account-plus-outline" />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <Pressable
          style={[styles.tab, activeTab === 'list' && styles.tabActive]}
          onPress={() => setActiveTab('list')}
        >
          <Text style={[styles.tabText, activeTab === 'list' && styles.tabTextActive]}>Employee List</Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'archive' && styles.tabActive]}
          onPress={() => setActiveTab('archive')}
        >
          <Text style={[styles.tabText, activeTab === 'archive' && styles.tabTextActive]}>Employee Archive</Text>
        </Pressable>
      </View>

      {/* Main Content Area */}
      <View style={styles.mainCard}>
        {/* Filters Row */}
        <View style={styles.filtersRow}>
          <Text style={styles.cardTitle}>
            {activeTab === 'list' ? 'Employee List' : 'Employee Archive'}
          </Text>
          <View style={styles.filtersGroup}>
            {(activeTab === 'list'
              ? ['All Branches', 'All Departments', 'All Designations', 'All Statuses', 'All Sort By']
              : ['All Branches', 'All Departments', 'All Designations', 'All Sort By']
            ).map((filter, index) => (
              <View key={index} style={styles.dropdownInput}>
                <Text style={styles.dropdownText}>{filter}</Text>
                <MaterialCommunityIcons name="chevron-down" size={16} color="#9ca3af" />
              </View>
            ))}
            {activeTab === 'list' && (
              <View style={styles.viewToggles}>
                <Pressable style={[styles.viewToggleBtn, styles.viewToggleActive]}>
                  <MaterialCommunityIcons name="format-list-bulleted" size={16} color="#fff" />
                </Pressable>
                <Pressable style={styles.viewToggleBtn}>
                  <MaterialCommunityIcons name="grid" size={16} color="#4b5563" />
                </Pressable>
              </View>
            )}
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
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>

        {/* Data Table */}
        <View style={styles.tableContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.table}>
              {/* Headers */}
              <View style={styles.tableHeader}>
                {['Employee ID', 'Name', 'Email', 'Department', 'Designation', 'Joining Date', 'Status', 'Action'].map((header, index) => (
                  <View key={index} style={[styles.th, index === 0 ? { width: 130 } : index === 7 ? { flex: 1, minWidth: 100, alignItems: 'center', justifyContent: 'center' } : { width: 140 }]}>
                    <Text style={styles.thText}>{header}</Text>
                    {index !== 7 && <MaterialCommunityIcons name="swap-vertical" size={14} color="#d1d5db" style={{ marginLeft: 4 }} />}
                  </View>
                ))}
              </View>
              {/* Empty State */}
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>No data available in table</Text>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Footer Pagination */}
        <View style={styles.pagination}>
          <Text style={styles.paginationText}>Showing 0 to 0 of 0 entries</Text>
          <View style={styles.paginationControls}>
            <Pressable style={styles.pageBtn}><MaterialCommunityIcons name="chevron-left" size={16} color="#9ca3af" /></Pressable>
            <Pressable style={styles.pageBtn}><MaterialCommunityIcons name="chevron-right" size={16} color="#9ca3af" /></Pressable>
          </View>
        </View>
      </View>

      <AddEmployeeDialog
        visible={isAddEmployeeOpen}
        onClose={() => setIsAddEmployeeOpen(false)}
      />

      <UploadEmployeeDialog
        visible={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
      />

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
  btnSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    gap: 8,
  },
  btnSecondaryText: {
    color: '#374151',
    fontWeight: '500',
    fontSize: 13,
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
  btnTeal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#52828d',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    gap: 8,
  },
  btnTealText: {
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
  statsRow: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    minHeight: 120,
  },
  statContent: {
    flex: 1,
    zIndex: 1,
  },
  statTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.9,
    marginBottom: 8,
  },
  statValue: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statSubtitle: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.9,
  },
  statIconContainer: {
    position: 'absolute',
    right: -10,
    bottom: -20,
    opacity: 0.8,
  },
  statIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  tabActive: {
    backgroundColor: '#0f3f4e',
    borderColor: '#0f3f4e',
  },
  tabText: {
    color: '#4b5563',
    fontWeight: '600',
    fontSize: 13,
  },
  tabTextActive: {
    color: '#fff',
  },
  mainCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  filtersRow: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'stretch',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    gap: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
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
    borderWidth: 1,
    borderColor: '#e5e7eb',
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
  viewToggles: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  viewToggleBtn: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  viewToggleActive: {
    backgroundColor: '#52828d',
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
  controlsText: {
    fontSize: 13,
    color: '#6b7280',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minWidth: 200,
    fontSize: 13,
    color: '#1f2937',
  },
  tableContainer: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  table: {
    width: '100%',
    minWidth: 1000,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  th: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  thText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  emptyStateText: {
    color: '#6b7280',
    fontSize: 13,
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
    gap: 4,
  },
  pageBtn: {
    padding: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 4,
    backgroundColor: '#fff',
  }
});
