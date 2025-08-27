export const useLayerStore = defineStore('layer', () => {
	const val = ref(0);

	return { val };
});