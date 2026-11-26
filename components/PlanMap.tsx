import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import type { Plan, LatLng } from '../types/index';
import { formatDistance } from '../lib/geo';
import { colors, space, radius } from '../theme';

interface Props {
  plans: Plan[];
  origin: LatLng;
  onSelect: (id: string) => void;
}

export function PlanMap({ plans, origin, onSelect }: Props) {
  const [selectedId, setSelectedId] = useState<string | undefined>(plans[0]?.id);
  const selected = plans.find((p) => p.id === selectedId) ?? plans[0];

  return (
    <View style={styles.wrap}>
      <MapView
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: origin.lat,
          longitude: origin.lng,
          latitudeDelta: 0.06,
          longitudeDelta: 0.06,
        }}
      >
        {plans.map((p) => (
          <Marker
            key={p.id}
            coordinate={{ latitude: p.shop.lat, longitude: p.shop.lng }}
            title={p.shop.name}
            onPress={() => setSelectedId(p.id)}
            pinColor={p.id === selected?.id ? colors.brass : colors.leaf}
          />
        ))}
      </MapView>

      {selected && (
        <Pressable
          style={styles.sheet}
          onPress={() => onSelect(selected.id)}
          accessibilityRole="button"
          accessibilityLabel={`Open plan at ${selected.shop.name}`}
        >
          <Text style={styles.name}>{selected.shop.name}</Text>
          <Text style={styles.meta}>
            {selected.distanceKm != null ? `${formatDistance(selected.distanceKm)} away Â· ` : ''}
            {selected.shop.area}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, borderRadius: radius.lg, overflow: 'hidden', marginBottom: 100 },
  sheet: {
    position: 'absolute', left: space.md, right: space.md, bottom: space.md,
    backgroundColor: colors.surface, borderRadius: radius.lg, padding: space.md, gap: 4,
  },
  name: { fontSize: 17, fontWeight: '800', color: colors.ink },
  meta: { fontSize: 13, color: colors.muted },
});
