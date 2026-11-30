import { mdiAccount } from "@adaptive-ds/mdi/mdiAccount.js"
import { mdiAlert } from "@adaptive-ds/mdi/mdiAlert.js"
import { mdiArrowDown } from "@adaptive-ds/mdi/mdiArrowDown.js"
import { mdiArrowLeft } from "@adaptive-ds/mdi/mdiArrowLeft.js"
import { mdiArrowRight } from "@adaptive-ds/mdi/mdiArrowRight.js"
import { mdiArrowUp } from "@adaptive-ds/mdi/mdiArrowUp.js"
import { mdiArrowUpCircle } from "@adaptive-ds/mdi/mdiArrowUpCircle.js"
import { mdiBookmark } from "@adaptive-ds/mdi/mdiBookmark.js"
import { mdiBookmarkOutline } from "@adaptive-ds/mdi/mdiBookmarkOutline.js"
import { mdiCart } from "@adaptive-ds/mdi/mdiCart.js"
import { mdiCheckCircle } from "@adaptive-ds/mdi/mdiCheckCircle.js"
import { mdiChevronDoubleRight } from "@adaptive-ds/mdi/mdiChevronDoubleRight.js"
import { mdiChevronDown } from "@adaptive-ds/mdi/mdiChevronDown.js"
import { mdiChevronLeft } from "@adaptive-ds/mdi/mdiChevronLeft.js"
import { mdiChevronRight } from "@adaptive-ds/mdi/mdiChevronRight.js"
import { mdiChevronUp } from "@adaptive-ds/mdi/mdiChevronUp.js"
import { mdiClose } from "@adaptive-ds/mdi/mdiClose.js"
import { mdiCloseCircle } from "@adaptive-ds/mdi/mdiCloseCircle.js"
import { mdiEmail } from "@adaptive-ds/mdi/mdiEmail.js"
import { mdiHeartOutline } from "@adaptive-ds/mdi/mdiHeartOutline.js"
import { mdiFullscreen } from "@adaptive-ds/mdi/mdiFullscreen.js"
import { mdiFullscreenExit } from "@adaptive-ds/mdi/mdiFullscreenExit.js"
import { mdiPause } from "@adaptive-ds/mdi/mdiPause.js"
import { mdiPlay } from "@adaptive-ds/mdi/mdiPlay.js"
import { mdiStop } from "@adaptive-ds/mdi/mdiStop.js"
import { mdiVolumeHigh } from "@adaptive-ds/mdi/mdiVolumeHigh.js"
import { mdiVolumeOff } from "@adaptive-ds/mdi/mdiVolumeOff.js"
import { mdiInformation } from "@adaptive-ds/mdi/mdiInformation.js"
import { mdiMagnify } from "@adaptive-ds/mdi/mdiMagnify.js"
import { mdiMapMarker } from "@adaptive-ds/mdi/mdiMapMarker.js"
import { mdiMenu } from "@adaptive-ds/mdi/mdiMenu.js"
import { mdiPhone } from "@adaptive-ds/mdi/mdiPhone.js"
import { mdiStarOutline } from "@adaptive-ds/mdi/mdiStarOutline.js"
import { mdiWeatherNight } from "@adaptive-ds/mdi/mdiWeatherNight.js"
import { mdiWeatherSunny } from "@adaptive-ds/mdi/mdiWeatherSunny.js"
import { mdiWeb } from "@adaptive-ds/mdi/mdiWeb.js"
import { type Element as JSXElement, For } from "solid-js"
import { Details } from "#ui/interactive/details/Details.jsx"
import { Input } from "#ui/input/input/Input.jsx"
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
import { SvgIconVisa } from "#ui/static/icon/IconVisa.jsx"
import { SvgIconMastercard } from "#ui/static/icon/IconMastercard.jsx"
import { SvgIconMaestro } from "#ui/static/icon/IconMaestro.jsx"
import { SvgIconAmericanExpress } from "#ui/static/icon/IconAmericanExpress.jsx"
import { SvgIconDiscover } from "#ui/static/icon/IconDiscover.jsx"
import { SvgIconSofort } from "#ui/static/icon/IconSofort.jsx"
import { SvgIconSepa } from "#ui/static/icon/IconSepa.jsx"
import { SvgIconBancontact } from "#ui/static/icon/IconBancontact.jsx"

