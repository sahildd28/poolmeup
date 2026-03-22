import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Typography, Radius, Spacing } from '@constants/theme';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'women' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string }> = {
  primary:   { bg: Colors.tertiaryContainer,    text: Colors.onTertiaryContainer },
  secondary: { bg: Colors.secondaryFixed,        text: Colors.secondary },
  success:   { bg: Colors.tertiaryFixedDim + '30', text: Colors.tertiary },
  warning:   { bg: '#fef3c7',                   text: '#92400e' },
  error:     { bg: Colors.errorContainer,        text: Colors.onErrorContainer },
  women:     { bg: '#fce7f3',                   text: Colors.womenAccentDark },
  neutral:   { bg: Colors.surfaceContainerHigh,  text: Colors.onSurfaceVariant },
};

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'neutral',
  style,
}) => {
  const { bg, text } = VARIANT_STYLES[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[styles.label, { color: text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
