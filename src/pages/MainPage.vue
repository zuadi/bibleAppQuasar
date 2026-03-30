<template>
  <div class="q-pa-md row justify-center q-gutter-md">
    <div class="col-12 col-md-6">
      <div class="q-gutter-md">
        <MainTranslation :translations="mainTranslations" v-model="request.mainTranslation" />

        <OptionCard
          ref="optionCardRef"
          v-model:output="request.output"
          v-model:same-document="request.sameDocument"
          v-model:sermon="request.sermon"
          v-model:pastor="request.pastor"
          :output-options="['Pdf', 'Text', 'Html']"
        />

        <VerseCard ref="verseCardRef" v-model="request.verses" />

        <TranslationCard
          v-if="mainTranslations.length > 0"
          :all-translations="mainTranslations"
          :main-translation="request.mainTranslation"
          v-model:translations="request.translations"
        />
      </div>
    </div>
  </div>
  <TranslateButton :request="request" v-on:translate="translate" />
  <ProgressCard ref="progressRef" />
</template>

<script setup lang="ts">
import MainTranslation from 'src/components/MainTranslation.vue';
import OptionCard from 'src/components/OptionCard.vue';
import VerseCard from 'src/components/VerseCard.vue';
import TranslationCard from 'src/components/TranslationCard.vue';
import TranslateButton from 'src/components/TranslateButton.vue';
import ProgressCard from 'src/components/ProgressCard.vue';
import { onMounted, ref, watch } from 'vue';
import { appApi } from 'src/boot/axios';
import { defaultRequest, type RequestData } from '../models/requestData';
import { useNotify } from 'src/components/useNotify';
import type { ErrorResponse } from 'src/models/ErrorResponse';
import { exportFile } from 'quasar';
const optionCardRef = ref<InstanceType<typeof OptionCard> | null>(null);
const verseCardRef = ref<InstanceType<typeof VerseCard> | null>(null);
const progressRef = ref<InstanceType<typeof ProgressCard> | null>(null);

const notify = useNotify();

const request = ref<RequestData>(defaultRequest);
const translations = ref<string[]>([]);
const mainTranslations = ref<string[]>([]);

onMounted(async () => {
  await appApi
    .get('/translation/all')
    .then((resp) => {
      mainTranslations.value = resp.data.translations;
      request.value.mainTranslation = mainTranslations.value[0] || '';
    })
    .catch((err) => {
      notify.NotifyResponse(err, 'error');
      console.error(err);
    });

  const data = localStorage.getItem('requestData');

  if (data) {
    const requestdata = JSON.parse(data) as RequestData;
    request.value.mainTranslation = requestdata?.mainTranslation || request.value.mainTranslation;
    request.value.sameDocument = requestdata?.sameDocument || false;
    request.value.sermon = requestdata?.sermon || '';
    request.value.pastor = requestdata?.pastor || '';
    request.value.output = requestdata?.output || '';
    request.value.verses = requestdata?.verses || '';
  }
});

watch(
  () => request.value.mainTranslation,
  (newVal) => {
    translations.value = translations.value.filter((t) => t !== newVal);
  },
);

async function translate() {
  const downloading = ref(true);

  let isValid = await optionCardRef.value?.validate();
  isValid = (await verseCardRef.value?.validate()) && isValid;

  if (!isValid) {
    notify.NotifyResponse('not all required field are filled', 'error');
    return;
  }

  localStorage.setItem('requestData', JSON.stringify(request.value));

  progressRef.value?.open();

  await appApi
    .post('/translate', request.value, {
      responseType: 'blob',
    })
    .then((resp) => {
      if (resp.data.message) {
        notify.NotifyResponse(resp.data.message);
      }

      let fileName = 'zip';
      let respondType = 'application';

      if (request.value.translations.length === 0 || request.value.sameDocument) {
        switch (request.value.output) {
          case 'Pdf':
            fileName = 'pdf';
            respondType += '/' + fileName;
            break;
          case 'Text':
            fileName = 'txt';
            respondType = 'text/plain; charset=utf-8';
            break;
          case 'Html':
            fileName = 'html';
            respondType = 'text/html; charset=utf-8';
            break;
        }
        fileName = request.value.mainTranslation + '.' + fileName;
      } else {
        fileName = 'bibletranslation.' + fileName;
        respondType += '/' + fileName;
      }

      const status = exportFile(fileName, resp.data, respondType);

      if (status !== true) {
        console.error('Browser denied the download');
      }
    })
    .catch(async (err) => {
      if (err.response && err.response.data) {
        const blob = err.response.data;

        if (blob.type === 'application/json') {
          const text = await blob.text();

          const json = JSON.parse(text);

          if (json.data.notFound) {
            notify.NotifyResponse(
              'Bibleverses not found:<br> ' + json.data.notFoundList.join('<br>'),
              'error',
            );
          }
          return;
        }
      }

      const e = err as ErrorResponse;
      if (err.message) {
        notify.NotifyResponse(err.message, 'error');
      } else if (e.response.data.error) {
        notify.NotifyResponse(err.response.data.error, 'error');
        return;
      } else if (e.response.data.data.notFound) {
        notify.NotifyResponse(e.response.data.data.notFoundList.join('<br>'), 'error');
      }
    })
    .finally(() => {
      downloading.value = false;
      progressRef.value?.close();
    });
}
</script>
