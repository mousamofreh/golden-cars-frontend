import { Config } from 'next-i18next'

const config: Config = {
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
  },
  ns: ['common', 'auth', 'dashboard'],
  defaultNS: 'common',
}

export default config
