<template>
  <div ref="rootEl" data-no-shot class="mt-auto flex w-full max-w-[20rem] flex-col gap-1.5 pt-3">
    <button
      v-if="shareable"
      class="btn w-full border-2 border-white py-1.5 text-body font-bold"
      :disabled="sharing"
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
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import type { LandmarkKind } from 'components/landmarkArts';
import { useI18n } from 'src/i18n';
import { canShareImage, captureTop, shareImage } from 'src/utils/share';

const props = defineProps<{
  ready: boolean;
  score: number;
  steps: number;
  rank: string;
  landmark: LandmarkKind | null;
}>();
const emit = defineEmits<{ retry: [] }>();

const SHOT_BOTTOM_PAD = 56;

const router = useRouter();
const { t, locale } = useI18n();
const moreGamesUrl = computed(() =>
  locale.value === 'en'
    ? 'https://pocket-fest.web-interactive.org/en'
    : 'https://pocket-fest.web-interactive.org/',
);

const rootEl = ref<HTMLElement | null>(null);
const shareable = ref(canShareImage());
const sharing = ref(false);
let shotPromise: Promise<File> | null = null;

async function takeShot() {
  const root = rootEl.value;
  const page = root?.closest<HTMLElement>('.page-result');
  if (!root || !page) throw new Error('not ready');
  const cutY =
    root.getBoundingClientRect().top - page.getBoundingClientRect().top + SHOT_BOTTOM_PAD;
  return captureTop(page, cutY, 'step-by-scream.png');
}

function prepareShot() {
  if (!shareable.value || shotPromise) return;
  const p = takeShot();
  shotPromise = p;
  p.catch(() => {
    if (shotPromise === p) shotPromise = null;
  });
}

watch(
  () => props.ready,
  (ready) => {
    if (ready) prepareShot();
  },
);

function shareText() {
  const r = t.value.result;
  const name = props.landmark && t.value.landmark.places[props.landmark].name;
  return [
    r.shareScore(props.score),
    r.shareRank(props.rank),
    name ? r.shareLandmark(name, props.steps) : r.shareSteps(props.steps),
    r.shareInvite,
  ].join('\n');
}

function homeUrl() {
  const { href } = router.resolve({ name: 'HomePage' });
  return new URL(href, window.location.href).href;
}

async function share() {
  if (sharing.value) return;
  sharing.value = true;
  try {
    prepareShot();
    if (!shotPromise) return;
    const file = await shotPromise;
    await shareImage(file, shareText(), homeUrl());
  } catch {
    shotPromise = null;
  } finally {
    sharing.value = false;
  }
}
</script>
