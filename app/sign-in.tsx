import { useState, useRef } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import type { TextInput as RNTextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, space, radius, hit } from '../theme';

type Stage = 'phone' | 'otp';

export default function SignIn() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const otpRefs = useRef<(RNTextInput | null)[]>([]);

  async function sendOtp() {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) { setError('Enter a valid 10-digit number.'); return; }
    setError('');
    setLoading(true);
    // TODO: await supabase.auth.signInWithOtp({ phone: `+91${digits}` });
    await new Promise<void>((r) => setTimeout(r, 800));
    setLoading(false);
    setStage('otp');
  }

  async function verifyOtp() {
    const code = otp.join('');
    if (code.length < 6) { setError('Enter the 6-digit code.'); return; }
    setError('');
    setLoading(true);
    // TODO: await supabase.auth.verifyOtp({ phone: `+91${phone}`, token: code, type: 'sms' });
    await new Promise<void>((r) => setTimeout(r, 800));
    setLoading(false);
    router.replace('/(tabs)');
  }

  function onOtpChange(val: string, i: number) {
    const next = [...otp];
    next[i] = val.replace(/\D/g, '').slice(-1);
    setOtp(next);
    if (val && i < 5) otpRefs.current[i + 1]?.focus();
  }

  function onOtpKeyPress(e: { nativeEvent: { key: string } }, i: number) {
    if (e.nativeEvent.key === 'Backspace' && !otp[i] && i > 0) {
      otpRefs.current[i - 1]?.focus();
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.logo}>
        <Text style={styles.logoMark}>â˜•</Text>
        <Text style={styles.logoName}>Kadai</Text>
        <Text style={styles.logoSub}>Meet over chai</Text>
      </View>

      {stage === 'phone' ? (
        <View style={styles.card}>
          <Text style={styles.heading}>Your phone number</Text>
          <Text style={styles.body}>We'll send a one-time code. No spam.</Text>

          <View style={styles.phoneRow}>
            <View style={styles.flag}>
              <Text style={styles.flagText}>ðŸ‡®ðŸ‡³ +91</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={(t) => { setPhone(t); setError(''); }}
              keyboardType="phone-pad"
              maxLength={10}
              placeholder="98765 43210"
              placeholderTextColor={colors.muted}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={sendOtp}
              accessibilityLabel="Phone number"
            />
          </View>

          {!!error && <Text style={styles.error}>{error}</Text>}

          <Pressable
            style={[styles.cta, loading && styles.ctaOff]}
            onPress={sendOtp}
            disabled={loading}
            accessibilityRole="button"
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.ctaText}>Send code</Text>}
          </Pressable>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.heading}>Enter the code</Text>
          <Text style={styles.body}>Sent to +91 {phone}</Text>

          <View style={styles.otpRow}>
            {otp.map((val, i) => (
              <TextInput
                key={i}
                ref={(r) => { otpRefs.current[i] = r; }}
                style={[styles.otpBox, !!val && styles.otpBoxFilled]}
                value={val}
                onChangeText={(v) => onOtpChange(v, i)}
                onKeyPress={(e) => onOtpKeyPress(e, i)}
                keyboardType="number-pad"
                maxLength={1}
                textAlign="center"
                autoFocus={i === 0}
                accessibilityLabel={`Digit ${i + 1}`}
              />
            ))}
          </View>

          {!!error && <Text style={styles.error}>{error}</Text>}

          <Pressable
            style={[styles.cta, loading && styles.ctaOff]}
            onPress={verifyOtp}
            disabled={loading}
            accessibilityRole="button"
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.ctaText}>Confirm</Text>}
          </Pressable>

          <Pressable
            onPress={() => { setStage('phone'); setOtp(['', '', '', '', '', '']); setError(''); }}
            accessibilityRole="button"
            style={styles.link}
          >
            <Text style={styles.linkText}>Change number</Text>
          </Pressable>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper, justifyContent: 'center', padding: space.lg, gap: space.xl },
  logo: { alignItems: 'center', gap: space.xs },
  logoMark: { fontSize: 52 },
  logoName: { fontSize: 36, fontWeight: '900', color: colors.ink },
  logoSub: { fontSize: 15, color: colors.muted, fontWeight: '600' },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: space.xl, gap: space.md },
  heading: { fontSize: 22, fontWeight: '800', color: colors.ink },
  body: { fontSize: 15, color: colors.muted, lineHeight: 21 },
  phoneRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  flag: { backgroundColor: colors.paper, borderRadius: radius.sm, paddingHorizontal: 14, minHeight: hit, justifyContent: 'center' },
  flagText: { fontSize: 15, fontWeight: '700', color: colors.ink },
  phoneInput: {
    flex: 1, minHeight: hit, borderRadius: radius.sm, backgroundColor: colors.paper,
    paddingHorizontal: space.md, fontSize: 20, fontWeight: '700', color: colors.ink, letterSpacing: 2,
  },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  otpBox: {
    flex: 1, minHeight: 56, borderRadius: radius.sm, backgroundColor: colors.paper,
    fontSize: 24, fontWeight: '800', color: colors.ink, borderWidth: 2, borderColor: colors.line,
  },
  otpBoxFilled: { borderColor: colors.leaf, backgroundColor: colors.leafSoft },
  error: { fontSize: 14, color: colors.danger, fontWeight: '600' },
  cta: { minHeight: hit + 4, borderRadius: radius.md, backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center', marginTop: space.xs },
  ctaOff: { opacity: 0.5 },
  ctaText: { fontSize: 17, fontWeight: '800', color: '#fff' },
  link: { alignItems: 'center', paddingVertical: space.sm },
  linkText: { fontSize: 15, color: colors.leaf, fontWeight: '700' },
});
