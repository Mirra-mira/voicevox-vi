<template>
  <AcceptDialog
    v-model:dialogOpened="dialogOpened"
    :title="t('accept.termsTitle')"
    :rejectLabel="t('accept.termsReject')"
    :acceptLabel="t('accept.termsAccept')"
    :heading="t('accept.terms')"
    :terms
    @reject="handler(false)"
    @accept="handler(true)"
  >
    <p>
      {{ t("accept.termsMessage") }}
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

const handler = (acceptTerms: boolean) => {
  void store.actions.SET_ACCEPT_TERMS({
    acceptTerms: acceptTerms ? "Accepted" : "Rejected",
  });
  if (!acceptTerms) {
    void store.actions.CHECK_EDITED_AND_NOT_SAVE({
      nextAction: "close",
    });
  }

  dialogOpened.value = false;
};

const terms = ref("");
onMounted(async () => {
  terms.value = await store.actions.GET_POLICY_TEXT();
});
</script>
