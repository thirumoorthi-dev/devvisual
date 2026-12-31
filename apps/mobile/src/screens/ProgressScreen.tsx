import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  getModuleCompletionPercent,
  getOverallCompletionStats,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';
import { colors } from '../theme/colors';

export function ProgressScreen() {
  const progress = useAppSelector((s) => s.progress);
  const stats = getOverallCompletionStats(LESSONS, progress);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.hero}>
        <Text style={styles.big}>{stats.percent}%</Text>
        <Text style={styles.label}>
          {stats.completedLessons} of {stats.totalLessons} interactive lessons completed
        </Text>
      </View>

      {LEARNING_MODULES.map((mod) => {
        const pct = getModuleCompletionPercent(LESSONS, mod.id, progress);
        return (
          <View key={mod.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.modTitle}>{mod.title}</Text>
              <Text style={styles.pct}>{pct}%</Text>
            </View>
            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  { width: `${pct}%`, backgroundColor: mod.color },
                ]}
              />
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  hero: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 22,
    alignItems: 'center',
  },
  big: { fontSize: 40, fontWeight: '800', color: colors.text },
  label: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 8,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  modTitle: { fontSize: 13, fontWeight: '600', color: colors.text },
  pct: { fontSize: 12, color: colors.textMuted, fontFamily: 'monospace' },
  track: {
    height: 6,
    borderRadius: 999,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 999 },
});
