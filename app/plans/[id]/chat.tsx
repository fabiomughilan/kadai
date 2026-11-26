import { useState, useRef } from 'react';
import {
  View, Text, FlatList, TextInput, Pressable,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { mockPlans } from '../../../data/mock';
import { colors, space, radius, hit } from '../../../theme';
import type { Message } from '../../../types/index';

// Mock messages
const seed: Message[] = [
  { id: 'm1', planId: 'p1', user: { id: 'u1', firstName: 'Ravi' }, content: "Hey everyone! I'll be there by 6:30.", createdAt: new Date(Date.now() - 25 * 60_000) },
  { id: 'm2', planId: 'p1', user: { id: 'u2', firstName: 'Meera' }, content: "Great, I'm on my way. Any table preference?", createdAt: new Date(Date.now() - 10 * 60_000) },
  { id: 'm3', planId: 'p1', user: { id: 'u3', firstName: 'Arjun' }, content: 'The corner ones near the window are nice.', createdAt: new Date(Date.now() - 5 * 60_000) },
];

const ME_ID = 'u0';

function formatMsgTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
}

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const plan = mockPlans.find((p) => p.id === id) ?? mockPlans[0];

  const [messages, setMessages] = useState<Message[]>(seed);
  const [text, setText] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  // TODO: subscribe to Supabase realtime channel for this plan

  function send() {
    const content = text.trim();
    if (!content) return;
    const msg: Message = {
      id: `m${Date.now()}`,
      planId: plan.id,
      user: { id: ME_ID, firstName: 'You' },
      content,
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, msg]);
    setText('');
    // TODO: await supabase.from('messages').insert({ plan_id: plan.id, content });
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Nav */}
      <View style={styles.nav}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" style={styles.navBtn}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <View style={styles.navCenter}>
          <Text style={styles.navTitle} numberOfLines={1}>{plan.shop.name}</Text>
          <Text style={styles.navSub}>{plan.joined} people joined</Text>
        </View>
        <View style={{ width: 64 }} />
      </View>

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
        renderItem={({ item, index }) => {
          const isMe = item.user.id === ME_ID;
          const showName = !isMe && (index === 0 || messages[index - 1].user.id !== item.user.id);
          return (
            <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
              {showName && <Text style={styles.senderName}>{item.user.firstName}</Text>}
              <Text style={[styles.msgText, isMe && styles.msgTextMe]}>{item.content}</Text>
              <Text style={[styles.msgTime, isMe && styles.msgTimeMe]}>{formatMsgTime(item.createdAt)}</Text>
            </View>
          );
        }}
      />

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Message the group"
          placeholderTextColor={colors.muted}
          returnKeyType="send"
          onSubmitEditing={send}
          multiline
          accessibilityLabel="Message"
        />
        <Pressable
          onPress={send}
          disabled={!text.trim()}
          accessibilityRole="button"
          accessibilityLabel="Send"
          style={[styles.sendBtn, !text.trim() && styles.sendBtnOff]}
        >
          <Text style={styles.sendBtnText}>↑</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  nav: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: space.lg,
    paddingTop: 56, paddingBottom: space.md, gap: space.sm,
  },
  navBtn: { minWidth: 64, minHeight: hit, justifyContent: 'center' },
  backText: { fontSize: 17, fontWeight: '700', color: colors.leaf },
  navCenter: { flex: 1, alignItems: 'center', gap: 2 },
  navTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
  navSub: { fontSize: 12, color: colors.muted },
  list: { padding: space.lg, gap: space.sm, paddingBottom: 20 },
  bubble: { maxWidth: '80%', gap: 3 },
  bubbleMe: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  bubbleThem: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  senderName: { fontSize: 12, fontWeight: '700', color: colors.muted, marginBottom: 2 },
  msgText: {
    fontSize: 16, color: colors.ink, backgroundColor: colors.surface,
    paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18,
    borderBottomLeftRadius: 4, lineHeight: 22,
  },
  msgTextMe: {
    backgroundColor: colors.leaf, color: '#fff',
    borderBottomLeftRadius: 18, borderBottomRightRadius: 4,
  },
  msgTime: { fontSize: 11, color: colors.muted },
  msgTimeMe: { color: colors.muted },
  inputRow: {
    flexDirection: 'row', alignItems: 'flex-end', gap: space.sm,
    padding: space.md, paddingBottom: 28,
    backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.line,
  },
  input: {
    flex: 1, minHeight: hit, maxHeight: 120, borderRadius: radius.pill,
    backgroundColor: colors.paper, paddingHorizontal: space.md, paddingVertical: 10,
    fontSize: 16, color: colors.ink,
  },
  sendBtn: {
    width: hit, height: hit, borderRadius: hit / 2,
    backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center',
  },
  sendBtnOff: { backgroundColor: colors.line },
  sendBtnText: { fontSize: 20, color: '#fff', fontWeight: '800' },
});