export function DemoIcons() {
  return (
    <div class="p-4">
      <h1 class="text-3xl font-bold mb-6">Icons Demo</h1>
      <div class="space-y-2">
        <IconMdiDemo />
        <SocialMediaIconsDemo />
        <UiIconsDemo />
        <IconSidebarDemo />
        <IconsWithTitlesDemo />
        <IconsWithCustomClassesDemo />
      </div>
    </div>
  )
}

function IconMdiDemo() {
  return (
    <IconSection title="Icon Component">
      <div class="flex gap-4">
        <Icon path={mdiHome} />
        <Icon path={mdiHeart} />
        <Icon path={mdiStar} />
        <Icon path={mdiCog} />
      </div>
    </IconSection>
  )
}

function SocialMediaIconsDemo() {
  return (
    <IconSection title="Medien Icons">
      <div class="flex flex-wrap gap-6">
        <div class="flex flex-col items-center gap-2">
          <IconGoogle class="size-8 mr-0" />
          <span class="text-sm text-muted-foreground">Google</span>
        </div>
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
    </IconSection>
  )
}

function UiIconsDemo() {
  return (
    <>
      <IconCategory
        title="E-Commerce"
        items={[
          { label: "Warenkorb", path: mdiCart },
          { label: "Merkliste", path: mdiHeart },
          { label: "Merkliste leer", path: mdiHeartOutline },
          { label: "Bewertung", path: mdiStar },
          { label: "Bewertung leer", path: mdiStarOutline },
          { label: "Lesezeichen", path: mdiBookmark },
          { label: "Lesezeichen leer", path: mdiBookmarkOutline },
        ]}
      />
      <PaymentIconsDemo />
      <IconCategory
        title="Einstellungen"
        items={[
          { label: "Zahnrad", path: mdiCog },
          { label: "Sprache", path: mdiWeb },
          { label: "Hell", path: mdiWeatherSunny },
          { label: "Dunkel", path: mdiWeatherNight },
        ]}
      />
      <IconCategory
        title="Statusmeldungen"
        items={[
          { label: "Erfolg", path: mdiCheckCircle, class: "text-green-600 dark:text-green-400" },
          { label: "Warnung", path: mdiAlert, class: "text-amber-600 dark:text-amber-400" },
          { label: "Hinweis", path: mdiInformation, class: "text-blue-600 dark:text-blue-400" },
          { label: "Fehler", path: mdiCloseCircle, class: "text-red-600 dark:text-red-400" },
        ]}
      />
      <IconCategory
        title="Kommunikation"
        items={[
          { label: "Telefon", path: mdiPhone },
          { label: "E-Mail", path: mdiEmail },
          { label: "Standort", path: mdiMapMarker },
        ]}
      />
      <IconCategory
        title="Mediensteuerung"
        items={[
          { label: "Play", path: mdiPlay },
          { label: "Pause", path: mdiPause },
          { label: "Stopp", path: mdiStop },
          { label: "Stumm", path: mdiVolumeOff },
          { label: "Laut", path: mdiVolumeHigh },
          { label: "Vollbild", path: mdiFullscreen },
          { label: "Vollbild beenden", path: mdiFullscreenExit },
        ]}
      />
      <IconCategory title="Suche" items={[{ label: "Suche", path: mdiMagnify }]}>
        <div class="relative mt-4 max-w-xs">
          <Icon
            path={mdiMagnify}
            class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input type="search" aria-label="Suche" placeholder="Suche" class="pl-10" />
        </div>
      </IconCategory>
      <IconCategory
        title="Pfeile & Chevrons"
        items={[
          { label: "Chevron runter", path: mdiChevronDown },
          { label: "Chevron hoch", path: mdiChevronUp },
          { label: "Chevron links", path: mdiChevronLeft },
          { label: "Chevron rechts", path: mdiChevronRight },
          { label: "Pfeil runter", path: mdiArrowDown },
          { label: "Pfeil hoch", path: mdiArrowUp },
          { label: "Pfeil links", path: mdiArrowLeft },
          { label: "Pfeil rechts", path: mdiArrowRight },
          { label: "Nach oben", path: mdiArrowUpCircle },
          { label: "Doppel-Chevron rechts", path: mdiChevronDoubleRight },
        ]}
      />
      <IconCategory
        title="Navigation"
        items={[
          { label: "Hamburger-Menü", path: mdiMenu },
          { label: "Schließen", path: mdiClose },
        ]}
      />
    </>
  )
}

