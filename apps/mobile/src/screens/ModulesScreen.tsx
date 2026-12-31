import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LEARNING_MODULES, LESSONS } from '@devvisual/shared';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ModulesScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {LEARNING_MODULES.map((mod) => {
        const liveCount = LESSONS.filter((l) => l.moduleId === mod.id).length;
        return (
          <Pressable
            key={mod.id}
            style={styles.card}
            onPress={() =>
              navigation.navigate('ModuleDetail', { moduleId: mod.id })
            }
          >
            <View style={styles.row}>
              <Text style={[styles.order, { color: mod.color }]}>
                MODULE {mod.order}
              </Text>
              <Text
                style={[
                  styles.badge,
                  liveCount > 0 ? styles.badgeLive : styles.badgeSoon,
                ]}
              >
                {liveCount > 0 ? `${liveCount} Live` : 'Planned'}
              </Text>
            </View>
            <Text style={styles.title}>{mod.title}</Text>
            <Text style={styles.desc}>{mod.description}</Text>
            <Text style={styles.meta}>
              {mod.plannedTopics.length} topics · ~{mod.estimatedHours} hrs
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  order: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  badge: {
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    overflow: 'hidden',
  },
  badgeLive: {
    color: colors.emerald,
    backgroundColor: 'rgba(16,185,129,0.16)',
  },
  badgeSoon: {
    color: colors.textMuted,
    backgroundColor: colors.cardElevated,
  },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  desc: { fontSize: 12, color: colors.textMuted, lineHeight: 18 },
  meta: { fontSize: 11, color: colors.textDim, marginTop: 4 },
});
