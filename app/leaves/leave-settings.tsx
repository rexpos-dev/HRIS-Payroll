import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Platform, Switch } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function LeaveSettings() {
  const [leaves, setLeaves] = useState([
    { id: '1', name: 'Vacation Leave', isActive: true },
    { id: '2', name: 'Sick Leave', isActive: true },
  ]);

  const toggleSwitch = (id: string) => {
    setLeaves(leaves.map(leave =>
      leave.id === id ? { ...leave, isActive: !leave.isActive } : leave
    ));
  };

  const LeaveCard = ({ leave }: { leave: any }) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        {Platform.OS === 'web' ? (
          <div className="flex items-center" style={{ marginRight: 12 }}>
            <div
              onClick={() => toggleSwitch(leave.id)}
              style={{
                width: 44,
                height: 24,
                backgroundColor: leave.isActive ? '#0f3f4e' : '#e5e7eb',
                borderRadius: 12,
                position: 'relative',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: '#fff',
                  borderRadius: 10,
                  position: 'absolute',
                  top: 2,
                  left: leave.isActive ? 22 : 2,
                  transition: 'left 0.2s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }}
              />
            </div>
          </div>
        ) : (
          <Switch
            trackColor={{ false: '#e5e7eb', true: '#0f3f4e' }}
            thumbColor={'#f4f3f4'}
            ios_backgroundColor="#e5e7eb"
            onValueChange={() => toggleSwitch(leave.id)}
            value={leave.isActive}
            style={{ marginRight: 12, transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}
          />
        )}
        <Text style={styles.cardTitle}>{leave.name}</Text>
      </View>
      <View style={styles.cardRight}>
        <Pressable>
          <Text style={styles.assignUserText}>Assign User</Text>
        </Pressable>
        <Pressable style={styles.actionIcon}>
          <MaterialCommunityIcons name="eye-outline" size={16} color="#4b5563" />
        </Pressable>
        <Pressable style={styles.actionIcon}>
          <MaterialCommunityIcons name="cog-outline" size={16} color="#4b5563" />
        </Pressable>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.pageTitle}>Leave Settings</Text>
          <View style={styles.breadcrumbs}>
            <MaterialCommunityIcons name="home-outline" size={14} color="#9ca3af" />
            <Text style={styles.breadcrumbText}> / Leaves / </Text>
            <Text style={styles.breadcrumbActive}>Leave Settings</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.btnPrimary}>
            <MaterialCommunityIcons name="plus-circle-outline" size={16} color="#fff" />
            <Text style={styles.btnPrimaryText}>Add Leave Type</Text>
          </Pressable>
          <Pressable style={styles.btnIcon}>
            <MaterialCommunityIcons name="chevron-double-up" size={16} color="#374151" />
          </Pressable>
        </View>
      </View>

      {/* Main Content Area - Grid */}
      <View style={styles.gridContainer}>
        {leaves.map((leave) => (
          <LeaveCard key={leave.id} leave={leave} />
        ))}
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
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: Platform.OS === 'web' ? 'calc(50% - 10px)' : '100%',
    minWidth: 300,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  assignUserText: {
    fontSize: 13,
    color: '#4b5563',
    textDecorationLine: 'underline',
  },
  actionIcon: {
    padding: 4,
  },
});
