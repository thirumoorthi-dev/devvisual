import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function MobileRnFlexboxDemo({ onAction }: { onAction?: () => void }) {
  const [direction, setDirection] = useState<'column' | 'row'>('column');

  return (
    <View style={styles.card}>
      <Text style={styles.badge}>REAL NATIVE FLEXBOX</Text>
      <View style={styles.controls}>
        <Pressable
          style={[styles.btn, direction === 'column' && styles.btnActive]}
          onPress={() => {
            setDirection('column');
            onAction?.();
          }}
        >
          <Text style={styles.btnText}>column (RN default)</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, direction === 'row' && styles.btnActive]}
          onPress={() => {
            setDirection('row');
            onAction?.();
          }}
        >
          <Text style={styles.btnText}>row (Web default)</Text>
        </Pressable>
      </View>

      <View style={[styles.stage, { flexDirection: direction }]}>
        <View style={[styles.box, { borderColor: '#EC4899' }]}>
          <Text style={styles.boxText}>A</Text>
        </View>
        <View style={[styles.box, { borderColor: colors.primaryLight }]}>
          <Text style={styles.boxText}>B</Text>
        </View>
        <View style={[styles.box, { borderColor: colors.cyan }]}>
          <Text style={styles.boxText}>C</Text>
        </View>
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
    gap: 12,
  },
  badge: { fontSize: 10, fontWeight: '700', color: '#F472B6' },
  controls: { flexDirection: 'row', gap: 8 },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  btnActive: {
    borderColor: '#EC4899',
    backgroundColor: 'rgba(236,72,153,0.18)',
  },
  btnText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  stage: {
    minHeight: 120,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    padding: 12,
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 44,
    height: 36,
    borderRadius: 8,
    borderWidth: 1.5,
    backgroundColor: colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxText: { color: colors.text, fontWeight: '700', fontSize: 13 },
});
