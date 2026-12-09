import type { ResultError } from "@/type/result";
import { t } from "@/i18n";

/** ファイル書き込み時のエラーメッセージを生成する */
// instanceof ResultErrorで生まれるResultError<any>を受け取れるようにするため、anyを許容する
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function generateWriteErrorMessage(writeFileResult: ResultError<any>) {
  if (typeof writeFileResult.code === "string") {
    const code = writeFileResult.code?.toUpperCase();

    if (code?.startsWith("ENOSPC")) {
      return t("fileError.noSpace");
    }

    if (code?.startsWith("EACCES")) {
      return t("fileError.noPermission");
    }

    if (code?.startsWith("EBUSY")) {
      return t("fileError.busy");
    }

    if (code?.startsWith("ENOENT")) {
      return t("fileError.notFound");
    }
  }

  return t("fileError.unknown", { message: writeFileResult.message });
}
