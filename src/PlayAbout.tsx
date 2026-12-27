// What a circuit that's played is, on a sheet over the desk, as the website's Play has beside it: who made it, what they
// wrote, and its notes.
import { StyleSheet, Text, View } from 'react-native';
import type { Played } from './play';
import { ago } from './screens/Home';
import type { RemoteCircuit } from './supabase';
import { C, F } from './theme';
import { Group, Person, Row } from './ui';

export function PlayAbout({
  shared,
  played,
  onMaker,
  onNote,
}: {
  /** Null for one of Bredbord's own examples. */
  shared: RemoteCircuit | null;
  played: Played;
  onMaker: (username: string) => void;
  /** A note tapped, by its place in the list. */
  onNote: (index: number) => void;
}) {
  const maker = shared?.maker;
  return (
    <View style={s.all}>
      <Group>
        <Row
          first
          left={<Person part={maker?.picture ?? 'NE555'} size={36} />}
          label={shared ? (maker?.username ?? '') : 'From Bredbord'}
          sub={shared ? `Shared ${ago(new Date(shared.created_at).getTime())}` : undefined}
          chevron={!!maker}
          onPress={maker ? () => onMaker(maker.username) : undefined}
        />
      </Group>
      {!!shared?.description && <Text style={s.text}>{shared.description}</Text>}
      {played.notes.length > 0 && (
        <Group label="Notes">
          {played.notes.map((note, i) => (
            <Row key={i} first={i === 0} label={note} onPress={() => onNote(i)} />
          ))}
        </Group>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  all: { paddingTop: 2 },
  text: {
    fontFamily: F.regular,
    fontSize: 15,
    lineHeight: 21,
    color: C.ink2,
    marginHorizontal: 20,
    marginBottom: 20,
  },
});
