// No 0, O, 1 or I, so the code is easy to read out loud
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Makes a reference like "NH-4F7K2".
 * TODO: your backend should create the real reference when the request is saved.
 */
export const createReferenceId = (): string => {
  let code = '';
  for (let i = 0; i < 5; i += 1) {
    code += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return `NH-${code}`;
};