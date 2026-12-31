import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function MobileMultiSliceDemo({ onAction }: { onAction?: () => void }) {
  const [user, setUser] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [notes, setNotes] = useState<string[]>([]);

  const pushNote = (msg: string) =>
    setNotes((prev) => [msg, ...prev].slice(0, 4));

  return (
    <View style={styles.card}>
      <Text style={styles.badge}>COMBINED STORE PREVIEW</Text>
      <View style={styles.row}>
        <Pressable
          style={[styles.btn, styles.cyan]}
          onPress={() => {
            if (user) {
              setUser(null);
              pushNote('user/logout -> cleared');
            } else {
              setUser('Ananya Rao');
              pushNote('user/login -> Ananya Rao');
            }
            onAction?.();
          }}
        >
          <Text style={styles.btnText}>{user ? 'Logout' : 'Login User'}</Text>
        </Pressable>

        <Pressable
          style={[styles.btn, styles.violet]}
          onPress={() => {
            setCartCount((c) => c + 1);
            pushNote(`cart/addItem -> count ${cartCount + 1}`);
            onAction?.();
          }}
        >
          <Text style={styles.btnText}>+ Add Cart</Text>
        </Pressable>
      </View>

      <View style={styles.inspector}>
        <Text style={styles.code}>
          {JSON.stringify(
            {
              user: { isLoggedIn: Boolean(user), name: user },
              cart: { count: cartCount },
              notifications: { count: notes.length },
            },
            null,
            2
          )}
        </Text>
      </View>

      {notes.map((n, i) => (
        <Text key={`${n}-${i}`} style={styles.note}>
          • {n}
        </Text>
      ))}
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
    gap: 10,
  },
  badge: { fontSize: 10, fontWeight: '700', color: colors.primaryLight },
  row: { flexDirection: 'row', gap: 10 },
  btn: { flex: 1, paddingVertical: 11, borderRadius: 10, alignItems: 'center' },
  cyan: { backgroundColor: '#0E7490' },
  violet: { backgroundColor: colors.primary },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  inspector: {
    backgroundColor: colors.bg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
  },
  code: { fontFamily: 'monospace', fontSize: 11, color: '#E2E8F0' },
  note: { color: colors.amber, fontSize: 11, fontFamily: 'monospace' },
});
