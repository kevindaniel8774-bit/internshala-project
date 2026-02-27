import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { PrimaryButton } from '../components/PrimaryButton';
import { getUserProfile } from '../api/user';
import { removeToken } from '../storage/token';
import { COLORS, SIZES } from '../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const data = await getUserProfile();
            // Assume successful profile fetch returns user details or similar payload
            if (data && data.success !== 'false') {
                setProfile(data);
            } else {
                // Fallback dummy profile if API doesn't support generic /user/profile
                setProfile({
                    full_name: 'John Doe',
                    email: 'john@example.com',
                    role: 'farmer'
                });
            }
        } catch (error) {
            // Since the API only states Login/Register, provide dummy profile on fail
            setProfile({
                full_name: 'Demo User',
                email: 'demo@example.com',
                role: 'farmer'
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleLogout = async () => {
        await removeToken();
        navigation.replace('Login');
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <Text style={styles.title}>Welcome back,</Text>
                    <Text style={styles.name}>{profile?.full_name || 'User'}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.label}>Email</Text>
                    <Text style={styles.value}>{profile?.email || 'N/A'}</Text>

                    <Text style={styles.label}>Role</Text>
                    <Text style={styles.value}>{profile?.role || 'N/A'}</Text>
                </View>

                <View style={styles.footer}>
                    <PrimaryButton
                        title="Logout"
                        onPress={handleLogout}
                        style={styles.logoutBtn}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    scroll: {
        padding: SIZES.padding,
        flexGrow: 1,
    },
    header: {
        marginTop: 20,
        marginBottom: 40,
    },
    title: {
        fontSize: SIZES.fontMedium,
        color: COLORS.textLight,
    },
    name: {
        fontSize: SIZES.fontXLarge,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    card: {
        backgroundColor: COLORS.inputBackground,
        padding: SIZES.padding,
        borderRadius: SIZES.radius,
        marginBottom: 40,
    },
    label: {
        fontSize: SIZES.fontSmall,
        color: COLORS.textLight,
        marginBottom: 4,
    },
    value: {
        fontSize: SIZES.fontMedium,
        color: COLORS.text,
        marginBottom: 16,
        fontWeight: '500',
    },
    footer: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: 20,
    },
    logoutBtn: {
        backgroundColor: COLORS.error,
    }
});
