import { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { mockPlans, areaCentres } from '../../data/mock';
import { PlanCard } from '../../components/PlanCard';
import { formatDistance, haversineKm } from '../../lib/geo';
import { colors, space, radius, hit } from '../../theme';

type Tab = 'Hosting' | 'Joined';

// Mock: first plan is hosting, last is joined
const myHosting = [mockPlans[0]];
const myJoined = [mockPlans[2]];

const origin = areaCentres['T. Nagar'];

export default function MyPlans() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('Hosting');
  const plans = tab === 'Hosting' ? myHosting : myJoined;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>My Plans</Text>

      <View style={styles.segment} accessibilityRole="tablist">
        {(['Hosting', 'Joined'] as Tab[]).map((t) => (
          <Pressable
            key={t}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === t }}
            onPress={() => setTab(t)}
            style={[styles.segItem, tab === t && styles.segOn]}
          >
            <Text style={[styles.segText, tab === t && styles.segTextOn]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      {plans.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>
            {tab === 'Hosting' ? "You haven't hosted yet" : "You haven't joined a plan"}
          </Text>
          <Text style={styles.emptyBody}>
            {tab === 'Hosting'
              ? 'Tap + to post a plan at your favourite tea shop.'
              : 'Browse Discover and join someone\'s plan.'}
          </Text>
          <Pressable
            style={styles.cta}
            onPress={() => router.push(tab === 'Hosting' ? '/plans/new' : '/(tabs)')}
            accessibilityRole="button"
          >
            <Text style={styles.ctaText}>
              {tab === 'Hosting' ? 'Create a plan' : 'Discover plans'}
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={plans}
          keyExtractor={(p) => p.id}
          contentContainerStyle={{ gap: space.md, paddingBottom: 100 }}
          renderItem={({ item }) => {
            const dist = haversineKm(origin.lat, origin.lng, item.shop.lat, item.shop.lng);
            return (
              <PlanCard
                plan={item}
                distanceLabel={formatDistance(dist)}
                onPress={() => router.push(`/plans/${item.id}`)}
              />
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper, paddingHorizontal: space.lg, paddingTop: 56, gap: space.md },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  segment: { flexDirection: 'row', backgroundColor: '#E5E1D8', borderRadius: 16, padding: 4 },
  segItem: { flex: 1, minHeight: hit - 2, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: colors.surface },
  segText: { fontSize: 14, fontWeight: '700', color: colors.muted },
  segTextOn: { fontSize: 14, fontWeight: '700', color: colors.ink },
  empty: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: space.xl, gap: space.sm, marginTop: space.sm },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: colors.ink },
  emptyBody: { fontSize: 15, color: colors.muted, lineHeight: 21 },
  cta: { minHeight: hit + 4, borderRadius: 14, backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center', marginTop: space.sm },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
