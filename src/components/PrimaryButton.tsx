import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface PrimaryButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ title, loading, style, disabled, ...props }) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                disabled || loading ? styles.disabled : null,
                style,
            ]}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={COLORS.background} />
            ) : (
                <Text style={styles.title}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: COLORS.primary,
        paddingVertical: 18, // taller button per Figma
        paddingHorizontal: SIZES.padding,
        borderRadius: 30, // fully rounded pill shape or very rounded rectangle (Figma shows ~30px)
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    disabled: {
        opacity: 0.7,
    },
    title: {
        color: COLORS.background,
        fontSize: SIZES.fontMedium,
        fontWeight: 'bold',
    },
});
