/**
 * Bản gốc tiếng Nhật (file định nghĩa key).
 * Thêm key mới: thêm ở đây trước, rồi thêm bản dịch tương ứng vào `vi.ts`.
 * Kiểu MessageSchema được suy ra từ object này.
 */
export const ja = {
  // ===== Thanh menu =====
  menu: {
    file: "ファイル",
    edit: "編集",
    view: "表示",
    engine: "エンジン",
    setting: "設定",
    help: "ヘルプ",
    multiEngineOff: "マルチエンジンオフ",

    // ファイル
    newProject: "新規プロジェクト",
    saveProject: "プロジェクトを上書き保存",
    saveProjectAs: "プロジェクトを名前を付けて保存",
    saveProjectCopy: "プロジェクトの複製を保存",
    loadProject: "プロジェクトを読み込む",
    recentProjects: "最近使ったプロジェクト",
    noRecentProjects: "最近使ったプロジェクトはありません",
    exportAudio: "音声書き出し",
    exportSelectedAudio: "選択音声を書き出し",
    exportConnectedAudio: "音声を繋げて書き出し",
    exportConnectedText: "テキストを繋げて書き出し",
    importText: "テキスト読み込み",
    exportLab: "labファイルを書き出し",
    importSongProject: "プロジェクトをインポート",
    exportSongProject: "プロジェクトをエクスポート",

    // 編集
    undo: "元に戻す",
    redo: "やり直す",
    selectAll: "すべて選択",
    copy: "コピー",
    cut: "切り取り",
    paste: "貼り付け",
    deselect: "選択解除",
    quantize: "クオンタイズ",

    // 表示
    showLineNumber: "行番号を表示",
    hideLineNumber: "行番号を非表示",
    showPortrait: "立ち絵を表示",
    hidePortrait: "立ち絵を非表示",
    toggleFullScreen: "全画面表示を切り替え",
    zoomIn: "拡大",
    zoomOut: "縮小",
    zoomReset: "拡大率のリセット",

    // エンジン
    restart: "再起動",
    openFolder: "フォルダを開く",
    restartAllEngines: "全てのエンジンを再起動",
    manageDefaultEngine: "デフォルトエンジンの管理",
    manageEngine: "エンジンの管理",
    manageMultiEngine: "マルチエンジンの管理",
    reloadWithMultiEngine: "マルチエンジンをオンにして再読み込み",

    // 設定
    hotkeySetting: "キー割り当て",
    toolbarSetting: "ツールバーのカスタマイズ",
    characterList: "キャラクター＆スタイルの管理",
    characterOrder: "キャラクター並び替え・試聴",
    defaultStyle: "デフォルトスタイル",
    dictionary: "読み方＆アクセント辞書",
    options: "オプション",
  },

  // ===== Thanh tiêu đề (các nút góc trên) =====
  titleBar: {
    talk: "トーク",
    song: "ソング",
    pin: "最前面に固定",
    unpin: "最前面固定を解除",
    minimize: "最小化",
    maximize: "最大化",
    close: "閉じる",
  },

  // ===== Hộp thoại Cài đặt / Tùy chọn =====
  settings: {
    title: "設定 / オプション",
    close: "設定を閉じる",
    engineHeadline: "エンジン",
    gpuUnavailable: "{engine}はCPU版のためGPUモードを利用できません。",
    engineModeTitle: "エンジンモード",
    engineModeDesc:
      "GPU モードの利用には GPU が必要です。Linux は NVIDIA™ 製 GPU のみ対応しています。",
    samplingRateTitle: "音声のサンプリングレート",
    samplingRateDesc:
      "再生・保存時の音声のサンプリングレートを変更できます（サンプリングレートを上げても音声の品質は上がりません）。",
    samplingRateDefault: "デフォルト",
    samplingRateConfirmTitle: "出力サンプリングレートを変更しますか？",
    samplingRateConfirmMessage:
      "出力サンプリングレートを変更しても、音質は変化しません。また、音声の生成処理に若干時間がかかる場合があります。",
    change: "変更する",
    operationHeadline: "操作",
    presetTitle: "プリセット機能",
    presetDesc:
      "ONの場合、プリセット機能を有効にします。パラメータを登録したり適用したりできます。",
    applyDefaultPresetTitle: "スタイル変更時にデフォルトプリセットを適用",
    applyDefaultPresetDesc:
      "ONの場合、キャラやスタイルの変更時にデフォルトプリセットが自動的に適用されます。",
    inheritAudioInfoTitle: "パラメータの引き継ぎ",
    inheritAudioInfoDesc:
      "ONの場合、テキスト欄追加の際に、現在の話速等のパラメータが引き継がれます。",
    activePointScrollTitle: "再生位置を追従",
    activePointScrollDesc:
      "音声再生中の、詳細調整欄の自動スクロールのモードを選べます。",
    scrollContinuously: "連続",
    scrollContinuouslyDesc: "現在の再生位置を真ん中に表示します。",
    scrollPage: "ページめくり",
    scrollPageDesc: "現在の再生位置が表示範囲外にある場合にスクロールします。",
    off: "オフ",
    scrollOffDesc: "自動でスクロールしません。",
    splitTextTitle: "テキスト自動分割",
    splitTextDesc: "テキスト貼り付けの際のテキストの分割箇所を選べます。",
    splitPeriodAndNewLine: "句点と改行",
    splitPeriodAndNewLineDesc: "句点と改行を基にテキストを分割します。",
    splitNewLine: "改行",
    splitNewLineDesc: "改行のみを基にテキストを分割します。",
    splitOffDesc: "分割を行いません。",
    memoTitle: "メモ機能",
    memoDesc:
      "ONの場合、テキストを [] で囲むことで、テキスト中にメモを書けます。",
    rubyTitle: "ルビ機能",
    rubyDesc:
      "ONの場合、テキストに {'{'}ルビ対象{'|'}よみかた{'}'} と書くことで、テキストの読み方を変えられます。",
    resetTipsTitle: "非表示にしたヒントを全て再表示",
    resetTipsDesc: "過去に非表示にしたヒントを全て再表示できます。",
    resetTipsButton: "再表示する",
    savingHeadline: "保存",
    fixedExportTitle: "書き出し先を固定",
    fixedExportDesc: "ONの場合、書き出す際のフォルダをあらかじめ指定できます。",
    fixedExportDirTitle: "書き出し先のフォルダ",
    selectFolder: "フォルダ選択",
    selectExportFolderDialog: "書き出し先のフォルダを選択",
    talkFileNamePatternTitle: "トーク：書き出しファイル名パターン",
    fileNamePatternDesc:
      "書き出す際のファイル名のパターンをカスタマイズできます。",
    edit: "編集する",
    avoidOverwriteTitle: "上書き防止",
    avoidOverwriteDesc:
      "ONの場合、書き出す際に同名ファイルが既にあったとき、ファイル名に連番を付けて別名で保存されます。",
    fileEncodingTitle: "文字コード",
    fileEncodingDesc: "テキストファイルを書き出す際の文字コードを選べます。",
    exportTextTitle: "txtファイルを書き出し",
    exportTextDesc:
      "ONの場合、音声書き出しの際にテキストがtxtファイルとして書き出されます。",
    exportLabTitle: "labファイルを書き出し",
    exportLabDesc:
      "ONの場合、音声書き出しの際にリップシンク用のlabファイルが書き出されます。",
    songFileNamePatternTitle: "ソング：トラックファイル名パターン",
    appearanceHeadline: "外観",
    languageTitle: "言語",
    languageDesc: "エディタの表示言語を選べます。",
    readingDisplayTitle: "読みの表示",
    readingDisplayDesc:
      "詳細調整欄の読みをカナとローマ字のどちらで表示するかを選べます。",
    readingDisplayKana: "カナ",
    readingDisplayRomaji: "ローマ字",
    translationHeadline: "翻訳",
    translationTitle: "日本語への翻訳ボタン (DeepL)",
    translationDesc:
      "ONの場合、テキスト欄に翻訳ボタンが表示され、入力した文章をDeepLで日本語に翻訳します。元の文章はメモとして残ります。テキストはDeepLのサーバーに送信されます。",
    deeplApiKeyTitle: "DeepL APIキー",
    deeplApiKeyDesc:
      "DeepLのアカウントページで取得したAPIキーを入力してください。キーはこのパソコンの設定ファイルに保存されます。",
    themeTitle: "テーマ",
    themeDesc: "エディタの色を選べます。",
    fontTitle: "フォント",
    fontDesc: "エディタのフォントを選べます。",
    fontDefault: "デフォルト",
    fontOs: "OS標準",
    lineNumberTitle: "行番号の表示",
    lineNumberDesc: "ONの場合、テキスト欄の左側に行番号が表示されます。",
    audioLengthTitle: "音声の長さの表示",
    audioLengthDesc: "ONの場合、テキスト欄の右側に音声の長さが表示されます。",
    addAudioItemButtonTitle: "テキスト追加ボタンの表示",
    addAudioItemButtonDesc:
      "OFFの場合、右下にテキスト追加ボタンが表示されません。（テキスト欄は Shift + Enter で追加できます）",
    advancedHeadline: "高度な設定",
    streamingTitle: "ストリーミング再生",
    streamingDesc:
      "対応エンジンで音声を生成しながら再生するときの動作を選べます。音声が途切れる場合は「バランス」や「安定」をお試しください。",
    streamingLowLatency: "低遅延",
    streamingBalanced: "バランス",
    streamingStable: "安定",
    multiEngineTitle: "マルチエンジン機能",
    multiEngineDesc: "ONの場合、複数のVOICEVOX準拠エンジンを利用可能にします。",
    stereoTitle: "音声をステレオ化",
    stereoDesc:
      "ONの場合、音声データがモノラルからステレオに変換されてから再生・保存が行われます。",
    unsupportedFeature:
      "この機能はお使いの環境でサポートされていないため、使用できません。",
    audioOutputDeviceTitle: "再生デバイス",
    audioOutputDeviceDesc: "音声の再生デバイスを変更できます。",
    katakanaEnglishTitle: "未知の英単語をカタカナ読みに変換",
    katakanaEnglishDesc:
      "ONの場合、エンジンが対応している場合は、未知の英単語をカタカナ読みに変換します。",
    katakanaEnglishNone: "この機能を利用できるエンジンがありません。",
    katakanaEnglishSome: "一部のエンジンではこの機能を利用できません。",
    defaultLyricTitle: "ソング：デフォルト歌詞",
    defaultLyricDesc:
      "歌詞が未設定の音符に対してデフォルトで設定される歌詞を設定できます。",
    defaultLyricDoremi: "ドレミ（階名）",
    defaultLyricLa: "ら（固定）",
    undoableTrackTitle: "ソング：元に戻すトラック操作",
    undoableTrackDesc: "「元に戻す」機能の対象とするトラック操作を指定します。",
    undoableSoloAndMute: "ミュート・ソロ",
    undoablePanAndGain: "パン・音量",
    experimentalHeadline: "実験的機能",
    interrogativeUpspeakTitle: "疑問文を自動調整",
    interrogativeUpspeakDesc:
      "ONの場合、疑問文の語尾の音高が自動的に上げられます。",
    morphingTitle: "モーフィング機能",
    morphingDesc:
      "ONの場合、モーフィング機能を有効にします。2つの音声混ぜられるようになります。",
    keepTuningTitle: "[開発時のみ機能] 調整結果の保持",
    keepTuningDesc:
      "ONの場合、テキスト変更時、同じ読みのアクセント区間内の調整結果を保持します。",
    songParameterPanelTitle: "ソング：パラメーターパネルの表示",
    songParameterPanelDesc:
      "ONの場合、ソングエディタでパラメーターパネルが表示されます。",
    telemetryHeadline: "データ収集",
    telemetryTitle: "ソフトウェア利用状況のデータ収集を許可",
    telemetryDesc:
      "ONの場合、各UIの利用率などのデータが送信され、VOICEVOXの改善に役立てられます。テキストデータや音声データは送信されません。",
    telemetryDisableTitle: "ソフトウェア利用状況のデータ収集の無効化",
    telemetryDisableMessage:
      "ソフトウェア利用状況のデータ収集を完全に無効にするには、VOICEVOXを再起動する必要があります",
  },

  // ===== Màn hình Nói (Talk) =====
  talk: {
    addText: "テキストを追加",
    altPortNotify:
      "{defaultPort}番ポートが使用中であるため {engineName} は、{altPort}番ポートで起動しました",
    unsupportedFileTitle: "対応していないファイルです",
    unsupportedFileMessage:
      "テキストファイル (.txt) とVOICEVOXプロジェクトファイル (.vvproj) に対応しています。",
    playFailedTitle: "再生に失敗しました",
    playFailedMessage: "エンジンの再起動をお試しください。",
    lineLabel: "{line}行目",
    deleteLine: "{line}行目を削除",
    textTooLong:
      "文章が長いと正常に動作しない可能性があります。 句読点の位置で文章を分割してください。",
    selectAllText: "全選択",
    applyWithoutReading: "読みを変えずに適用",
    devoicedNoPitch:
      "無声化した音にイントネーションは存在しません。<br />テキストをクリックすることで無声化を解けます。",
    cannotDevoice: "イ段とウ段以外の音は無声化できません",
    readingAndDevoiceHint:
      "読みの変更はアクセント項目でのみ、<br />無声化はイントネーション項目でのみ操作できます",
    accentPhraseReading: "{index}番目のアクセント区間の読み",
    resetPitch: "イントネーションをリセット",
    resetLength: "長さをリセット",
    resetPitchAndLength: "イントネーションと長さをリセット",
    delete: "削除",
    displayError: "（表示エラー）",
    tabAccent: "ｱｸｾﾝﾄ",
    tabPitch: "ｲﾝﾄﾈｰｼｮﾝ",
    tabLength: "長さ",
    wheelTip: "マウスホイールを使って<br />スライダーを微調整できます。",
    wheel: "ホイール",
    bulkAdjust: "一括調整",
    preset: "プリセット",
    presetNew: "プリセット新規登録",
    presetManage: "プリセット管理",
    noPreset: "プリセットはありません",
    reRegister: "再登録",
    register: "登録",
    presetRegisterTitle: "プリセット登録",
    presetTitleLabel: "タイトル",
    cancel: "キャンセル",
    confirm: "確定",
    presetRewriteTitle: "プリセットの再登録",
    presetRewriteAndApply:
      "プリセットを再登録し、このプリセットが設定されたテキスト欄全てに再適用する",
    presetRewriteOnly: "プリセットの再登録のみ行う",
    presetUnset: "プリセット解除",
    presetSelect: "プリセット選択",
    morphing: "モーフィング",
    notSet: "未設定",
    unsupportedEngine: "非対応エンジンです",
    invalidSetting: "無効な設定です",
    ratio: "割合",
    speedScale: "話速",
    pitchScale: "音高",
    intonationScale: "抑揚",
    volumeScale: "音量",
    pauseLengthScale: "間の長さ",
    prePhonemeLength: "開始無音",
    postPhonemeLength: "終了無音",
    translate: "日本語に翻訳",
    translateFailedTitle: "翻訳に失敗しました",
    translateNoApiKey:
      "DeepLのAPIキーが設定されていません。設定 > オプション > 翻訳 で入力してください。",
    translateErrorInvalidKey:
      "APIキーが正しくありません。設定を確認してください。",
    translateErrorQuota: "今月の翻訳可能な文字数の上限に達しました。",
    translateErrorNetwork:
      "DeepLに接続できませんでした。インターネット接続を確認してください。",
    translateErrorUnknown: "予期しないエラーが発生しました。",
  },

  // ===== Tên nút trên thanh công cụ (key = ToolbarButtonTagType) =====
  toolbar: {
    PLAY_CONTINUOUSLY: "連続再生",
    STOP: "停止",
    EXPORT_AUDIO_SELECTED: "選択音声を書き出し",
    EXPORT_AUDIO_ALL: "全部書き出し",
    EXPORT_AUDIO_CONNECT_ALL: "音声を繋げて書き出し",
    SAVE_PROJECT: "プロジェクト保存",
    UNDO: "元に戻す",
    REDO: "やり直す",
    IMPORT_TEXT: "テキスト読み込み",
    EMPTY: "空白",
  },

  // ===== Chữ dùng chung =====
  common: {
    close: "閉じる",
    cancel: "キャンセル",
    ok: "OK",
    detail: "詳細：{message}",
    dontShowAgain: "今後このメッセージを表示しない",
    error: "エラー",
    unknownError: "不明なエラーが発生しました。",
    errorOccurred: "エラーが発生しました。",
    yes: "はい",
    no: "いいえ",
    wavFile: "WAV ファイル",
    textFile: "テキストファイル",
    confirm: "確定",
    delete: "削除",
    deleteAction: "削除する",
    save: "保存",
    resetToDefault: "デフォルトに戻す",
    resetToDefaultQuestion: "デフォルトに戻しますか？",
    show: "表示する",
    hide: "表示しない",
    notSet: "未設定",
    back: "戻る",
    done: "完了",
    import: "インポート",
    version: "バージョン {version}",
    settingsPrefix: "設定",
    add: "追加",
    addAction: "追加する",
    play: "再生",
    stop: "停止",
    reset: "リセット",
    loading: "読み込み中・・・",
    tryRestartEngine: "エンジンの再起動をお試しください。",
    discard: "破棄する",
    dontDiscard: "破棄しない",
    dontDelete: "削除しない",
  },

  // ===== Hộp thoại / thông báo dùng chung =====
  dialog: {
    mediaAudio: "音声",
    mediaText: "テキスト",
    mediaProject: "プロジェクト",
    mediaLabel: "labファイル",
    exported: "{media}を書き出しました",
    textExportFailedTitle: "テキストの書き出しに失敗しました。",
    textExportFailedMessage:
      "書き込みエラーによって失敗しました。空き容量があることや、書き込み権限があることをご確認ください。",
    exportFailedUnknown:
      "何らかの理由で書き出しに失敗しました。ログを参照してください。",
    exportFailedEngine:
      "エンジンのエラーによって失敗しました。エンジンの再起動をお試しください。",
    exportFailedTitle: "書き出しに失敗しました。",
    saveAllResultTitle: "音声書き出し結果",
    writeErrorCount: "{count}件の書き込みエラーによる失敗",
    engineErrorCount: "{count}件のエンジンエラーによる失敗",
    successCount: "{count}件の成功",
  },

  // ===== Màn hình chờ khởi động engine =====
  engineStartup: {
    failed: "エンジンの起動に失敗しました。エンジンの再起動をお試しください。",
    starting: "エンジン起動中・・・",
    preparing: "データ準備中・・・",
    takingLong: "エンジン起動に時間がかかっています。",
    reloadWithoutMultiEngine: "マルチエンジンをオフにして再読み込みする",
    openQa: "Q&Aを見る",
  },

  // ===== Nút chọn nhân vật =====
  character: {
    noValidStyle: "有効なスタイルが選択されていません",
    noSelectableStyle: "選択可能なスタイルがありません",
    unselect: "選択解除",
    styleMenuAria:
      "{name}のスタイル、マウスオーバーするか、右矢印キーを押してスタイル選択を表示できます",
    notSelected: "キャラクター未選択",
    buttonAria:
      "キャラクターとスタイルを変更、現在のキャラクターとスタイルは{current}",
  },

  // ===== Lỗi ghi file =====
  fileError: {
    noSpace: "空き容量が足りません。",
    noPermission: "ファイルにアクセスする許可がありません。",
    busy: "ファイルが開かれています。",
    notFound: "指定されたファイルまたはフォルダが見つかりません。",
    unknown: "何らかの理由で失敗しました。{message}",
  },

  // ===== Tên theme (key = theme.name) =====
  theme: {
    Default: "デフォルト",
    Dark: "ダーク",
  },

  // ===== Thông báo / hộp thoại từ store =====
  store: {
    saveAudioTitle: "音声を保存",
    saveConnectedAudioTitle: "音声を全て繋げて保存",
    saveConnectedTextTitle: "文章を全て繋げてテキストファイルに保存",
    changeVoiceFailed: "話者の変更に失敗しました：",
    importTextTitle: "セリフ読み込み",
    audioDeviceNotFound: "再生デバイスが見つかりません",
    notMorphable: "モーフィングの設定が無効です。",
    streamingUnstable:
      "音声が途切れる場合は設定の「ストリーミング再生」を「安定」に変更してください",
    newerProjectTitle:
      "プロジェクトファイルが新しいバージョンのVOICEVOXで作成されています",
    newerProjectMessage:
      "このプロジェクトファイルは新しいバージョンのVOICEVOXで作成されたため、一部の機能が正しく動作しない可能性があります。読み込みを続行しますか？",
    selectProjectFileTitle: "プロジェクトファイルの選択",
    loadDiscardsCurrent:
      "プロジェクトをロードすると現在のプロジェクトは破棄されます。",
    projectFileNotFound:
      "プロジェクトファイルが見つかりませんでした。ファイルが移動、または削除された可能性があります。",
    invalidFileFormat: "ファイルフォーマットが正しくありません。",
    loadProjectFailed: "プロジェクトファイルの読み込みに失敗しました。",
    saveTitle: "保存",
    projectSwitched: "編集中のプロジェクトが {filePath} に切り替わりました。",
    unsavedChanges: "プロジェクトの変更が保存されていません。",
    saveProjectQuestion: "プロジェクトを保存しますか？",
    discard: "破棄する",
    save: "保存する",
    saveProjectFileTitle: "プロジェクトファイルの保存",
    saveProjectFailed: "プロジェクトファイルの保存に失敗しました",
    checkingGpu: "GPUデバイスを確認中です",
    noGpuTitle: "対応するGPUデバイスが見つかりません",
    noGpuMessage:
      "GPUモードの利用には対応するGPUデバイスが必要です。\nこのままGPUモードに変更するとエンジンエラーが発生する可能性があります。本当に変更しますか？",
    dontChange: "変更しない",
    change: "変更する",
    changingMode: "起動モードを変更中です",
    gpuFailedTitle: "GPUモードに変更できませんでした",
    gpuFailedMessage:
      "GPUモードでエンジンを起動できなかったためCPUモードに戻します",
    playFailed: "音声の再生を開始できませんでした",
    saveLabTitle: "labファイルを保存",
    exportProjectTitle: "プロジェクトを書き出し",
    trackCopySuffix: "{name} - コピー",
    noAudioCellSelectedTitle: "テキスト欄が選択されていません",
    noAudioCellSelectedMessage:
      "音声を書き出したいテキスト欄を選択してください。",
  },

  // ===== Tên thao tác phím tắt (chỉ dùng để hiển thị; tên gốc tiếng Nhật vẫn là khóa lưu cài đặt) =====
  hotkeyAction: {
    exportAudio: "音声書き出し",
    exportSelectedAudio: "選択音声を書き出し",
    exportConnectedAudio: "音声を繋げて書き出し",
    playStop: "再生/停止",
    playContinuouslyStop: "連続再生/停止",
    showAccent: "ｱｸｾﾝﾄ欄を表示",
    showPitch: "ｲﾝﾄﾈｰｼｮﾝ欄を表示",
    showLength: "長さ欄を表示",
    addAudioItem: "テキスト欄を追加",
    duplicateAudioItem: "テキスト欄を複製",
    deleteAudioItem: "テキスト欄を削除",
    blurAudioItem: "テキスト欄からフォーカスを外す",
    focusAudioItem: "テキスト欄にフォーカスを戻す",
    undo: "元に戻す",
    redo: "やり直す",
    newProject: "新規プロジェクト",
    saveProject: "プロジェクトを上書き保存",
    saveProjectAs: "プロジェクトを名前を付けて保存",
    saveProjectCopy: "プロジェクトの複製を保存",
    loadProject: "プロジェクトを読み込む",
    exportConnectedText: "テキストを繋げて書き出す",
    importText: "テキストを読み込む",
    resetAllPitch: "全体のイントネーションをリセット",
    resetSelectedPitch: "選択中のアクセント句のイントネーションをリセット",
    copy: "コピー",
    cut: "切り取り",
    paste: "貼り付け",
    selectAll: "すべて選択",
    deselect: "選択解除",
    toggleFullScreen: "全画面表示を切り替え",
    zoomIn: "拡大",
    zoomOut: "縮小",
    zoomReset: "拡大率のリセット",
    selectNthCharacter: "{n}番目のキャラクターを選択",
  },

  // ===== Hộp thoại phím tắt =====
  hotkey: {
    title: "設定 / キー割り当て",
    search: "検索",
    action: "操作",
    shortcut: "ショートカットキー",
    resetToDefault: "デフォルトに戻す",
    readonly: "（読み取り専用）",
    unassigned: "未割り当て",
    resetConfirmTitle: "デフォルトに戻しますか？",
    resetConfirmMessage: "{action}のショートカットキーをデフォルトに戻します。",
    pressKeys: "ショートカットキーを入力してください",
    duplicated: "ショートカットキーが次の操作と重複しています",
    unassign: "ショートカットキーを未割り当てにする",
    overwrite: "上書きする",
  },

  // ===== Hộp thoại tùy chỉnh thanh công cụ =====
  toolbarCustom: {
    title: "ツールバーのカスタマイズ",
    closeAria: "ツールバーのカスタマイズを閉じる",
    dragHint: "ドラッグでボタンの並びを変更できます。",
    buttonsHeadline: "表示するボタン",
    descPLAY_CONTINUOUSLY:
      "選択されているテキスト以降のすべてのテキストを読み上げます。",
    descSTOP: "テキストが読み上げられているときに、それを止めます。",
    descEXPORT_AUDIO_SELECTED:
      "選択されているテキストの読み上げを音声ファイルに書き出します。",
    descEXPORT_AUDIO_ALL:
      "入力されているすべてのテキストの読み上げを音声ファイルに書き出します。",
    descEXPORT_AUDIO_CONNECT_ALL:
      "入力されているすべてのテキストの読み上げを一つの音声ファイルに繋げて書き出します。",
    descSAVE_PROJECT: "プロジェクトを上書き保存します。",
    descUNDO: "操作を一つ戻します。",
    descREDO: "元に戻した操作をやり直します。",
    descIMPORT_TEXT: "テキストファイル(.txt)を読み込みます。",
    descEMPTY:
      "これはボタンではありません。レイアウトの調整に使います。また、実際には表示されません。",
    resetMessage: "ツールバーをデフォルトに戻します。",
    exitTitle: "カスタマイズを終了しますか？",
    exitMessage:
      "保存せずに終了すると、カスタマイズは破棄されてリセットされます。",
    exitAction: "終了する",
  },

  // ===== Hộp thoại mẫu tên file =====
  fileNameTemplate: {
    title: "書き出しファイル名パターン",
    hintTag:
      "「$キャラ$」のようなタグを使って書き出すファイル名をカスタマイズできます。",
    hintTruncate:
      "「$テキスト[20]$」のように[文字数]を付けると、その文字数で切り詰めます（1〜99）。",
    patternLabel: "ファイル名パターン",
    resetToDefault: "デフォルトにリセット",
    preview: "出力例：{name}",
    errorEmpty: "何か入力してください",
    errorInvalidChar: "使用できない文字が含まれています：「{char}」",
    errorInvalidTag: "不正なタグが存在するか、$が単体で含まれています",
    errorIndexRequired: "{tag}は必須です",
  },

  // ===== Hộp thoại quản lý preset =====
  presetManage: {
    title: "プリセットの管理",
    listTitle: "プリセット一覧",
    presetName: "プリセット名",
    deleteTitle: "プリセットを削除しますか？",
    deleteMessage: 'プリセット "{name}" を削除します。',
  },

  // ===== Hộp thoại đồng ý điều khoản / thu thập dữ liệu =====
  accept: {
    telemetryTitle: "使いやすさ向上のためのお願い",
    reject: "拒否",
    allow: "許可",
    privacyPolicy: "プライバシーポリシー",
    telemetry1:
      "VOICEVOXはより使いやすいソフトウェアを目指して開発されています。",
    telemetry2:
      "ボタンの配置換えなどの方針を決める際は、各UIの利用率などの情報が重要になります。もしよろしければ、ソフトウェアの利用状況のデータ収集にご協力お願いします。",
    telemetry3:
      "（入力されたテキストデータや音声データの情報は収集しておりませんのでご安心ください。）",
    termsTitle: "利用規約に関するお知らせ",
    termsReject: "同意せずに終了",
    termsAccept: "同意して使用開始",
    terms: "利用規約",
    termsMessage:
      "多くの人が安心して VOICEVOX を使えるよう、利用規約への同意をお願いします。",
  },

  // ===== Các hộp thoại nhân vật =====
  characterDialog: {
    manageTitle: "キャラクター＆スタイルの管理",
    newCharacters: "追加キャラクターの紹介",
    orderAndListenTitle: "キャラクター並び替え・試聴",
    defaultStyleTitle: "デフォルトスタイル・試聴",
    defaultStyle: "デフォルトスタイル",
    defaultStyleValue: "デフォルトスタイル：{name}",
    sampleVoice: "サンプルボイス{n}",
    characterList: "キャラクター一覧",
    sampleAudio: "サンプル音声",
    talk: "トーク",
    song: "ソング",
    order: "キャラクター並び替え",
    prevStyle: "前のスタイル",
    nextStyle: "次のスタイル",
    playSample: "サンプルボイスを再生",
    sampleVoiceList: "サンプルボイス一覧",
    styleCount: "全{n}スタイル",
  },

  // ===== Hộp thoại trợ giúp (nội dung markdown giữ nguyên) =====
  help: {
    title: "ヘルプ",
    openLogFolder: "ログフォルダを開く",
    closeAria: "ヘルプを閉じる",
    softwareTerms: "ソフトウェアの利用規約",
    libraryTerms: "音声ライブラリの利用規約",
    howToUse: "使い方",
    community: "開発コミュニティ",
    license: "ライセンス情報",
    updateInfo: "アップデート情報",
    faq: "よくあるご質問",
    contact: "お問い合わせ",
    engineTerms: "エンジンの利用規約",
    updateHistory: "アップデート履歴",
    latestFound: "最新バージョン {version} が見つかりました",
    downloadPage: "ダウンロードページ",
    contributors: "貢献者リスト",
  },

  // ===== Hộp thoại thông báo cập nhật =====
  updateNotification: {
    title: "アップデートのお知らせ",
    description: "公式サイトから最新バージョンをダウンロードできます。",
    openSite: "公式サイトを開く",
    engineTitle: "エンジンアップデートのお知らせ",
    engineDescription:
      "「エンジンの管理」から最新バージョンにアップデートできます。",
    openEngineManage: "エンジンの管理を開く",
    skipVersion: "このバージョンをスキップ",
  },

  // ===== Hộp thoại nhập dự án bài hát =====
  importSong: {
    fileLabel: "インポートするファイル",
    filePlaceholder: "ファイルを選択してください",
    supportedFormats: "対応しているファイル形式",
    noteCount: "ノート数：{n}",
    errorEmptyProject: "プロジェクトが空です",
    errorOverlapping: "ノートが重なっています",
    errorParseFailed: "ファイルの解析に失敗しました",
    errorOldProject: "古いプロジェクトファイルです",
    errorUnknown: "不明なエラーが発生しました",
    errorNoTracks: "トラックがありません",
    errorNoNotes: "ノートがありません",
  },

  // ===== Hộp thoại xuất âm thanh bài hát =====
  exportSong: {
    title: "音声書き出し",
    methodTitle: "書き出し方法",
    methodDesc:
      "すべてのトラックをまとめて１つの音声ファイルを書き出すか、トラックごとに音声ファイルを書き出すか選べます。",
    monoTitle: "モノラルで書き出し",
    monoDesc:
      "ONの場合、パンが無効化され、1つのチャンネルにまとめられて書き出されます。",
    samplingRateTitle: "音声のサンプリングレート",
    samplingRateDesc: "音声のサンプリングレートを変更できます。",
    bitDepthTitle: "音声のビット深度",
    bitDepthDesc:
      "音声のビット深度を変更できます。16bitは互換性が高く、32bit floatは高品質です。",
    limiterTitle: "音量を制限する",
    limiterDesc: "ONの場合、音量が0dBを極力超えないように音声を調整します。",
    trackParamsTitle: "適用するトラックパラメーター",
    trackParamsDesc:
      "パン、ボリューム、ミュートのうち、どのパラメーターを書き出し時に適用するか選べます。",
    export: "書き出す",
    mix: "まとめる（ミックス）",
    stem: "トラック別",
    pan: "パン",
    volume: "ボリューム",
    soloMute: "ソロ・ミュート",
  },

  // ===== Hộp thoại từ điển =====
  dictionary: {
    title: "読み方＆アクセント辞書",
    closeAria: "辞書を閉じる",
    synchronizing: "同期中・・・",
    wordList: "単語一覧",
    addWordAria: "単語を追加",
    updateFailed: "単語の更新に失敗しました",
    registerFailed: "単語の登録に失敗しました",
    discardAddTitle: "単語の追加を破棄しますか？",
    discardAddMessage: "変更を破棄すると、単語の追加はリセットされます。",
    discardEditTitle: "単語の変更をキャンセルしますか？",
    discardEditMessage: "変更を破棄すると、現在の編集内容はリセットされます。",
    loadFailed: "辞書の取得に失敗しました",
    syncFailed: "辞書の同期に失敗しました",
    deleteTitle: "単語を削除しますか？",
    deleteMessage: "削除された単語は元に戻せません。",
    deleteFailed: "単語の削除に失敗しました",
    newWord: "新しい単語の追加",
    editWord: "単語の編集",
    word: "単語",
    wordHint: "単語は全角と半角は区別しません。",
    wordRequired: "単語は必須です。",
    yomi: "読み",
    yomiHint: "読みに使える文字はひらがなとカタカナのみです。",
    yomiRequired: "読みは必須です。",
    yomiInvalid: "ひらがなとカタカナ以外の文字が入力されています。",
    accent: "アクセント調整",
    accentHint: "語尾のアクセントを考慮するため、「が」が自動で挿入されます。",
    priority: "単語優先度",
    priorityHint1:
      "単語を登録しても反映されない場合は優先度を高くしてください。",
    priorityHint2: "高くしすぎると意図しない箇所にも反映されることがあります。",
    priorityLow: "低い",
    priorityNormal: "標準",
    priorityHigh: "高い",
    previewFailed: "プレビューに失敗しました",
  },

  // ===== Hộp thoại quản lý engine =====
  engineManage: {
    title: "エンジンの管理",
    adding: "追加中・・・",
    deleting: "削除中・・・",
    engineList: "エンジン一覧",
    addEngine: "エンジンの追加",
    vvppFile: "VVPPファイル",
    existingEngine: "既存エンジン",
    vvppDesc: "VVPPファイルでエンジンをインストールします。",
    vvppPlaceholder: "VVPPファイルの場所",
    selectFile: "ファイル選択",
    dirDesc: "PC内にあるエンジンを追加します。",
    dirPlaceholder: "エンジンフォルダの場所",
    selectFolder: "フォルダ選択",
    version: "バージョン：{version}",
    fetchFailed: "（取得に失敗しました）",
    features: "機能",
    supported: "対応",
    unsupported: "非対応",
    location: "場所",
    openFolder: "フォルダを開く",
    restart: "再起動",
    builtIn: "（組み込み）",
    typeDefault: "デフォルトエンジン",
    typePlugin: "追加エンジン",
    featureAdjustMoraPitch: "モーラごとの音高の調整",
    featureAdjustPhonemeLength: "音素ごとの長さの調整",
    featureAdjustSpeedScale: "全体の話速の調整",
    featureAdjustPitchScale: "全体の音高の調整",
    featureAdjustIntonationScale: "全体の抑揚の調整",
    featureAdjustVolumeScale: "全体の音量の調整",
    featureAdjustPauseLength: "句読点などの無音時間の調整",
    featureInterrogativeUpspeak: "疑問文の自動調整",
    featureSynthesisMorphing: "2種類のスタイルでモーフィングした音声を合成",
    featureSing: "歌唱音声合成",
    featureManageLibrary: "音声ライブラリのインストール・アンインストール",
    featureReturnResourceUrl: "キャラクター情報のリソースをURLで返送",
    featureApplyKatakanaEnglish: "未知の英単語をカタカナ読みに変換",
    featureStreamingSynthesis: "音声を生成しながら再生",
    errorDirectoryNotFound: "フォルダが見つかりませんでした。",
    errorNotADirectory: "フォルダではありません。",
    errorManifestNotFound: "engine_manifest.jsonが見つかりませんでした。",
    errorInvalidManifest: "engine_manifest.jsonの内容が不正です。",
    errorAlreadyExists: "同じIDのエンジンが既に登録されています。",
    addTitle: "エンジンを追加しますか？",
    addWarning:
      "この操作はコンピュータに損害を与える可能性があります。エンジンの配布元が信頼できない場合は追加しないでください。",
    added: "エンジンを追加しました。反映には再読み込みが必要です。",
    addFailed: "エンジンの追加に失敗しました",
    deleteTitle: "エンジンを削除しますか？",
    deleteMessage: "選択中のエンジンを削除します。",
    deleted: "エンジンを削除しました。反映には再読み込みが必要です。",
    deleteNeedsReload: "エンジンの削除には再読み込みが必要です。",
    deleteFailed: "エンジンの削除に失敗しました",
    reloadTitle: "再読み込みしますか？",
    reloadAction: "再読み込みする",
    later: "後で",
    selectFolderTitle: "エンジンのフォルダを選択",
    selectVvppTitle: "vvppファイルを選択",
  },
};

export type MessageSchema = typeof ja;
