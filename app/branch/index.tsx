import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AddBranchDialog from '../../components/AddBranchDialog';

export default function BranchPage() {
    const router = useRouter();
    const [isAddBranchModalVisible, setIsAddBranchModalVisible] = React.useState(false);

    const BranchCard = ({ title, type, phone, location, logoColor = '#10b981' }: any) => (
        <View style={styles.card}>
            {/* Top Right Actions */}
            <View style={styles.cardHeader}>
                <View />
                <MaterialCommunityIcons name="cards-outline" size={16} color="#6b7280" />
            </View>

            {/* Logo */}
            <View style={styles.logoContainer}>
                <View style={[styles.logoCircle, { borderColor: logoColor + '30' }]}>
                    <MaterialCommunityIcons name="lightning-bolt" size={32} color={logoColor} />
                </View>
                <View style={[styles.activeDot, { backgroundColor: logoColor }]} />
            </View>

            {/* Title */}
            <Text style={styles.cardTitle}>{title}</Text>

            {/* Details */}
            <View style={styles.detailsContainer}>
                <View style={styles.detailRow}>
                    <MaterialCommunityIcons name="checkbox-blank-outline" size={14} color="#f59e0b" style={styles.detailIcon} />
                    <Text style={styles.detailText}>{type}</Text>
                </View>
                <View style={styles.detailRow}>
                    <MaterialCommunityIcons name="cellphone" size={14} color="#6b7280" style={styles.detailIcon} />
                    <Text style={styles.detailText}>{phone}</Text>
                </View>
                <View style={styles.detailRow}>
                    <MaterialCommunityIcons name="domain" size={14} color="#6b7280" style={styles.detailIcon} />
                    <Text style={styles.detailText}>{location}</Text>
                </View>
            </View>
        </View>
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            {/* Page Header */}
            <View style={styles.pageHeader}>
                <View>
                    <Text style={styles.pageTitle}>Branches</Text>
                    <Text style={styles.breadcrumb}>
                        <MaterialCommunityIcons name="home-outline" size={12} color="#9ca3af" /> / Branches Grid
                    </Text>
                </View>
                <View style={styles.headerActions}>
                    <Pressable style={styles.primaryBtn} onPress={() => setIsAddBranchModalVisible(true)}>
                        <MaterialCommunityIcons name="plus-box-outline" size={16} color="#fff" />
                        <Text style={styles.primaryBtnText}>Add Branch</Text>
                    </Pressable>
                    <Pressable style={styles.secondaryBtn}>
                        <MaterialCommunityIcons name="filter-outline" size={16} color="#6b7280" />
                    </Pressable>
                </View>
            </View>

            {/* Toolbar */}
            <View style={styles.toolbar}>
                <Text style={styles.toolbarTitle}>Branches</Text>
                <View style={styles.toolbarRight}>
                    <View style={styles.searchContainer}>
                        <MaterialCommunityIcons name="magnify" size={18} color="#9ca3af" style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search branches..."
                            placeholderTextColor="#9ca3af"
                        />
                    </View>
                    <Pressable style={styles.toolbarIconBtn}>
                        <MaterialCommunityIcons name="view-grid-outline" size={16} color="#6b7280" />
                    </Pressable>
                    <Pressable style={[styles.toolbarIconBtn, styles.toolbarIconBtnActive]}>
                        <MaterialCommunityIcons name="format-list-bulleted" size={16} color="#fff" />
                    </Pressable>
                </View>
            </View>

            {/* Grid Content */}
            <View style={styles.grid}>
                <BranchCard
                    title="Head Office"
                    type="Main"
                    phone="+63 2 8123 4567"
                    location="Corporate Headquarters"
                    logoColor="#10b981"
                />
            </View>

            {/* Dialogs */}
            <AddBranchDialog
                visible={isAddBranchModalVisible}
                onClose={() => setIsAddBranchModalVisible(false)}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        paddingBottom: 40,
    },
    pageHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    pageTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 4,
    },
    breadcrumb: {
        fontSize: 12,
        color: '#6b7280',
    },
    headerActions: {
        flexDirection: 'row',
        gap: 8,
    },
    primaryBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#155d74',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 4,
        gap: 8,
    },
    primaryBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
    secondaryBtn: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#d1d5db',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    toolbar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#104f63',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 4,
        marginBottom: 24,
    },
    toolbarTitle: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
    toolbarRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 4,
        paddingHorizontal: 10,
        width: 250,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 8,
        fontSize: 13,
        color: '#1f2937',
        ...(Platform.OS === 'web' && { outlineStyle: 'none' } as any),
    },
    toolbarIconBtn: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 4,
    },
    toolbarIconBtnActive: {
        backgroundColor: '#1f2937', // dark slate
    },
    grid: {
        flexDirection: Platform.OS === 'web' ? 'row' : 'column',
        flexWrap: 'wrap',
        gap: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        padding: 20,
        width: Platform.OS === 'web' ? 300 : '100%',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 16,
        position: 'relative',
    },
    logoCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeDot: {
        position: 'absolute',
        bottom: 0,
        right: '35%',
        width: 10,
        height: 10,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: '#fff',
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1f2937',
        textAlign: 'center',
        marginBottom: 20,
    },
    detailsContainer: {
        flexDirection: 'column',
        gap: 12,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailIcon: {
        marginRight: 12,
        width: 16,
    },
    detailText: {
        fontSize: 13,
        color: '#4b5563',
    },
});
