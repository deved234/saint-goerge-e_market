import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    // Optimize build size
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          icons: ['lucide-react']
        }
      }
    },
    // Enable minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    // Optimize chunk size
    chunkSizeWarningLimit: 1000
  },
  // Enable gzip compression
  server: {
    compress: true
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'lucide-react']
  },
  // CSS optimization
  css: {
    devSourcemap: false
  }
})


// import { defineConfig, loadEnv } from "vite";
// import react from "@vitejs/plugin-react";

// export default defineConfig(({ mode }) => {
//   // 👇 تحميل env variables
//   const env = loadEnv(mode, process.cwd(), "");

//   return {
//     plugins: [react()],

//     server: {
//       proxy: {
//         "/media": {
//           target: env.VITE_API_BASE_URL, // ✅ صح كده
//           changeOrigin: true,
//           rewrite: (path) => path.replace(/^\/media/, ""),
//         },
//       },
//     },

//     build: {
//       rollupOptions: {
//         output: {
//           manualChunks: {
//             vendor: ["react", "react-dom"],
//             router: ["react-router-dom"],
//             icons: ["lucide-react"],
//           },
//         },
//       },
//       minify: "terser",
//       terserOptions: {
//         compress: {
//           drop_console: true,
//           drop_debugger: true,
//         },
//       },
//       chunkSizeWarningLimit: 1000,
//     },

//     optimizeDeps: {
//       include: ["react", "react-dom", "react-router-dom", "lucide-react"],
//     },

//     css: {
//       devSourcemap: false,
//     },
//   };
// });
