import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Platform, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';

export default function EmployeeDashboard() {
    const { width } = Dimensions.get('window');

    // Using a simpler responsive check for layout structure
    const isDesktop = width >= 1024;
    const isTablet = width >= 768 && width < 1024;

    const DashboardHeader = () => (
        <View style={styles.dashHeaderContainer}>
            <View>
                <Text style={styles.dashTitle}>Employee Dashboard</Text>
                <Text style={styles.dashBreadcrumb}>
                    <MaterialCommunityIcons name="home-outline" size={12} color="#9ca3af" /> / Dashboard / <Text style={{ color: '#6b7280' }}>Employee Dashboard</Text>
                </Text>
            </View>
            <View style={styles.dashActions}>
                <Pressable style={styles.headerBtn}>
                    <MaterialCommunityIcons name="export-variant" size={16} color="#4b5563" />
                    <Text style={styles.headerBtnText}>Export</Text>
                    <MaterialCommunityIcons name="chevron-down" size={16} color="#4b5563" />
                </Pressable>
                <Pressable style={styles.headerBtn}>
                    <MaterialCommunityIcons name="calendar-blank-outline" size={16} color="#4b5563" />
                    <Text style={styles.headerBtnText}>26-02-2026</Text>
                </Pressable>
                <Pressable style={[styles.headerBtn, { paddingHorizontal: 10 }]}>
                    <MaterialCommunityIcons name="chevron-double-up" size={16} color="#4b5563" />
                </Pressable>
            </View>
        </View>
    );

    const ProfileCard = () => (
        <View style={styles.card}>
            <View style={styles.profileHeader}>
                <View style={styles.profileAvatar}>
                    <Text style={styles.profileAvatarText}>NA</Text>
                </View>
                <View style={styles.profileTitleContainer}>
                    <Text style={styles.profileName}>No Name Available</Text>
                    <View style={styles.profileSubTitleRow}>
                        <Text style={styles.profileSubTitle}>No Designation</Text>
                        <Text style={styles.profileSubTitle}>No Department</Text>
                    </View>
                </View>
            </View>
            <View style={styles.profileBody}>
                <View style={styles.profileInfoRow}>
                    <Text style={styles.profileInfoLabel}>Employee ID</Text>
                    <Text style={styles.profileInfoValue}>N/A</Text>
                </View>
                <View style={styles.profileInfoRow}>
                    <Text style={styles.profileInfoLabel}>Phone Number</Text>
                    <Text style={styles.profileInfoValue}>No Phone Number</Text>
                </View>
                <View style={styles.profileInfoRow}>
                    <Text style={styles.profileInfoLabel}>Email Address</Text>
                    <Text style={styles.profileInfoValue}>rextechpos@gmail.com</Text>
                </View>
                <View style={styles.profileInfoRow}>
                    <Text style={styles.profileInfoLabel}>Reporting To</Text>
                    <Text style={styles.profileInfoValue}>No Reporting To</Text>
                </View>
                <View style={styles.profileInfoRow}>
                    <Text style={styles.profileInfoLabel}>Joined on</Text>
                    <Text style={styles.profileInfoValue}>No Date</Text>
                </View>
            </View>
        </View>
    );

    const AttendanceDetailsCard = () => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Attendance Details</Text>
                <View style={styles.cardActions}>
                    <Pressable style={styles.dropdownBtn}>
                        <Text style={styles.dropdownText}>February</Text>
                        <MaterialCommunityIcons name="chevron-down" size={16} color="#9ca3af" />
                    </Pressable>
                    <Pressable style={styles.dropdownBtn}>
                        <Text style={styles.dropdownText}>2026</Text>
                        <MaterialCommunityIcons name="chevron-down" size={16} color="#9ca3af" />
                    </Pressable>
                </View>
            </View>
            <View style={styles.attendanceBody}>
                <View style={styles.attendanceStats}>
                    <View style={styles.attendanceStatLine}>
                        <View style={[styles.statusDot, { backgroundColor: '#10b981' }]} />
                        <Text style={styles.attendanceStatVal}>0</Text>
                        <Text style={styles.attendanceStatLabel}>On Time</Text>
                    </View>
                    <View style={styles.attendanceStatLine}>
                        <View style={[styles.statusDot, { backgroundColor: '#eab308' }]} />
                        <Text style={styles.attendanceStatVal}>0</Text>
                        <Text style={styles.attendanceStatLabel}>Late</Text>
                    </View>
                    <View style={styles.attendanceStatLine}>
                        <View style={[styles.statusDot, { backgroundColor: '#3b82f6' }]} />
                        <Text style={styles.attendanceStatVal}>0</Text>
                        <Text style={styles.attendanceStatLabel}>Undertime</Text>
                    </View>
                    <View style={styles.attendanceStatLine}>
                        <View style={[styles.statusDot, { backgroundColor: '#ef4444' }]} />
                        <Text style={styles.attendanceStatVal}>0</Text>
                        <Text style={styles.attendanceStatLabel}>Absent</Text>
                    </View>
                </View>
                <View style={styles.attendanceChartPlaceholder}>
                    <Text style={styles.noDataText}>No Data</Text>
                    <Text style={styles.noDataLargeText}>0</Text>
                </View>
            </View>
        </View>
    );

    const LeaveDetailsCard = () => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Leave Details</Text>
                <Pressable style={styles.miniBtn}>
                    <MaterialCommunityIcons name="calendar-blank-outline" size={14} color="#6b7280" />
                    <Text style={styles.miniBtnText}>2026</Text>
                </Pressable>
            </View>
            <View style={styles.leaveStatsGrid}>
                <View style={styles.leaveStatBox}>
                    <Text style={styles.leaveStatLabel}>Total Leaves</Text>
                    <Text style={styles.leaveStatVal}>0</Text>
                </View>
                <View style={styles.leaveStatBox}>
                    <Text style={styles.leaveStatLabel}>Pending</Text>
                    <Text style={styles.leaveStatVal}>0</Text>
                </View>
                <View style={styles.leaveStatBox}>
                    <Text style={styles.leaveStatLabel}>Approved</Text>
                    <Text style={styles.leaveStatVal}>0</Text>
                </View>
                <View style={styles.leaveStatBox}>
                    <Text style={styles.leaveStatLabel}>Rejected</Text>
                    <Text style={styles.leaveStatVal}>0</Text>
                </View>
                <View style={styles.leaveStatBox}>
                    <Text style={styles.leaveStatLabel}>Worked Days</Text>
                    <Text style={styles.leaveStatVal}>0</Text>
                </View>
                <View style={styles.leaveStatBox}>
                    <Text style={styles.leaveStatLabel}>Absents</Text>
                    <Text style={styles.leaveStatVal}>0</Text>
                </View>
            </View>
            <Pressable style={styles.applyLeaveBtn}>
                <Text style={styles.applyLeaveBtnText}>Apply New Leave</Text>
            </Pressable>
        </View>
    );

    const MonthlyAttendanceCard = () => (
        <View style={[styles.card, { flex: 2 }]}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Monthly Attendance (2026)</Text>
                <Pressable style={styles.miniBtn}>
                    <MaterialCommunityIcons name="calendar-blank-outline" size={14} color="#6b7280" />
                    <Text style={styles.miniBtnText}>2026</Text>
                </Pressable>
            </View>
            <View style={styles.chartContainer}>
                <LineChart
                    data={{ labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], datasets: [{ data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }] }}
                    width={isDesktop ? window.innerWidth * 0.5 : window.innerWidth * 0.8}
                    height={260}
                    yAxisLabel=""
                    yAxisSuffix=""
                    chartConfig={{
                        backgroundColor: "#fff", backgroundGradientFrom: "#fff", backgroundGradientTo: "#fff",
                        color: (opacity = 1) => `rgba(229, 231, 235, ${opacity})`, // Light gray for grid lines
                        labelColor: () => `#6b7280`,
                        strokeWidth: 2, propsForDots: { r: "0" },
                        propsForBackgroundLines: { strokeDasharray: "" }
                    }}
                    bezier
                    style={{ marginVertical: 8, borderRadius: 16 }}
                />
            </View>
        </View>
    );

    const TeamBirthdayCard = () => (
        <View style={[styles.colorWidgetCard, { backgroundColor: '#be123c', overflow: 'hidden' }]}>
            <View style={styles.colorWidgetBgEffect}></View>
            <Text style={styles.colorWidgetTitle}>Team Birthday</Text>
            <View style={styles.birthdayContent}>
                <View style={styles.birthdayAvatarPlaceholder} />
                <Text style={styles.birthdayText}>No Birthdays Today</Text>
            </View>
        </View>
    );

    const NextHolidayCard = () => (
        <View style={[styles.colorWidgetCard, { backgroundColor: '#eab308' }]}>
            <View style={styles.holidayHeader}>
                <Text style={[styles.colorWidgetTitle, { textAlign: 'left' }]}>Next Holiday</Text>
                <Pressable style={styles.holidayViewAllBtn}>
                    <Text style={styles.holidayViewAllText}>View All</Text>
                </Pressable>
            </View>
            <Text style={styles.holidayText}>Maundy Thursday, 06 Apr 2026</Text>
        </View>
    );

    const ShiftCard = () => (
        <View style={[styles.colorWidgetCard, { backgroundColor: '#f2786b' }]}>
            <View style={styles.shiftRow}>
                <View style={styles.shiftCol}>
                    <Text style={styles.shiftLabel}>Today</Text>
                    <Text style={styles.shiftVal}>No Shift</Text>
                    <Text style={styles.shiftSubVal}>--:--</Text>
                </View>
                <View style={[styles.shiftCol, { alignItems: 'flex-end' }]}>
                    <Text style={styles.shiftLabel}>Next Shift</Text>
                    <Text style={styles.shiftVal}>No Shift</Text>
                    <Text style={styles.shiftSubVal}>--:--</Text>
                </View>
            </View>
        </View>
    );


    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <DashboardHeader />

            <View style={isDesktop ? styles.row : styles.col}>
                <View style={[styles.colContainer, { flex: 1 }]}>
                    <ProfileCard />
                </View>
                <View style={[styles.colContainer, { flex: 1.5 }]}>
                    <AttendanceDetailsCard />
                </View>
                <View style={[styles.colContainer, { flex: 1 }]}>
                    <LeaveDetailsCard />
                </View>
            </View>

            <View style={[isDesktop ? styles.row : styles.col, { marginTop: 16 }]}>
                <View style={[styles.colContainer, { flex: 2.5 }]}>
                    <MonthlyAttendanceCard />
                </View>
                <View style={[styles.colContainer, { flex: 1, gap: 16 }]}>
                    <TeamBirthdayCard />
                    <NextHolidayCard />
                    <ShiftCard />
                </View>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        paddingBottom: 40,
        padding: 24,
    },
    dashHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        flexWrap: 'wrap',
        gap: 16,
    },
    dashTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 4,
    },
    dashBreadcrumb: {
        fontSize: 12,
        color: '#9ca3af',
    },
    dashActions: {
        flexDirection: 'row',
        gap: 12,
        flexWrap: 'wrap',
    },
    headerBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
        backgroundColor: '#fff',
    },
    headerBtnText: {
        fontSize: 13,
        color: '#374151',
        fontWeight: '500',
    },
    row: {
        flexDirection: 'row',
        gap: 16,
    },
    col: {
        flexDirection: 'column',
        gap: 16,
    },
    colContainer: {
        minWidth: 0,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        overflow: 'hidden',
        height: '100%',
    },
    // Profile Styles
    profileHeader: {
        backgroundColor: '#155d74',
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    profileAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#cbd5e1',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ffffff',
    },
    profileAvatarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
    },
    profileTitleContainer: {
        flex: 1,
    },
    profileName: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    profileSubTitleRow: {
        flexDirection: 'row',
        gap: 12,
    },
    profileSubTitle: {
        color: '#94a3b8',
        fontSize: 12,
    },
    profileBody: {
        padding: 20,
    },
    profileInfoRow: {
        marginBottom: 16,
    },
    profileInfoLabel: {
        color: '#6b7280',
        fontSize: 12,
        marginBottom: 4,
        fontWeight: '500',
    },
    profileInfoValue: {
        color: '#1f2937',
        fontSize: 14,
        fontWeight: '500',
    },
    // Attendance Styles
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderColor: '#f3f4f6',
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1f2937',
    },
    cardActions: {
        flexDirection: 'row',
        gap: 8,
    },
    dropdownBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    dropdownText: {
        fontSize: 12,
        color: '#6b7280',
    },
    attendanceBody: {
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
    },
    attendanceStats: {
        gap: 16,
    },
    attendanceStatLine: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    attendanceStatVal: {
        fontWeight: '700',
        fontSize: 14,
        color: '#1f2937',
        width: 20,
    },
    attendanceStatLabel: {
        color: '#6b7280',
        fontSize: 13,
    },
    attendanceChartPlaceholder: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingRight: 20,
    },
    noDataText: {
        color: '#6b7280',
        fontSize: 14,
        marginBottom: 4,
    },
    noDataLargeText: {
        color: '#9ca3af',
        fontSize: 32,
        fontWeight: '300',
    },
    // Leave Details
    miniBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    miniBtnText: {
        fontSize: 12,
        color: '#374151',
        fontWeight: '500',
    },
    leaveStatsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 16,
        paddingTop: 8,
    },
    leaveStatBox: {
        width: '50%',
        marginBottom: 16,
    },
    leaveStatLabel: {
        color: '#6b7280',
        fontSize: 12,
        marginBottom: 4,
    },
    leaveStatVal: {
        fontWeight: '700',
        fontSize: 16,
        color: '#1f2937',
    },
    applyLeaveBtn: {
        backgroundColor: '#155d74',
        marginHorizontal: 16,
        marginBottom: 16,
        paddingVertical: 10,
        borderRadius: 6,
        alignItems: 'center',
    },
    applyLeaveBtnText: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 14,
    },
    // Monthly Attendance
    chartContainer: {
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    // Colored Widgets
    colorWidgetCard: {
        borderRadius: 8,
        padding: 20,
        position: 'relative',
    },
    colorWidgetBgEffect: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderTopLeftRadius: 100,
        borderTopRightRadius: 100,
        transform: [{ scaleX: 1.5 }],
    },
    colorWidgetTitle: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 20,
    },
    birthdayContent: {
        alignItems: 'center',
    },
    birthdayAvatarPlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#ffffff',
        marginBottom: 12,
    },
    birthdayText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '500',
    },
    holidayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    holidayViewAllBtn: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 4,
    },
    holidayViewAllText: {
        color: '#374151',
        fontSize: 12,
        fontWeight: '600',
    },
    holidayText: {
        color: '#374151',
        fontSize: 13,
    },
    shiftRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    shiftCol: {
        gap: 6,
    },
    shiftLabel: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
    },
    shiftVal: {
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '600',
    },
    shiftSubVal: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
    }
});
