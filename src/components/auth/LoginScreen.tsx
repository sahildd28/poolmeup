import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, KeyboardAvoidingView, Platform,
  ScrollView, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@constants/theme';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);

  const handleGoogle = () =>
    Alert.alert('Google Sign-In', 'Verifying your @company.com domain...', [
      { text: 'Continue', onPress: onLogin },
    ]);

  const handleEmployee = () =>
    Alert.alert('Employee ID', 'Enter your employee credentials.', [
      { text: 'Continue', onPress: onLogin },
    ]);

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Decorative blobs */}
          <View style={s.blobTL} />
          <View style={s.blobTR} />

          <View style={s.card}>
            {/* Logo */}
            <View style={s.logoRow}>
              <View style={s.logoIcon}><Text style={{ fontSize: 20 }}>🚗</Text></View>
              <Text style={s.logoText}>ZonePool</Text>
            </View>

            <Text style={s.headline}>
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </Text>
            <Text style={s.subheadline}>Corporate Pooling for IT Parks</Text>

            {/* Trust indicators */}
            <View style={s.trustRow}>
              {[{ i: '🏢', l: 'ENTERPRISE' }, { i: '🔒', l: 'ENCRYPTED' }, { i: '✅', l: 'VERIFIED' }]
                .map((b) => (
                  <View key={b.l} style={s.trustBadge}>
                    <Text style={{ fontSize: 22 }}>{b.i}</Text>
                    <Text style={s.trustLabel}>{b.l}</Text>
                  </View>
                ))}
            </View>

            <View style={s.divider} />

            {/* Google */}
            <TouchableOpacity style={s.googleBtn} onPress={handleGoogle} activeOpacity={0.8}>
              <Text style={s.googleG}>G</Text>
              <Text style={s.googleText}>Continue with Google</Text>
            </TouchableOpacity>

            <View style={s.orRow}>
              <View style={s.orLine} />
              <Text style={s.orText}>OR</Text>
              <View style={s.orLine} />
            </View>

            {/* Employee ID */}
            <TouchableOpacity style={s.empBtn} onPress={handleEmployee} activeOpacity={0.85}>
              <Text style={{ fontSize: 18 }}>🪪</Text>
              <Text style={s.empText}>
                {isSignUp ? 'Sign up with Employee ID' : 'Log in with Employee ID'}
              </Text>
            </TouchableOpacity>

            {/* Switch */}
            <View style={s.switchRow}>
              <Text style={s.switchText}>
                {isSignUp ? 'Already have an account?  ' : "Don't have an account?  "}
              </Text>
              <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
                <Text style={s.switchLink}>{isSignUp ? 'Sign In' : 'Sign Up'}</Text>
              </TouchableOpacity>
            </View>

            {/* Zone note */}
            <View style={s.noteBox}>
              <Text style={s.noteText}>
                🏙 Your IT park zone is auto-detected from your verified corporate email
              </Text>
            </View>
          </View>

          <Text style={s.footer}>
            PROTECTED BY CORPORATE SECURITY STANDARDS{'\n'}
            © 2024 ZONEPOOL MOBILITY SYSTEMS
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: Spacing.xl, paddingVertical: Spacing.xxxl },
  blobTL: { position: 'absolute', top: -60, left: -60, width: 200, height: 200, borderRadius: 100, backgroundColor: Colors.surfaceContainer, opacity: 0.5 },
  blobTR: { position: 'absolute', top: 100, right: -80, width: 240, height: 240, borderRadius: 120, backgroundColor: Colors.secondary + '18', opacity: 0.4 },
  card: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.xxl, padding: Spacing.xxl, ...Shadow.lg },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.xxl, gap: Spacing.md },
  logoIcon: { width: 40, height: 40, borderRadius: Radius.md, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  logoText: { fontFamily: Typography.headline, fontWeight: '800', fontSize: 22, color: Colors.primary, letterSpacing: -0.5 },
  headline: { fontFamily: Typography.headline, fontWeight: '800', fontSize: 28, color: Colors.onSurface, letterSpacing: -0.5, marginBottom: Spacing.xs },
  subheadline: { fontFamily: Typography.body, fontSize: 15, color: Colors.onSurfaceVariant, marginBottom: Spacing.lg },
  trustRow: { flexDirection: 'row', gap: Spacing.xl, justifyContent: 'center', marginBottom: Spacing.lg, opacity: 0.5 },
  trustBadge: { alignItems: 'center', gap: 4 },
  trustLabel: { fontFamily: Typography.label, fontSize: 8, fontWeight: '700', color: Colors.onSurfaceVariant, letterSpacing: 0.8 },
  divider: { height: 0.5, backgroundColor: Colors.outlineVariant, marginBottom: Spacing.xl },
  googleBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.md, backgroundColor: Colors.surfaceContainerLow, borderWidth: 0.5, borderColor: Colors.outlineVariant, borderRadius: Radius.lg, paddingVertical: Spacing.lg, marginBottom: Spacing.lg },
  googleG: { fontFamily: Typography.headline, fontWeight: '700', fontSize: 18, color: '#4285F4' },
  googleText: { fontFamily: Typography.body, fontWeight: '500', fontSize: 15, color: Colors.onSurface },
  orRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.lg, gap: Spacing.md },
  orLine: { flex: 1, height: 0.5, backgroundColor: Colors.outlineVariant },
  orText: { fontFamily: Typography.label, fontSize: 11, fontWeight: '700', color: Colors.onSurfaceVariant, letterSpacing: 1.5 },
  empBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.md, backgroundColor: Colors.primary, borderRadius: Radius.lg, paddingVertical: Spacing.lg, marginBottom: Spacing.xl, ...Shadow.sm },
  empText: { fontFamily: Typography.headline, fontWeight: '700', fontSize: 15, color: Colors.onPrimary },
  switchRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.xl },
  switchText: { fontFamily: Typography.body, fontSize: 13, color: Colors.onSurfaceVariant },
  switchLink: { fontFamily: Typography.body, fontSize: 13, fontWeight: '700', color: Colors.secondary },
  noteBox: { backgroundColor: Colors.surfaceContainerLow, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 0.5, borderColor: Colors.outlineVariant },
  noteText: { fontFamily: Typography.body, fontSize: 11, color: Colors.onSurfaceVariant, textAlign: 'center', lineHeight: 17 },
  footer: { fontFamily: Typography.label, fontSize: 9, color: Colors.outline + '99', textAlign: 'center', marginTop: Spacing.xxl, letterSpacing: 0.8, fontWeight: '700', lineHeight: 16 },
});
