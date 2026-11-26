import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import type { Plan } from '../types/index';
import { colors, space, radius, hit } from '../theme';

interface Props {
  plan: Plan;
  distanceLabel: string;
  onPress: () => void;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
}

export function PlanCard({ plan, distanceLabel, onPress }: Props) {
  const spotsLeft = plan.limit - plan.joined;
  const full = spotsLeft <= 0;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${plan.shop.name}, ${distanceLabel} away, ${formatTime(plan.startsAt)}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={styles.top}>
        {plan.shop.photoUrl ? (
          <Image source={{ uri: plan.shop.photoUrl }} style={styles.photo} />
        ) : (
          <View style={styles.tile}>
            <Text style={styles.tileMark}>☕</Text>
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2}>{plan.shop.name}</Text>
          <Text style={styles.meta}>{plan.shop.area}</Text>
          <View style={styles.row}>
            <Text style={styles.dist}>{distanceLabel} away</Text>
            <Text style={styles.badge}>{plan.topic}</Text>
          </View>
        </View>
      </View>
      <View style={styles.stub}>
        <Text style={styles.time}>{formatTime(plan.startsAt)}</Text>
        <Text style={styles.meta}>{full ? 'Full' : `${spotsLeft} spot${spotsLeft === 1 ? '' : 's'} left`}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden' },
  top: { flexDirection: 'row', gap: space.md, padding: space.md },
  photo: { width: 72, height: 72, borderRadius: radius.md, backgroundColor: colors.brassSoft },
  tile: {
    width: 72, height: 72, borderRadius: radius.md,
    backgroundColor: colors.brassSoft, alignItems: 'center', justifyContent: 'center',
  },
  tileMark: { fontSize: 30 },
  info: { flex: 1, gap: 4 },
  name: { fontSize: 17, fontWeight: '800', color: colors.ink },
  meta: { fontSize: 13, color: colors.muted },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2, gap: 8 },
  dist: { fontSize: 13, fontWeight: '800', color: colors.leaf },
  badge: {
    fontSize: 12, fontWeight: '700', color: colors.leaf,
    backgroundColor: colors.leafSoft, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8,
  },
  stub: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: space.md, paddingVertical: 12,
    borderTopWidth: 2, borderStyle: 'dashed', borderColor: colors.line,
    backgroundColor: '#FBFAF6', minHeight: hit,
  },
  time: { fontSize: 20, fontWeight: '800', color: colors.leaf },
});
