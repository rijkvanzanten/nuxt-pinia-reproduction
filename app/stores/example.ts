export const useExampleStore = defineStore('example', () => {
	const val = ref(0);

	return { val };
});