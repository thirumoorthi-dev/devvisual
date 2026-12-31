import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { getLessonBySlug, LESSONS } from '@devvisual/shared';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { markLessonViewed, toggleLessonCompleted } from '../store/progressSlice';
import { MobileFlowDiagram } from '../components/MobileFlowDiagram';
import { MobileCounterDemo } from '../components/MobileCounterDemo';
import { MobileTodoDemo } from '../components/MobileTodoDemo';
import { MobileUsersApiDemo } from '../components/MobileUsersApiDemo';
import { MobileMultiSliceDemo } from '../components/MobileMultiSliceDemo';
import { MobileRtkQueryAdvancedDemo } from '../components/MobileRtkQueryAdvancedDemo';
import { MobileRnFlexboxDemo } from '../components/MobileRnFlexboxDemo';
import { MobileArrayMethodsDemo } from '../components/MobileArrayMethodsDemo';
import { MobileUseEffectDemo } from '../components/MobileUseEffectDemo';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Route = RouteProp<RootStackParamList, 'LessonDetail'>;

export function LessonDetailScreen() {
  const { params } = useRoute<Route>();
  const dispatch = useAppDispatch();
  const progress = useAppSelector((s) => s.progress);
  const lesson = getLessonBySlug(LESSONS, params.slug);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (lesson) {
      dispatch(markLessonViewed(lesson.id));
      setStepIdx(0);
    }
  }, [lesson?.id, dispatch]);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Lesson not found</Text>
      </View>
    );
  }

  const isCompleted = progress.lessons[lesson.id]?.status === 'completed';
  const step = lesson.defaultSteps[stepIdx] ?? lesson.defaultSteps[0];
  const bumpStep = () =>
    setStepIdx((prev) => (prev + 1) % lesson.defaultSteps.length);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.eyebrow}>
        {lesson.moduleId.toUpperCase()} · {lesson.estimatedMinutes} MIN
      </Text>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.body}>{lesson.whatIsIt}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Real-World Analogy</Text>
        <Text style={styles.analogyTitle}>{lesson.realWorldAnalogy.title}</Text>
        <Text style={styles.body}>{lesson.realWorldAnalogy.description}</Text>
      </View>

      <Text style={styles.sectionTitle}>Execution Flow</Text>
      <MobileFlowDiagram
        nodes={lesson.flowNodes}
        edges={lesson.flowEdges}
        activeNodeId={step?.activeNodeId}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.stepRow}
      >
        {lesson.defaultSteps.map((s) => {
          const active = s.stepIndex === stepIdx;
          return (
            <Pressable
              key={s.stepIndex}
              onPress={() => setStepIdx(s.stepIndex)}
              style={[styles.stepChip, active && styles.stepChipActive]}
            >
              <Text
                style={[styles.stepChipText, active && styles.stepChipTextActive]}
              >
                Step {s.stepIndex + 1}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{step.title}</Text>
        <Text style={styles.body}>{step.description}</Text>
      </View>

      <Text style={styles.sectionTitle}>Interactive Demo</Text>
      {lesson.demoType === 'rtk-counter' && (
        <MobileCounterDemo onAction={bumpStep} />
      )}
      {lesson.demoType === 'rtk-todo' && <MobileTodoDemo onAction={bumpStep} />}
      {lesson.demoType === 'rtk-query-users' && (
        <MobileUsersApiDemo onAction={bumpStep} />
      )}
      {lesson.demoType === 'rtk-multi-slice' && (
        <MobileMultiSliceDemo onAction={bumpStep} />
      )}
      {lesson.demoType === 'rtk-query-advanced' && (
        <MobileRtkQueryAdvancedDemo onAction={bumpStep} />
      )}
      {lesson.demoType === 'js-array-methods' && (
        <MobileArrayMethodsDemo onAction={bumpStep} />
      )}
      {lesson.demoType === 'react-useeffect-lifecycle' && (
        <MobileUseEffectDemo onAction={bumpStep} />
      )}
      {lesson.demoType === 'rn-core-basics' && (
        <MobileRnFlexboxDemo onAction={bumpStep} />
      )}
      {(lesson.demoType === 'js-event-loop' ||
        lesson.demoType === 'js-scope-hoisting' ||
        lesson.demoType === 'js-closures' ||
        lesson.demoType === 'js-destructuring-spread' ||
        lesson.demoType === 'react-usestate-render' ||
        lesson.demoType === 'react-props-lifting' ||
        lesson.demoType === 'react-useref' ||
        lesson.demoType === 'react-memo-callback' ||
        lesson.demoType === 'react-forms-custom-hooks' ||
        lesson.demoType === 'react-context') && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Interactive Step Walkthrough</Text>
          <Text style={styles.body}>
            Tap the Step chips above to trace each stage in the SVG flow diagram and watch how execution state evolves.
          </Text>
        </View>
      )}

      {lesson.codeExamples[0] && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Code: {lesson.codeExamples[0].filename}
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Text style={styles.code}>{lesson.codeExamples[0].code}</Text>
          </ScrollView>
        </View>
      )}

      <Pressable
        style={[styles.completeBtn, isCompleted && styles.completeBtnDone]}
        onPress={() =>
          dispatch(
            toggleLessonCompleted({
              lessonId: lesson.id,
              minutes: lesson.estimatedMinutes,
            })
          )
        }
      >
        <Text style={styles.completeText}>
          {isCompleted ? '✓ Lesson Completed' : 'Mark Lesson as Completed'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primaryLight,
    letterSpacing: 1,
  },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  body: { fontSize: 13, color: colors.textMuted, lineHeight: 19 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 4,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.cyan,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  analogyTitle: { fontSize: 14, fontWeight: '700', color: colors.amber },
  stepRow: { gap: 8, paddingVertical: 4 },
  stepChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  stepChipActive: {
    borderColor: colors.primaryLight,
    backgroundColor: 'rgba(124,58,237,0.2)',
  },
  stepChipText: { fontSize: 12, color: colors.textMuted, fontWeight: '600' },
  stepChipTextActive: { color: '#FFFFFF' },
  code: {
    fontFamily: 'monospace',
    fontSize: 11,
    color: '#E2E8F0',
    lineHeight: 17,
  },
  completeBtn: {
    marginTop: 8,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  completeBtnDone: {
    backgroundColor: '#065F46',
  },
  completeText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});
