import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Platform, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { useRouter } from 'expo-router';
import AddEmployeeDialog from '../../components/AddEmployeeDialog';

export default function Dashboard() {
    const router = useRouter();
    const [stats, setStats] = useState({
        totalEmployees: 0,
        presentToday: 0,
        lateArrivals: 0,
        employeesOnLeave: 0
    });

    const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);

    useEffect(() => {
        // In actual implementation, fetch from backend API
        // fetch('http://localhost:3001/api/dashboard/stats')
        //   .then(res => res.json())
        //   .then(data => setStats(data))
        //   .catch(err => console.error(err));
    }, []);

    const DashboardHeader = () => (
        <View style={styles.dashHeaderContainer}>
            <View>
                <Text style={styles.dashTitle}>Admin Dashboard</Text>
                <Text style={styles.dashBreadcrumb}>
                    <MaterialCommunityIcons name="home-outline" size={12} color="#9ca3af" /> / Dashboard / <Text style={{ color: '#6b7280' }}>Admin Dashboard</Text>
                </Text>
            </View>
            <View style={styles.dashActions}>
                <Pressable style={styles.exportBtn}>
                    <MaterialCommunityIcons name="export-variant" size={16} color="#6b7280" />
                    <Text style={styles.exportBtnText}>Export</Text>
                    <MaterialCommunityIcons name="chevron-down" size={16} color="#6b7280" />
                </Pressable>
                <Pressable style={styles.exportBtn}>
                    <MaterialCommunityIcons name="calendar-blank-outline" size={16} color="#6b7280" />
                    <Text style={styles.exportBtnText}>2026</Text>
                </Pressable>
            </View>
        </View>
    );

    const WelcomeRow = () => (
        <View style={styles.welcomeRow}>
            <View style={styles.welcomeLeft}>
                <View style={styles.welcomeAvatar} />
                <Text style={styles.welcomeText}>Welcome Back, rex</Text>
                <MaterialCommunityIcons name="pencil-outline" size={16} color="#9ca3af" />
            </View>
            <View style={styles.welcomeRight}>
                <Pressable style={styles.actionBtnPrimary} onPress={() => setIsAddEmployeeOpen(true)}>
                    <MaterialCommunityIcons name="plus-circle-outline" size={16} color="#fff" />
                    <Text style={styles.actionBtnText}>Add Employee</Text>
                </Pressable>
                <Pressable style={styles.actionBtnSecondary} onPress={() => router.push('/branch')}>
                    <MaterialCommunityIcons name="plus-box-outline" size={16} color="#fff" />
                    <Text style={styles.actionBtnText}>Add Branches</Text>
                </Pressable>
            </View>
        </View>
    );

    const StatCard = ({ title, value, subtitle, rate, rateColor, icon, activeLabel, activeLabelColor, activeLabelBg }: {
        title: string; value: number; subtitle: string; rate?: string; rateColor?: string; icon: any; activeLabel?: string; activeLabelColor?: string; activeLabelBg?: string;
    }) => (
        <View style={styles.statCard}>
            <View style={styles.statCardHeader}>
                <View style={styles.statIconWrapper}>
                    <MaterialCommunityIcons name={icon} size={20} color="#155D74" />
                </View>
                <MaterialCommunityIcons name="dots-vertical" size={20} color="#9ca3af" />
            </View>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statTitle}>{title}</Text>
            <View style={styles.statFooter}>
                <Text style={styles.statSubtitle}>{subtitle}</Text>
                {rate ? (
                    <View style={[styles.rateBadge, { backgroundColor: rateColor + '20' }]}>
                        <MaterialCommunityIcons name="trending-up" size={12} color={rateColor} />
                        <Text style={[styles.rateText, { color: rateColor }]}>{rate}</Text>
                    </View>
                ) : null}
                {activeLabel ? (
                    <View style={[styles.activeLabelBadge, { backgroundColor: activeLabelBg }]}>
                        <MaterialCommunityIcons name="clock-time-three-outline" size={12} color={activeLabelColor} />
                        <Text style={[styles.activeLabelText, { color: activeLabelColor }]}>{activeLabel}</Text>
                    </View>
                ) : null}
            </View>
            <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '10%', backgroundColor: rateColor || activeLabelColor || '#155D74' }]} />
            </View>
        </View>
    );

    const StatsRow = () => (
        <View style={styles.statsRow}>
            <StatCard title="Total Employees" value={stats.totalEmployees} subtitle="Active Rate" rate="0.0%" rateColor="#10b981" icon="account-group-outline" />
            <StatCard title="Present Today" value={stats.presentToday} subtitle="Attendance Rate" rate="0.0%" rateColor="#10b981" icon="check-square-outline" />
            <StatCard title="Late Arrivals" value={stats.lateArrivals} subtitle="Late Rate" activeLabel="0.0%" activeLabelColor="#d97706" activeLabelBg="#fef3c7" icon="clock-outline" />
            <StatCard title="Employees on Leave" value={stats.employeesOnLeave} subtitle="Leave Status" activeLabel="On Leave" activeLabelColor="#2563eb" activeLabelBg="#dbeafe" icon="beach" />
        </View>
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <DashboardHeader />
            <WelcomeRow />
            <StatsRow />

            <View style={styles.widgetsRow}>
                <View style={styles.widgetCard}>
                    <View style={[styles.widgetHeader, { backgroundColor: '#eab308' }]}>
                        <Text style={styles.widgetHeaderText}>Birthdays</Text>
                    </View>
                    <View style={styles.widgetBody}>
                        <Text style={styles.widgetSectionTitle}>Today</Text>
                        <View style={styles.birthdayBox}>
                            <Text style={styles.birthdayText}>No Birthdays Today</Text>
                        </View>
                        <Text style={[styles.widgetSectionTitle, { marginTop: 16 }]}>Upcoming Birthdays</Text>
                        <View style={styles.birthdayBox}>
                            <Text style={styles.birthdayText}>No Upcoming Birthdays</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.widgetCard}>
                    <View style={[styles.widgetHeader, { backgroundColor: '#be123c' }]}>
                        <Text style={styles.widgetHeaderText}>Attendance</Text>
                    </View>
                    <View style={styles.widgetBody}>
                        <View style={styles.attendancePiePlaceholder}>
                            <Text style={styles.piePlaceholderText}>Total Attendance</Text>
                        </View>
                        <Text style={styles.widgetSectionTitle}>Status</Text>
                        <View style={styles.statusList}>
                            <View style={styles.statusItem}><View style={[styles.statusDot, { backgroundColor: '#10b981' }]} /><Text style={styles.statusLabel}>Present</Text><Text style={styles.statusVal}>0%</Text></View>
                            <View style={styles.statusItem}><View style={[styles.statusDot, { backgroundColor: '#155d74' }]} /><Text style={styles.statusLabel}>Late</Text><Text style={styles.statusVal}>0%</Text></View>
                            <View style={styles.statusItem}><View style={[styles.statusDot, { backgroundColor: '#eab308' }]} /><Text style={styles.statusLabel}>Official Business</Text><Text style={styles.statusVal}>0%</Text></View>
                            <View style={styles.statusItem}><View style={[styles.statusDot, { backgroundColor: '#ef4444' }]} /><Text style={styles.statusLabel}>Absent</Text><Text style={styles.statusVal}>0%</Text></View>
                        </View>
                        <View style={styles.attendanceFooter}>
                            <Text style={styles.attendanceFooterText}>No Clock-in Today</Text>
                            <Pressable><Text style={styles.attendanceFooterLink}>View Details</Text></Pressable>
                        </View>
                    </View>
                </View>

                <View style={styles.widgetCard}>
                    <View style={[styles.widgetHeader, { backgroundColor: '#f2786b' }]}>
                        <Text style={styles.widgetHeaderText}>Clock-In/Out</Text>
                    </View>
                    <View style={styles.widgetBody}>
                        <Text style={styles.widgetSectionTitle}>Late</Text>
                        <View style={styles.lateInputBox} />
                        <Pressable style={styles.viewAttendanceBtn}>
                            <Text style={styles.viewAttendanceBtnText}>View All Attendance</Text>
                        </Pressable>
                    </View>
                </View>
            </View>

            <View style={styles.chartsRow}>
                <View style={[styles.widgetCard, { flex: 2 }]}>
                    <View style={styles.widgetBody}>
                        <Text style={styles.chartTitle}>Payroll Overview</Text>
                        <View style={styles.chartPlaceholder}>
                            <LineChart
                                data={{ labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], datasets: [{ data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }] }}
                                width={Platform.OS === 'web' ? window.innerWidth * 0.5 : 300} // Basic responsive width
                                height={220}
                                chartConfig={{
                                    backgroundColor: "#fff", backgroundGradientFrom: "#fff", backgroundGradientTo: "#fff",
                                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`, labelColor: () => `#9ca3af`,
                                    strokeWidth: 2, propsForDots: { r: "0" }
                                }}
                                bezier
                                style={{ marginVertical: 8, borderRadius: 16 }}
                            />
                        </View>
                    </View>
                </View>
                <View style={[styles.widgetCard, { flex: 1 }]}>
                    <View style={styles.widgetBody}>
                        <Text style={styles.chartTitle}>Overtime</Text>
                        <View style={styles.chartPlaceholder}>
                            <LineChart
                                data={{ labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], datasets: [{ data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }] }}
                                width={Platform.OS === 'web' ? window.innerWidth * 0.25 : 300}
                                height={220}
                                chartConfig={{
                                    backgroundColor: "#fff", backgroundGradientFrom: "#fff", backgroundGradientTo: "#fff",
                                    color: (opacity = 1) => `rgba(21, 93, 116, ${opacity})`, labelColor: () => `#9ca3af`,
                                    strokeWidth: 2, propsForDots: { r: "4", strokeWidth: "2", stroke: "#155d74" }
                                }}
                                style={{ marginVertical: 8, borderRadius: 16 }}
                            />
                        </View>
                    </View>
                </View>
            </View>

            <AddEmployeeDialog
                visible={isAddEmployeeOpen}
                onClose={() => setIsAddEmployeeOpen(false)}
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
    dashHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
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
    },
    exportBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 6,
        backgroundColor: '#fff',
    },
    exportBtnText: {
        fontSize: 13,
        color: '#4b5563',
        fontWeight: '500',
    },
    welcomeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        marginBottom: 24,
    },
    welcomeLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    welcomeAvatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#d1d5db',
    },
    welcomeText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1f2937',
    },
    welcomeRight: {
        flexDirection: 'row',
        gap: 12,
    },
    actionBtnPrimary: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#475569',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 6,
        gap: 8,
    },
    actionBtnSecondary: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#155d74',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 6,
        gap: 8,
    },
    actionBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
    statsRow: {
        flexDirection: Platform.OS === 'web' ? 'row' : 'column',
        gap: 16,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    statCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    statIconWrapper: {
        padding: 8,
        backgroundColor: '#f1f5f9',
        borderRadius: 8,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 4,
    },
    statTitle: {
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 16,
    },
    statFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    statSubtitle: {
        fontSize: 12,
        color: '#9ca3af',
    },
    rateBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 12,
        gap: 4,
    },
    rateText: {
        fontSize: 11,
        fontWeight: '600',
    },
    activeLabelBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 12,
        gap: 4,
    },
    activeLabelText: {
        fontSize: 11,
        fontWeight: '600',
    },
    progressBarBg: {
        height: 4,
        backgroundColor: '#f3f4f6',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 2,
    },
    widgetsRow: {
        flexDirection: Platform.OS === 'web' ? 'row' : 'column',
        gap: 16,
        marginBottom: 24,
    },
    widgetCard: {
        flex: 1,
        backgroundColor: '#ffffff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        overflow: 'hidden',
    },
    widgetHeader: {
        paddingVertical: 12,
        paddingHorizontal: 20,
    },
    widgetHeaderText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
    widgetBody: {
        padding: 20,
    },
    widgetSectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#374151',
        marginBottom: 12,
    },
    birthdayBox: {
        backgroundColor: '#fef9c3', // soft yellow
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#fef08a',
    },
    birthdayText: {
        color: '#a16207',
        fontSize: 13,
        fontWeight: '500',
    },
    attendancePiePlaceholder: {
        height: 160,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    piePlaceholderText: {
        color: '#9ca3af',
        fontSize: 12,
    },
    statusList: {
        gap: 10,
        marginBottom: 20,
    },
    statusItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 10,
    },
    statusLabel: {
        flex: 1,
        fontSize: 13,
        color: '#6b7280',
    },
    statusVal: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1f2937',
    },
    attendanceFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 12,
        borderTopWidth: 1,
        borderColor: '#e5e7eb',
    },
    attendanceFooterText: {
        fontSize: 13,
        color: '#6b7280',
    },
    attendanceFooterLink: {
        fontSize: 13,
        color: '#155d74',
        textDecorationLine: 'underline',
    },
    lateInputBox: {
        height: 40,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        borderStyle: 'dashed',
        borderRadius: 6,
        marginBottom: 20,
    },
    viewAttendanceBtn: {
        backgroundColor: '#f2786b',
        paddingVertical: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    viewAttendanceBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    chartsRow: {
        flexDirection: Platform.OS === 'web' ? 'row' : 'column',
        gap: 16,
    },
    chartTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 20,
    },
    chartPlaceholder: {
        alignItems: 'center',
        justifyContent: 'center',
    }
});
