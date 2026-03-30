<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Bible App </q-toolbar-title>

        <div>Version 1.7.0</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Navigation </q-item-label>
        <q-item clickable v-ripple :to="{ path: '', hash: '#mainTranslation' }">
          <q-item-section>Main Translations</q-item-section>
        </q-item>
        <q-item clickable v-ripple :to="{ path: '', hash: '#options' }">
          <q-item-section>Options</q-item-section>
        </q-item>
        <q-item clickable v-ripple :to="{ path: '', hash: '#verses' }">
          <q-item-section>Verses</q-item-section>
        </q-item>
        <q-item clickable v-ripple :to="{ path: '', hash: '#translations' }">
          <q-item-section>Translations</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const leftDrawerOpen = ref(false);

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}
</script>
