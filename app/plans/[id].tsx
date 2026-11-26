import { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { mockPlans } from '../../data/mock';
import { colors, space, radius, hit } from '../../theme';

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
}
function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

export default function PlanDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // TODO: fetch from Supabase; using mock for now
  const base = mockPlans.find((p) => p.id === id) ?? mockPlans[0];
  const [joinedCount, setJoinedCount] = useState(base.joined);
  const [isMember, setIsMember] = useState(false);

  const spotsLeft = base.limit - joinedCount;
  const full = spotsLeft <= 0 && !isMember;

  function handleJoin() {
    if (isMember) {
      Alert.alert('Leave plan?', 'Your spot will open up for someone else.', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave', style: 'destructive',
          onPress: () => { setIsMember(false); setJoinedCount((n) => n - 1); },
        },
      ]);
    } else {
      setIsMember(true);
      setJoinedCount((n) => n + 1);
    }
  }

  const joiners = Array.from({ length: joinedCount }, (_, i) => `j${i}`);

  return (
    <View style={styles.screen}>
      <View style={styles.nav}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back" style={styles.navBtn}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Report this plan"
          onPress={() => Alert.alert('Report', 'Thank you. Our team will review this plan.')}
          style={styles.navBtn}
        >
          <Text style={styles.reportText}>Report</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.artwork}>
          <Text style={styles.artworkMark}>☕</Text>
        </View>

        <Text style={styles.shopName}>{base.shop.name}</Text>
        <Text style={styles.area}>{base.shop.area}, Chennai</Text>

        <View style={styles.row}>
          <View style={styles.chip}><Text style={styles.chipText}>{formatDate(base.startsAt)}</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>{formatTime(base.startsAt)}</Text></View>
          <View style={[styles.chip, styles.topicChip]}><Text style={[styles.chipText, { color: colors.leaf }]}>{base.topic}</Text></View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHead}>Host</Text>
          <View style={styles.hostRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{base.host.firstName[0]}</Text>
            </View>
            <View>
              <Text style={styles.hostName}>{base.host.firstName}</Text>
              <Text style={styles.meta}>Hosting this plan</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHead}>
            {joinedCount} / {base.limit} joined
            {spotsLeft > 0 && !isMember ? ` · ${spotsLeft} spot${spotsLeft === 1 ? '' : 's'} left` : ''}
            {isMember ? " · You're in" : ''}
          </Text>
          <View style={styles.joinersRow}>
            {joiners.map((jid, i) => (
              <View key={jid} style={[styles.joinerAvatar, i > 0 && { marginLeft: -10 }]}>
                <Text style={styles.joinerText}>●</Text>
              </View>
            ))}
            {joinedCount === 0 && <Text style={styles.meta}>No one yet — be the first to join.</Text>}
          </View>
        </View>

        {isMember && (
          <Pressable
            style={styles.chatBtn}
            onPress={() => router.push(`/plans/${base.id}/chat`)}
            accessibilityRole="button"
          >
            <Text style={styles.chatBtnText}>Open group chat</Text>
          </Pressable>
        )}

        <View style={styles.safety}>
          <Text style={styles.safetyText}>
            This is a public spot in Chennai. Only the café's address is shared — never your home or live location.
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bar}>
        <View style={styles.barInfo}>
          <Text style={styles.barTime}>{formatTime(base.startsAt)}</Text>
          <Text style={styles.barMeta}>{base.shop.name}</Text>
        </View>
        <Pressable
          onPress={handleJoin}
          disabled={full}
          accessibilityRole="button"
          accessibilityLabel={isMember ? 'Leave this plan' : 'Join this plan'}
          style={[styles.joinBtn, isMember && styles.joinBtnIn, full && styles.joinBtnFull]}
        >
          <Text style={styles.joinBtnText}>
            {isMember ? "You're in ✓" : full ? 'Full' : 'Join plan'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  nav: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: space.lg, paddingTop: 56, paddingBottom: space.sm,
  },
  navBtn: { minHeight: hit, justifyContent: 'center' },
  backText: { fontSize: 17, fontWeight: '700', color: colors.leaf },
  reportText: { fontSize: 15, fontWeight: '600', color: colors.muted },
  scroll: { paddingHorizontal: space.lg, gap: space.md },
  artwork: { height: 180, borderRadius: radius.lg, backgroundColor: colors.brassSoft, alignItems: 'center', justifyContent: 'center' },
  artworkMark: { fontSize: 72 },
  shopName: { fontSize: 26, fontWeight: '900', color: colors.ink, marginTop: space.xs },
  area: { fontSize: 15, color: colors.muted, fontWeight: '600' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: space.xs },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.line },
  topicChip: { backgroundColor: colors.leafSoft, borderColor: colors.leafSoft },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.ink2 },
  section: { gap: space.sm },
  sectionHead: { fontSize: 13, fontWeight: '800', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  hostRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.brassSoft, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 18, fontWeight: '800', color: colors.ink },
  hostName: { fontSize: 16, fontWeight: '700', color: colors.ink },
  meta: { fontSize: 13, color: colors.muted },
  joinersRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: space.xs },
  joinerAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.leafSoft, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.paper },
  joinerText: { fontSize: 18, color: colors.leaf },
  chatBtn: { minHeight: hit, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.leaf, alignItems: 'center', justifyContent: 'center' },
  chatBtnText: { fontSize: 15, fontWeight: '700', color: colors.leaf },
  safety: { backgroundColor: colors.surface, borderRadius: radius.md, padding: space.md, borderLeftWidth: 3, borderLeftColor: colors.line },
  safetyText: { fontSize: 13, color: colors.muted, lineHeight: 19 },
  bar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.line,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: 32, gap: space.md,
  },
  barInfo: { flex: 1, gap: 2 },
  barTime: { fontSize: 22, fontWeight: '900', color: colors.ink },
  barMeta: { fontSize: 14, color: colors.muted, fontWeight: '600' },
  joinBtn: { minHeight: hit + 4, paddingHorizontal: space.xl, borderRadius: radius.md, backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center' },
  joinBtnIn: { backgroundColor: colors.leafSoft },
  joinBtnFull: { backgroundColor: colors.line },
  joinBtnText: { fontSize: 16, fontWeight: '800', color: '#fff' },
});
