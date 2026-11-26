import { useMemo, useState } from 'react';
import { View, Text, Pressable, FlatList, StyleSheet, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import {
  discoverPlans, formatDistance,
  RADIUS_OPTIONS_KM, DEFAULT_RADIUS_KM,
} from '../../lib/geo';
import type { RadiusKm, TimeWindow } from '../../types/index';
import { mockPlans, areaCentres } from '../../data/mock';
import { PlanMap } from '../../components/PlanMap';
import { PlanCard } from '../../components/PlanCard';
import { colors, space, radius, hit } from '../../theme';

type ViewMode = 'list' | 'map';

const WINDOWS: { key: TimeWindow; label: string }[] = [
  { key: 'now', label: 'Now' },
  { key: 'evening', label: 'Evening' },
  { key: 'all', label: 'All day' },
];

export default function Discover() {
  const router = useRouter();
  const [view, setView] = useState<ViewMode>('list');
  const [radiusKm, setRadiusKm] = useState<RadiusKm>(DEFAULT_RADIUS_KM);
  const [windowKey, setWindowKey] = useState<TimeWindow>('evening');
  const [radiusOpen, setRadiusOpen] = useState(false);

  // Location stubbed: use T. Nagar until expo-location is wired up
  const origin = areaCentres['T. Nagar'];

  const plans = useMemo(
    () => discoverPlans(mockPlans, { origin, radiusKm, window: windowKey }),
    [origin, radiusKm, windowKey],
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Kadai</Text>
        <Text style={styles.area}>Near T. Nagar</Text>
      </View>

      <View style={styles.filters}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Distance, currently within ${radiusKm} km`}
          onPress={() => setRadiusOpen(true)}
          style={({ pressed }) => [styles.dropdown, pressed && styles.pressed]}
        >
          <Text style={styles.chipText}>Within {radiusKm} km</Text>
          <Text style={styles.caret}>â–¾</Text>
        </Pressable>
        {WINDOWS.map((w) => (
          <Pressable
            key={w.key}
            accessibilityRole="button"
            accessibilityState={{ selected: windowKey === w.key }}
            onPress={() => setWindowKey(w.key)}
            style={[styles.chip, windowKey === w.key && styles.chipOn]}
          >
            <Text style={[styles.chipText, windowKey === w.key && styles.chipTextOn]}>{w.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.segment} accessibilityRole="tablist">
        {(['list', 'map'] as ViewMode[]).map((v) => (
          <Pressable
            key={v}
            accessibilityRole="tab"
            accessibilityState={{ selected: view === v }}
            onPress={() => setView(v)}
            style={[styles.segItem, view === v && styles.segOn]}
          >
            <Text style={[styles.segText, view === v && styles.segTextOn]}>
              {v === 'list' ? 'List' : 'Map'}
            </Text>
          </Pressable>
        ))}
      </View>

      {plans.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No plans within {radiusKm} km yet</Text>
          <Text style={styles.emptyBody}>
            Start one at a tea shop near you, or look a little further out.
          </Text>
          <Pressable style={styles.primary} onPress={() => router.push('/plans/new')}>
            <Text style={styles.primaryText}>Create a plan</Text>
          </Pressable>
        </View>
      ) : view === 'list' ? (
        <FlatList
          data={plans}
          keyExtractor={(p) => p.id}
          contentContainerStyle={{ gap: space.md, paddingBottom: 120 }}
          renderItem={({ item }) => (
            <PlanCard
              plan={item}
              distanceLabel={formatDistance(item.distanceKm ?? 0)}
              onPress={() => router.push(`/plans/${item.id}`)}
            />
          )}
        />
      ) : (
        <PlanMap plans={plans} origin={origin} onSelect={(id) => router.push(`/plans/${id}`)} />
      )}

      <Modal transparent visible={radiusOpen} animationType="fade" onRequestClose={() => setRadiusOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setRadiusOpen(false)}>
          <View style={styles.menu} accessibilityRole="menu">
            {RADIUS_OPTIONS_KM.map((km) => (
              <Pressable
                key={km}
                accessibilityRole="menuitem"
                accessibilityState={{ selected: km === radiusKm }}
                onPress={() => { setRadiusKm(km); setRadiusOpen(false); }}
                style={styles.menuItem}
              >
                <Text style={[styles.menuText, km === radiusKm && { color: colors.leaf }]}>
                  Within {km} km
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper, paddingHorizontal: space.lg, paddingTop: 56, gap: space.md },
  header: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  area: { fontSize: 14, color: colors.muted, fontWeight: '600' },
  filters: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  dropdown: {
    minHeight: hit - 4, paddingHorizontal: 14, borderRadius: radius.pill, borderWidth: 1.5,
    borderColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  caret: { color: colors.ink, fontSize: 12 },
  chip: {
    minHeight: hit - 4, paddingHorizontal: 14, borderRadius: radius.pill, borderWidth: 1.5,
    borderColor: colors.line, backgroundColor: colors.surface, justifyContent: 'center',
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.ink2 },
  chipTextOn: { color: '#fff' },
  pressed: { opacity: 0.7 },
  segment: { flexDirection: 'row', backgroundColor: '#E5E1D8', borderRadius: 16, padding: 4 },
  segItem: { flex: 1, minHeight: hit - 2, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: colors.surface },
  segText: { fontSize: 14, fontWeight: '700', color: colors.ink2 },
  segTextOn: { color: colors.ink },
  empty: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: space.xl, gap: space.sm, marginTop: space.sm },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: colors.ink },
  emptyBody: { fontSize: 15, color: colors.muted, lineHeight: 21 },
  primary: { minHeight: hit + 4, borderRadius: 14, backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center', marginTop: space.sm },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  backdrop: { flex: 1, backgroundColor: 'rgba(36,23,16,0.3)', justifyContent: 'flex-start', paddingTop: 150, paddingHorizontal: space.lg, alignItems: 'flex-start' },
  menu: { backgroundColor: colors.surface, borderRadius: radius.md, paddingVertical: 6, minWidth: 180 },
  menuItem: { minHeight: hit, justifyContent: 'center', paddingHorizontal: space.lg },
  menuText: { fontSize: 16, fontWeight: '600', color: colors.ink },
});
