import cipher from "./ceaserCipher.js";

test('encrypts', () => {
  expect(cipher("Hello", 3)).toBe("Khoor");
});
test('encrypts', () => {
  expect(cipher("HeLLo", 3)).toBe("KhOOr");
});
test('encrypts', () => {
  expect(cipher("HeLLo", 7)).toBe("OlSSv");
});
test('encrypts', () => {
  expect(cipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});