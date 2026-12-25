import type { InjectionKey, Ref } from 'vue'

export interface PureTabsContext {
  activeIndex: Ref<number>
  register: () => number
  tabId: (index: number) => string
  panelId: (index: number) => string
}

export const pureTabsKey: InjectionKey<PureTabsContext> = Symbol('pure-tabs')
