import React from 'react';
import {Alert, BackHandler} from 'react-native';
import ReactTestRenderer, {
  ReactTestInstance,
  ReactTestRenderer as Renderer,
} from 'react-test-renderer';
import App from '../App';

const textOf = (node: ReactTestInstance | string): string =>
  typeof node === 'string' ? node : node.children.map(textOf).join('');

/** Starts the app and gives the tests the same things a person can do. */
export const startApp = async () => {
  let pressBack: () => boolean | null | undefined = () => false;
  jest
    .spyOn(BackHandler, 'addEventListener')
    .mockImplementation((_event, handler) => {
      pressBack = handler as typeof pressBack;
      return {remove: () => {}};
    });
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  alert.mockClear();

  let app!: Renderer;
  await ReactTestRenderer.act(async () => {
    app = ReactTestRenderer.create(<App />);
  });

  // Does not wait for what the action started: a tap that calls the (mock) API
  // only finishes once the test moves the clock with wait().
  const act = (action: () => unknown) =>
    ReactTestRenderer.act(async () => {
      action();
    });

  const sees = (text: string) => textOf(app.root).includes(text);

  const find = (label: string) => {
    const matches = app.root.findAll(
      node =>
        typeof node.props.onPress === 'function' &&
        !node.props.disabled &&
        (node.props.accessibilityLabel === label || textOf(node) === label),
    );
    if (matches.length === 0) {
      throw new Error(`Nothing to tap for "${label}". On screen: ${textOf(app.root)}`);
    }
    return matches[matches.length - 1];
  };

  return {
    sees,
    alert,
    tap: (label: string) => act(() => find(label).props.onPress()),
    canTap: (label: string) => {
      try {
        return Boolean(find(label));
      } catch {
        return false;
      }
    },
    type: (hint: string, text: string) =>
      act(() => input(app, hint).props.onChangeText(text)),
    valueOf: (hint: string): string => input(app, hint).props.value,
    submit: (hint: string) =>
      act(() => input(app, hint).props.onSubmitEditing()),
    /** The phone's back button. False means the app would close. */
    hardwareBack: async () => {
      let handled: boolean | null | undefined;
      await act(() => {
        handled = pressBack();
      });
      return Boolean(handled);
    },
    /** Answers the last system dialog. */
    answer: (button: string) =>
      act(() => {
        const buttons = alert.mock.calls[alert.mock.calls.length - 1][2];
        buttons?.find(b => b.text === button)?.onPress?.();
      }),
    wait: (ms: number) =>
      ReactTestRenderer.act(async () => {
        await jest.advanceTimersByTimeAsync(ms);
      }),
    stop: () => act(() => app.unmount()),
  };
};

const input = (app: Renderer, hint: string): ReactTestInstance =>
  app.root.findAll(
    node =>
      typeof node.props.onChangeText === 'function' &&
      (node.props.placeholder === hint ||
        node.props.accessibilityLabel === hint),
  )[0];

export type TestApp = Awaited<ReturnType<typeof startApp>>;

export const toSignUp = async (app: TestApp) => {
  await app.wait(2600); // splash
  await app.tap('Skip'); // onboarding
};

export const toHome = async (app: TestApp) => {
  await toSignUp(app);
  await app.tap('Skip');
};
