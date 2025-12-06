import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
	// Load env vars based on mode
	const env = loadEnv(mode, process.cwd(), "");
	const hasRemoteBackend = !!env.VITE_BACKEND_URL;

	// Debug logging (will show in terminal when server starts)
	if (mode === "development") {
		console.log("\n🔧 Vite Configuration:");
		console.log("  Mode:", mode);
		console.log("  VITE_BACKEND_URL:", env.VITE_BACKEND_URL || "(not set)");
		console.log("  Using Proxy:", !hasRemoteBackend ? "YES (localhost:5000)" : "NO (remote backend)");
		console.log("");
	}

	return {
		plugins: [
			react(),
			VitePWA({
				registerType: "autoUpdate",
				includeAssets: ["favicon.ico", "icons/*.png", "icons/*.svg"],
				manifest: {
					name: "D.E.M.N",
					short_name: "D.E.M.N",
					description: "AI-Powered Social Media with Real-time Fact Verification",
					start_url: "/",
					scope: "/",
					display: "standalone",
					orientation: "portrait",
					theme_color: "#00E7FF",
					background_color: "#0A0E1A",
					icons: [
						{
							src: "/icons/icon-72x72.png",
							sizes: "72x72",
							type: "image/png",
						},
						{
							src: "/icons/icon-96x96.png",
							sizes: "96x96",
							type: "image/png",
						},
						{
							src: "/icons/icon-128x128.png",
							sizes: "128x128",
							type: "image/png",
						},
						{
							src: "/icons/icon-144x144.png",
							sizes: "144x144",
							type: "image/png",
						},
						{
							src: "/icons/icon-152x152.png",
							sizes: "152x152",
							type: "image/png",
						},
						{
							src: "/icons/icon-192x192.png",
							sizes: "192x192",
							type: "image/png",
						},
						{
							src: "/icons/icon-192x192-maskable.png",
							sizes: "192x192",
							type: "image/png",
							purpose: "maskable",
						},
						{
							src: "/icons/icon-384x384.png",
							sizes: "384x384",
							type: "image/png",
						},
						{
							src: "/icons/icon-512x512.png",
							sizes: "512x512",
							type: "image/png",
							purpose: "any",
						},
						{
							src: "/icons/icon-512x512-maskable.png",
							sizes: "512x512",
							type: "image/png",
							purpose: "maskable",
						},
					],
					shortcuts: [
						{
							name: "New Post",
							short_name: "Post",
							description: "Create a new post",
							url: "/create-post",
							icons: [
								{
									src: "/icons/shortcut-post.png",
									sizes: "96x96",
									type: "image/png",
								},
							],
						},
						{
							name: "My Feed",
							short_name: "Feed",
							description: "View your feed",
							url: "/feed",
							icons: [
								{
									src: "/icons/shortcut-feed.png",
									sizes: "96x96",
									type: "image/png",
								},
							],
						},
						{
							name: "Explore",
							short_name: "Explore",
							description: "Explore trending content",
							url: "/explore",
							icons: [
								{
									src: "/icons/shortcut-explore.png",
									sizes: "96x96",
									type: "image/png",
								},
							],
						},
					],
				},
				workbox: {
					globPatterns: ["**/*.{js,css,html,ico,png,svg,woff2}"],
				},
			}),
		],
		server: {
			host: true,
			port: 3000,
			// Only use proxy if no remote backend URL is set (local development)
			proxy: hasRemoteBackend
				? {}
				: {
						"/api": {
							target: "http://localhost:5000",
							changeOrigin: true,
							secure: false,
						},
						"/static": {
							target: "http://localhost:5000",
							changeOrigin: true,
							secure: false,
						},
					},
		},
		build: {
			outDir: "dist",
			sourcemap: false,
			rollupOptions: {
				output: {
					manualChunks: {
						"react-vendor": ["react", "react-dom", "react-router-dom"],
						"mui-vendor": [
							"@mui/material",
							"@mui/icons-material",
							"@emotion/react",
							"@emotion/styled",
						],
						"query-vendor": ["@tanstack/react-query"],
					},
				},
			},
		},
	};
});
