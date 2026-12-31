import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { addTodo, deleteTodo, resetTodos, toggleTodo } from '../store/todoDemoSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { colors } from '../theme/colors';

interface MobileTodoDemoProps {
  onAction?: () => void;
}

export function MobileTodoDemo({ onAction }: MobileTodoDemoProps) {
  const dispatch = useAppDispatch();
  const { items, lastActionType } = useAppSelector((s) => s.todoDemo);
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText('');
    onAction?.();
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Todo Slice Demo</Text>
        <Pressable onPress={() => dispatch(resetTodos())}>
          <Text style={styles.reset}>Reset</Text>
        </Pressable>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="New task title..."
          placeholderTextColor={colors.textDim}
          style={styles.input}
        />
        <Pressable style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.addBtnText}>Add</Text>
        </Pressable>
      </View>

      <View style={styles.list}>
        {items.map((item) => (
          <View key={item.id} style={styles.item}>
            <Pressable
              style={styles.itemTextWrap}
              onPress={() => {
                dispatch(toggleTodo(item.id));
                onAction?.();
              }}
            >
              <Text style={styles.check}>{item.completed ? '☑' : '☐'}</Text>
              <Text
                style={[styles.itemText, item.completed && styles.itemDone]}
              >
                {item.title}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                dispatch(deleteTodo(item.id));
                onAction?.();
              }}
            >
              <Text style={styles.delete}>Delete</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <Text style={styles.meta}>
        Last action: {lastActionType ?? 'none'} · Total: {items.length}
      </Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { color: colors.text, fontSize: 15, fontWeight: '700' },
  reset: { color: colors.primaryLight, fontSize: 12, fontWeight: '600' },
  inputRow: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.text,
    fontSize: 13,
  },
  addBtn: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  list: { gap: 8 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 8,
  },
  itemTextWrap: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 8 },
  check: { fontSize: 16, color: colors.emerald },
  itemText: { color: colors.text, fontSize: 13, flex: 1 },
  itemDone: { textDecorationLine: 'line-through', color: colors.textDim },
  delete: { color: colors.rose, fontSize: 12, fontWeight: '600' },
  meta: { fontSize: 11, color: colors.textMuted, fontFamily: 'monospace' },
});
