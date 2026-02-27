import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { COLORS, SIZES } from '../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { width } = Dimensions.get('window');

const ONBOARDING_DATA = [
    {
        id: '1',
        title: 'Quality',
        description: 'Sell your farm fresh products directly to consumers, cutting out the middleman and reducing emissions of the global supply chain.',
        color: '#5EA25F', // Exact green from Figma
        // An actual image component would go here; we use colored views as placeholders for the illustration
    },
    {
        id: '2',
        title: 'Convenient',
        description: 'Our team of delivery drivers will make sure your orders are picked up on time and exactly when your customers need it.',
        color: '#D5715B', // Exact terracotta/red from Figma
    },
    {
        id: '3',
        title: 'Local',
        description: 'We love the earth and know you do too! Join us in reducing our local carbon footprint one order at a time.',
        color: '#F2C94C', // Exact yellow from Figma
    }
];

export default function OnboardingScreen({ navigation }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);

    const handleNext = () => {
        if (currentIndex < ONBOARDING_DATA.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
        } else {
            navigation.replace('Login');
        }
    };

    const renderItem = ({ item }: { item: typeof ONBOARDING_DATA[0] }) => {
        return (
            <View style={[styles.slide, { width }]}>
                {/* Illustration Placeholder matching the colored arc/theme in Figma */}
                <View style={[styles.imagePlaceholder, { backgroundColor: item.color }]} />

                <View style={styles.textContainer}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={ONBOARDING_DATA}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                bounces={false}
                onScroll={(e) => {
                    const x = e.nativeEvent.contentOffset.x;
                    const index = Math.round(x / width);
                    setCurrentIndex(index);
                }}
                scrollEventThrottle={16}
            />

            <View style={styles.footer}>
                <View style={styles.pagination}>
                    {ONBOARDING_DATA.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                currentIndex === index ? styles.dotActive : null
                            ]}
                        />
                    ))}
                </View>

                <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: ONBOARDING_DATA[currentIndex].color }]}
                    onPress={handleNext}
                >
                    <Text style={styles.actionButtonText}>
                        {currentIndex === ONBOARDING_DATA.length - 1 ? "Join the movement!" : "Continue"}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    slide: {
        flex: 1,
        alignItems: 'center',
    },
    imagePlaceholder: {
        width: '100%',
        height: '55%',
        borderBottomLeftRadius: 100,
        borderBottomRightRadius: 100,
        marginBottom: 40,
        // In reality, this would be an Image component with the specific SVG/Asset
    },
    textContainer: {
        paddingHorizontal: SIZES.padding,
        alignItems: 'center',
    },
    title: {
        fontSize: SIZES.fontXLarge,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 16,
        textAlign: 'center',
    },
    description: {
        fontSize: SIZES.fontMedium,
        color: COLORS.textLight,
        textAlign: 'center',
        lineHeight: 24,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
        paddingBottom: 40,
        paddingTop: 20,
    },
    pagination: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.border,
    },
    dotActive: {
        width: 24,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.text,
    },
    actionButton: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 30,
        minWidth: 120,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionButtonText: {
        color: COLORS.card,
        fontSize: SIZES.fontMedium,
        fontWeight: 'bold',
    }
});
