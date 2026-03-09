import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { MaterialCommunityIcons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';

export default function Sidebar() {
    const router = useRouter();
    const pathname = usePathname();

    const [expandedMenu, setExpandedMenu] = React.useState<string | null>('Dashboard');

    const toggleMenu = (menuName: string) => {
        setExpandedMenu(expandedMenu === menuName ? null : menuName);
    };

    const isDashboardTab = pathname === '/dashboard/admin-dashboard' || pathname === '/dashboard/employee-dashboard';

    const MenuItem = ({ icon, label, isActive = false, hasSubmenu = false, onPress }: any) => {
        const isExpanded = expandedMenu === label;
        return (
            <Pressable style={[styles.menuItem, isActive && styles.activeMenuItem]} onPress={onPress}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {icon}
                    <Text style={[styles.menuText, isActive && styles.activeMenuText]}>{label}</Text>
                </View>
                {hasSubmenu && <MaterialIcons name={isExpanded ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={20} color={isActive ? "#fff" : "#666"} />}
            </Pressable>
        );
    };

    const SubmenuLink = ({ label, route, iconName = "circle-medium" }: any) => {
        const isActive = pathname === route;
        return (
            <Pressable onPress={() => router.push(route)}>
                <Text style={isActive ? styles.submenuItemActive : styles.submenuItem}>
                    {isActive ? <View style={styles.activeDot} /> : null}
                    <MaterialCommunityIcons name={iconName} size={16} color={isActive ? "#155D74" : "#6b7280"} style={{ marginRight: isActive ? 4 : 8 }} /> {label}
                </Text>
            </Pressable>
        );
    };

    return (
        <View style={styles.sidebar}>
            <View style={styles.logoContainer}>
                <FontAwesome5 name="layer-group" size={24} color="#155D74" />
                <Text style={styles.logoText}>HRIS/ Payroll</Text>
            </View>

            <ScrollView style={styles.scroll}>
                <Text style={styles.sectionTitle}>MAIN MENU</Text>

                <MenuItem
                    icon={<MaterialCommunityIcons name="view-dashboard-outline" size={20} color={isDashboardTab ? "#fff" : "#666"} />}
                    label="Dashboard"
                    isActive={isDashboardTab}
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Dashboard')}
                />
                {expandedMenu === 'Dashboard' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Admin Dashboard" route="/dashboard/admin-dashboard" iconName="view-dashboard-outline" />
                        <SubmenuLink label="Employee Dashboard" route="/dashboard/employee-dashboard" iconName="account-outline" />
                    </View>
                )}

                <Text style={styles.sectionTitle}>HRM</Text>

                <MenuItem
                    icon={<MaterialCommunityIcons name="domain" size={20} color={pathname === '/branch' ? "#fff" : "#666"} />}
                    label="Branch"
                    onPress={() => router.push('/branch')}
                    isActive={pathname === '/branch'}
                />

                <MenuItem
                    icon={<MaterialCommunityIcons name="account-group-outline" size={20} color="#666" />}
                    label="Employees"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Employees')}
                />
                {expandedMenu === 'Employees' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Employee Lists" route="/employees/employee-lists" />
                        <SubmenuLink label="Employee Archive" route="/employees/employee-archive" />
                        <SubmenuLink label="Department" route="/employees/department" />
                        <SubmenuLink label="Designations" route="/employees/designations" />
                        <SubmenuLink label="Policies" route="/employees/policies" />
                    </View>
                )}

                <MenuItem
                    icon={<MaterialCommunityIcons name="calendar-month-outline" size={20} color={pathname === '/holidays' ? "#fff" : "#666"} />}
                    label="Holidays"
                    onPress={() => router.push('/holidays')}
                    isActive={pathname === '/holidays'}
                />

                <MenuItem
                    icon={<MaterialCommunityIcons name="clipboard-check-outline" size={20} color="#666" />}
                    label="Attendance"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Attendance')}
                />
                {expandedMenu === 'Attendance' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Attendance (Admin)" route="/attendance/attendance-admin" />
                        <SubmenuLink label="Attendance (Employee)" route="/attendance/attendance-employee" />
                        <SubmenuLink label="Shift & Shedule" route="/attendance/shift-shedule" />
                        <SubmenuLink label="Overtime (Admin)" route="/attendance/overtime-admin" />
                        <SubmenuLink label="Overtime (Employee)" route="/attendance/overtime-employee" />
                        <SubmenuLink label="Attendance Settings" route="/attendance/attendance-settings" />
                    </View>
                )}

                <MenuItem
                    icon={<MaterialCommunityIcons name="airplane-takeoff" size={20} color="#666" />}
                    label="Leaves"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Leaves')}
                />
                {expandedMenu === 'Leaves' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Leaves (Admin)" route="/leaves/leaves-admin" />
                        <SubmenuLink label="Leave (Employee)" route="/leaves/leave-employee" />
                        <SubmenuLink label="Leave Settings" route="/leaves/leave-settings" />
                    </View>
                )}

                <MenuItem
                    icon={<MaterialCommunityIcons name="briefcase-outline" size={20} color="#666" />}
                    label="Official Business"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Official Business')}
                />
                {expandedMenu === 'Official Business' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Official Business (Admin)" route="/official-business/ob-admin" />
                        <SubmenuLink label="Official Business (Employee)" route="/official-business/ob-employee" />
                    </View>
                )}

                <MenuItem
                    icon={<MaterialCommunityIcons name="cogs" size={20} color="#666" />}
                    label="Assets Management"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Assets Management')}
                />
                {expandedMenu === 'Assets Management' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Employee Assets" route="/assets-management/employee-assets" />
                        <SubmenuLink label="Assets Settings" route="/assets-management/assets-settings" />
                    </View>
                )}

                <Text style={styles.sectionTitle}>FINANCE & ACCOUNTS</Text>
                <MenuItem
                    icon={<MaterialCommunityIcons name="cash-multiple" size={20} color="#666" />}
                    label="Payroll"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Payroll')}
                />
                {expandedMenu === 'Payroll' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Process Payroll" route="/payroll/process-payroll" />
                        <SubmenuLink label="Generated Payslips" route="/payroll/generated-payslips" />
                        <SubmenuLink label="Payroll Items" route="/payroll/payroll-items" />
                        <SubmenuLink label="Payroll Batch Users" route="/payroll/payroll-batch-users" />
                        <SubmenuLink label="Payroll Batch Settings" route="/payroll/payroll-batch-settings" />
                    </View>
                )}

                <MenuItem
                    icon={<MaterialCommunityIcons name="file-document-outline" size={20} color={pathname === '/payslip' ? "#fff" : "#666"} />}
                    label="Payslip"
                    onPress={() => router.push('/payslip')}
                    isActive={pathname === '/payslip'}
                />
                <MenuItem
                    icon={<MaterialCommunityIcons name="bank-outline" size={20} color={pathname === '/bank' ? "#fff" : "#666"} />}
                    label="Bank"
                    onPress={() => router.push('/bank')}
                    isActive={pathname === '/bank'}
                />

                <Text style={styles.sectionTitle}>ADMINISTRATION</Text>

                <MenuItem
                    icon={<MaterialCommunityIcons name="shield-account-outline" size={20} color="#666" />}
                    label="User Management"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('User Management')}
                />
                {expandedMenu === 'User Management' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Users" route="/user-management/users" />
                        <SubmenuLink label="Roles & Permissions" route="/user-management/roles-permissions" />
                    </View>
                )}

                <MenuItem
                    icon={<MaterialCommunityIcons name="cog-outline" size={20} color="#666" />}
                    label="Settings"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Settings')}
                />
                {expandedMenu === 'Settings' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Attendance Settings" route="/settings/settings-attendance" />
                        <SubmenuLink label="Aproval Settings" route="/settings/settings-approval" />
                        <SubmenuLink label="Leave Type" route="/settings/settings-leave-type" />
                        <SubmenuLink label="Custom Fields" route="/settings/settings-custom-fields" />
                        <SubmenuLink label="ZKTECO Biometrics" route="/settings/settings-biometrics" />
                    </View>
                )}

                <Text style={styles.sectionTitle}>REPORT</Text>

                <MenuItem
                    icon={<MaterialCommunityIcons name="chart-box-outline" size={20} color="#666" />}
                    label="Report"
                    hasSubmenu={true}
                    onPress={() => toggleMenu('Report')}
                />
                {expandedMenu === 'Report' && (
                    <View style={styles.submenu}>
                        <SubmenuLink label="Payroll Reports" route="/report/reports-payroll" />
                        <SubmenuLink label="Alphalist Reports" route="/report/reports-alphalist" />
                        <SubmenuLink label="SSS reports" route="/report/reports-sss" />
                    </View>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    sidebar: {
        width: 260,
        backgroundColor: '#ffffff',
        borderRightWidth: 1,
        borderColor: '#e5e7eb',
        display: 'flex',
        flexDirection: 'column',
    },
    logoContainer: {
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderBottomWidth: 1,
        borderColor: '#e5e7eb',
    },
    logoText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#155D74',
    },
    scroll: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: '700',
        color: '#9ca3af',
        paddingHorizontal: 20,
        marginTop: 20,
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginHorizontal: 10,
        marginBottom: 4,
        borderRadius: 6,
    },
    activeMenuItem: {
        backgroundColor: '#155D74',
    },
    menuText: {
        marginLeft: 12,
        fontSize: 14,
        color: '#4b5563',
        fontWeight: '500',
    },
    activeMenuText: {
        color: '#ffffff',
    },
    submenu: {
        paddingLeft: 46,
        paddingVertical: 4,
    },
    submenuItemActive: {
        color: '#155D74',
        fontSize: 13,
        paddingVertical: 8,
        fontWeight: '500',
        flexDirection: 'row',
        alignItems: 'center',
    },
    activeDot: {
        width: 4,
        height: 16,
        backgroundColor: '#155D74',
        marginRight: 8,
        borderRadius: 2,
    },
    submenuItem: {
        color: '#6b7280',
        fontSize: 13,
        paddingVertical: 8,
        fontWeight: '400',
        flexDirection: 'row',
        alignItems: 'center',
    }
});
