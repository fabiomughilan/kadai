import { View, Text, Pressable, Switch, ScrollView, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, space, radius, hit } from '../../theme';

// TODO: replace with real user from auth store
const mockUser = { id: 'u0', firstName: 'You', area: 'T. Nagar' };

interface RowProps {
  label: string;
  value?: string;
  onPress?: () => void;
  right?: React.ReactNode;
}

function Row({ label, value, onPress, right }: RowProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      style={({ pressed }) => [styles.row, pressed && onPress && { opacity: 0.7 }]}
    >
      <Text style={styles.rowLabel}>{label}</Text>
      {right ?? (value ? <Text style={styles.rowValue}>{value}</Text> : <Text style={styles.rowArrow}>â€º</Text>)}
    </Pressable>
  );
}

export default function Profile() {
  const router = useRouter();

  function signOut() {
    Alert.alert('Sign out?', "You'll need to enter your phone number again.", [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out', style: 'destructive',
        onPress: () => {
          // TODO: await supabase.auth.signOut();
          router.replace('/sign-in');
        },
      },
    ]);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{mockUser.firstName[0]}</Text>
        </View>
        <Text style={styles.name}>{mockUser.firstName}</Text>
        <Text style={styles.area}>{mockUser.area}</Text>
      </View>

      {/* Account */}
      <View style={styles.section}>
        <Text style={styles.sectionHead}>Account</Text>
        <View style={styles.card}>
          <Row label="Name" value={mockUser.firstName} onPress={() => {}} />
          <View style={styles.divider} />
          <Row label="Area" value={mockUser.area} onPress={() => {}} />
          <View style={styles.divider} />
          <Row label="Phone number" value="â€¢â€¢â€¢â€¢â€¢â€¢7890" />
        </View>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionHead}>Notifications</Text>
        <View style={styles.card}>
          <Row
            label="Plans near you"
            right={<Switch value={true} onValueChange={() => {}} trackColor={{ true: colors.leaf }} />}
          />
          <View style={styles.divider} />
          <Row
            label="Chat messages"
            right={<Switch value={true} onValueChange={() => {}} trackColor={{ true: colors.leaf }} />}
          />
          <View style={styles.divider} />
          <Row
            label="Plan reminders"
            right={<Switch value={false} onValueChange={() => {}} trackColor={{ true: colors.leaf }} />}
          />
        </View>
      </View>

      {/* Discovery */}
      <View style={styles.section}>
        <Text style={styles.sectionHead}>Discovery</Text>
        <View style={styles.card}>
          <Row label="Default area" value="T. Nagar" onPress={() => {}} />
          <View style={styles.divider} />
          <Row label="Default radius" value="3 km" onPress={() => {}} />
        </View>
      </View>

      {/* Support */}
      <View style={styles.section}>
        <Text style={styles.sectionHead}>Support</Text>
        <View style={styles.card}>
          <Row label="Safety tips" onPress={() => {}} />
          <View style={styles.divider} />
          <Row label="Block list" onPress={() => {}} />
          <View style={styles.divider} />
          <Row label="Send feedback" onPress={() => {}} />
        </View>
      </View>

      <Pressable onPress={signOut} accessibilityRole="button" style={styles.signOut}>
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>

      <Text style={styles.version}>Kadai 0.1 Â· Chennai</Text>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingHorizontal: space.lg, paddingTop: 56, gap: space.lg },
  avatarWrap: { alignItems: 'center', gap: space.sm, paddingBottom: space.sm },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.brassSoft, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 32, fontWeight: '800', color: colors.ink },
  name: { fontSize: 22, fontWeight: '800', color: colors.ink },
  area: { fontSize: 14, color: colors.muted, fontWeight: '600' },
  section: { gap: space.sm },
  sectionHead: { fontSize: 13, fontWeight: '800', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: space.lg, minHeight: hit },
  rowLabel: { fontSize: 16, color: colors.ink, fontWeight: '500' },
  rowValue: { fontSize: 15, color: colors.muted, fontWeight: '500' },
  rowArrow: { fontSize: 20, color: colors.muted },
  divider: { height: 1, backgroundColor: colors.line, marginLeft: space.lg },
  signOut: { minHeight: hit + 4, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.danger, alignItems: 'center', justifyContent: 'center' },
  signOutText: { fontSize: 16, fontWeight: '700', color: colors.danger },
  version: { textAlign: 'center', fontSize: 13, color: colors.muted },
});
