import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { InputField } from '../components/InputField';
import { PrimaryButton } from '../components/PrimaryButton';
import { register } from '../api/auth';
import { saveToken } from '../storage/token';
import { COLORS, SIZES } from '../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const TOTAL_STEPS = 4;

export default function RegisterScreen({ navigation }: Props) {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    // Step 1: Contact
    const [formData, setFormData] = useState({
        full_name: '', email: '', phone: '', password: '', confirm_password: '',
        // Step 2: Farm Info
        business_name: '', informal_name: '', address: '', city: '', state: '', zip_code: '',
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (step === 1) {
            const { full_name, email, phone, password, confirm_password } = formData;
            if (!full_name || !email || !phone || !password || !confirm_password) {
                Alert.alert('Validation Error', 'All fields are required.');
                return;
            }
            if (password !== confirm_password) {
                Alert.alert('Validation Error', 'Passwords do not match.');
                return;
            }
        }
        if (step < TOTAL_STEPS) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleRegister = async () => {
        try {
            setLoading(true);
            const payload = {
                ...formData,
                role: 'farmer',
                registration_proof: "dummy.pdf",
                business_hours: { mon: ["8:00am - 10:00am"] },
                device_token: "dummy",
                type: "email",
                social_id: "dummy_social_id_123"
            };

            const response = await register(payload);
            if (response.success === 'true' || response.success === true) {
                if (response.token) {
                    await saveToken(response.token);
                    Alert.alert('Success', 'Registration successful!');
                    navigation.replace('Home');
                } else {
                    Alert.alert('Success', 'Registration successful! Please login.');
                    navigation.replace('Login');
                }
            } else {
                Alert.alert('Registration Failed', response.message || 'Something went wrong');
            }
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerBar}>
                <Text style={styles.logoText}>FarmerEats</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                <View style={styles.headerContainer}>
                    <Text style={styles.subtitleSmall}>Signup {step} of {TOTAL_STEPS}</Text>
                    <Text style={styles.title}>Welcome!</Text>

                    <View style={styles.progressContainer}>
                        {[...Array(TOTAL_STEPS)].map((_, index) => (
                            <View key={index} style={[styles.progressDot, step >= index + 1 ? styles.progressDotActive : null]} />
                        ))}
                    </View>
                </View>

                {step === 1 && (
                    <View style={styles.formContainer}>
                        <InputField
                            placeholder="Full Name"
                            value={formData.full_name}
                            onChangeText={v => handleChange('full_name', v)}
                            icon="account-outline"
                        />
                        <InputField
                            placeholder="Email Address"
                            value={formData.email}
                            onChangeText={v => handleChange('email', v)}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            icon="at"
                        />
                        <InputField
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChangeText={v => handleChange('phone', v)}
                            keyboardType="phone-pad"
                            icon="phone-outline"
                        />
                        <InputField
                            placeholder="Password"
                            value={formData.password}
                            onChangeText={v => handleChange('password', v)}
                            secureTextEntry
                            icon="lock-outline"
                        />
                        <InputField
                            placeholder="Re-enter Password"
                            value={formData.confirm_password}
                            onChangeText={v => handleChange('confirm_password', v)}
                            secureTextEntry
                            icon="lock-check-outline"
                        />
                    </View>
                )}

                {step === 2 && (
                    <View style={styles.formContainer}>
                        <InputField placeholder="Business Name" value={formData.business_name} onChangeText={v => handleChange('business_name', v)} icon="tag-outline" />
                        <InputField placeholder="Informal Name" value={formData.informal_name} onChangeText={v => handleChange('informal_name', v)} icon="tag-text-outline" />
                        <InputField placeholder="Street Address" value={formData.address} onChangeText={v => handleChange('address', v)} icon="home-outline" />
                        <InputField placeholder="City" value={formData.city} onChangeText={v => handleChange('city', v)} icon="map-marker-outline" />
                        <View style={styles.row}>
                            <InputField placeholder="State" value={formData.state} onChangeText={v => handleChange('state', v)} style={{ flex: 1, marginRight: 8 }} />
                            <InputField placeholder="Zip Code" value={formData.zip_code} onChangeText={v => handleChange('zip_code', v)} keyboardType="numeric" style={{ flex: 1 }} />
                        </View>
                    </View>
                )}

                {step === 3 && (
                    <View style={styles.formContainer}>
                        <Text style={styles.sectionTitle}>Verification</Text>
                        <Text style={styles.sectionDesc}>Attached proof of registration</Text>
                        <TouchableOpacity style={styles.uploadBox}>
                            <MaterialCommunityIcons name="camera-outline" size={32} color={COLORS.textLight} />
                            <Text style={styles.uploadText}>Attach Document</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {step === 4 && (
                    <View style={styles.formContainer}>
                        <Text style={styles.sectionTitle}>Business Hours</Text>
                        <Text style={styles.sectionDesc}>Choose the hours your farm is open for pickups. This will allow customers to order deliveries.</Text>
                        {/* Simplified Hours for Demo */}
                        <View style={styles.hoursGrid}>
                            {['M', 'T', 'W', 'Th', 'F', 'S', 'Su'].map((day, i) => (
                                <TouchableOpacity key={i} style={[styles.dayButton, i === 0 ? styles.dayButtonActive : null]}>
                                    <Text style={[styles.dayText, i === 0 ? styles.dayTextActive : null]}>{day}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <View style={styles.timeSlots}>
                            <View style={styles.timeSlotActive}><Text style={styles.timeTextActive}>8:00am - 10:00am</Text></View>
                            <View style={styles.timeSlot}><Text style={styles.timeText}>10:00am - 1:00pm</Text></View>
                        </View>
                    </View>
                )}

                <View style={styles.actionRow}>
                    {step > 1 ? (
                        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                            <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
                        </TouchableOpacity>
                    ) : <View style={{ width: 50 }} />} {/* Empty spacer */}

                    <PrimaryButton
                        title={step === TOTAL_STEPS ? "Submit" : "Continue"}
                        onPress={step === TOTAL_STEPS ? handleRegister : handleNext}
                        loading={loading}
                        style={styles.continueButton}
                    />
                </View>

                {step === 1 && (
                    <View style={styles.footer}>
                        <Text style={{ color: COLORS.textLight }}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.footerLink}>Login</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    headerBar: { paddingHorizontal: SIZES.padding, paddingTop: 16 },
    logoText: { fontSize: 16, fontWeight: 'bold', color: COLORS.text },
    scroll: { padding: SIZES.padding, flexGrow: 1, paddingBottom: 40 },
    headerContainer: { marginBottom: 32, marginTop: 20 },
    subtitleSmall: { fontSize: SIZES.fontSmall, color: COLORS.textLight, fontWeight: '500', marginBottom: 8 },
    title: { fontSize: SIZES.fontXLarge, fontWeight: '800', color: COLORS.text, marginBottom: 16 },
    progressContainer: { flexDirection: 'row', gap: 6 },
    progressDot: { height: 6, width: 24, borderRadius: 3, backgroundColor: COLORS.border },
    progressDotActive: { backgroundColor: COLORS.primary },
    formContainer: { flex: 1, marginBottom: 32 },
    row: { flexDirection: 'row', width: '100%' },
    sectionTitle: { fontSize: SIZES.fontLarge, fontWeight: '700', color: COLORS.text, marginBottom: 8 },
    sectionDesc: { fontSize: SIZES.fontSmall, color: COLORS.textLight, marginBottom: 24, lineHeight: 20 },
    uploadBox: { width: '100%', height: 120, borderRadius: 12, backgroundColor: COLORS.inputBackground, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed' },
    uploadText: { marginTop: 8, color: COLORS.textLight, fontWeight: '500' },
    hoursGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
    dayButton: { width: 40, height: 40, borderRadius: 8, backgroundColor: COLORS.inputBackground, justifyContent: 'center', alignItems: 'center' },
    dayButtonActive: { backgroundColor: COLORS.primary },
    dayText: { color: COLORS.text, fontWeight: '500' },
    dayTextActive: { color: COLORS.background, fontWeight: '500' },
    timeSlots: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    timeSlot: { paddingVertical: 12, paddingHorizontal: 16, backgroundColor: COLORS.inputBackground, borderRadius: 8 },
    timeSlotActive: { paddingVertical: 12, paddingHorizontal: 16, backgroundColor: '#F1E3E0', borderRadius: 8 },
    timeText: { color: COLORS.text },
    timeTextActive: { color: COLORS.primary, fontWeight: '600' },
    actionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
    backButton: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
    continueButton: { flex: 1, marginLeft: 16 },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 32 },
    footerLink: { color: COLORS.primary, fontWeight: '600' }
});
