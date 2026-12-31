import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  getOverallCompletionStats,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeDashboardScreen() {
  const navigation = useNavigation<Nav>();
  const progress = useAppSelector((s) => s.progress);
  const stats = getOverallCompletionStats(LESSONS, progress);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.hero}>
        <Text style={styles.heroBadge}>DEVVISUAL MOBILE</Text>
        <Text style={styles.heroTitle}>Watch code execute on your phone</Text>
        <Text style={styles.heroSub}>
          Interactive Redux Toolkit & RTK Query lessons sharing the exact same curriculum as DevVisual Web.
        </Text>
        <Pressable
          style={styles.heroBtn}
          onPress={() =>
            navigation.navigate('LessonDetail', { slug: LESSONS[0].slug })
          }
        >
          <Text style={styles.heroBtnText}>Start Counter Lesson →</Text>
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {stats.completedLessons}/{stats.totalLessons}
          </Text>
          <Text style={styles.statLabel}>Lessons Done</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.percent}%</Text>
          <Text style={styles.statLabel}>Progress</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.averageQuizScore}%</Text>
          <Text style={styles.statLabel}>Quiz Avg</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Interactive Lessons</Text>
      <View style={styles.stack}>
        {LESSONS.map((lesson) => {
          const isDone = progress.lessons[lesson.id]?.status === 'completed';
          return (
            <Pressable
              key={lesson.id}
              style={styles.lessonCard}
              onPress={() =>
                navigation.navigate('LessonDetail', { slug: lesson.slug })
              }
            >
              <View style={styles.lessonTop}>
                <Text style={styles.lessonTag}>
                  {lesson.moduleId.toUpperCase()}
                </Text>
                <Text style={styles.lessonTime}>
                  {isDone ? '✓ Done' : `${lesson.estimatedMinutes} min`}
                </Text>
              </View>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <Text style={styles.lessonDesc} numberOfLines={2}>
                {lesson.summary}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>All Modules</Text>
      <View style={styles.stack}>
        {LEARNING_MODULES.map((mod) => (
          <Pressable
            key={mod.id}
            style={styles.modRow}
            onPress={() =>
              navigation.navigate('ModuleDetail', { moduleId: mod.id })
            }
          >
            <View
              style={[styles.modDot, { backgroundColor: mod.color }]}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.modTitle}>{mod.title}</Text>
              <Text style={styles.modMeta}>
                {mod.plannedTopics.length} topics · {mod.difficulty}
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 16, paddingBottom: 32 },
  hero: {
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: 'rgba(124,58,237,0.4)',
    padding: 20,
    gap: 8,
  },
  heroBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primaryLight,
    letterSpacing: 1.1,
  },
  heroTitle: { fontSize: 22, fontWeight: '800', color: colors.text },
  heroSub: { fontSize: 13, color: colors.textMuted, lineHeight: 19 },
  heroBtn: {
    marginTop: 8,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  heroBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    alignItems: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 4,
  },
  stack: { gap: 10 },
  lessonCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    gap: 6,
  },
  lessonTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lessonTag: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primaryLight,
    letterSpacing: 0.6,
  },
  lessonTime: { fontSize: 11, color: colors.emerald, fontWeight: '600' },
  lessonTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  lessonDesc: { fontSize: 12, color: colors.textMuted, lineHeight: 17 },
  modRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  modDot: { width: 10, height: 10, borderRadius: 5 },
  modTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  modMeta: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  chevron: { fontSize: 20, color: colors.textDim },
});
