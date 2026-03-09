import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Header() {
    return (
        <View style={styles.header}>
            <View style={styles.left}>
                <Pressable style={styles.iconBtn}>
                    <MaterialCommunityIcons name="menu-open" size={24} color="#64748b" />
                </Pressable>
            </View>
            <View style={styles.right}>
                <Pressable style={styles.iconBtn}>
                    <MaterialCommunityIcons name="fullscreen" size={22} color="#64748b" />
                </Pressable>
                <Pressable style={styles.iconBtn}>
                    <MaterialCommunityIcons name="bell-outline" size={22} color="#64748b" />
                </Pressable>

                <View style={styles.avatar} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        height: 60,
        backgroundColor: '#ffffff',
        borderBottomWidth: 1,
        borderColor: '#e5e7eb',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        zIndex: 10,
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBtn: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 18,
    },
    right: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    avatar: {
        width: 32,
        height: 32,
        backgroundColor: '#e5e7eb',
        borderRadius: 16,
        marginLeft: 4,
    }
});
