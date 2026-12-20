import blackColors from './blackColors'
import colors from './colors'
import darkColors from './darkColors'
import defaultTheme from './default'
import mauveColors from './mauveColors'
import natureColors from './natureColors'
import nightColors from './nightColors'
import sepiaColors from './sepiaColors'
import sunsetColors from './sunsetColors'
import { isSiteEmbed } from '~features/app/siteEmbed'

interface GetTheme {
  [theme: string]: Theme
}

// On the CyberJudah site the reader takes the site's accents: its blue for actions and links,
// and its gold, which marks the Scripture the classes read.
const siteLight = {
  primary: '#007aff',
  lightPrimary: 'rgba(0,122,255,0.12)',
  link: '#0066d6',
  secondary: '#c8961e',
  lightSecondary: '#fbf1d9',
}
const siteDark = {
  primary: '#0a84ff',
  lightPrimary: 'rgba(10,132,255,0.24)',
  link: '#4da3ff',
  secondary: '#e6bd5c',
  lightSecondary: 'rgba(230,189,92,0.2)',
}
const onSite = <T extends object>(palette: T, accents: Partial<T>): T =>
  isSiteEmbed ? { ...palette, ...accents } : palette

export const baseTheme = {
  ...defaultTheme,
  colors: onSite(colors, siteLight),
}

const getTheme: GetTheme = {
  default: baseTheme,
  sepia: {
    ...baseTheme,
    colors: onSite(sepiaColors, siteLight),
  },
  nature: {
    ...baseTheme,
    colors: onSite(natureColors, siteLight),
  },
  sunset: {
    ...baseTheme,
    colors: onSite(sunsetColors, siteLight),
  },
  black: {
    ...baseTheme,
    colors: onSite(blackColors, siteDark),
  },
  dark: {
    ...baseTheme,
    colors: onSite(darkColors, siteDark),
  },
  mauve: {
    ...baseTheme,
    colors: onSite(mauveColors, siteLight),
  },
  night: {
    ...baseTheme,
    colors: onSite(nightColors, siteDark),
  },
}

export default getTheme

export type Theme = typeof baseTheme

export const themeNames = [
  'default',
  'sepia',
  'nature',
  'sunset',
  'black',
  'dark',
  'mauve',
  'night',
] as const
