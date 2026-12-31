import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch } from '../store/hooks';
import { resetAllProgress } from '../store/progressSlice';
import { colors } from '../theme/colors';

export function SettingsScreen() {
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>DevVisual Mobile</Text>
        <Text style={styles.desc}>
          Bare React Native CLI app sharing @devvisual/shared lessons, types, and progress utilities with DevVisual Web.
        </Text>
        <Pressable
          style={styles.resetBtn}
          onPress={() => dispatch(resetAllProgress())}
        >
          <Text style={styles.resetText}>Reset Learning Progress</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 10,
  },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  desc: { fontSize: 13, color: colors.textMuted, lineHeight: 19 },
  resetBtn: {
    marginTop: 6,
    backgroundColor: 'rgba(244,63,94,0.18)',
    borderWidth: 1,
    borderColor: colors.rose,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  resetText: { color: '#FECDD3', fontWeight: '700', fontSize: 13 },
});
