/**
 * Gọi DeepL API để dịch văn bản sang tiếng Nhật.
 *
 * Chạy ở tiến trình chính (main process) của Electron vì DeepL API
 * không cho phép gọi trực tiếp từ trình duyệt (bị chặn CORS).
 * Tài liệu API: https://developers.deepl.com/docs/api-reference/translate
 */
import { failure, success, type Result } from "@/type/result";
import type { TranslateErrorCode } from "@/type/preload";

export async function translateWithDeepL({
  text,
  apiKey,
}: {
  text: string;
  apiKey: string;
}): Promise<Result<string, TranslateErrorCode>> {
  // Key của gói Free luôn kết thúc bằng ":fx" và dùng máy chủ api-free
  const host = apiKey.endsWith(":fx")
    ? "https://api-free.deepl.com"
    : "https://api.deepl.com";

  let response: Response;
  try {
    response = await fetch(`${host}/v2/translate`, {
      method: "POST",
      headers: {
        Authorization: `DeepL-Auth-Key ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: [text],
        target_lang: "JA",
        // Không chỉ định source_lang: DeepL tự nhận diện ngôn ngữ nguồn (tiếng Việt...)
        // Ưu tiên model chất lượng cao (tiếng Việt cần model thế hệ mới), không có thì tự lùi về model thường
        model_type: "prefer_quality_optimized",
      }),
    });
  } catch (e) {
    // Không kết nối được (mất mạng, chặn tường lửa...)
    return failure(
      "NETWORK_ERROR",
      e instanceof Error ? e : new Error(String(e)),
    );
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    const error = new Error(`DeepL API error ${response.status}: ${detail}`);
    // Mã lỗi theo tài liệu DeepL: 403 = key sai, 456 = hết hạn mức ký tự
    if (response.status === 403) return failure("INVALID_API_KEY", error);
    if (response.status === 456) return failure("QUOTA_EXCEEDED", error);
    return failure("UNKNOWN", error);
  }

  const data = (await response.json()) as {
    translations: { text: string }[];
  };
  return success(data.translations[0].text);
}
