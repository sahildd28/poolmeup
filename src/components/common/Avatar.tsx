import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Typography, Radius } from '@constants/theme';

interface AvatarProps {
  initials: string;
  size?: number;
  bg?: string;
  textColor?: string;
  borderColor?: string;
  style?: ViewStyle;
  showOnlineDot?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  size = 44,
  bg = Colors.surfaceContainerHigh,
  textColor = Colors.secondary,
  borderColor,
  style,
  showOnlineDot = false,
}) => {
  const fontSize = size * 0.32;

  return (
    <View
      style={[
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          borderWidth: borderColor ? 2 : 0,
          borderColor: borderColor ?? 'transparent',
        },
        style,
      ]}
    >
      <Text style={[styles.text, { fontSize, color: textColor }]}>
        {initials}
      </Text>
      {showOnlineDot && (
        <View
          style={[
            styles.dot,
            { width: size * 0.22, height: size * 0.22, borderRadius: size * 0.11 },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  text: {
    fontFamily: Typography.headline,
    fontWeight: '700',
  },
  dot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    backgroundColor: Colors.tertiaryFixedDim,
    borderWidth: 2,
    borderColor: Colors.background,
  },
});
