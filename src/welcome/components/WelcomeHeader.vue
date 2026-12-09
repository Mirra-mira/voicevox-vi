<template>
  <QHeader class="q-pa-sm">
    <QToolbar>
      <QToolbarTitle class="text-display">{{
        t("welcome.title")
      }}</QToolbarTitle>
      <QSpace />

      <BaseTooltip
        :label="launchEditorState.enabled ? '' : launchEditorState.reason"
        :disabled="launchEditorState.enabled"
      >
        <QBtn
          unelevated
          :label="t('welcome.launchEditor')"
          color="toolbar-button"
          textColor="toolbar-button-display"
          class="text-no-wrap text-bold"
          :disable="!launchEditorState.enabled"
          @click="store.switchToMainWindow"
        />
      </BaseTooltip>
    </QToolbar>
  </QHeader>
</template>

<script setup lang="ts">
import { useStore } from "../store";
import BaseTooltip from "@/components/Base/BaseTooltip.vue";
import { t } from "@/i18n";

const store = useStore();
const { launchEditorState } = store;
</script>
