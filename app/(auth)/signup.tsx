import { router } from 'expo-router';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius } from '@constants/theme';

export default function SignupRoute() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up with your corporate email to get zone-verified access.
        </Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => router.replace('/(auth)/login')}
        >
          <Text style={styles.btnText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, padding: Spacing.xl, justifyContent: 'center' },
  back: { position: 'absolute', top: Spacing.xl, left: Spacing.xl },
  backText: { fontFamily: Typography.body, fontSize: 16, color: Colors.secondary },
  title: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 28,
    color: Colors.onSurface,
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontFamily: Typography.body,
    fontSize: 15,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
    marginBottom: Spacing.xxl,
  },
  btn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
  },
  btnText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 15,
    color: Colors.onPrimary,
  },
});
