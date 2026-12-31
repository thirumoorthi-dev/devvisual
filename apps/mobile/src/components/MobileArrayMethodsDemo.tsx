import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

const SAMPLE = [10, 25, 40, 15];

export function MobileArrayMethodsDemo({ onAction }: { onAction?: () => void }) {
  const [mode, setMode] = useState<'map' | 'filter' | 'reduce'>('map');
  const [cursor, setCursor] = useState(0);

  const sliced = SAMPLE.slice(0, cursor + 1);
  const output =
    mode === 'map'
      ? JSON.stringify(sliced.map((n) => n * 2))
      : mode === 'filter'
        ? JSON.stringify(sliced.filter((n) => n >= 20))
        : String(sliced.reduce((sum, n) => sum + n, 0));

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        {(['map', 'filter', 'reduce'] as const).map((m) => (
          <Pressable
            key={m}
            onPress={() => {
              setMode(m);
              setCursor(0);
            }}
            style={[styles.chip, mode === m && styles.chipActive]}
          >
            <Text style={[styles.chipText, mode === m && styles.chipTextActive]}>
              .{m}()
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.items}>
        {SAMPLE.map((val, idx) => (
          <Pressable
            key={`${val}-${idx}`}
            onPress={() => {
              setCursor(idx);
              onAction?.();
            }}
            style={[styles.box, idx === cursor && styles.boxActive]}
          >
            <Text style={styles.boxText}>{val}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.outputBox}>
        <Text style={styles.outputLabel}>
          {mode === 'reduce' ? 'ACCUMULATOR TOTAL' : 'NEW ARRAY RESULT'}
        </Text>
        <Text style={styles.outputValue}>{output}</Text>
      </View>

      <Pressable
        style={styles.nextBtn}
        onPress={() => {
          setCursor((c) => (c + 1) % SAMPLE.length);
          onAction?.();
        }}
      >
        <Text style={styles.nextText}>Step Next Item →</Text>
      </Pressable>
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
    gap: 12,
  },
  row: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  chipActive: {
    borderColor: colors.amber,
    backgroundColor: 'rgba(245,158,11,0.18)',
  },
  chipText: { color: colors.textMuted, fontFamily: 'monospace', fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: '#FDE68A' },
  items: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  box: {
    width: 52,
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxActive: {
    borderColor: colors.amber,
    backgroundColor: 'rgba(245,158,11,0.2)',
  },
  boxText: { color: colors.text, fontSize: 15, fontWeight: '700', fontFamily: 'monospace' },
  outputBox: {
    backgroundColor: colors.bg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.emerald,
    padding: 12,
    alignItems: 'center',
  },
  outputLabel: { fontSize: 10, color: colors.emerald, fontWeight: '700' },
  outputValue: { fontSize: 20, color: colors.text, fontWeight: '800', fontFamily: 'monospace', marginTop: 4 },
  nextBtn: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  nextText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
