<!-- Sky Week · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SkyWeek v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSkyWeek, type SkyWeek, type SkyWeekOptions } from './sky-week';

const props = defineProps<Partial<SkyWeekOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SkyWeek | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSkyWeek(host.value!, options as SkyWeekOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
