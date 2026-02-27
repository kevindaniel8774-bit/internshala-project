import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { InputField } from '../components/InputField';
import { PrimaryButton } from '../components/PrimaryButton';
import { login } from '../api/auth';
import { saveToken } from '../storage/token';
import { COLORS, SIZES } from '../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSocialLogin = async (provider: 'google' | 'apple' | 'facebook') => {
        try {
            setLoading(true);
            // Simulate social login delay
            await new Promise(resolve => setTimeout(resolve, 800));

            // Generate a random mock social ID for testing, you could make it deterministic based on the email
            const mockSocialId = `${provider}_mock_id_` + Math.floor(Math.random() * 1000);

            const data: any = {
                email: `${provider}_user@mock.com`, // We don't have a real email since we aren't opening a true oauth popup
                password: "dummy_password", // The backend might require this depending on its configuration
                role: "farmer",
                device_token: "dummy_device_token",
                type: provider,
                social_id: mockSocialId
            };

            const response = await login(data);
            if (response.success === 'true' || response.success === true) {
                if (response.token) {
                    await saveToken(response.token);
                    navigation.replace('Home');
                } else {
                    Alert.alert('Error', 'No token found in response');
                }
            } else {
                Alert.alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} Login Failed`, response.message || 'Mock social login failed');
            }
        } catch (error: any) {
            Alert.alert(`Mock ${provider} Login Error`, error.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Validation Error', 'Please enter email and password');
            return;
        }

        try {
            setLoading(true);
            const data: any = {
                email,
                password,
                role: "farmer", // using default based on api sample payload
                device_token: "dummy_device_token",
                type: "email",
                social_id: "dummy_social_id"
            };

            const response = await login(data);
            if (response.success === 'true' || response.success === true) {
                if (response.token) {
                    await saveToken(response.token);
                    navigation.replace('Home');
                } else {
                    Alert.alert('Error', 'No token found in response');
                }
            } else {
                Alert.alert('Login Failed', response.message || 'Invalid credentials');
            }
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
                <Text style={styles.logoText}>FarmerEats</Text>

                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Welcome back!</Text>
                    <View style={styles.subtitleRow}>
                        <Text style={styles.subtitle}>New here? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.linkText}>Create account</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formContainer}>
                    <InputField
                        placeholder="Email Address"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        icon="at"
                    />

                    <InputField
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        icon="lock-outline"
                        rightComponent={
                            <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword', {})}>
                                <Text style={styles.forgotText}>Forgot?</Text>
                            </TouchableOpacity>
                        }
                    />

                    <PrimaryButton
                        title="Login"
                        onPress={handleLogin}
                        loading={loading}
                        style={styles.button}
                    />
                </View>

                <View style={styles.socialContainer}>
                    <Text style={styles.orText}>or login with</Text>
                    <View style={styles.socialButtonsRow}>
                        <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('google')} disabled={loading}>
                            <MaterialCommunityIcons name="google" size={24} color={COLORS.text} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('apple')} disabled={loading}>
                            <MaterialCommunityIcons name="apple" size={24} color={COLORS.text} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('facebook')} disabled={loading}>
                            <MaterialCommunityIcons name="facebook" size={24} color="#1877F2" />
                        </TouchableOpacity>
                    </View>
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
    scroll: {
        padding: SIZES.padding,
        flexGrow: 1,
        justifyContent: 'space-between', // Distribute space
    },
    logoText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
        marginTop: 20,
        marginBottom: 40,
    },
    headerContainer: {
        marginBottom: 32,
    },
    title: {
        fontSize: SIZES.fontXLarge,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 8,
    },
    subtitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    subtitle: {
        fontSize: SIZES.fontMedium,
        color: COLORS.textLight,
    },
    linkText: {
        fontSize: SIZES.fontMedium,
        color: COLORS.primary,
        fontWeight: '500',
    },
    formContainer: {
        marginBottom: 40,
    },
    button: {
        marginTop: 16,
    },
    forgotText: {
        color: COLORS.primary,
        fontSize: SIZES.fontSmall,
        fontWeight: '500',
    },
    socialContainer: {
        alignItems: 'center',
        paddingBottom: 20,
    },
    orText: {
        color: COLORS.textLight,
        fontSize: SIZES.fontSmall,
        marginBottom: 20,
    },
    socialButtonsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
    },
    socialButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.card,
    }
});
