<!-- Sky Sun · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SkySun v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSkySun, type SkySun, type SkySunOptions } from './sky-sun';

const props = defineProps<Partial<SkySunOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SkySun | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSkySun(host.value!, options as SkySunOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
