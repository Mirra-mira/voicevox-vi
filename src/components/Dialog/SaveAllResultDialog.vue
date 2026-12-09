<template>
  <QDialog ref="dialogRef" v-model="modelValue" persistent>
    <QLayout container view="hhh lpr fFf" class="q-dialog-plugin bg-background">
      <QPageContainer class="q-px-md">
        <h5 class="text-h5 q-my-md">{{ t("dialog.saveAllResultTitle") }}</h5>
        <QList separator bordered class="rounded-borders">
          <QExpansionItem
            v-if="props.writeErrorArray.length > 0"
            :label="
              t('dialog.writeErrorCount', {
                count: props.writeErrorArray.length,
              })
            "
            bordered
            headerClass="text-warning text-bold"
            icon="warning"
          >
            <QItem v-for="(value, index) in props.writeErrorArray" :key="index">
              <QItemSection>
                <QItemLabel>{{ value.path }}</QItemLabel>
                <QItemLabel>{{
                  t("common.detail", { message: value.message })
                }}</QItemLabel>
              </QItemSection>
            </QItem>
          </QExpansionItem>
          <QExpansionItem
            v-if="props.engineErrorArray.length > 0"
            :label="
              t('dialog.engineErrorCount', {
                count: props.engineErrorArray.length,
              })
            "
            bordered
            headerClass="text-warning text-bold"
            icon="warning"
          >
            <QItem
              v-for="(value, index) in props.engineErrorArray"
              :key="index"
            >
              <QItemSection>
                <QItemLabel>{{ value.path }}</QItemLabel>
                <QItemLabel v-if="value.message">{{
                  t("common.detail", { message: value.message })
                }}</QItemLabel>
              </QItemSection>
            </QItem>
          </QExpansionItem>
          <QExpansionItem
            :label="
              t('dialog.successCount', { count: props.successArray.length })
            "
            bordered
            icon="check"
            headerClass="text-bold"
          >
            <QList v-if="props.successArray.length > 0" separator>
              <QItem v-for="(value, index) in props.successArray" :key="index">
                <QItemSection>
                  <QItemLabel>{{ value }}</QItemLabel>
                </QItemSection>
              </QItem>
            </QList>
          </QExpansionItem>
        </QList>
      </QPageContainer>
      <QFooter>
        <QToolbar>
          <QSpace />
          <QBtn
            unelevated
            align="right"
            :label="t('common.close')"
            color="toolbar-button"
            textColor="toolbar-button-display"
            class="text-no-wrap text-bold q-mr-sm"
            @click="close"
          />
        </QToolbar>
      </QFooter>
    </QLayout>
  </QDialog>
</template>

<script setup lang="ts">
import { useDialogPluginComponent } from "quasar";
import type { ErrorTypeForSaveAllResultDialog } from "@/store/type";
import { t } from "@/i18n";

const modelValue = defineModel<boolean>();

const props = defineProps<{
  successArray: string[];
  writeErrorArray: ErrorTypeForSaveAllResultDialog[];
  engineErrorArray: ErrorTypeForSaveAllResultDialog[];
}>();

const { dialogRef, onDialogOK } = useDialogPluginComponent();
const close = () => onDialogOK();
</script>
