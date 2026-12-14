/** Someone a sidebar shows: a name, and a photo URL. Without a photo the avatar shows their initials. */
export interface SidebarPerson {
    name: string;
    avatar?: string;
}
/** The signed-in person in a sidebar's footer, with the line under their name (a role, an email). */
export interface SidebarUser extends SidebarPerson {
    detail?: string;
}
/** The colours a project dot or a label swatch can take. Each one has a light and a dark value. */
export type SidebarTone = "blue" | "green" | "violet" | "amber" | "coral" | "slate";
