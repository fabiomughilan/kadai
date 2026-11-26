import { useState } from 'react';
import {
  View, Text, TextInput, Pressable, ScrollView,
  StyleSheet, ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, space, radius, hit } from '../../theme';

const TOPICS = ['Open to new people', 'Quiet table', 'Chai & chat', 'Work from cafÃ©', 'Language exchange'];
const LIMITS = [2, 3, 4, 5, 6, 8];

const TIME_OPTIONS = [
  { label: 'In 1 hr', offsetH: 1 },
  { label: 'In 2 hrs', offsetH: 2 },
  { label: 'Evening 6 pm', fixedH: 18 },
  { label: 'Evening 7 pm', fixedH: 19 },
  { label: 'Evening 8 pm', fixedH: 20 },
];

export default function NewPlan() {
  const router = useRouter();
  const [shopName, setShopName] = useState('');
  const [area, setArea] = useState('');
  const [timeIdx, setTimeIdx] = useState<number | null>(null);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [limit, setLimit] = useState(4);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function validate(): boolean {
    if (!shopName.trim()) { setError('Add the shop\'s name.'); return false; }
    if (timeIdx === null) { setError('Choose a time.'); return false; }
    return true;
  }

  async function post() {
    if (!validate()) return;
    setError('');
    setLoading(true);
    // TODO: insert into Supabase plans table
    await new Promise<void>((r) => setTimeout(r, 900));
    setLoading(false);
    router.back();
  }

  return (
    <View style={styles.screen}>
      <View style={styles.nav}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" style={styles.navBtn}>
          <Text style={styles.navCancel}>Cancel</Text>
        </Pressable>
        <Text style={styles.navTitle}>New plan</Text>
        <View style={{ width: 64 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.section}>
          <Text style={styles.label}>Where?</Text>
          <TextInput
            style={styles.input}
            value={shopName}
            onChangeText={(t) => { setShopName(t); setError(''); }}
            placeholder="Tea shop or cafÃ© name"
            placeholderTextColor={colors.muted}
            returnKeyType="next"
            accessibilityLabel="Shop name"
          />
          <TextInput
            style={styles.input}
            value={area}
            onChangeText={setArea}
            placeholder="Area in Chennai (e.g. T. Nagar)"
            placeholderTextColor={colors.muted}
            returnKeyType="done"
            accessibilityLabel="Area"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>When?</Text>
          <View style={styles.pills}>
            {TIME_OPTIONS.map((opt, i) => {
              const on = timeIdx === i;
              return (
                <Pressable
                  key={i}
                  onPress={() => { setTimeIdx(i); setError(''); }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  style={[styles.pill, on && styles.pillOn]}
                >
                  <Text style={[styles.pillText, on && styles.pillTextOn]}>{opt.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Vibe</Text>
          <View style={styles.pills}>
            {TOPICS.map((t) => {
              const on = topic === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setTopic(t)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  style={[styles.pill, on && styles.pillOn]}
                >
                  <Text style={[styles.pillText, on && styles.pillTextOn]}>{t}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>How many people (including you)?</Text>
          <View style={styles.pills}>
            {LIMITS.map((n) => {
              const on = limit === n;
              return (
                <Pressable
                  key={n}
                  onPress={() => setLimit(n)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  style={[styles.pill, styles.pillSm, on && styles.pillOn]}
                >
                  <Text style={[styles.pillText, on && styles.pillTextOn]}>{n}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.safety}>
          <Text style={styles.safetyText}>
            Only the shop name and area are shared. Your home address and live location are never shown.
          </Text>
        </View>

        {!!error && <Text style={styles.error}>{error}</Text>}

        <Pressable
          onPress={post}
          disabled={loading}
          accessibilityRole="button"
          style={[styles.cta, loading && styles.ctaOff]}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.ctaText}>Post plan</Text>}
        </Pressable>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  nav: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: space.lg, paddingTop: 56, paddingBottom: space.sm,
  },
  navBtn: { minWidth: 64, minHeight: hit, justifyContent: 'center' },
  navCancel: { fontSize: 16, fontWeight: '600', color: colors.leaf },
  navTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },
  scroll: { paddingHorizontal: space.lg, gap: space.xl },
  section: { gap: space.sm },
  label: { fontSize: 13, fontWeight: '800', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  input: {
    minHeight: hit, borderRadius: radius.sm, backgroundColor: colors.surface,
    paddingHorizontal: space.md, fontSize: 16, fontWeight: '600', color: colors.ink,
    borderWidth: 1.5, borderColor: colors.line,
  },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.line, backgroundColor: colors.surface },
  pillSm: { paddingHorizontal: 18 },
  pillOn: { backgroundColor: colors.leaf, borderColor: colors.leaf },
  pillText: { fontSize: 14, fontWeight: '700', color: colors.ink2 },
  pillTextOn: { color: '#fff' },
  safety: { backgroundColor: colors.surface, borderRadius: radius.md, padding: space.md, borderLeftWidth: 3, borderLeftColor: colors.line },
  safetyText: { fontSize: 13, color: colors.muted, lineHeight: 19 },
  error: { fontSize: 14, color: colors.danger, fontWeight: '600' },
  cta: { minHeight: hit + 8, borderRadius: radius.md, backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center' },
  ctaOff: { opacity: 0.5 },
  ctaText: { fontSize: 17, fontWeight: '800', color: '#fff' },
});
