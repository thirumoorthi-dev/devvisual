import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  decrement,
  increment,
  incrementByAmount,
  resetCounter,
} from '../store/counterDemoSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { colors } from '../theme/colors';

interface MobileCounterDemoProps {
  onAction?: () => void;
}

export function MobileCounterDemo({ onAction }: MobileCounterDemoProps) {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s.counterDemo);

  const run = (fn: () => void) => {
    fn();
    onAction?.();
  };

  return (
    <View style={styles.card}>
      <Text style={styles.badge}>LIVE RTK SLICE</Text>
      <Text style={styles.value}>{state.value}</Text>
      <Text style={styles.sub}>
        Last action: {state.lastActionType ?? 'none yet'}
      </Text>

      <View style={styles.row}>
        <Pressable
          style={[styles.btn, styles.btnMuted]}
          onPress={() => run(() => dispatch(decrement()))}
        >
          <Text style={styles.btnText}>-</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.btnPrimary]}
          onPress={() => run(() => dispatch(increment()))}
        >
          <Text style={styles.btnText}>+ Increment</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.btnCyan]}
          onPress={() => run(() => dispatch(incrementByAmount(5)))}
        >
          <Text style={styles.btnText}>+5</Text>
        </Pressable>
      </View>

      <Pressable
        style={styles.resetBtn}
        onPress={() => run(() => dispatch(resetCounter()))}
      >
        <Text style={styles.resetText}>Reset Store</Text>
      </Pressable>

      <View style={styles.inspector}>
        <Text style={styles.inspectorTitle}>STORE STATE SNAPSHOT</Text>
        <Text style={styles.code}>
          {JSON.stringify(
            { value: state.value, lastActionType: state.lastActionType },
            null,
            2
          )}
        </Text>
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
    padding: 18,
    alignItems: 'center',
  },
  badge: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primaryLight,
    letterSpacing: 1,
    marginBottom: 8,
  },
  value: {
    fontSize: 52,
    fontWeight: '800',
    color: colors.text,
  },
  sub: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  btn: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnMuted: {
    backgroundColor: colors.cardElevated,
    borderWidth: 1,
    borderColor: colors.border,
    width: 54,
  },
  btnPrimary: {
    backgroundColor: colors.primary,
    flex: 1,
  },
  btnCyan: {
    backgroundColor: '#0E7490',
    width: 54,
  },
  btnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  resetBtn: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  resetText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  inspector: {
    marginTop: 12,
    width: '100%',
    backgroundColor: colors.bg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  inspectorTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.cyan,
    marginBottom: 6,
  },
  code: {
    fontSize: 11,
    color: '#E2E8F0',
    fontFamily: 'monospace',
  },
});
