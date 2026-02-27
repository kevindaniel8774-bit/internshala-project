import React, { ReactNode } from 'react';
import { TextInput, StyleSheet, View, Text, TextInputProps, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

interface InputFieldProps extends TextInputProps {
    label?: string;
    error?: string;
    icon?: keyof typeof MaterialCommunityIcons.glyphMap;
    rightComponent?: ReactNode;
}

export const InputField: React.FC<InputFieldProps> = ({
    label,
    error,
    icon,
    rightComponent,
    style,
    ...props
}) => {
    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={[styles.inputContainer, error ? styles.inputError : null, style]}>
                {icon && (
                    <MaterialCommunityIcons
                        name={icon}
                        size={20}
                        color={COLORS.textLight}
                        style={styles.icon}
                    />
                )}
                <TextInput
                    style={styles.input}
                    placeholderTextColor={COLORS.textLight}
                    {...props}
                />
                {rightComponent && (
                    <View style={styles.rightContainer}>
                        {rightComponent}
                    </View>
                )}
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        width: '100%',
    },
    label: {
        fontSize: SIZES.fontMedium,
        color: COLORS.text,
        marginBottom: 8,
        fontWeight: '500',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.inputBackground,
        borderRadius: SIZES.radius,
        paddingHorizontal: 16,
        minHeight: 56, // Tall inputs per Figma
    },
    icon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: SIZES.fontSmall, // Figma inputs often use slightly smaller text
        color: COLORS.text,
        paddingVertical: 16, // Fill vertical space
    },
    rightContainer: {
        marginLeft: 8,
    },
    inputError: {
        borderWidth: 1,
        borderColor: COLORS.error,
    },
    errorText: {
        color: COLORS.error,
        fontSize: SIZES.fontSmall,
        marginTop: 4,
    },
});
