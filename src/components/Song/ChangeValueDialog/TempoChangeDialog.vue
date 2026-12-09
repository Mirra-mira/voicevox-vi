<template>
  <CommonDialog
    v-model="modelValue"
    :title="
      props.mode === 'add' ? t('song.tempoAdd') : t('song.tempoEditTitle')
    "
    :name="t('song.tempo')"
    :mode="props.mode"
    @ok="() => $emit('ok', { tempoChange })"
    @hide="() => $emit('hide')"
  >
    <QInput
      v-model.number="tempoChange.bpm"
      type="number"
      dense
      hideBottomSpace
      class="value-input"
      :aria-label="t('song.tempo')"
    />
  </CommonDialog>
</template>

<script setup lang="ts">
import { QInput } from "quasar";
import { ref } from "vue";
import CommonDialog from "./CommonDialog.vue";
import type { Tempo } from "@/domain/project/type";
import { cloneWithUnwrapProxy } from "@/helpers/cloneWithUnwrapProxy";
import { t } from "@/i18n";

const modelValue = defineModel<boolean>();
const props = defineProps<{
  tempoChange: Omit<Tempo, "position">;
  mode: "add" | "edit";
}>();
// NOTE: Vueのバグにより型エラーが発生するため`useDialogPluginComponent`を使わずに直接定義する
// ref: https://github.com/vuejs/language-tools/issues/6324
defineEmits<{
  ok: [payload: { tempoChange: Omit<Tempo, "position"> }];
  hide: [];
}>();

const tempoChange = ref(cloneWithUnwrapProxy(props.tempoChange));
</script>

<style scoped lang="scss">
.value-input {
  width: 60px;
}
</style>
