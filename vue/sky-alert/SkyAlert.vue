<!-- Sky Alert · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SkyAlert v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSkyAlert, type SkyAlert, type SkyAlertOptions } from './sky-alert';

const props = defineProps<Partial<SkyAlertOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SkyAlert | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSkyAlert(host.value!, options as SkyAlertOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
