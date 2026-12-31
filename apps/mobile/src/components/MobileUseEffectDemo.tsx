import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function MobileUseEffectDemo({ onAction }: { onAction?: () => void }) {
  const [mounted, setMounted] = useState(true);
  const [userId, setUserId] = useState(1);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (!mounted) return;
    setLogs((prev) => [`effect -> subscribe(userId: ${userId})`, ...prev].slice(0, 6));
    return () => {
      setLogs((prev) => [`cleanup -> unsubscribe(userId: ${userId})`, ...prev].slice(0, 6));
    };
  }, [mounted, userId]);

  return (
    <View style={styles.card}>
      <Text style={styles.meta}>
        Status: {mounted ? 'MOUNTED' : 'UNMOUNTED'} · userId: #{userId}
      </Text>
      <View style={styles.row}>
        <Pressable
          style={[styles.btn, styles.primary]}
          disabled={!mounted}
          onPress={() => {
            setUserId((id) => id + 1);
            onAction?.();
          }}
        >
          <Text style={styles.btnText}>Next userId</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.outline]}
          onPress={() => {
            setMounted((m) => !m);
            onAction?.();
          }}
        >
          <Text style={styles.btnText}>{mounted ? 'Unmount' : 'Mount'}</Text>
        </Pressable>
      </View>

      <View style={styles.logBox}>
        {logs.map((entry, idx) => (
          <Text key={`${entry}-${idx}`} style={styles.logLine}>
            • {entry}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  meta: { color: colors.cyan, fontSize: 12, fontWeight: '700', fontFamily: 'monospace' },
  row: { flexDirection: 'row', gap: 10 },
  btn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  primary: { backgroundColor: colors.primary },
  outline: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  logBox: {
    backgroundColor: colors.bg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    gap: 4,
  },
  logLine: { color: '#E2E8F0', fontSize: 11, fontFamily: 'monospace' },
});
