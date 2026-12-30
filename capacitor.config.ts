import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.mentalidadolimpista.app',
  appName: 'Mentalidad Olimpista',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  backgroundColor: '#141310',
}

export default config
