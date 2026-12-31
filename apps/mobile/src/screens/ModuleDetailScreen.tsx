import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  getLessonsByModule,
  getModuleById,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Route = RouteProp<RootStackParamList, 'ModuleDetail'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ModuleDetailScreen() {
  const { params } = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const mod = getModuleById(LEARNING_MODULES, params.moduleId);

  if (!mod) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Module not found</Text>
      </View>
    );
  }

  const liveLessons = getLessonsByModule(LESSONS, mod.id);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.eyebrow, { color: mod.color }]}>
        MODULE {mod.order} · {mod.difficulty.toUpperCase()}
      </Text>
      <Text style={styles.title}>{mod.title}</Text>
      <Text style={styles.desc}>{mod.description}</Text>

      {liveLessons.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interactive Lessons</Text>
          {liveLessons.map((lesson) => (
            <Pressable
              key={lesson.id}
              style={styles.lessonCard}
              onPress={() =>
                navigation.navigate('LessonDetail', { slug: lesson.slug })
              }
            >
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <Text style={styles.lessonSub}>{lesson.summary}</Text>
              <Text style={styles.cta}>Launch Lesson →</Text>
            </Pressable>
          ))}
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Curriculum Topics</Text>
        <View style={styles.topicList}>
          {mod.plannedTopics.map((topic, idx) => (
            <View key={topic} style={styles.topicRow}>
              <Text style={styles.topicIndex}>
                {String(idx + 1).padStart(2, '0')}
              </Text>
              <Text style={styles.topicText}>{topic}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 10, paddingBottom: 32 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  desc: { fontSize: 13, color: colors.textMuted, lineHeight: 19 },
  section: { marginTop: 12, gap: 10 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  lessonCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(124,58,237,0.35)',
    padding: 15,
    gap: 6,
  },
  lessonTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  lessonSub: { fontSize: 12, color: colors.textMuted, lineHeight: 17 },
  cta: { fontSize: 12, fontWeight: '700', color: colors.primaryLight, marginTop: 4 },
  topicList: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  topicRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  topicIndex: {
    fontSize: 11,
    color: colors.textDim,
    fontFamily: 'monospace',
  },
  topicText: { fontSize: 13, color: colors.text, flex: 1 },
});
