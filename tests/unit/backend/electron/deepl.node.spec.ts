// Test hàm gọi DeepL: giả lập fetch, không gọi DeepL thật
import { afterEach, describe, expect, it, vi } from "vitest";
import { translateWithDeepL } from "@/backend/electron/deepl";

afterEach(() => {
  vi.unstubAllGlobals();
});

const stubFetch = (response: Response | Error) => {
  const fetchMock = vi.fn<
    (url: string, init: RequestInit) => Promise<Response>
  >(() =>
    response instanceof Error
      ? Promise.reject(response)
      : Promise.resolve(response),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

describe("translateWithDeepL", () => {
  it("dịch thành công và gửi đúng nội dung tới máy chủ Free khi key có đuôi :fx", async () => {
    const fetchMock = stubFetch(
      new Response(
        JSON.stringify({ translations: [{ text: "私の名前は湯原です" }] }),
      ),
    );

    const result = await translateWithDeepL({
      text: "Tôi tên là Yuhara",
      apiKey: "abc:fx",
    });

    expect(result).toEqual({ ok: true, value: "私の名前は湯原です" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api-free.deepl.com/v2/translate");
    expect(init.headers).toMatchObject({
      Authorization: "DeepL-Auth-Key abc:fx",
    });
    expect(JSON.parse(init.body as string)).toMatchObject({
      text: ["Tôi tên là Yuhara"],
      target_lang: "JA",
    });
  });

  it("key không có đuôi :fx (gói Pro) thì dùng máy chủ api.deepl.com", async () => {
    const fetchMock = stubFetch(
      new Response(JSON.stringify({ translations: [{ text: "x" }] })),
    );
    await translateWithDeepL({ text: "a", apiKey: "pro-key" });
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.deepl.com/v2/translate",
    );
  });

  it.each([
    [403, "INVALID_API_KEY"],
    [456, "QUOTA_EXCEEDED"],
    [500, "UNKNOWN"],
  ])("HTTP %i → mã lỗi %s", async (status, code) => {
    stubFetch(new Response("error", { status }));
    const result = await translateWithDeepL({ text: "a", apiKey: "k:fx" });
    expect(result).toMatchObject({ ok: false, code });
  });

  it("không kết nối được → NETWORK_ERROR", async () => {
    stubFetch(new TypeError("fetch failed"));
    const result = await translateWithDeepL({ text: "a", apiKey: "k:fx" });
    expect(result).toMatchObject({ ok: false, code: "NETWORK_ERROR" });
  });
});