function PaymentIconsDemo() {
  return (
    <IconSection title="Zahlungsmethoden">
      <div class="flex flex-wrap gap-6">
        <PaymentIcon label="Visa">
          <SvgIconVisa class="w-full h-full" />
        </PaymentIcon>
        <PaymentIcon label="Mastercard">
          <SvgIconMastercard class="w-full h-full" />
        </PaymentIcon>
        <PaymentIcon label="Maestro">
          <SvgIconMaestro class="w-full h-full" />
        </PaymentIcon>
        <PaymentIcon label="American Express">
          <SvgIconAmericanExpress class="w-full h-full" />
        </PaymentIcon>
        <PaymentIcon label="Discover">
          <SvgIconDiscover class="w-full h-full" />
        </PaymentIcon>
        <PaymentIcon label="Sofort" fullBleed>
          <SvgIconSofort class="w-full h-full" />
        </PaymentIcon>
        <PaymentIcon label="SEPA">
          <SvgIconSepa class="w-full h-full" />
        </PaymentIcon>
        <PaymentIcon label="Bancontact">
          <SvgIconBancontact class="w-full h-full" />
        </PaymentIcon>
      </div>
    </IconSection>
  )
}

function PaymentIcon(p: { label: string; children: JSXElement; fullBleed?: boolean }) {
  return (
    <div class="flex flex-col items-center gap-2">
      <div
        class={`flex h-12 w-[72px] items-center justify-center overflow-hidden rounded-md border border-neutral-300 bg-white dark:border-neutral-500 ${p.fullBleed ? "p-0" : "p-1"}`}
      >
        {p.children}
      </div>
      <span class="text-sm text-muted-foreground">{p.label}</span>
    </div>
  )
}

function IconCategory(p: {
  title: string
  items: { label: string; path: string; class?: string }[]
  children?: JSXElement
}) {
  return (
    <IconSection title={p.title}>
      <div class="flex flex-wrap gap-6">
        <For each={p.items}>
          {(item) => (
            <div class="flex flex-col items-center gap-2">
              <Icon path={item.path} class={`size-8 ${item.class ?? ""}`} />
              <span class="text-sm text-muted-foreground">{item.label}</span>
            </div>
          )}
        </For>
      </div>
      {p.children}
    </IconSection>
  )
}

function IconSection(p: { title: string; children: JSXElement }) {
  return (
    <Details
      class="dark:border-neutral-700"
      summaryClass="flex-row p-3 text-left dark:[&>svg]:text-neutral-400"
      summaryEl={<h2 class="text-2xl font-bold">{p.title}</h2>}
    >
      <div class="px-3 pb-4">{p.children}</div>
    </Details>
  )
}

function IconSidebarDemo() {
  return (
    <IconSection title="Sidebar Icon">
      <div class="flex items-center gap-4">
        <SvgIconSidebar />
        <SvgIconSidebar class="size-8" />
        <SvgIconSidebar class="size-10 text-blue-500" />
        <span class="text-sm text-muted-foreground">Transparent, inherits text color</span>
      </div>
    </IconSection>
  )
}

function IconsWithTitlesDemo() {
  return (
    <IconSection title="Icons with Titles (Accessible)">
      <div class="flex gap-4">
        <Icon path={mdiHome} title="Home" />
        <Icon path={mdiAccount} title="User Account" />
        <Icon path={mdiCog} title="Settings" />
      </div>
      <p class="text-sm text-muted-foreground mt-2">Icons with titles are accessible to screen readers.</p>
    </IconSection>
  )
}

function IconsWithCustomClassesDemo() {
  return (
    <IconSection title="Icons with Custom Classes">
      <div class="flex gap-4">
        <Icon path={mdiHeart} class="text-red-500 w-8 h-8" />
        <Icon path={mdiStar} class="text-yellow-500 w-6 h-6" />
        <Icon path={mdiCog} class="text-blue-500 w-10 h-10" />
      </div>
      <p class="text-sm text-muted-foreground mt-2">Icons can be styled with custom colors and sizes.</p>
    </IconSection>
  )
}
