import  { capitalize }  from "./index.js";

test('Capitalize 1', () => {
  expect(capitalize("this")).toBe("This");
});

test('Capitalize 2', () => {
  expect(capitalize("t")).toBe("T");
});

test('Capitalize 2', () => {
  expect(capitalize("cHimpnzy")).toBe("Chimpnzy");
});