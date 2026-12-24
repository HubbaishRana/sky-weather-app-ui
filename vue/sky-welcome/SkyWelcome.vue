<!-- Sky Welcome · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SkyWelcome v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSkyWelcome, type SkyWelcome, type SkyWelcomeOptions } from './sky-welcome';

const props = defineProps<Partial<SkyWelcomeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SkyWelcome | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSkyWelcome(host.value!, options as SkyWelcomeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
