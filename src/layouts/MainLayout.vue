<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="bg-white text-dark">
      <q-toolbar class="q-px-md">
        <q-toolbar-title class="row items-center q-gutter-sm">
          <q-avatar
            size="30px"
            color="primary"
            text-color="white"
            icon="gavel"
          />
          <span class="text-weight-bold">LegalAssistant</span>
        </q-toolbar-title>

        <q-btn
          flat
          round
          dense
          color="grey-8"
          icon="account_circle"
        >
          <q-tooltip>Lawyer account</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<style scoped>
body.body--dark .q-header {
  background: #0f172a !important;
  color: #f1f5f9 !important;
}
</style>
