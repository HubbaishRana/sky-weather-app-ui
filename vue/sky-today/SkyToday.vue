<!-- Sky Today · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SkyToday v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSkyToday, type SkyToday, type SkyTodayOptions } from './sky-today';

const props = defineProps<Partial<SkyTodayOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SkyToday | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSkyToday(host.value!, options as SkyTodayOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
