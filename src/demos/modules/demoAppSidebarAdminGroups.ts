import { mdiAccountGroup } from "@adaptive-ds/mdi/mdiAccountGroup.js"
import { mdiShieldAccountOutline } from "@adaptive-ds/mdi/mdiShieldAccountOutline.js"
import { mdiClipboardTextOutline } from "@adaptive-ds/mdi/mdiClipboardTextOutline.js"
import { mdiCogOutline } from "@adaptive-ds/mdi/mdiCogOutline.js"
import type { AppSidebarNavGroup } from "#ui/modules/app_sidebar/AppSidebarNavGroup.js"

export const demoAppSidebarAdminGroups: AppSidebarNavGroup[] = [
  {
    label: "Administration",
    items: [
      { id: "users", label: "Nutzer", icon: mdiAccountGroup },
      { id: "roles", label: "Rollen & Rechte", shortLabel: "Rollen", icon: mdiShieldAccountOutline },
      { id: "audit-log", label: "Audit-Log", icon: mdiClipboardTextOutline, badge: 2, badgeTone: "alert" },
      { id: "system-settings", label: "Systemeinstellungen", shortLabel: "System", icon: mdiCogOutline },
    ],
  },
]
