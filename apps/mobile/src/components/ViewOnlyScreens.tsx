/**
 * The two things only the look-only web build shows (`lib/view-only-build.ts`).
 * Read by UAB support staff in a browser, never by a PR.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocale } from '../i18n';
import { viewedPrName } from '../lib/view-only-build';
import { C } from '../theme/theme';
import { font } from '../theme/fonts';

export const VIEW_AS_STRIP_ID = 'iz-view-as-strip';

/** Above the phone, so it is never mistaken for a part of her app. */
export function ViewAsStrip() {
  const { t } = useLocale();
  const name = viewedPrName();
  return (
    <View nativeID={VIEW_AS_STRIP_ID} style={styles.strip}>
      <Text numberOfLines={1} style={styles.stripText}>
        {name ? `${t.viewAs.lookingAs} ${name} · ` : ''}
        {t.viewAs.lookOnly}
      </Text>
    </View>
  );
}

export function ViewEnded() {
  const { t } = useLocale();
  return (
    <View style={styles.ended}>
      <Text style={styles.title}>{t.viewAs.endedTitle}</Text>
      <Text style={styles.body}>{t.viewAs.endedBody}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  stripText: { color: '#451a03', fontSize: 13, ...font(600) },
  ended: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 28,
  },
  title: { color: C.txt, fontSize: 20, textAlign: 'center', ...font(700) },
  body: {
    color: C.muted,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    ...font(400),
  },
});
