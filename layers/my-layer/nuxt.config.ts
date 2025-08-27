export default defineNuxtConfig({
	modules: ['@pinia/nuxt'],
	typescript: {
		// to resolve https://github.com/nuxt/nuxt/issues/32777#issuecomment-3143299069
		includeWorkspace: true,
	},
});