import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Holidays() {
  const [searchQuery, setSearchQuery] = useState('');

  const holidaysData = [
    { id: 1, title: 'Maundy Thursday', date: 'April 6', isRecurring: true, type: 'Regular', paidStatus: 'Paid', status: 'Active' },
    { id: 2, title: 'Good Friday', date: 'April 7', isRecurring: true, type: 'Regular', paidStatus: 'Paid', status: 'Active' },
    { id: 3, title: 'Black Saturday', date: 'April 7', isRecurring: true, type: 'Special-non-working', paidStatus: 'Paid', status: 'Active' },
    { id: 4, title: 'Labor Day', date: 'May 1', isRecurring: true, type: 'Regular', paidStatus: 'Paid', status: 'Active' },
    { id: 5, title: 'Independence Day', date: 'June 12', isRecurring: true, type: 'Regular', paidStatus: 'Paid', status: 'Active' },
    { id: 6, title: 'Ninoy Aquino Day', date: 'August 21', isRecurring: true, type: 'Special-non-working', paidStatus: 'Paid', status: 'Active' },
    { id: 7, title: 'Ninoy Aquino Day', date: 'August 21', isRecurring: true, type: 'Special-working', paidStatus: 'Paid', status: 'Active' },
    { id: 8, title: 'National Heroes Day', date: 'August 29', isRecurring: true, type: 'Regular', paidStatus: 'Paid', status: 'Active' },
    { id: 9, title: 'All Saints\' Day', date: 'November 1', isRecurring: true, type: 'Special-non-working', paidStatus: 'Paid', status: 'Active' },
    { id: 10, title: 'All Souls\' Day', date: 'November 2', isRecurring: true, type: 'Special-non-working', paidStatus: 'Paid', status: 'Active' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.pageTitle}>Holidays</Text>
          <View style={styles.breadcrumbs}>
            <MaterialCommunityIcons name="home-outline" size={14} color="#9ca3af" />
            <Text style={styles.breadcrumbText}> / </Text>
            <Text style={styles.breadcrumbActive}>Holidays</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.btnPrimary}>
            <MaterialCommunityIcons name="plus-circle-outline" size={16} color="#fff" />
            <Text style={styles.btnPrimaryText}>Add Holiday</Text>
          </Pressable>
          <Pressable style={styles.btnSecondaryDark}>
            <MaterialCommunityIcons name="clock-outline" size={16} color="#fff" />
            <Text style={styles.btnSecondaryDarkText}>Holiday Exceptions</Text>
          </Pressable>
          <Pressable style={styles.btnIcon}>
            <MaterialCommunityIcons name="chevron-double-up" size={16} color="#374151" />
          </Pressable>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={styles.mainCard}>
        {/* Table Header Row */}
        <View style={styles.tableHeaderRow}>
          <Text style={styles.tableHeaderTitle}>Holidays List</Text>
          <View style={styles.filtersGroup}>
            {[
              '01/01/2026 - 12/31/2026',
              'All Holiday Type',
              'All Paid Status',
              'All Status'
            ].map((filter, index) => (
              <View key={index} style={styles.headerDropdownInput}>
                <Text style={styles.headerDropdownText}>{filter}</Text>
                <MaterialCommunityIcons name="chevron-down" size={16} color="#9ca3af" />
              </View>
            ))}
          </View>
          {/* Edge Icon */}
          <View style={styles.edgeIconContainer}>
            <MaterialCommunityIcons name="cog" size={16} color="#fff" />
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
                {['', 'Title', 'Date', 'Type', 'Paid Status', 'Status', 'Action'].map((header, index) => (
                  <View key={index} style={[styles.th,
                  index === 0 ? { width: 40, justifyContent: 'center' } :
                    index === 1 ? { width: 300 } :
                      index === 2 ? { width: 200 } :
                        index === 3 ? { width: 200 } :
                          index === 4 ? { width: 120 } :
                            index === 5 ? { width: 120 } :
                              { width: 100, justifyContent: 'center' }
                  ]}>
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

              {/* Rows */}
              {holidaysData.map((holiday, index) => (
                <View key={holiday.id} style={[styles.tr, index % 2 === 0 ? styles.trEven : styles.trOdd]}>
                  <View style={[styles.td, { width: 40, justifyContent: 'center' }]}>
                    <View style={styles.checkboxContainer} />
                  </View>
                  <View style={[styles.td, { width: 300 }]}>
                    <Text style={styles.tdTextTitle}>{holiday.title}</Text>
                  </View>
                  <View style={[styles.td, { width: 200 }]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={styles.tdText}>{holiday.date}</Text>
                      {holiday.isRecurring && (
                        <View style={styles.recurringBadge}>
                          <Text style={styles.recurringBadgeText}>Recurring</Text>
                        </View>
                      )}
                    </View>
                  </View>
                  <View style={[styles.td, { width: 200 }]}>
                    <Text style={styles.tdText}>{holiday.type}</Text>
                  </View>
                  <View style={[styles.td, { width: 120 }]}>
                    <View style={styles.paidBadge}>
                      <View style={[styles.statusDot, { backgroundColor: '#fff' }]} />
                      <Text style={styles.paidBadgeText}>{holiday.paidStatus}</Text>
                    </View>
                  </View>
                  <View style={[styles.td, { width: 120 }]}>
                    <View style={styles.statusBadge}>
                      <View style={[styles.statusDot, { backgroundColor: '#fff' }]} />
                      <Text style={styles.statusBadgeText}>{holiday.status}</Text>
                    </View>
                  </View>
                  <View style={[styles.td, { width: 100, justifyContent: 'center' }]}>
                    <View style={styles.actionsContainer}>
                      <Pressable style={styles.actionBtn}>
                        <MaterialCommunityIcons name="pencil-outline" size={16} color="#6b7280" />
                      </Pressable>
                      <Pressable style={styles.actionBtn}>
                        <MaterialCommunityIcons name="trash-can-outline" size={16} color="#6b7280" />
                      </Pressable>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Footer Pagination */}
        <View style={styles.pagination}>
          <Text style={styles.paginationText}>Showing 1 - 10 of 20 entries</Text>
          <View style={styles.paginationControls}>
            <Pressable style={styles.pageBtn}><MaterialCommunityIcons name="chevron-left" size={16} color="#9ca3af" /></Pressable>
            <Pressable style={[styles.pageBtn, styles.pageBtnActive]}>
              <Text style={styles.pageBtnTextActive}>1</Text>
            </Pressable>
            <Pressable style={styles.pageBtn}>
              <Text style={styles.pageBtnText}>2</Text>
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
    color: '#6b7280',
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
  btnSecondaryDark: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4b7382',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    gap: 8,
  },
  btnSecondaryDarkText: {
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
  tableHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingRight: 48,
    backgroundColor: '#0f3f4e',
    gap: 16,
    position: 'relative',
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
  edgeIconContainer: {
    position: 'absolute',
    right: -1,
    top: 16,
    height: 38,
    width: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0c323f',
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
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
    backgroundColor: '#f8fafc',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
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
  tr: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  trEven: {
    backgroundColor: '#fff',
  },
  trOdd: {
    backgroundColor: '#f8fafc',
  },
  td: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  tdTextTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  tdText: {
    fontSize: 13,
    color: '#6b7280',
  },
  recurringBadge: {
    backgroundColor: '#1f2937',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  recurringBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  paidBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    gap: 6,
  },
  paidBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    gap: 6,
  },
  statusBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  statusDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    padding: 4,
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
    alignItems: 'center',
  },
  pageBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageBtnText: {
    color: '#6b7280',
    fontSize: 13,
  },
  pageBtnActive: {
    backgroundColor: '#0f3f4e',
  },
  pageBtnTextActive: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  }
});
