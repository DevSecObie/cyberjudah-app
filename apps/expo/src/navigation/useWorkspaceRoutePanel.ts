import { useRootNavigationState, useSegments } from 'expo-router'
import { atom, useAtomValue } from 'jotai'
import { atomWithStorage, createJSONStorage } from 'jotai/utils'
import { Platform, useWindowDimensions } from 'react-native'
import {
  WORKSPACE_FRAME_GAP,
  WORKSPACE_SIDEBAR_WIDTH,
  workspaceSidebarVariant,
} from '~features/app-switcher/utils/useResponsiveWorkspace'
import { resolveWorkspaceLayout } from './workspaceLayoutPolicy'
import { isSiteEmbed } from '~features/app/siteEmbed'
export { WORKSPACE_ROUTE_PANEL_WIDTH } from './workspaceLayoutPolicy'

export const WORKSPACE_ROUTE_PANEL_BREAKPOINT = 768
export const workspaceSidebarDockedAtom = atom(true)
export const workspacePanelClosingAtom = atom(false)
export const workspaceSidebarHiddenAtom = atom(false)
/** The side panel's width as the reader last dragged it on the web; null is the default width. */
/** True while the reader drags the panel's edge, so its width follows the pointer without easing. */
export const workspacePanelResizingAtom = atom(false)
// The panel exists only on the web, so the browser's own storage keeps it; a browser that
// refuses storage (some private windows) just starts at the default width each time.
const browserStorage = () => ({
  getItem: (key: string) => {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem: (key: string, value: string) => {
    try {
      localStorage.setItem(key, value)
    } catch {}
  },
  removeItem: (key: string) => {
    try {
      localStorage.removeItem(key)
    } catch {}
  },
})
export const workspacePanelWidthAtom = atomWithStorage<number | null>(
  'workspacePanelWidth',
  null,
  createJSONStorage<number | null>(browserStorage),
  { getOnInit: true }
)
const panelRoutes = new Set(['(timeline-search)', '(explore)', '(commentary)', 'strong'])

export function useWorkspaceRoutePanel() {
  const { width } = useWindowDimensions()
  const closing = useAtomValue(workspacePanelClosingAtom)
  const sidebarHidden = useAtomValue(workspaceSidebarHiddenAtom)
  const wasDocked = useAtomValue(workspaceSidebarDockedAtom)
  const preferredPanelWidth = useAtomValue(workspacePanelWidthAtom)
  const segments = useSegments()
  const state = useRootNavigationState()
  // On the CyberJudah site the reader is the whole page, never a side panel.
  const enabled = !isSiteEmbed && Platform.OS === 'web' && width >= WORKSPACE_ROUTE_PANEL_BREAKPOINT
  const open = enabled && panelRoutes.has(segments[0] as string)
  const { sidebarDocked, panelWidth } = resolveWorkspaceLayout({
    // The inset panel gives up its frame gap on both sides.
    width: workspaceSidebarVariant === 'inset' ? width - 2 * WORKSPACE_FRAME_GAP : width,
    sidebarWidth: WORKSPACE_SIDEBAR_WIDTH,
    panelOpen: open,
    sidebarHidden,
    wasDocked,
    preferredPanelWidth,
  })
  const workspaceState = state?.routes.find(route => route.name === '__root')?.state ?? state
  const routes = workspaceState?.routes.slice(0, (workspaceState.index ?? 0) + 1) ?? []
  const baseRoute = routes.findLast(route => !panelRoutes.has(route.name))
  const baseIndex = routes.findLastIndex(route => !panelRoutes.has(route.name))
  const closeTarget =
    baseIndex >= 0 && workspaceState?.key
      ? { key: workspaceState.key, count: routes.length - 1 - baseIndex }
      : undefined
  // Under a sheet the page that stays on screen is the base route, not the sheet's own path.
  const basePath =
    baseRoute && baseIndex < routes.length - 1
      ? baseRoute.name === 'index'
        ? '/'
        : `/${baseRoute.name}`
      : undefined
  return {
    basePath,
    sidebarDocked: Platform.OS === 'web' ? sidebarDocked : true,
    closeTarget,
    enabled,
    open,
    panelWidth,
    reservedWidth: closing ? 0 : panelWidth,
    showsStudy: open && (!baseRoute || baseRoute.name === 'index'),
  }
}
