import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  resetMobileUsersDb,
  setMobileApiFailure,
  useCreateUserMutation,
  useDeleteUserMutation,
  useGetUsersQuery,
  usersDemoApi,
} from '../store/usersDemoApi';
import { useAppDispatch } from '../store/hooks';
import { colors } from '../theme/colors';

interface MobileUsersApiDemoProps {
  onAction?: () => void;
}

export function MobileUsersApiDemo({ onAction }: MobileUsersApiDemoProps) {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [errorMode, setErrorMode] = useState(false);

  const { data: users, isLoading, isFetching, isError, refetch } =
    useGetUsersQuery();
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const toggleError = () => {
    const next = !errorMode;
    setErrorMode(next);
    setMobileApiFailure(next);
  };

  const handleCreate = async () => {
    if (!name.trim()) return;
    onAction?.();
    await createUser({
      name: name.trim(),
      email: `${name.trim().toLowerCase().replace(/\s+/g, '.')}@devvisual.dev`,
      role: 'Intern',
      department: 'Engineering',
    });
    setName('');
  };

  const handleReset = () => {
    setErrorMode(false);
    resetMobileUsersDb();
    dispatch(usersDemoApi.util.resetApiState());
  };

  return (
    <View style={styles.card}>
      <Text style={styles.badge}>SIMULATED REST API · REAL RTK QUERY</Text>

      <View style={styles.controls}>
        <Pressable
          style={[styles.chip, errorMode && styles.chipError]}
          onPress={toggleError}
        >
          <Text style={styles.chipText}>
            {errorMode ? 'Error Mode: ON' : 'Simulate 500'}
          </Text>
        </Pressable>
        <Pressable
          style={styles.chip}
          onPress={() => {
            onAction?.();
            refetch();
          }}
        >
          <Text style={styles.chipText}>Refetch</Text>
        </Pressable>
        <Pressable style={styles.chip} onPress={handleReset}>
          <Text style={styles.chipText}>Reset</Text>
        </Pressable>
      </View>

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.primaryLight} />
          <Text style={styles.muted}>GET /api/users...</Text>
        </View>
      ) : isError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>
            500 Error — turn off Error Mode and tap Refetch.
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {isFetching && (
            <Text style={styles.fetching}>Refetching after tag invalidation...</Text>
          )}
          {users?.map((u) => (
            <View key={u.id} style={styles.userRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.userName}>{u.name}</Text>
                <Text style={styles.userMeta}>
                  {u.role} · {u.department}
                </Text>
              </View>
              <Pressable
                onPress={() => {
                  onAction?.();
                  deleteUser(u.id);
                }}
              >
                <Text style={styles.delete}>Delete</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}

      <View style={styles.inputRow}>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="New user name..."
          placeholderTextColor={colors.textDim}
          style={styles.input}
        />
        <Pressable
          style={styles.createBtn}
          disabled={isCreating}
          onPress={handleCreate}
        >
          <Text style={styles.createText}>{isCreating ? '...' : 'POST'}</Text>
        </Pressable>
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
  badge: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.amber,
    letterSpacing: 0.7,
  },
  controls: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  chipError: {
    borderColor: colors.rose,
    backgroundColor: 'rgba(244,63,94,0.18)',
  },
  chipText: { color: colors.text, fontSize: 11, fontWeight: '600' },
  center: { alignItems: 'center', paddingVertical: 18, gap: 6 },
  muted: { color: colors.textMuted, fontSize: 12 },
  errorBox: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.rose,
    backgroundColor: 'rgba(244,63,94,0.12)',
    padding: 12,
  },
  errorText: { color: '#FECDD3', fontSize: 12 },
  fetching: { fontSize: 11, color: colors.cyan, fontWeight: '600' },
  list: { gap: 8 },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  userName: { color: colors.text, fontSize: 13, fontWeight: '700' },
  userMeta: { color: colors.textMuted, fontSize: 11 },
  delete: { color: colors.rose, fontSize: 12, fontWeight: '600' },
  inputRow: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    color: colors.text,
    fontSize: 13,
  },
  createBtn: {
    backgroundColor: colors.emerald,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  createText: { color: '#052E16', fontWeight: '800', fontSize: 12 },
});
