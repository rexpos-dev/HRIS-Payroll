import React from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Modal, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface AddBranchDialogProps {
    visible: boolean;
    onClose: () => void;
}

export default function AddBranchDialog({ visible, onClose }: AddBranchDialogProps) {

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

    const TextAreaGroup = ({ label, placeholder, flexContext = 1 }: any) => (
        <View style={[styles.inputGroup, { flex: flexContext }]}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputWrapper}>
                <TextInput
                    style={[styles.input, { height: 80, textAlignVertical: 'top', paddingTop: 12 }]}
                    placeholder={placeholder}
                    placeholderTextColor="#9ca3af"
                    multiline
                    numberOfLines={4}
                />
            </View>
        </View>
    );

    const SelectGroup = ({ label, required, placeholder, helperText, flexContext = 1 }: any) => (
        <View style={[styles.inputGroup, { flex: flexContext }]}>
            <Text style={styles.label}>
                {label} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <Pressable style={styles.selectWrapper}>
                <Text style={styles.selectText}>{placeholder}</Text>
                <MaterialCommunityIcons name="chevron-down" size={20} color="#6b7280" />
            </Pressable>
            {helperText && <Text style={styles.clearText}>      <MaterialCommunityIcons name="close" size={12} color="#9ca3af" /> {helperText}</Text>}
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
                        <Text style={styles.headerTitle}>View Branch</Text>
                        <Pressable onPress={onClose} style={styles.closeBtn}>
                            <MaterialCommunityIcons name="close" size={16} color="#fff" />
                        </Pressable>
                    </View>

                    <ScrollView style={styles.body} contentContainerStyle={{ padding: 24 }}>
                        {/* Profile/Logo Preview */}
                        <View style={styles.logoPreviewSection}>
                            <View style={styles.logoPreviewCircle}>
                                <MaterialCommunityIcons name="lightning-bolt" size={32} color="#10b981" />
                            </View>
                            <View style={styles.logoPreviewDetails}>
                                <Text style={styles.logoPreviewTitle}>Branch Logo</Text>
                                <Text style={styles.logoPreviewSubtitle}>Preview only</Text>
                            </View>
                        </View>

                        {/* Form Grid */}
                        <View style={styles.row}>
                            <InputGroup label="Name" placeholder="Head Office" flexContext={1} />
                            <InputGroup label="Contact Number" placeholder="+63 2 8123 4567" flexContext={1} />
                            <SelectGroup label="Branch Type" placeholder="Main" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <InputGroup label="Wage Order" placeholder="NCR-24" flexContext={1} />
                            <InputGroup label="TIN" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <TextAreaGroup label="Address(Location)" placeholder="Corporate Headquarters" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <SelectGroup label="SSS Contribution Type" placeholder="System Computation" flexContext={1} />
                            <SelectGroup label="Philhealth Contribution Type" placeholder="System Computation" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <SelectGroup label="Pag-ibig Contribution Type" placeholder="System Computation" flexContext={1} />
                            <SelectGroup label="Withholding Tax Contribution Type" placeholder="System Computation" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <InputGroup label="Basic Salary" flexContext={1} />
                            <SelectGroup label="Salary Type" placeholder="Select" flexContext={1} />
                        </View>

                        <View style={styles.row}>
                            <SelectGroup label="Work Days Per Year" placeholder="261" flexContext={1} />
                            <SelectGroup label="Salary Computation Type" placeholder="Monthly" flexContext={1} />
                            <SelectGroup label="SSS Contribution Template" placeholder="2025" flexContext={1} />
                        </View>

                    </ScrollView>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Pressable style={styles.footerCloseBtn} onPress={onClose}>
                            <Text style={styles.footerCloseBtnText}>Close</Text>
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
        padding: 20,
    },
    dialogContainer: {
        width: '100%',
        maxWidth: 700,
        maxHeight: '90%',
        backgroundColor: '#ffffff',
        borderRadius: 8,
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
        padding: 20,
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
    logoPreviewSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
        padding: 16,
        backgroundColor: '#f8fafc',
        borderRadius: 8,
    },
    logoPreviewCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e5e7eb',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoPreviewDetails: {
        flexDirection: 'column',
    },
    logoPreviewTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1e3a8a',
    },
    logoPreviewSubtitle: {
        fontSize: 12,
        color: '#64748b',
        marginTop: 4,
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
        fontSize: 14,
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
        fontSize: 14,
        color: '#9ca3af',
    },
    helperText: {
        fontSize: 11,
        color: '#6b7280',
        marginTop: 2,
    },
    clearText: {
        fontSize: 11,
        color: '#9ca3af',
        marginTop: 2,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 12,
        padding: 16,
        borderTopWidth: 1,
        borderColor: '#e5e7eb',
        backgroundColor: '#fff',
    },
    footerCloseBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#f8fafc',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 6,
    },
    footerCloseBtnText: {
        color: '#0f172a',
        fontWeight: '600',
        fontSize: 13,
    },
});
