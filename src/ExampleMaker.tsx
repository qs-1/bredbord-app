// Makes the examples' documents once, out of sight: a desk of its own opens each example and says what it
// holds. Shown nowhere; it goes away when it's done.
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { DeskPage, type DeskPageHandle } from './DeskPage';
import { exampleQueue } from './example-queue';
import { missingExamples, saveExample } from './examples';

export function ExampleMaker() {
  const [onMessage, setOnMessage] = useState<((data: string) => void) | null>(null);
  const web = useRef<DeskPageHandle>(null);

  useEffect(() => {
    void missingExamples().then((todo) => {
      if (!todo.length) return;
      const queue = exampleQueue(todo, {
        send: (message) => web.current?.send(message),
        save: saveExample,
        done: () => setOnMessage(null),
      });
      setOnMessage(() => queue);
    });
  }, []);

  if (!onMessage) return null;
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: 0, bottom: 0, width: 480, height: 360, opacity: 0 }}
    >
      <DeskPage ref={web} page="desk" onMessage={onMessage} />
    </View>
  );
}
