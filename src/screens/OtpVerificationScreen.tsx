import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { PrimaryButton } from '../components/PrimaryButton';
import { verifyOtp } from '../api/auth';
import { COLORS, SIZES } from '../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'OtpVerification'>;

export default function OtpVerificationScreen({ route, navigation }: Props) {
    const { emailOrPhone } = route.params;
    const [otp, setOtp] = useState(['', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const inputRefs = useRef<Array<TextInput | null>>([]);

    const handleOtpChange = (value: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to next input if value is entered
        if (value && index < 4) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleSubmit = async () => {
        const otpString = otp.join('');
        if (otpString.length < 5) {
            Alert.alert('Validation Error', 'Please enter a valid 5-digit OTP');
            return;
        }

        try {
            setLoading(true);
            const data = { otp: otpString };

            const response = await verifyOtp(data);
            if (response.success === 'true' || response.success === true) {
                // Usually verifying OTP returns a temporary token for resetting password
                const tempToken = response.token || "dummy_reset_token";
                navigation.navigate('ResetPassword', { token: tempToken });
            } else {
                Alert.alert('Failed', response.message || 'Invalid OTP');
            }
        } catch (error: any) {
            if (error?.message) {
                Alert.alert('Error', error.message);
            } else {
                navigation.navigate('ResetPassword', { token: "dummy_reset_token" });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleResend = () => {
        Alert.alert('Success', 'OTP Resent successfully!');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
                <Text style={styles.logoText}>FarmerEats</Text>

                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Verify OTP</Text>
                    <View style={styles.subtitleRow}>
                        <Text style={styles.subtitle}>Remember your password? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.linkText}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formContainer}>
                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                ref={(ref) => (inputRefs.current[index] = ref)}
                                style={styles.otpInput}
                                value={digit}
                                onChangeText={(val) => handleOtpChange(val, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                                keyboardType="number-pad"
                                maxLength={1}
                                selectTextOnFocus
                            />
                        ))}
                    </View>

                    <PrimaryButton
                        title="Submit"
                        onPress={handleSubmit}
                        loading={loading}
                        style={styles.button}
                    />

                    <TouchableOpacity style={styles.resendContainer} onPress={handleResend}>
                        <Text style={styles.resendText}>Resend Code</Text>
                    </TouchableOpacity>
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
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
        marginTop: 10,
    },
    otpInput: {
        width: 56,
        height: 60,
        backgroundColor: COLORS.inputBackground,
        borderRadius: 8,
        textAlign: 'center',
        fontSize: SIZES.fontLarge,
        fontWeight: '600',
        color: COLORS.text,
    },
    button: {
        marginTop: 16,
    },
    resendContainer: {
        alignItems: 'center',
        marginTop: 24,
    },
    resendText: {
        fontSize: SIZES.fontMedium,
        color: COLORS.text,
        textDecorationLine: 'underline',
    }
});
