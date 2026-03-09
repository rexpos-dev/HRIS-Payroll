import React from 'react';
import { View, Text, StyleSheet, Pressable, Modal, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface UploadEmployeeDialogProps {
    visible: boolean;
    onClose: () => void;
}

export default function UploadEmployeeDialog({ visible, onClose }: UploadEmployeeDialogProps) {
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
                        <Text style={styles.headerTitle}>Upload Employees via CSV</Text>
                        <Pressable onPress={onClose} style={styles.closeBtn}>
                            <MaterialCommunityIcons name="close" size={20} color="#1f2937" />
                        </Pressable>
                    </View>

                    {/* Body */}
                    <View style={styles.body}>
                        <Text style={styles.label}>Select CSV File</Text>

                        <View style={styles.fileInputContainer}>
                            <Pressable style={styles.chooseFileBtn}>
                                <Text style={styles.chooseFileText}>Choose File</Text>
                            </Pressable>
                            <View style={styles.fileNameDisplay}>
                                <Text style={styles.fileNameText}>No file chosen</Text>
                            </View>
                        </View>

                        <Text style={styles.helperText}>
                            Follow the format. <Text style={styles.linkText}>Download sample</Text>
                        </Text>
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Pressable style={styles.footerUploadBtn}>
                            <Text style={styles.footerUploadText}>Upload</Text>
                        </Pressable>
                        <Pressable style={styles.footerCancelBtn} onPress={onClose}>
                            <Text style={styles.footerCancelText}>Close</Text>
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
        maxWidth: 500, // Smaller width for this dialog compared to Add Employee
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
        color: '#1f2937', // Dark blueish gray as seen in screenshot
    },
    closeBtn: {
        padding: 4,
    },
    body: {
        padding: 24,
        paddingBottom: 32, // Extra padding at bottom of body before footer
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
    },
    fileInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 8,
    },
    chooseFileBtn: {
        backgroundColor: '#f3f4f6', // Light gray background
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRightWidth: 1,
        borderColor: '#d1d5db',
    },
    chooseFileText: {
        fontSize: 14,
        color: '#6b7280',
    },
    fileNameDisplay: {
        flex: 1,
        backgroundColor: '#ffffff',
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    fileNameText: {
        fontSize: 14,
        color: '#1f2937',
    },
    helperText: {
        fontSize: 12,
        color: '#6b7280',
    },
    linkText: {
        color: '#1f2937',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderColor: '#e5e7eb',
        backgroundColor: '#ffffff',
    },
    footerUploadBtn: {
        backgroundColor: '#0f3f4e', // Primary dark teal
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 4,
    },
    footerUploadText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 14,
    },
    footerCancelBtn: {
        backgroundColor: '#f9fafb', // Very light gray background
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 4,
    },
    footerCancelText: {
        color: '#1f2937',
        fontWeight: '600',
        fontSize: 14,
    }
});
