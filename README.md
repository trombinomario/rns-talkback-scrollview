# react-native-screens: TalkBack focuses the whole screen

Minimal reproducer for an Android accessibility issue in `react-native-screens` 4.31.0 (native stack, `headerShown: false`).

## Run

```sh
npm install
npx expo start
```

Open it in Expo Go (SDK 58) on Android, close the developer menu and turn TalkBack on.

## Steps

1. Touch the text "Pick a day to see the available times." once.
2. Touch the empty area below it once.

**Expected:** 1. only that text is read and focused; 2. nothing is read.

**Actual:** in both cases the whole screen gets the focus and TalkBack reads "BOOK, Pick a day to see the available times."

Replace `<NavigationContainer>…</NavigationContainer>` with `<BookScreen />` in `App.js`: TalkBack behaves as expected.

## What the example needs

- `role` on the container, which makes it important for accessibility, and `overflow: 'hidden'`, which prevents its flattening: the container becomes the direct child of the node exposed as `ScrollView` and the parent of the texts.
- A bar below the stack. TalkBack skips containers as big as the window, and a tab bar makes the screen smaller in the same way.
