/* eslint-env jest */
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('@react-native-clipboard/clipboard', () =>
  require('@react-native-clipboard/clipboard/jest/clipboard-mock'),
);

jest.mock('react-native-image-picker', () => {
  let count = 0;
  const pick = async () => {
    count += 1;
    return {
      assets: [
        {
          uri: `file:///photo-${count}.jpg`,
          fileName: `photo-${count}.jpg`,
          fileSize: 2048,
          type: 'image/jpeg',
        },
      ],
    };
  };
  return {launchCamera: pick, launchImageLibrary: pick};
});
