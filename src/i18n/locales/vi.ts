/**
 * Bản dịch tiếng Việt.
 * Phải có đủ các key giống `ja.ts` (nếu thiếu, `pnpm typecheck` sẽ báo lỗi).
 */
import type { MessageSchema } from "./ja";

export const vi: MessageSchema = {
  // ===== Thanh menu =====
  menu: {
    file: "Tệp",
    edit: "Chỉnh sửa",
    view: "Hiển thị",
    engine: "Engine",
    setting: "Cài đặt",
    help: "Trợ giúp",
    multiEngineOff: "Đã tắt đa engine",

    // Tệp
    newProject: "Dự án mới",
    saveProject: "Lưu dự án",
    saveProjectAs: "Lưu dự án thành...",
    saveProjectCopy: "Lưu bản sao dự án",
    loadProject: "Mở dự án",
    recentProjects: "Dự án gần đây",
    noRecentProjects: "Chưa có dự án nào gần đây",
    exportAudio: "Xuất âm thanh",
    exportSelectedAudio: "Xuất âm thanh đã chọn",
    exportConnectedAudio: "Xuất âm thanh gộp thành một file",
    exportConnectedText: "Xuất văn bản gộp thành một file",
    importText: "Nhập văn bản",
    exportLab: "Xuất file lab",
    importSongProject: "Nhập dự án",
    exportSongProject: "Xuất dự án",

    // Chỉnh sửa
    undo: "Hoàn tác",
    redo: "Làm lại",
    selectAll: "Chọn tất cả",
    copy: "Sao chép",
    cut: "Cắt",
    paste: "Dán",
    deselect: "Bỏ chọn",
    quantize: "Lượng tử hóa (Quantize)",

    // Hiển thị
    showLineNumber: "Hiện số dòng",
    hideLineNumber: "Ẩn số dòng",
    showPortrait: "Hiện hình nhân vật",
    hidePortrait: "Ẩn hình nhân vật",
    toggleFullScreen: "Bật/tắt toàn màn hình",
    zoomIn: "Phóng to",
    zoomOut: "Thu nhỏ",
    zoomReset: "Đặt lại tỉ lệ thu phóng",

    // Engine
    restart: "Khởi động lại",
    openFolder: "Mở thư mục",
    restartAllEngines: "Khởi động lại tất cả engine",
    manageDefaultEngine: "Quản lý engine mặc định",
    manageEngine: "Quản lý engine",
    manageMultiEngine: "Quản lý đa engine",
    reloadWithMultiEngine: "Bật đa engine và tải lại",

    // Cài đặt
    hotkeySetting: "Phím tắt",
    toolbarSetting: "Tùy chỉnh thanh công cụ",
    characterList: "Quản lý nhân vật & kiểu giọng",
    characterOrder: "Sắp xếp & nghe thử nhân vật",
    defaultStyle: "Kiểu giọng mặc định",
    dictionary: "Từ điển cách đọc & trọng âm",
    options: "Tùy chọn",
  },

  // ===== Thanh tiêu đề (các nút góc trên) =====
  titleBar: {
    talk: "Nói",
    song: "Hát",
    pin: "Ghim lên trên cùng",
    unpin: "Bỏ ghim",
    minimize: "Thu nhỏ",
    maximize: "Phóng to",
    close: "Đóng",
  },

  // ===== Hộp thoại Cài đặt / Tùy chọn =====
  settings: {
    title: "Cài đặt / Tùy chọn",
    close: "Đóng cài đặt",
    engineHeadline: "Engine",
    gpuUnavailable: "{engine} là bản CPU nên không thể dùng chế độ GPU.",
    engineModeTitle: "Chế độ engine",
    engineModeDesc:
      "Chế độ GPU cần có card đồ họa (GPU). Trên Linux chỉ hỗ trợ GPU của NVIDIA™.",
    samplingRateTitle: "Tần số lấy mẫu âm thanh",
    samplingRateDesc:
      "Thay đổi tần số lấy mẫu khi phát và lưu âm thanh (tăng tần số lấy mẫu không làm chất lượng âm thanh tốt hơn).",
    samplingRateDefault: "Mặc định",
    samplingRateConfirmTitle: "Thay đổi tần số lấy mẫu đầu ra?",
    samplingRateConfirmMessage:
      "Thay đổi tần số lấy mẫu đầu ra không làm thay đổi chất lượng âm thanh. Ngoài ra, việc tạo giọng nói có thể mất thêm một chút thời gian.",
    change: "Thay đổi",
    operationHeadline: "Thao tác",
    presetTitle: "Tính năng preset",
    presetDesc:
      "Khi BẬT, kích hoạt tính năng preset: có thể lưu và áp dụng bộ thông số.",
    applyDefaultPresetTitle: "Áp dụng preset mặc định khi đổi kiểu giọng",
    applyDefaultPresetDesc:
      "Khi BẬT, preset mặc định sẽ tự động được áp dụng khi đổi nhân vật hoặc kiểu giọng.",
    inheritAudioInfoTitle: "Kế thừa thông số",
    inheritAudioInfoDesc:
      "Khi BẬT, khi thêm ô văn bản mới, các thông số hiện tại như tốc độ nói sẽ được giữ nguyên.",
    activePointScrollTitle: "Cuộn theo vị trí phát",
    activePointScrollDesc:
      "Chọn chế độ tự động cuộn khung chỉnh chi tiết khi đang phát âm thanh.",
    scrollContinuously: "Liên tục",
    scrollContinuouslyDesc: "Luôn hiển thị vị trí đang phát ở giữa.",
    scrollPage: "Lật trang",
    scrollPageDesc: "Chỉ cuộn khi vị trí đang phát nằm ngoài vùng hiển thị.",
    off: "Tắt",
    scrollOffDesc: "Không tự động cuộn.",
    splitTextTitle: "Tự động tách văn bản",
    splitTextDesc: "Chọn cách tách văn bản khi dán.",
    splitPeriodAndNewLine: "Dấu chấm câu và xuống dòng",
    splitPeriodAndNewLineDesc:
      "Tách văn bản theo dấu chấm câu (。) và dấu xuống dòng.",
    splitNewLine: "Xuống dòng",
    splitNewLineDesc: "Chỉ tách văn bản theo dấu xuống dòng.",
    splitOffDesc: "Không tách văn bản.",
    memoTitle: "Tính năng ghi chú",
    memoDesc:
      "Khi BẬT, có thể viết ghi chú trong văn bản bằng cách đặt chữ trong dấu [].",
    rubyTitle: "Tính năng ruby (chỉ định cách đọc)",
    rubyDesc:
      "Khi BẬT, viết {'{'}chữ gốc{'|'}cách đọc{'}'} trong văn bản để thay đổi cách đọc của chữ đó.",
    resetTipsTitle: "Hiện lại tất cả gợi ý đã ẩn",
    resetTipsDesc: "Hiện lại toàn bộ các gợi ý mà bạn đã ẩn trước đây.",
    resetTipsButton: "Hiện lại",
    savingHeadline: "Lưu",
    fixedExportTitle: "Cố định thư mục xuất",
    fixedExportDesc:
      "Khi BẬT, có thể chỉ định trước thư mục dùng khi xuất file.",
    fixedExportDirTitle: "Thư mục xuất",
    selectFolder: "Chọn thư mục",
    selectExportFolderDialog: "Chọn thư mục xuất",
    talkFileNamePatternTitle: "Nói: Mẫu tên file xuất",
    fileNamePatternDesc: "Tùy chỉnh mẫu đặt tên file khi xuất.",
    edit: "Chỉnh sửa",
    avoidOverwriteTitle: "Chống ghi đè",
    avoidOverwriteDesc:
      "Khi BẬT, nếu đã có file trùng tên lúc xuất, file mới sẽ được lưu với tên khác có thêm số thứ tự.",
    fileEncodingTitle: "Bảng mã ký tự",
    fileEncodingDesc: "Chọn bảng mã ký tự khi xuất file văn bản.",
    exportTextTitle: "Xuất file txt",
    exportTextDesc:
      "Khi BẬT, văn bản sẽ được xuất kèm thành file txt khi xuất âm thanh.",
    exportLabTitle: "Xuất file lab",
    exportLabDesc:
      "Khi BẬT, file lab dùng cho khớp khẩu hình (lip sync) sẽ được xuất kèm khi xuất âm thanh.",
    songFileNamePatternTitle: "Hát: Mẫu tên file track",
    appearanceHeadline: "Giao diện",
    languageTitle: "Ngôn ngữ",
    languageDesc: "Chọn ngôn ngữ hiển thị của trình chỉnh sửa.",
    readingDisplayTitle: "Hiển thị cách đọc",
    readingDisplayDesc:
      "Chọn hiển thị cách đọc trong khung chỉnh chi tiết bằng kana hay romaji (chữ Latin).",
    readingDisplayKana: "Kana",
    readingDisplayRomaji: "Romaji",
    translationHeadline: "Dịch thuật",
    translationTitle: "Nút dịch sang tiếng Nhật (DeepL)",
    translationDesc:
      "Khi BẬT, mỗi ô văn bản có thêm nút dịch: câu bạn nhập (ví dụ tiếng Việt) được DeepL dịch sang tiếng Nhật, câu gốc được giữ lại làm ghi chú. Lưu ý: văn bản sẽ được gửi tới máy chủ của DeepL.",
    deeplApiKeyTitle: "DeepL API key",
    deeplApiKeyDesc:
      "Nhập API key lấy từ trang tài khoản DeepL (key gói Free có đuôi :fx). Key được lưu trong file cài đặt trên máy này.",
    themeTitle: "Chủ đề",
    themeDesc: "Chọn màu sắc của trình chỉnh sửa.",
    fontTitle: "Phông chữ",
    fontDesc: "Chọn phông chữ của trình chỉnh sửa.",
    fontDefault: "Mặc định",
    fontOs: "Theo hệ điều hành",
    lineNumberTitle: "Hiện số dòng",
    lineNumberDesc: "Khi BẬT, số dòng sẽ hiển thị bên trái ô văn bản.",
    audioLengthTitle: "Hiện độ dài âm thanh",
    audioLengthDesc: "Khi BẬT, độ dài âm thanh sẽ hiển thị bên phải ô văn bản.",
    addAudioItemButtonTitle: "Hiện nút thêm văn bản",
    addAudioItemButtonDesc:
      "Khi TẮT, nút thêm văn bản ở góc dưới bên phải sẽ bị ẩn. (Vẫn có thể thêm ô văn bản bằng Shift + Enter)",
    advancedHeadline: "Cài đặt nâng cao",
    streamingTitle: "Phát trực tuyến (streaming)",
    streamingDesc:
      'Chọn cách hoạt động khi vừa tạo vừa phát âm thanh với engine hỗ trợ. Nếu âm thanh bị ngắt quãng, hãy thử "Cân bằng" hoặc "Ổn định".',
    streamingLowLatency: "Độ trễ thấp",
    streamingBalanced: "Cân bằng",
    streamingStable: "Ổn định",
    multiEngineTitle: "Tính năng đa engine",
    multiEngineDesc:
      "Khi BẬT, cho phép dùng nhiều engine tương thích VOICEVOX.",
    stereoTitle: "Chuyển âm thanh sang stereo",
    stereoDesc:
      "Khi BẬT, âm thanh được chuyển từ mono sang stereo trước khi phát và lưu.",
    unsupportedFeature:
      "Tính năng này không được hỗ trợ trên môi trường của bạn nên không thể sử dụng.",
    audioOutputDeviceTitle: "Thiết bị phát",
    audioOutputDeviceDesc: "Thay đổi thiết bị dùng để phát âm thanh.",
    katakanaEnglishTitle: "Đọc từ tiếng Anh lạ theo kiểu Katakana",
    katakanaEnglishDesc:
      "Khi BẬT và engine có hỗ trợ, các từ tiếng Anh không có trong từ điển sẽ được đọc theo kiểu Katakana.",
    katakanaEnglishNone: "Không có engine nào hỗ trợ tính năng này.",
    katakanaEnglishSome: "Một số engine không hỗ trợ tính năng này.",
    defaultLyricTitle: "Hát: Lời mặc định",
    defaultLyricDesc: "Chọn lời bài hát mặc định gán cho các nốt chưa có lời.",
    defaultLyricDoremi: "Đô Rê Mi (tên nốt)",
    defaultLyricLa: "La (cố định)",
    undoableTrackTitle: "Hát: Thao tác track có thể hoàn tác",
    undoableTrackDesc:
      'Chọn các thao tác track mà chức năng "Hoàn tác" sẽ áp dụng.',
    undoableSoloAndMute: "Tắt tiếng / Solo",
    undoablePanAndGain: "Pan / Âm lượng",
    experimentalHeadline: "Tính năng thử nghiệm",
    interrogativeUpspeakTitle: "Tự động điều chỉnh câu hỏi",
    interrogativeUpspeakDesc:
      "Khi BẬT, cao độ ở cuối câu hỏi sẽ được tự động nâng lên.",
    morphingTitle: "Tính năng morphing",
    morphingDesc:
      "Khi BẬT, kích hoạt tính năng morphing: có thể trộn hai giọng nói với nhau.",
    keepTuningTitle: "[Chỉ khi phát triển] Giữ kết quả điều chỉnh",
    keepTuningDesc:
      "Khi BẬT, lúc sửa văn bản sẽ giữ lại kết quả điều chỉnh trong các cụm trọng âm có cùng cách đọc.",
    songParameterPanelTitle: "Hát: Hiện bảng thông số",
    songParameterPanelDesc:
      "Khi BẬT, bảng thông số sẽ hiển thị trong trình chỉnh sửa Hát.",
    telemetryHeadline: "Thu thập dữ liệu",
    telemetryTitle: "Cho phép thu thập dữ liệu sử dụng phần mềm",
    telemetryDesc:
      "Khi BẬT, dữ liệu như tần suất dùng từng phần giao diện sẽ được gửi đi để giúp cải thiện VOICEVOX. Dữ liệu văn bản và âm thanh không được gửi.",
    telemetryDisableTitle: "Tắt thu thập dữ liệu sử dụng phần mềm",
    telemetryDisableMessage:
      "Cần khởi động lại VOICEVOX để tắt hoàn toàn việc thu thập dữ liệu sử dụng phần mềm.",
  },

  // ===== Màn hình Nói (Talk) =====
  talk: {
    addText: "Thêm văn bản",
    altPortNotify:
      "Cổng {defaultPort} đang được sử dụng nên {engineName} đã khởi động ở cổng {altPort}",
    unsupportedFileTitle: "Tệp không được hỗ trợ",
    unsupportedFileMessage:
      "Chỉ hỗ trợ tệp văn bản (.txt) và tệp dự án VOICEVOX (.vvproj).",
    playFailedTitle: "Phát âm thanh thất bại",
    playFailedMessage: "Hãy thử khởi động lại engine.",
    lineLabel: "Dòng {line}",
    deleteLine: "Xóa dòng {line}",
    textTooLong:
      "Câu quá dài có thể khiến chương trình hoạt động không đúng. Hãy tách câu tại các dấu câu.",
    selectAllText: "Chọn tất cả",
    applyWithoutReading: "Áp dụng mà không đổi cách đọc",
    devoicedNoPitch:
      "Âm đã vô thanh hóa thì không có ngữ điệu.<br />Nhấp vào chữ để bỏ vô thanh hóa.",
    cannotDevoice: "Chỉ có thể vô thanh hóa các âm thuộc hàng イ và ウ",
    readingAndDevoiceHint:
      "Chỉ đổi cách đọc được ở mục Trọng âm,<br />chỉ vô thanh hóa được ở mục Ngữ điệu",
    accentPhraseReading: "Cách đọc của cụm trọng âm thứ {index}",
    resetPitch: "Đặt lại ngữ điệu",
    resetLength: "Đặt lại độ dài",
    resetPitchAndLength: "Đặt lại ngữ điệu và độ dài",
    delete: "Xóa",
    displayError: "(Lỗi hiển thị)",
    tabAccent: "Trọng âm",
    tabPitch: "Ngữ điệu",
    tabLength: "Độ dài",
    wheelTip: "Dùng con lăn chuột<br />để tinh chỉnh thanh trượt.",
    wheel: "Con lăn",
    bulkAdjust: "Chỉnh hàng loạt",
    preset: "Preset",
    presetNew: "Đăng ký preset mới",
    presetManage: "Quản lý preset",
    noPreset: "Chưa có preset nào",
    reRegister: "Đăng ký lại",
    register: "Đăng ký",
    presetRegisterTitle: "Đăng ký preset",
    presetTitleLabel: "Tên",
    cancel: "Hủy",
    confirm: "Xác nhận",
    presetRewriteTitle: "Đăng ký lại preset",
    presetRewriteAndApply:
      "Đăng ký lại preset và áp dụng lại cho tất cả ô văn bản đang dùng preset này",
    presetRewriteOnly: "Chỉ đăng ký lại preset",
    presetUnset: "Bỏ preset",
    presetSelect: "Chọn preset",
    morphing: "Morphing",
    notSet: "Chưa chọn",
    unsupportedEngine: "Engine không hỗ trợ",
    invalidSetting: "Thiết lập không hợp lệ",
    ratio: "Tỉ lệ",
    speedScale: "Tốc độ nói",
    pitchScale: "Cao độ",
    intonationScale: "Độ nhấn nhá",
    volumeScale: "Âm lượng",
    pauseLengthScale: "Khoảng nghỉ",
    prePhonemeLength: "Khoảng lặng đầu",
    postPhonemeLength: "Khoảng lặng cuối",
    translate: "Dịch sang tiếng Nhật",
    translateFailedTitle: "Dịch thất bại",
    translateNoApiKey:
      "Chưa nhập DeepL API key. Hãy nhập trong Cài đặt > Tùy chọn > Dịch thuật.",
    translateErrorInvalidKey:
      "API key không đúng. Hãy kiểm tra lại trong Cài đặt.",
    translateErrorQuota: "Đã dùng hết hạn mức ký tự dịch của tháng này.",
    translateErrorNetwork:
      "Không kết nối được tới DeepL. Hãy kiểm tra kết nối mạng.",
    translateErrorUnknown: "Đã xảy ra lỗi không xác định.",
  },

  // ===== Tên nút trên thanh công cụ (key = ToolbarButtonTagType) =====
  toolbar: {
    PLAY_CONTINUOUSLY: "Phát liên tục",
    STOP: "Dừng",
    EXPORT_AUDIO_SELECTED: "Xuất âm thanh đã chọn",
    EXPORT_AUDIO_ALL: "Xuất tất cả",
    EXPORT_AUDIO_CONNECT_ALL: "Xuất gộp âm thanh",
    SAVE_PROJECT: "Lưu dự án",
    UNDO: "Hoàn tác",
    REDO: "Làm lại",
    IMPORT_TEXT: "Nhập văn bản",
    EMPTY: "Khoảng trống",
  },

  // ===== Chữ dùng chung =====
  common: {
    close: "Đóng",
    cancel: "Hủy",
    ok: "OK",
    detail: "Chi tiết: {message}",
    dontShowAgain: "Không hiện lại thông báo này",
    error: "Lỗi",
    unknownError: "Đã xảy ra lỗi không xác định.",
    errorOccurred: "Đã xảy ra lỗi.",
    yes: "Có",
    no: "Không",
    wavFile: "File WAV",
    textFile: "File văn bản",
  },

  // ===== Hộp thoại / thông báo dùng chung =====
  dialog: {
    mediaAudio: "Âm thanh",
    mediaText: "Văn bản",
    mediaProject: "Dự án",
    mediaLabel: "File lab",
    exported: "Đã xuất {media}",
    textExportFailedTitle: "Xuất văn bản thất bại.",
    textExportFailedMessage:
      "Thất bại do lỗi ghi file. Hãy kiểm tra dung lượng trống và quyền ghi.",
    exportFailedUnknown: "Xuất thất bại vì lý do không xác định. Hãy xem log.",
    exportFailedEngine: "Thất bại do lỗi engine. Hãy thử khởi động lại engine.",
    exportFailedTitle: "Xuất thất bại.",
    saveAllResultTitle: "Kết quả xuất âm thanh",
    writeErrorCount: "{count} mục thất bại do lỗi ghi file",
    engineErrorCount: "{count} mục thất bại do lỗi engine",
    successCount: "{count} mục thành công",
  },

  // ===== Màn hình chờ khởi động engine =====
  engineStartup: {
    failed: "Khởi động engine thất bại. Hãy thử khởi động lại engine.",
    starting: "Đang khởi động engine...",
    preparing: "Đang chuẩn bị dữ liệu...",
    takingLong: "Engine đang khởi động lâu hơn bình thường.",
    reloadWithoutMultiEngine: "Tắt đa engine và tải lại",
    openQa: "Xem Hỏi & Đáp",
  },

  // ===== Nút chọn nhân vật =====
  character: {
    noValidStyle: "Chưa chọn kiểu giọng hợp lệ",
    noSelectableStyle: "Không có kiểu giọng nào để chọn",
    unselect: "Bỏ chọn",
    styleMenuAria:
      "Kiểu giọng của {name}: rê chuột hoặc nhấn phím mũi tên phải để hiện danh sách kiểu giọng",
    notSelected: "Chưa chọn nhân vật",
    buttonAria: "Đổi nhân vật và kiểu giọng, hiện tại là {current}",
  },

  // ===== Lỗi ghi file =====
  fileError: {
    noSpace: "Không đủ dung lượng trống.",
    noPermission: "Không có quyền truy cập file.",
    busy: "File đang được mở ở chương trình khác.",
    notFound: "Không tìm thấy file hoặc thư mục được chỉ định.",
    unknown: "Thất bại vì lý do không xác định. {message}",
  },

  // ===== Tên theme (key = theme.name) =====
  theme: {
    Default: "Mặc định",
    Dark: "Tối",
  },

  // ===== Thông báo / hộp thoại từ store =====
  store: {
    saveAudioTitle: "Lưu âm thanh",
    saveConnectedAudioTitle: "Lưu gộp tất cả âm thanh",
    saveConnectedTextTitle: "Lưu gộp tất cả văn bản thành file văn bản",
    changeVoiceFailed: "Đổi giọng thất bại:",
    importTextTitle: "Nhập lời thoại",
    audioDeviceNotFound: "Không tìm thấy thiết bị phát",
    notMorphable: "Thiết lập morphing không hợp lệ.",
    streamingUnstable:
      'Nếu âm thanh bị ngắt quãng, hãy đổi "Phát trực tuyến (streaming)" trong Cài đặt sang "Ổn định"',
    newerProjectTitle: "Tệp dự án được tạo bằng phiên bản VOICEVOX mới hơn",
    newerProjectMessage:
      "Tệp dự án này được tạo bằng phiên bản VOICEVOX mới hơn nên một số chức năng có thể không hoạt động đúng. Tiếp tục mở?",
    selectProjectFileTitle: "Chọn tệp dự án",
    loadDiscardsCurrent: "Mở dự án khác sẽ bỏ dự án hiện tại.",
    projectFileNotFound:
      "Không tìm thấy tệp dự án. Tệp có thể đã bị di chuyển hoặc xóa.",
    invalidFileFormat: "Định dạng tệp không đúng.",
    loadProjectFailed: "Mở tệp dự án thất bại.",
    saveTitle: "Lưu",
    projectSwitched: "Dự án đang chỉnh sửa đã chuyển sang {filePath}.",
    unsavedChanges: "Dự án có thay đổi chưa được lưu.",
    saveProjectQuestion: "Lưu dự án?",
    discard: "Bỏ thay đổi",
    save: "Lưu",
    saveProjectFileTitle: "Lưu tệp dự án",
    saveProjectFailed: "Lưu tệp dự án thất bại",
    checkingGpu: "Đang kiểm tra GPU",
    noGpuTitle: "Không tìm thấy GPU tương thích",
    noGpuMessage:
      "Chế độ GPU cần có GPU tương thích.\nNếu vẫn chuyển sang chế độ GPU, engine có thể bị lỗi. Bạn có chắc muốn chuyển?",
    dontChange: "Không đổi",
    change: "Đổi",
    changingMode: "Đang đổi chế độ khởi động",
    gpuFailedTitle: "Không thể chuyển sang chế độ GPU",
    gpuFailedMessage:
      "Không khởi động được engine ở chế độ GPU nên sẽ quay lại chế độ CPU",
    playFailed: "Không thể bắt đầu phát âm thanh",
    saveLabTitle: "Lưu file lab",
    exportProjectTitle: "Xuất dự án",
    trackCopySuffix: "{name} - Bản sao",
    noAudioCellSelectedTitle: "Chưa chọn ô văn bản",
    noAudioCellSelectedMessage: "Hãy chọn ô văn bản muốn xuất âm thanh.",
  },
};
