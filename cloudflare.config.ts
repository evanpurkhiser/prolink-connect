import {defineConfig, defineWorker} from 'cf/config';

export default defineConfig({
  worker: defineWorker(({isPreview}) => ({
    name: 'prolink-connect',
    compatibilityDate: '2026-12-13',
    domains: isPreview ? undefined : ['connect.prolink.tools'],
    workersDev: true,
    previewUrls: true,
    assets: {notFoundHandling: 'single-page-application'},
  })),
});
