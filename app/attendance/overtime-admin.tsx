import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function OvertimeAdmin() {
  const [searchQuery, setSearchQuery] = useState('');

  const StatCard = ({ title, value, color, iconItem, iconColor, bgOpacity }: { title: string, value: string, color: string, iconItem: any, iconColor: string, bgOpacity: string }) => (
    <View style={styles.statCard}>
      <View style={styles.statContent}>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statSubtitle}>This Month</Text>
      </View>
      <View style={[styles.statIconContainer, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={iconItem} size={24} color={iconColor} />
      </View>
      <View style={[styles.statIconBg, { backgroundColor: bgOpacity }]} />
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.pageTitle}>Overtime</Text>
          <View style={styles.breadcrumbs}>
            <MaterialCommunityIcons name="home-outline" size={14} color="#9ca3af" />
            <Text style={styles.breadcrumbText}> / Attendance / </Text>
            <Text style={styles.breadcrumbActive}>Overtime</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.btnSecondary}>
            <MaterialCommunityIcons name="file-export-outline" size={16} color="#374151" />
            <Text style={styles.btnSecondaryText}>Export / Download</Text>
            <MaterialCommunityIcons name="chevron-down" size={16} color="#374151" />
          </Pressable>
          <Pressable style={styles.btnPrimary}>
            <MaterialCommunityIcons name="upload-outline" size={16} color="#fff" />
            <Text style={styles.btnPrimaryText}>Upload Overtime</Text>
          </Pressable>
          <Pressable style={styles.btnIcon}>
            <MaterialCommunityIcons name="chevron-double-up" size={16} color="#374151" />
          </Pressable>
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.statsRow}>
        <StatCard title="Pending Count" value="0" color="#e6f2f2" iconColor="#0f3f4e" iconItem="account-clock-outline" bgOpacity="#e6f2f2" />
        <StatCard title="Approved Request" value="0" color="#e8f8ed" iconColor="#28b463" iconItem="account-check-outline" bgOpacity="#e8f8ed" />
        <StatCard title="Rejected" value="0" color="#fae8eb" iconColor="#952240" iconItem="account-cancel-outline" bgOpacity="#fae8eb" />
        <StatCard title="Overtime Requests" value="0" color="#ffeee6" iconColor="#e67e22" iconItem="account-question-outline" bgOpacity="#ffeee6" />
      </View>

      {/* Main Content Area */}
      <View style={styles.mainCard}>
        {/* Table Header Row */}
        <View style={styles.tableHeaderRow}>
          <Text style={styles.tableHeaderTitle}>Overtime</Text>
          <View style={styles.filtersGroup}>
            {[
              '02/06/2026 - 03/07/2026',
              'All Branches',
              'All Departments',
              'All Designations',
              'All Status'
            ].map((filter, index) => (
              <View key={index} style={styles.headerDropdownInput}>
                <Text style={styles.headerDropdownText}>{filter}</Text>
                <MaterialCommunityIcons name="chevron-down" size={16} color="#9ca3af" />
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
                {['', 'Employee', 'Date', 'Start & End Time', 'Overtime Hours', 'File Attachment', 'Offset Date', 'Status', 'OT Type', 'Next Approver', 'Last Approved By', 'Action'].map((header, index) => (
                  <View key={index} style={[styles.th, index === 0 ? { width: 50, justifyContent: 'center' } : { width: 130 }]}>
                    {index === 0 ? (
                      <View style={styles.checkboxContainer} />
                    ) : (
                      <View style={styles.thContent}>
                        <Text style={styles.thText}>{header}</Text>
                        <MaterialCommunityIcons name="swap-vertical" size={14} color="#d1d5db" style={{ marginLeft: 4 }} />
                      </View>
                    )}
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
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 120,
  },
  statContent: {
    zIndex: 1,
  },
  statTitle: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  statSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  statIconBg: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  mainCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  tableHeaderRow: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'stretch',
    padding: 16,
    backgroundColor: '#0f3f4e',
    gap: 16,
  },
  tableHeaderTitle: {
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
  headerDropdownInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 120,
  },
  headerDropdownText: {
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
    minWidth: 1400,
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
  thContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  checkboxContainer: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
    alignSelf: 'center',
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
