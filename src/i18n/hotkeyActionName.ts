/**
 * Tên hiển thị của thao tác phím tắt theo ngôn ngữ hiện tại.
 *
 * Tên thao tác gốc (tiếng Nhật, ví dụ "新規プロジェクト") là KHÓA lưu trong file cài đặt
 * nên không được đổi; chỉ dịch lúc hiển thị bằng hàm này.
 * (Không đặt trong src/domain/hotkeyAction.ts vì file đó còn được main process dùng)
 */
import { t, type MessageKey } from "./index";
import {
  actionPostfixSelectNthCharacter,
  type HotkeyActionNameType,
} from "@/domain/hotkeyAction";

type NthCharacterAction = `${number}${typeof actionPostfixSelectNthCharacter}`;

const actionNameKeys: Record<
  Exclude<HotkeyActionNameType, NthCharacterAction>,
  MessageKey
> = {
  音声書き出し: "hotkeyAction.exportAudio",
  選択音声を書き出し: "hotkeyAction.exportSelectedAudio",
  音声を繋げて書き出し: "hotkeyAction.exportConnectedAudio",
  "再生/停止": "hotkeyAction.playStop",
  "連続再生/停止": "hotkeyAction.playContinuouslyStop",
  ｱｸｾﾝﾄ欄を表示: "hotkeyAction.showAccent",
  ｲﾝﾄﾈｰｼｮﾝ欄を表示: "hotkeyAction.showPitch",
  長さ欄を表示: "hotkeyAction.showLength",
  テキスト欄を追加: "hotkeyAction.addAudioItem",
  テキスト欄を複製: "hotkeyAction.duplicateAudioItem",
  テキスト欄を削除: "hotkeyAction.deleteAudioItem",
  テキスト欄からフォーカスを外す: "hotkeyAction.blurAudioItem",
  テキスト欄にフォーカスを戻す: "hotkeyAction.focusAudioItem",
  元に戻す: "hotkeyAction.undo",
  やり直す: "hotkeyAction.redo",
  新規プロジェクト: "hotkeyAction.newProject",
  プロジェクトを上書き保存: "hotkeyAction.saveProject",
  プロジェクトを名前を付けて保存: "hotkeyAction.saveProjectAs",
  プロジェクトの複製を保存: "hotkeyAction.saveProjectCopy",
  プロジェクトを読み込む: "hotkeyAction.loadProject",
  テキストを繋げて書き出す: "hotkeyAction.exportConnectedText",
  テキストを読み込む: "hotkeyAction.importText",
  全体のイントネーションをリセット: "hotkeyAction.resetAllPitch",
  選択中のアクセント句のイントネーションをリセット:
    "hotkeyAction.resetSelectedPitch",
  コピー: "hotkeyAction.copy",
  切り取り: "hotkeyAction.cut",
  貼り付け: "hotkeyAction.paste",
  すべて選択: "hotkeyAction.selectAll",
  選択解除: "hotkeyAction.deselect",
  全画面表示を切り替え: "hotkeyAction.toggleFullScreen",
  拡大: "hotkeyAction.zoomIn",
  縮小: "hotkeyAction.zoomOut",
  拡大率のリセット: "hotkeyAction.zoomReset",
};

export function getHotkeyActionDisplayName(action: string): string {
  // "1番目のキャラクターを選択"... → dùng chung một key có tham số {n}
  if (action.endsWith(actionPostfixSelectNthCharacter)) {
    const n = action.slice(0, -actionPostfixSelectNthCharacter.length);
    return t("hotkeyAction.selectNthCharacter", { n });
  }
  const key = actionNameKeys[action as keyof typeof actionNameKeys];
  // Tên không có trong danh sách (không nên xảy ra) thì hiện nguyên tên gốc
  return key == undefined ? action : t(key);
}
