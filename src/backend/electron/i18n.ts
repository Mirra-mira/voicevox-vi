/**
 * Bản dịch cho main process của Electron.
 *
 * Main process không có vue-i18n, nên ở đây tra cứu trực tiếp từ cùng file locale
 * với renderer (`@/i18n/locales`). Ngôn ngữ được đọc từ config mỗi lần gọi để luôn
 * khớp với lựa chọn hiện tại trong Cài đặt. Nếu config chưa tải được (ví dụ lỗi đọc
 * config lúc khởi động) thì dùng tiếng Nhật.
 */
import { getConfigManager } from "./electronConfig";
import { ja } from "@/i18n/locales/ja";
import { vi } from "@/i18n/locales/vi";
import type { MessageKey } from "@/i18n";
import type { LanguageType } from "@/type/preload";

const messages = { ja, vi };

function getCurrentLanguage(): LanguageType {
  try {
    return getConfigManager().get("language");
  } catch {
    // Config chưa được khởi tạo
    return "ja";
  }
}

/** Lấy chuỗi đã dịch theo key, thay các tham số `{name}` bằng giá trị trong `named`. */
export function tMain(
  key: MessageKey,
  named?: Record<string, string | number>,
): string {
  const text = key
    .split(".")
    .reduce<unknown>(
      (obj, k) => (obj as Record<string, unknown>)[k],
      messages[getCurrentLanguage()],
    );
  if (typeof text !== "string") return key;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    named?.[name] != undefined ? String(named[name]) : match,
  );
}
