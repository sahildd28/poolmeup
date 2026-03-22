import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors, Typography, Radius, Spacing, Shadow } from '@constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'women';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: string;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

const VARIANT: Record<ButtonVariant, { bg: string; text: string; border?: string }> = {
  primary:   { bg: Colors.primaryContainer, text: Colors.onPrimary },
  secondary: { bg: Colors.surfaceContainerLow, text: Colors.onSurface, border: Colors.outlineVariant },
  ghost:     { bg: 'transparent', text: Colors.secondary, border: Colors.outlineVariant },
  danger:    { bg: Colors.errorContainer, text: Colors.error },
  women:     { bg: Colors.womenAccent, text: '#ffffff' },
};

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  leftIcon,
  style,
  labelStyle,
}) => {
  const { bg, text, border } = VARIANT[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        styles.btn,
        { backgroundColor: bg, borderWidth: border ? 0.5 : 0, borderColor: border },
        disabled && styles.disabled,
        variant === 'primary' && Shadow.sm,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={text} />
      ) : (
        <>
          {leftIcon && <Text style={[styles.icon]}>{leftIcon}</Text>}
          <Text style={[styles.label, { color: text }, labelStyle]}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  disabled: { opacity: 0.45 },
  icon: { fontSize: 17 },
  label: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
  },
});
