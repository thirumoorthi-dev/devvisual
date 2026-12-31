import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function MobileRtkQueryAdvancedDemo({
  onAction,
}: {
  onAction?: () => void;
}) {
  const [skip, setSkip] = useState(false);
  const [trace, setTrace] = useState<string[]>([]);

  const simulateRefresh = () => {
    if (skip) {
      setTrace((prev) => ['SKIPPED (skip: true)', ...prev].slice(0, 5));
      return;
    }
    setTrace((prev) =>
      [
        'RETRY GET /orders -> 200 OK',
        'POST /auth/refresh -> 200 New JWT',
        'GET /orders -> 401 Expired',
        ...prev,
      ].slice(0, 6)
    );
    onAction?.();
  };

  return (
    <View style={styles.card}>
      <Text style={styles.badge}>SIMULATED RE-AUTH & SKIP</Text>
      <View style={styles.row}>
        <Pressable
          style={[styles.btn, skip ? styles.amber : styles.outline]}
          onPress={() => setSkip((s) => !s)}
        >
          <Text style={styles.btnText}>skip: {String(skip)}</Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.primary]} onPress={simulateRefresh}>
          <Text style={styles.btnText}>Simulate 401</Text>
        </Pressable>
      </View>

      <View style={styles.logBox}>
        {trace.length === 0 ? (
          <Text style={styles.muted}>Tap "Simulate 401" to trace JWT refresh.</Text>
        ) : (
          trace.map((line, i) => (
            <Text key={`${line}-${i}`} style={styles.log}>
              • {line}
            </Text>
          ))
        )}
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
  badge: { fontSize: 10, fontWeight: '700', color: colors.amber },
  row: { flexDirection: 'row', gap: 10 },
  btn: { flex: 1, paddingVertical: 11, borderRadius: 10, alignItems: 'center' },
  primary: { backgroundColor: colors.primary },
  amber: { backgroundColor: 'rgba(245,158,11,0.28)', borderWidth: 1, borderColor: colors.amber },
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
  muted: { color: colors.textDim, fontSize: 11 },
  log: { color: '#E2E8F0', fontSize: 11, fontFamily: 'monospace' },
});
