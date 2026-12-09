import { beforeEach, describe, expect, test, vi } from "vitest";
import { tMain } from "@/backend/electron/i18n";
import type { LanguageType } from "@/type/preload";

// Giả lập ConfigManager: `language` có thể là ngôn ngữ, hoặc undefined = config chưa khởi tạo
let language: LanguageType | undefined;
vi.mock("@/backend/electron/electronConfig", () => ({
  getConfigManager: () => ({
    get: () => {
      if (language == undefined) throw new Error("Config is not initialized");
      return language;
    },
  }),
}));

describe("tMain", () => {
  beforeEach(() => {
    language = undefined;
  });

  test("config chưa khởi tạo thì dùng tiếng Nhật", () => {
    expect(tMain("main.warning")).toBe("警告");
  });

  test("dùng ngôn ngữ trong config", () => {
    language = "vi";
    expect(tMain("main.warning")).toBe("Cảnh báo");
  });

  test("thay tham số {name}", () => {
    language = "vi";
    expect(tMain("main.noAltPort", { port: 50021 })).toBe(
      "Không tìm được cổng thay thế cho cổng 50021. Hãy khởi động lại máy tính.",
    );
  });
});
