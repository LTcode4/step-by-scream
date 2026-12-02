<template>
  <div ref="rootEl" class="mt-auto flex w-full max-w-[20rem] flex-col gap-1.5 pt-3">
    <button
      v-if="canShare"
      class="btn w-full border-2 border-white py-1.5 text-body font-bold"
      @click="share">
      {{ t.result.share }}
    </button>
    <button
      class="btn btn-main w-full border-2 border-pumpkin bg-pumpkin py-1.5 text-body font-black text-black"
      @click="emit('retry')">
      {{ t.result.retry }}
    </button>
    <a
      class="btn block w-full border-2 border-pumpkin py-1.5 text-center text-body font-bold text-pumpkin"
      :href="moreGamesUrl">
      {{ t.result.moreGames }}
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'src/i18n';
import { captureShareImage } from 'src/utils/shareImage';

const props = defineProps<{ ready: boolean }>();
const emit = defineEmits<{ retry: [] }>();

const router = useRouter();
const { t, locale } = useI18n();
const moreGamesUrl = computed(() =>
  locale.value === 'en'
    ? 'https://pocket-fest.web-interactive.org/en'
    : 'https://pocket-fest.web-interactive.org/',
);

const rootEl = ref<HTMLElement | null>(null);
const canShare = ref(false);
let shareFile: File | null = null;

function shareText() {
  const { href } = router.resolve({ name: 'HomePage' });
  return `${t.value.result.shareText}\n${new URL(href, window.location.href).href}`;
}

onMounted(() => {
  if (typeof navigator.share !== 'function') return;
  canShare.value =
    typeof navigator.canShare === 'function' ? navigator.canShare({ text: shareText() }) : true;
});

async function prepareImage() {
  const root = rootEl.value;
  const page = root?.closest<HTMLElement>('.page-result');
  if (!root || !page || !canShare.value || typeof navigator.canShare !== 'function') return;
  const cropHeight = root.getBoundingClientRect().top - page.getBoundingClientRect().top;
  try {
    const file = await captureShareImage(page, cropHeight);
    if (navigator.canShare({ files: [file] })) shareFile = file;
  } catch {
    shareFile = null;
  }
}

watch(
  () => props.ready,
  (ready) => {
    if (ready) prepareImage();
  },
  { immediate: true },
);

function share() {
  const data = { title: t.value.meta.title, text: shareText() };
  navigator.share(shareFile ? { ...data, files: [shareFile] } : data).catch(() => undefined);
}
</script>
