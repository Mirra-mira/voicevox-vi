import { it, expect, describe, test } from "vitest";
import {
  createKanaRegex,
  convertHiraToKana,
  convertLongVowel,
  moraToRomaji,
} from "@/domain/japanese";

describe("createKanaRegex", () => {
  it("includeSeparationがtrueの場合、読点とクエスチョンも含む", () => {
    const regex = createKanaRegex(true);
    expect(regex.test("あいうえお、")).toBe(true);
    expect(regex.test("かきくけこ？")).toBe(true);
  });

  it("includeSeparationがfalseの場合、読点とクエスチョンを含まない", () => {
    const regex = createKanaRegex(false);
    expect(regex.test("あいうえお、")).toBe(false);
    expect(regex.test("かきくけこ？")).toBe(false);
  });
});

test("convertHiraToKana", () => {
  expect(convertHiraToKana("あいうえお")).toBe("アイウエオ");
  expect(convertHiraToKana("がぱをんー")).toBe("ガパヲンー");
});

test("convertLongVowel", () => {
  expect(convertLongVowel("アー")).toBe("アア");
  expect(convertLongVowel("ガー")).toBe("ガア");
  expect(convertLongVowel("ンー")).toBe("ンン");
});

describe("moraToRomaji", () => {
  it("phụ âm + nguyên âm được ghép lại", () => {
    expect(moraToRomaji({ consonant: "w", vowel: "a" })).toBe("wa");
    expect(moraToRomaji({ consonant: "sh", vowel: "i" })).toBe("shi");
    expect(moraToRomaji({ consonant: "ts", vowel: "u" })).toBe("tsu");
    expect(moraToRomaji({ vowel: "o" })).toBe("o");
  });

  it("nguyên âm vô thanh hóa (chữ HOA) và ン được đổi về chữ thường", () => {
    expect(moraToRomaji({ consonant: "s", vowel: "U" })).toBe("su");
    expect(moraToRomaji({ vowel: "N" })).toBe("n");
  });

  it("ッ lặp lại phụ âm đầu của âm kế tiếp", () => {
    expect(moraToRomaji({ vowel: "cl" }, { consonant: "t" })).toBe("t");
    expect(moraToRomaji({ vowel: "cl" }, { consonant: "sh" })).toBe("s");
    expect(moraToRomaji({ vowel: "cl" }, { consonant: "ch" })).toBe("t");
    expect(moraToRomaji({ vowel: "cl" }, { consonant: undefined })).toBe("'");
    expect(moraToRomaji({ vowel: "cl" })).toBe("'");
  });
});
