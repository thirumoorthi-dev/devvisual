import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MobileCounterDemo } from '../components/MobileCounterDemo';
import { MobileTodoDemo } from '../components/MobileTodoDemo';
import { MobileUsersApiDemo } from '../components/MobileUsersApiDemo';
import { colors } from '../theme/colors';

type Tab = 'counter' | 'todo' | 'api';

export function PlaygroundScreen() {
  const [tab, setTab] = useState<Tab>('counter');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.tabs}>
        {(
          [
            { key: 'counter', label: 'Counter' },
            { key: 'todo', label: 'Todo' },
            { key: 'api', label: 'Users API' },
          ] as { key: Tab; label: string }[]
        ).map((item) => (
          <Pressable
            key={item.key}
            style={[styles.tab, tab === item.key && styles.tabActive]}
            onPress={() => setTab(item.key)}
          >
            <Text
              style={[
                styles.tabText,
                tab === item.key && styles.tabTextActive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {tab === 'counter' && <MobileCounterDemo />}
      {tab === 'todo' && <MobileTodoDemo />}
      {tab === 'api' && <MobileUsersApiDemo />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  tabTextActive: { color: '#FFFFFF' },
});
