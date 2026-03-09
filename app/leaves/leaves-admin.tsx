import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function LeavesAdmin() {
  const [searchQuery, setSearchQuery] = useState('');

  const StatCard = ({ title, value, color, icon }: { title: string, value: string, color: string, icon: any }) => (
    <View style={[styles.statCard, { backgroundColor: color }]}>
      <View style={styles.statContent}>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statSubtitle}>This Month</Text>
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
          <Text style={styles.pageTitle}>Leaves</Text>
          <View style={styles.breadcrumbs}>
            <MaterialCommunityIcons name="home-outline" size={14} color="#9ca3af" />
            <Text style={styles.breadcrumbText}> / Leaves / </Text>
            <Text style={styles.breadcrumbActive}>Admin Leaves</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.btnSecondary}>
            <MaterialCommunityIcons name="file-export-outline" size={16} color="#374151" />
            <Text style={styles.btnSecondaryText}>Export</Text>
            <MaterialCommunityIcons name="chevron-down" size={16} color="#374151" />
          </Pressable>
          <Pressable style={styles.btnIcon}>
            <MaterialCommunityIcons name="chevron-double-up" size={16} color="#374151" />
          </Pressable>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <StatCard title="Approved Leaves" value="00" color="#168383" icon="account-check-outline" />
        <StatCard title="Rejected Leaves" value="00" color="#d35568" icon="account-cancel-outline" />
        <StatCard title="Pending Requests" value="00" color="#f39580" icon="account-clock-outline" />
      </View>

      {/* Main Content Area */}
      <View style={styles.mainCard}>
        {/* Dark Colored Header inside card */}
        <View style={styles.darkHeaderRow}>
          <Text style={styles.darkHeaderTitle}>Leave List</Text>
          <View style={styles.darkHeaderFilters}>
            <View style={styles.darkHeaderDropdown}>
              <Text style={styles.darkHeaderDropdownText}>01/01/2026 - 12/31/2026</Text>
              <MaterialCommunityIcons name="chevron-down" size={16} color="#4b5563" />
            </View>
            <View style={styles.darkHeaderDropdown}>
              <Text style={styles.darkHeaderDropdownText}>All LeaveType</Text>
              <MaterialCommunityIcons name="chevron-down" size={16} color="#4b5563" />
            </View>
            <View style={styles.darkHeaderDropdown}>
              <Text style={styles.darkHeaderDropdownText}>All Status</Text>
              <MaterialCommunityIcons name="chevron-down" size={16} color="#4b5563" />
            </View>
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
                <View style={[styles.th, { width: 50, justifyContent: 'center' }]}>
                  <View style={styles.checkboxPlaceholder} />
                </View>
                {['Employee', 'Leave Type', 'From', 'To', 'No of Days', 'Status', 'Next Approver', 'Last Approved By', 'Action'].map((header, index) => (
                  <View key={index} style={[styles.th, { width: 130 }]}>
                    <Text style={styles.thText}>{header}</Text>
                    {header !== 'Action' && <MaterialCommunityIcons name="swap-vertical" size={14} color="#d1d5db" style={{ marginLeft: 4 }} />}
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
    alignItems: Platform.OS === 'web' ? 'flex-start' : 'flex-start',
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
    borderRadius: 8,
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
  mainCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  darkHeaderRow: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'stretch',
    backgroundColor: '#0f3f4e',
    padding: 16,
    gap: 16,
  },
  darkHeaderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  darkHeaderFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  darkHeaderDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 130,
    gap: 8,
  },
  darkHeaderDropdownText: {
    fontSize: 13,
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
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  checkboxPlaceholder: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 3,
    backgroundColor: '#fff',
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
