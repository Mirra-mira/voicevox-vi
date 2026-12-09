<template>
  <AcceptDialog
    v-model:dialogOpened="dialogOpened"
    :title="t('accept.telemetryTitle')"
    :rejectLabel="t('accept.reject')"
    :acceptLabel="t('accept.allow')"
    :heading="t('accept.privacyPolicy')"
    :terms="privacyPolicy"
    @reject="handler(false)"
    @accept="handler(true)"
  >
    <p>{{ t("accept.telemetry1") }}</p>
    <p>
      {{ t("accept.telemetry2") }}
    </p>
    <p>
      {{ t("accept.telemetry3") }}
    </p>
  </AcceptDialog>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AcceptDialog from "./AcceptDialog.vue";
import { useStore } from "@/store";
import { t } from "@/i18n";

const dialogOpened = defineModel<boolean>("dialogOpened", { default: false });

const store = useStore();

const handler = (acceptRetrieveTelemetry: boolean) => {
  void store.actions.SET_ACCEPT_RETRIEVE_TELEMETRY({
    acceptRetrieveTelemetry: acceptRetrieveTelemetry ? "Accepted" : "Refused",
  });

  dialogOpened.value = false;
};

const privacyPolicy = ref("");
onMounted(async () => {
  privacyPolicy.value = await store.actions.GET_PRIVACY_POLICY_TEXT();
});
</script>
