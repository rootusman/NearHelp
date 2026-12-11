import {StyleSheet} from 'react-native';
import {COLORS} from './colors';

/** Styles shared by the request, chat, booking and provider screens. */
export const common = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    gap: 14,
    padding: 16,
    paddingBottom: 28,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  flex: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.dark,
  },
  heading: {
    flexShrink: 1,
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  label: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  small: {
    flexShrink: 1,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.muted,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.6,
    color: COLORS.text,
  },
  link: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primary,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.brand,
  },
  error: {
    fontSize: 14,
    color: COLORS.error,
  },
  center: {
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
  box: {
    padding: 12,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 10,
  },
  textarea: {
    minHeight: 96,
    padding: 14,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.dark,
    textAlignVertical: 'top',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  textButton: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  textButtonLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.dark,
  },
});
