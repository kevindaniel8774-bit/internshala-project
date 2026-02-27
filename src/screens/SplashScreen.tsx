import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getToken } from '../storage/token';
import { COLORS, SIZES } from '../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
    const fadeAnim = new Animated.Value(0);

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }).start();

        const checkToken = async () => {
            // Small delay for splash effect
            setTimeout(async () => {
                const token = await getToken();
                if (token) {
                    navigation.replace('Home');
                } else {
                    navigation.replace('Onboarding'); // Go to onboarding instead of login directly
                }
            }, 2000);
        };

        checkToken();
    }, []);

    return (
        <View style={styles.container}>
            <Animated.View style={{ opacity: fadeAnim }}>
                <Text style={styles.logoText}>FarmerEats</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background, // Match Figma white/cream background
    },
    logoText: {
        fontSize: SIZES.fontXLarge,
        color: COLORS.text, // Match Figma dark text
        fontWeight: 'bold',
    },
});
