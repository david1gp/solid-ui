import { mdiAccount } from "@adaptive-ds/mdi/mdiAccount.js"
import { mdiCog } from "@adaptive-ds/mdi/mdiCog.js"
import { mdiHeart } from "@adaptive-ds/mdi/mdiHeart.js"
import { mdiHome } from "@adaptive-ds/mdi/mdiHome.js"
import { mdiStar } from "@adaptive-ds/mdi/mdiStar.js"
import { SvgIconYouTube } from "#ui/static/icon/IconYouTube.jsx"
import { SvgIconLinkedIn } from "#ui/static/icon/IconLinkedIn.jsx"
import { SvgIconX } from "#ui/static/icon/IconX.jsx"
import { SvgIconInstagram } from "#ui/static/icon/IconInstagram.jsx"
import { SvgIconTikTok } from "#ui/static/icon/IconTikTok.jsx"
import { SvgIconFacebook } from "#ui/static/icon/IconFacebook.jsx"
import { SvgIconGitHub } from "#ui/static/icon/IconGitHub.jsx"
import { SvgIconFirefox } from "#ui/static/icon/IconFirefox.jsx"
import { SvgIconWhatsApp } from "#ui/static/icon/IconWhatsApp.jsx"
import { SvgIconDiscord } from "#ui/static/icon/IconDiscord.jsx"
import { SvgIconReddit } from "#ui/static/icon/IconReddit.jsx"
import { SvgIconTelegram } from "#ui/static/icon/IconTelegram.jsx"
import { SvgIconPinterest } from "#ui/static/icon/IconPinterest.jsx"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { SvgIconGoogle as IconGoogle } from "#ui/static/icon/IconGoogle.jsx"
import { SvgIconSidebar } from "#ui/static/icon/IconSidebar.jsx"

export function DemoIcons() {
  return (
    <div class="p-4">
      <h1 class="text-3xl font-bold mb-6">Icons Demo</h1>
      <div class="space-y-8">
        <IconMdiDemo />
        <IconGoogleDemo />
        <SocialMediaIconsDemo />
        <IconSidebarDemo />
        <IconsWithTitlesDemo />
        <IconsWithCustomClassesDemo />
      </div>
    </div>
  )
}

function IconMdiDemo() {
  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Icon Component</h2>
      <div class="flex gap-4">
        <Icon path={mdiHome} />
        <Icon path={mdiHeart} />
        <Icon path={mdiStar} />
        <Icon path={mdiCog} />
      </div>
    </div>
  )
}

function IconGoogleDemo() {
  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Google Icon</h2>
      <div class="flex gap-4">
        <IconGoogle />
        <span class="text-sm text-muted-foreground">Google logo icon</span>
      </div>
    </div>
  )
}

function SocialMediaIconsDemo() {
  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Social Media Icons</h2>
      <div class="flex flex-wrap gap-6">
        <div class="flex flex-col items-center gap-2">
          <SvgIconYouTube class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">YouTube</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconLinkedIn class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">LinkedIn</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconX class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">X (Twitter)</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconInstagram class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Instagram</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconTikTok class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">TikTok</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconFacebook class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Facebook</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconGitHub class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">GitHub</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconFirefox class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Firefox</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconWhatsApp class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">WhatsApp</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconDiscord class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Discord</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconReddit class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Reddit</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconTelegram class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Telegram</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <SvgIconPinterest class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Pinterest</span>
        </div>
      </div>
    </div>
  )
}

function IconSidebarDemo() {
  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Sidebar Icon</h2>
      <div class="flex items-center gap-4">
        <SvgIconSidebar />
        <SvgIconSidebar class="size-8" />
        <SvgIconSidebar class="size-10 text-blue-500" />
        <span class="text-sm text-muted-foreground">Transparent, inherits text color</span>
      </div>
    </div>
  )
}

function IconsWithTitlesDemo() {
  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Icons with Titles (Accessible)</h2>
      <div class="flex gap-4">
        <Icon path={mdiHome} title="Home" />
        <Icon path={mdiAccount} title="User Account" />
        <Icon path={mdiCog} title="Settings" />
      </div>
      <p class="text-sm text-muted-foreground mt-2">Icons with titles are accessible to screen readers.</p>
    </div>
  )
}

function IconsWithCustomClassesDemo() {
  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Icons with Custom Classes</h2>
      <div class="flex gap-4">
        <Icon path={mdiHeart} class="text-red-500 w-8 h-8" />
        <Icon path={mdiStar} class="text-yellow-500 w-6 h-6" />
        <Icon path={mdiCog} class="text-blue-500 w-10 h-10" />
      </div>
      <p class="text-sm text-muted-foreground mt-2">Icons can be styled with custom colors and sizes.</p>
    </div>
  )
}
