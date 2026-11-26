import { Tabs, useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { colors, hit, radius } from '../../theme';

const TAB_PATHS: Record<string, string> = {
  index:      '/(tabs)',
  'my-plans': '/(tabs)/my-plans',
  profile:    '/(tabs)/profile',
};

function TabIcon({ label, glyph, focused }: { label: string; glyph: string; focused: boolean }) {
  return (
    <View style={[styles.icon, focused && styles.iconOn]}>
      <Text style={styles.glyph}>{glyph}</Text>
      <Text style={[styles.label, focused && styles.labelOn]}>{label}</Text>
    </View>
  );
}

function TabBar({ state, descriptors }: BottomTabBarProps) {
  const router = useRouter();
  return (
    <View style={styles.bar}>
      {state.routes.map((route, i) => {
        const { options } = descriptors[route.key];
        const focused = state.index === i;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? route.name}
            onPress={() => { if (!focused) router.navigate(TAB_PATHS[route.name] as never); }}
            style={styles.tab}
          >
            {options.tabBarIcon?.({ focused, color: '', size: 0 })}
          </Pressable>
        );
      })}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Create a plan"
        onPress={() => router.push('/plans/new')}
        style={styles.fab}
      >
        <Text style={styles.fabGlyph}>+</Text>
      </Pressable>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarAccessibilityLabel: 'Discover',
          tabBarIcon: ({ focused }) => <TabIcon label="Discover" glyph="â˜•" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="my-plans"
        options={{
          tabBarAccessibilityLabel: 'My Plans',
          tabBarIcon: ({ focused }) => <TabIcon label="My Plans" glyph="ðŸ“‹" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarAccessibilityLabel: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon label="Profile" glyph="ðŸ‘¤" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingBottom: 20,
    paddingTop: 8,
    paddingHorizontal: 16,
  },
  tab: { flex: 1, alignItems: 'center', minHeight: hit },
  icon: { alignItems: 'center', gap: 3, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.sm },
  iconOn: { backgroundColor: colors.leafSoft },
  glyph: { fontSize: 20 },
  label: { fontSize: 11, fontWeight: '600', color: colors.muted },
  labelOn: { color: colors.leaf },
  fab: {
    position: 'absolute',
    right: 16,
    top: -20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.leaf,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 6,
  },
  fabGlyph: { fontSize: 28, color: '#fff', lineHeight: 32 },
});
