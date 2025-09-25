// FILE (SIDENAVITEMS-INTERFACE.TS) - Interface para organização dos items do sidenav.
export interface SidenavitemsInterface {
    title: string,
    icon: string
    preferences?: boolean
    route?: string
}
