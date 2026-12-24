<!-- Sky Radar · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SkyRadar v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSkyRadar, type SkyRadar, type SkyRadarOptions } from './sky-radar';

const props = defineProps<Partial<SkyRadarOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SkyRadar | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSkyRadar(host.value!, options as SkyRadarOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
