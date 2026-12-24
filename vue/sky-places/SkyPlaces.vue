<!-- Sky Places · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <SkyPlaces v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createSkyPlaces, type SkyPlaces, type SkyPlacesOptions } from './sky-places';

const props = defineProps<Partial<SkyPlacesOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: SkyPlaces | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createSkyPlaces(host.value!, options as SkyPlacesOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
