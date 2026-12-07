import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

function copyAssetsPlugin() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const srcDir = resolve(__dirname, 'assets');
      const destDir = resolve(__dirname, 'dist', 'assets');
      if (fs.existsSync(srcDir)) {
        fs.cpSync(srcDir, destDir, { recursive: true });
      }
    }
  };
}

export default defineConfig({
  plugins: [copyAssetsPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login.html'),
        register: resolve(__dirname, 'register.html'),
        dashboard: resolve(__dirname, 'pages/dashboard.html'),
        orders: resolve(__dirname, 'pages/orders.html'),
        restaurants: resolve(__dirname, 'pages/restaurants.html'),
        deliveryPartners: resolve(__dirname, 'pages/delivery-partners.html'),
        tracking: resolve(__dirname, 'pages/tracking.html'),
        routes: resolve(__dirname, 'pages/routes.html'),
        payments: resolve(__dirname, 'pages/payments.html'),
        customers: resolve(__dirname, 'pages/customers.html'),
        reviews: resolve(__dirname, 'pages/reviews.html'),
        reports: resolve(__dirname, 'pages/reports.html')
      }
    }
  }
});
