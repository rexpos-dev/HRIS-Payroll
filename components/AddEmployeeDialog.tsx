import React from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Modal, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface AddEmployeeDialogProps {
    visible: boolean;
    onClose: () => void;
}

export default function AddEmployeeDialog({ visible, onClose }: AddEmployeeDialogProps) {

    const InputGroup = ({ label, required, placeholder, helperText, rightIcon, flexContext = 1 }: any) => (
        <View style={[styles.inputGroup, { flex: flexContext }]}>
            <Text style={styles.label}>
                {label} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <View style={styles.inputWrapper}>
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#9ca3af"
                />
                {rightIcon && (
                    <MaterialCommunityIcons name={rightIcon} size={20} color="#6b7280" style={styles.inputIcon} />
                )}
            </View>
            {helperText && <Text style={styles.helperText}>{helperText}</Text>}
        </View>
    );

    const SelectGroup = ({ label, required, placeholder, helperText, rightIconText, flexContext = 1 }: any) => (
        <View style={[styles.inputGroup, { flex: flexContext }]}>
            <Text style={styles.label}>
                {label} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <Pressable style={styles.selectWrapper}>
                <Text style={styles.selectText}>{placeholder}</Text>
                <MaterialCommunityIcons name="chevron-down" size={20} color="#9ca3af" />
            </Pressable>
            {helperText && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    {rightIconText && <MaterialCommunityIcons name="close" size={12} color="#9ca3af" style={{ marginRight: 2 }} />}
                    <Text style={styles.clearText}>{helperText}</Text>
                </View>
            )}
        </View>
    );

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.dialogContainer}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Add New Employee</Text>
                        <Pressable onPress={onClose} style={styles.closeBtn}>
                            <MaterialCommunityIcons name="close" size={16} color="#fff" />
                        </Pressable>
                    </View>

                    <ScrollView style={styles.body} contentContainerStyle={{ padding: 24 }}>
                        {/* Alert Note */}
                        <View style={styles.alertBox}>
                            <MaterialCommunityIcons name="information-outline" size={18} color="#3b82f6" />
                            <Text style={styles.alertText}>
                                <Text style={{ fontWeight: '700' }}>Note:</Text> A secure password will be automatically generated and sent to the employee's email address.
                            </Text>
                        </View>

                        {/* Tab */}
                        <View style={styles.tabContainer}>
                            <View style={styles.activeTab}>
                                <Text style={styles.activeTabText}>Basic Information</Text>
                            </View>
                        </View>

                        {/* Profile Upload */}
                        <View style={styles.uploadSection}>
                            <View style={styles.avatarPlaceholder}>
                                <Text style={styles.avatarPlaceholderText}>300 x 300</Text>
                            </View>
                            <View style={styles.uploadDetails}>
                                <Text style={styles.uploadTitle}>Upload Profile Image</Text>
                                <Text style={styles.uploadSubtitle}>Image should be below 4 mb</Text>
                                <View style={styles.uploadActions}>
                                    <Pressable style={styles.uploadBtn}>
                                        <Text style={styles.uploadBtnText}>Upload</Text>
                                    </Pressable>
                                    <Pressable style={styles.cancelBtn}>
                                        <Text style={styles.cancelBtnText}>Cancel</Text>
                                    </Pressable>
                                </View>
                            </View>
                        </View>

                        {/* Form Grid */}
                        <View style={styles.row}>
                            <InputGroup label="First Name" required={true} flexContext={1} />
                            <InputGroup label="Last Name" required={true} flexContext={1} />
                            <InputGroup label="Middle Name" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <InputGroup label="Suffix" flexContext={1} />
                            <InputGroup label="Biometrics ID" flexContext={1} />
                            <InputGroup label="Joining Date" required={true} placeholder="mm/dd/yyyy" rightIcon="calendar-blank" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            {/* Employee ID Custom */}
                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Employee ID <Text style={styles.required}>*</Text></Text>
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <Pressable style={[styles.selectWrapper, { flex: 1 }]}>
                                        <Text style={styles.selectText}>Select Prefix</Text>
                                        <MaterialCommunityIcons name="chevron-down" size={20} color="#9ca3af" />
                                    </Pressable>
                                    <Text style={{ color: '#9ca3af' }}>-</Text>
                                    <TextInput style={[styles.input, { flex: 1, backgroundColor: '#f9fafb', color: '#9ca3af' }]} value="Auto-generated" editable={false} />
                                </View>
                            </View>

                            {/* Phone Number Custom */}
                            <View style={[styles.inputGroup, { flex: 2 }]}>
                                <Text style={styles.label}>Phone Number</Text>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: '50%' }}>
                                    <Pressable style={[styles.selectWrapper, { width: 100, borderRightWidth: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0, backgroundColor: '#fff' }]}>
                                        <Text style={[styles.selectText, { color: '#374151', fontSize: 13 }]}>PH +63    </Text>
                                        <MaterialCommunityIcons name="chevron-down" size={16} color="#9ca3af" />
                                    </Pressable>
                                    <TextInput style={[styles.input, { flex: 1, borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }]} placeholder="9123456789" placeholderTextColor="#9ca3af" />
                                </View>
                                <Text style={styles.helperText}>Enter number without country code</Text>
                            </View>
                        </View>

                        <View style={styles.row}>
                            <InputGroup label="Username" required={true} flexContext={1} />
                            <InputGroup label="Email" required={true} helperText="Login credentials will be sent to this email" flexContext={1} />
                            <View style={{ flex: 1 }} /> {/* empty column placeholder to keep grid layout clean if viewing fullscreen */}
                        </View>

                        <View style={styles.row}>
                            <SelectGroup label="Role" required={true} placeholder="Select Role" flexContext={1} />
                            <SelectGroup label="Branch" required={true} placeholder="Select Branch" flexContext={1} />
                            <SelectGroup label="Department" required={true} placeholder="Select Department" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <SelectGroup label="Designation" required={true} placeholder="Select Designation" flexContext={1} />
                            <SelectGroup label="Employment Status" required={true} placeholder="Select Status" flexContext={1} />
                            <SelectGroup label="Employment Type" required={true} placeholder="Select Type" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <SelectGroup label="Reporting To" placeholder="Select an option" helperText="Clear" rightIconText={true} flexContext={1} />
                        </View>

                    </ScrollView>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Pressable style={styles.footerCancelBtn} onPress={onClose}>
                            <Text style={styles.footerCancelText}>Cancel</Text>
                        </Pressable>
                        <Pressable style={styles.footerSaveBtn}>
                            <Text style={styles.footerSaveText}>Save</Text>
                        </Pressable>
                    </View>

                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    dialogContainer: {
        width: '100%',
        maxWidth: 1000,
        maxHeight: '90%',
        backgroundColor: '#ffffff',
        borderRadius: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
        overflow: 'hidden',
        flexDirection: 'column',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
        backgroundColor: '#ffffff',
        borderBottomWidth: 1,
        borderColor: '#e5e7eb',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1f2937',
    },
    closeBtn: {
        width: 24,
        height: 24,
        backgroundColor: '#6b7280',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    body: {
        flex: 1,
    },
    alertBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#eff6ff',
        borderWidth: 1,
        borderColor: '#bfdbfe',
        padding: 12,
        borderRadius: 6,
        marginBottom: 24,
        gap: 8,
    },
    alertText: {
        color: '#3b82f6',
        fontSize: 13,
    },
    tabContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: '#e5e7eb',
        marginBottom: 24,
    },
    activeTab: {
        paddingBottom: 12,
        borderBottomWidth: 2,
        borderColor: '#155d74',
        marginRight: 24,
    },
    activeTabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#155d74',
    },
    uploadSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 32,
    },
    avatarPlaceholder: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#d1d5db',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarPlaceholderText: {
        fontSize: 10,
        color: '#9ca3af',
    },
    uploadDetails: {
        flexDirection: 'column',
        gap: 4,
    },
    uploadTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1f2937',
    },
    uploadSubtitle: {
        fontSize: 12,
        color: '#6b7280',
        marginBottom: 4,
    },
    uploadActions: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },
    uploadBtn: {
        backgroundColor: '#0f3f4e',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 4,
    },
    uploadBtnText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    cancelBtn: {
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
    cancelBtnText: {
        color: '#374151',
        fontSize: 12,
        fontWeight: '600',
    },
    row: {
        flexDirection: Platform.OS === 'web' ? 'row' : 'column',
        gap: 16,
        marginBottom: 16,
    },
    inputGroup: {
        flexDirection: 'column',
        gap: 6,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#374151',
    },
    required: {
        color: '#ef4444',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 6,
        backgroundColor: '#fff',
    },
    input: {
        flex: 1,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 13,
        color: '#1f2937',
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 6,
        backgroundColor: '#fff',
    },
    inputIcon: {
        position: 'absolute',
        right: 12,
    },
    selectWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 6,
        backgroundColor: '#f9fafb',
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    selectText: {
        fontSize: 13,
        color: '#9ca3af',
    },
    helperText: {
        fontSize: 11,
        color: '#9ca3af',
        marginTop: 2,
    },
    clearText: {
        fontSize: 11,
        color: '#9ca3af',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 12,
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderColor: '#e5e7eb',
        backgroundColor: '#fff',
    },
    footerCancelBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 6,
    },
    footerCancelText: {
        color: '#374151',
        fontWeight: '600',
        fontSize: 13,
    },
    footerSaveBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#52828d',
        borderRadius: 6,
    },
    footerSaveText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    }
});
