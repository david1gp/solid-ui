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
import { mdiCog } from "@adaptive-ds/mdi/mdiCog.js"
import { mdiEmail } from "@adaptive-ds/mdi/mdiEmail.js"
import { mdiFullscreen } from "@adaptive-ds/mdi/mdiFullscreen.js"
import { mdiFullscreenExit } from "@adaptive-ds/mdi/mdiFullscreenExit.js"
import { mdiHeart } from "@adaptive-ds/mdi/mdiHeart.js"
import { mdiHeartOutline } from "@adaptive-ds/mdi/mdiHeartOutline.js"
import { mdiHome } from "@adaptive-ds/mdi/mdiHome.js"
import { mdiInformation } from "@adaptive-ds/mdi/mdiInformation.js"
import { mdiMagnify } from "@adaptive-ds/mdi/mdiMagnify.js"
import { mdiMapMarker } from "@adaptive-ds/mdi/mdiMapMarker.js"
import { mdiMenu } from "@adaptive-ds/mdi/mdiMenu.js"
import { mdiPause } from "@adaptive-ds/mdi/mdiPause.js"
import { mdiPhone } from "@adaptive-ds/mdi/mdiPhone.js"
import { mdiPlay } from "@adaptive-ds/mdi/mdiPlay.js"
import { mdiStar } from "@adaptive-ds/mdi/mdiStar.js"
import { mdiStarOutline } from "@adaptive-ds/mdi/mdiStarOutline.js"
import { mdiStop } from "@adaptive-ds/mdi/mdiStop.js"
import { mdiVolumeHigh } from "@adaptive-ds/mdi/mdiVolumeHigh.js"
import { mdiVolumeOff } from "@adaptive-ds/mdi/mdiVolumeOff.js"
import { mdiWeatherNight } from "@adaptive-ds/mdi/mdiWeatherNight.js"
import { mdiWeatherSunny } from "@adaptive-ds/mdi/mdiWeatherSunny.js"
import { mdiWeb } from "@adaptive-ds/mdi/mdiWeb.js"
import type { IconDemoSection } from "#src/demos/static/icons/IconDemoSection.js"
import { SvgIconAmericanExpress } from "#ui/static/icon/IconAmericanExpress.jsx"
import { SvgIconBancontact } from "#ui/static/icon/IconBancontact.jsx"
import { SvgIconDiscord } from "#ui/static/icon/IconDiscord.jsx"
import { SvgIconDiscover } from "#ui/static/icon/IconDiscover.jsx"
import { SvgIconFacebook } from "#ui/static/icon/IconFacebook.jsx"
import { SvgIconFirefox } from "#ui/static/icon/IconFirefox.jsx"
import { SvgIconGitHub } from "#ui/static/icon/IconGitHub.jsx"
import { SvgIconGoogle } from "#ui/static/icon/IconGoogle.jsx"
import { SvgIconInstagram } from "#ui/static/icon/IconInstagram.jsx"
import { SvgIconLinkedIn } from "#ui/static/icon/IconLinkedIn.jsx"
import { SvgIconMaestro } from "#ui/static/icon/IconMaestro.jsx"
import { SvgIconMastercard } from "#ui/static/icon/IconMastercard.jsx"
import { SvgIconPinterest } from "#ui/static/icon/IconPinterest.jsx"
import { SvgIconReddit } from "#ui/static/icon/IconReddit.jsx"
import { SvgIconSepa } from "#ui/static/icon/IconSepa.jsx"
import { SvgIconSidebar } from "#ui/static/icon/IconSidebar.jsx"
import { SvgIconSofort } from "#ui/static/icon/IconSofort.jsx"
import { SvgIconTelegram } from "#ui/static/icon/IconTelegram.jsx"
import { SvgIconTikTok } from "#ui/static/icon/IconTikTok.jsx"
import { SvgIconVisa } from "#ui/static/icon/IconVisa.jsx"
import { SvgIconWhatsApp } from "#ui/static/icon/IconWhatsApp.jsx"
import { SvgIconX } from "#ui/static/icon/IconX.jsx"
import { SvgIconYouTube } from "#ui/static/icon/IconYouTube.jsx"

/** Icon catalog shown on the icons demo page; every icon appears exactly once. */
export const iconDemoSections: IconDemoSection[] = [
  {
    id: "ui-icons",
    title: "UI-Icons",
    description:
      "Material Design Icons aus @adaptive-ds/mdi, gerendert mit <Icon path={…} />. Übernehmen die Textfarbe.",
    groups: [
      {
        id: "navigation",
        title: "Navigation",
        items: [
          { kind: "mdi", label: "Hamburger-Menü", name: "mdiMenu", path: mdiMenu, keywords: "menu burger" },
          { kind: "mdi", label: "Schließen", name: "mdiClose", path: mdiClose, keywords: "close x" },
          {
            kind: "svg",
            label: "Seitenleiste",
            name: "SvgIconSidebar",
            file: "IconSidebar",
            component: SvgIconSidebar,
            keywords: "sidebar collapse",
          },
          { kind: "mdi", label: "Startseite", name: "mdiHome", path: mdiHome, keywords: "home" },
          { kind: "mdi", label: "Konto", name: "mdiAccount", path: mdiAccount, keywords: "user account profil" },
          { kind: "mdi", label: "Suche", name: "mdiMagnify", path: mdiMagnify, keywords: "search lupe" },
        ],
      },
      {
        id: "arrows",
        title: "Pfeile & Chevrons",
        items: [
          { kind: "mdi", label: "Chevron runter", name: "mdiChevronDown", path: mdiChevronDown },
          { kind: "mdi", label: "Chevron hoch", name: "mdiChevronUp", path: mdiChevronUp },
          { kind: "mdi", label: "Chevron links", name: "mdiChevronLeft", path: mdiChevronLeft },
          { kind: "mdi", label: "Chevron rechts", name: "mdiChevronRight", path: mdiChevronRight },
          { kind: "mdi", label: "Doppel-Chevron rechts", name: "mdiChevronDoubleRight", path: mdiChevronDoubleRight },
          { kind: "mdi", label: "Pfeil runter", name: "mdiArrowDown", path: mdiArrowDown },
          { kind: "mdi", label: "Pfeil hoch", name: "mdiArrowUp", path: mdiArrowUp },
          { kind: "mdi", label: "Pfeil links", name: "mdiArrowLeft", path: mdiArrowLeft },
          { kind: "mdi", label: "Pfeil rechts", name: "mdiArrowRight", path: mdiArrowRight },
          { kind: "mdi", label: "Nach oben", name: "mdiArrowUpCircle", path: mdiArrowUpCircle, keywords: "scroll top" },
        ],
      },
      {
        id: "status",
        title: "Status",
        items: [
          {
            kind: "mdi",
            label: "Erfolg",
            name: "mdiCheckCircle",
            path: mdiCheckCircle,
            class: "text-green-600 dark:text-green-400",
            keywords: "success ok",
          },
          {
            kind: "mdi",
            label: "Warnung",
            name: "mdiAlert",
            path: mdiAlert,
            class: "text-amber-600 dark:text-amber-400",
            keywords: "warning",
          },
          {
            kind: "mdi",
            label: "Hinweis",
            name: "mdiInformation",
            path: mdiInformation,
            class: "text-blue-600 dark:text-blue-400",
            keywords: "info",
          },
          {
            kind: "mdi",
            label: "Fehler",
            name: "mdiCloseCircle",
            path: mdiCloseCircle,
            class: "text-red-600 dark:text-red-400",
            keywords: "error",
          },
        ],
      },
      {
        id: "communication",
        title: "Kommunikation",
        items: [
          { kind: "mdi", label: "Telefon", name: "mdiPhone", path: mdiPhone, keywords: "phone" },
          { kind: "mdi", label: "E-Mail", name: "mdiEmail", path: mdiEmail, keywords: "mail" },
          { kind: "mdi", label: "Standort", name: "mdiMapMarker", path: mdiMapMarker, keywords: "location map" },
        ],
      },
      {
        id: "media",
        title: "Mediensteuerung",
        items: [
          { kind: "mdi", label: "Play", name: "mdiPlay", path: mdiPlay },
          { kind: "mdi", label: "Pause", name: "mdiPause", path: mdiPause },
          { kind: "mdi", label: "Stopp", name: "mdiStop", path: mdiStop },
          { kind: "mdi", label: "Stumm", name: "mdiVolumeOff", path: mdiVolumeOff, keywords: "mute" },
          { kind: "mdi", label: "Laut", name: "mdiVolumeHigh", path: mdiVolumeHigh, keywords: "volume" },
          { kind: "mdi", label: "Vollbild", name: "mdiFullscreen", path: mdiFullscreen },
          { kind: "mdi", label: "Vollbild beenden", name: "mdiFullscreenExit", path: mdiFullscreenExit },
        ],
      },
      {
        id: "commerce",
        title: "E-Commerce",
        items: [
          { kind: "mdi", label: "Warenkorb", name: "mdiCart", path: mdiCart, keywords: "cart shop" },
          { kind: "mdi", label: "Merkliste", name: "mdiHeart", path: mdiHeart, keywords: "favorit herz" },
          { kind: "mdi", label: "Merkliste leer", name: "mdiHeartOutline", path: mdiHeartOutline },
          { kind: "mdi", label: "Bewertung", name: "mdiStar", path: mdiStar, keywords: "stern rating" },
          { kind: "mdi", label: "Bewertung leer", name: "mdiStarOutline", path: mdiStarOutline },
          { kind: "mdi", label: "Lesezeichen", name: "mdiBookmark", path: mdiBookmark, keywords: "bookmark" },
          { kind: "mdi", label: "Lesezeichen leer", name: "mdiBookmarkOutline", path: mdiBookmarkOutline },
        ],
      },
      {
        id: "settings",
        title: "Einstellungen",
        items: [
          { kind: "mdi", label: "Zahnrad", name: "mdiCog", path: mdiCog, keywords: "settings" },
          { kind: "mdi", label: "Sprache", name: "mdiWeb", path: mdiWeb, keywords: "language globe" },
          { kind: "mdi", label: "Hell", name: "mdiWeatherSunny", path: mdiWeatherSunny, keywords: "light theme" },
          { kind: "mdi", label: "Dunkel", name: "mdiWeatherNight", path: mdiWeatherNight, keywords: "dark theme" },
        ],
      },
    ],
  },
  {
    id: "brand-icons",
    title: "Marken-Icons",
    description: "Eigene SVG-Komponenten aus #ui/static/icon mit Originalfarben der jeweiligen Marke.",
    groups: [
      {
        id: "platforms",
        title: "Plattformen & Social Media",
        items: [
          { kind: "svg", label: "Google", name: "SvgIconGoogle", file: "IconGoogle", component: SvgIconGoogle },
          { kind: "svg", label: "YouTube", name: "SvgIconYouTube", file: "IconYouTube", component: SvgIconYouTube },
          { kind: "svg", label: "LinkedIn", name: "SvgIconLinkedIn", file: "IconLinkedIn", component: SvgIconLinkedIn },
          {
            kind: "svg",
            label: "X (Twitter)",
            name: "SvgIconX",
            file: "IconX",
            component: SvgIconX,
            keywords: "twitter",
          },
          {
            kind: "svg",
            label: "Instagram",
            name: "SvgIconInstagram",
            file: "IconInstagram",
            component: SvgIconInstagram,
          },
          { kind: "svg", label: "TikTok", name: "SvgIconTikTok", file: "IconTikTok", component: SvgIconTikTok },
          { kind: "svg", label: "Facebook", name: "SvgIconFacebook", file: "IconFacebook", component: SvgIconFacebook },
          { kind: "svg", label: "GitHub", name: "SvgIconGitHub", file: "IconGitHub", component: SvgIconGitHub },
          { kind: "svg", label: "Firefox", name: "SvgIconFirefox", file: "IconFirefox", component: SvgIconFirefox },
          { kind: "svg", label: "WhatsApp", name: "SvgIconWhatsApp", file: "IconWhatsApp", component: SvgIconWhatsApp },
          { kind: "svg", label: "Discord", name: "SvgIconDiscord", file: "IconDiscord", component: SvgIconDiscord },
          { kind: "svg", label: "Reddit", name: "SvgIconReddit", file: "IconReddit", component: SvgIconReddit },
          { kind: "svg", label: "Telegram", name: "SvgIconTelegram", file: "IconTelegram", component: SvgIconTelegram },
          {
            kind: "svg",
            label: "Pinterest",
            name: "SvgIconPinterest",
            file: "IconPinterest",
            component: SvgIconPinterest,
          },
        ],
      },
      {
        id: "payment",
        title: "Zahlungsmethoden",
        items: [
          {
            kind: "svg",
            tile: "payment",
            label: "Visa",
            name: "SvgIconVisa",
            file: "IconVisa",
            component: SvgIconVisa,
          },
          {
            kind: "svg",
            tile: "payment",
            label: "Mastercard",
            name: "SvgIconMastercard",
            file: "IconMastercard",
            component: SvgIconMastercard,
          },
          {
            kind: "svg",
            tile: "payment",
            label: "Maestro",
            name: "SvgIconMaestro",
            file: "IconMaestro",
            component: SvgIconMaestro,
          },
          {
            kind: "svg",
            tile: "payment",
            label: "American Express",
            name: "SvgIconAmericanExpress",
            file: "IconAmericanExpress",
            component: SvgIconAmericanExpress,
            keywords: "amex",
          },
          {
            kind: "svg",
            tile: "payment",
            label: "Discover",
            name: "SvgIconDiscover",
            file: "IconDiscover",
            component: SvgIconDiscover,
          },
          {
            kind: "svg",
            tile: "payment",
            fullBleed: true,
            label: "Sofort",
            name: "SvgIconSofort",
            file: "IconSofort",
            component: SvgIconSofort,
            keywords: "klarna",
          },
          {
            kind: "svg",
            tile: "payment",
            label: "SEPA",
            name: "SvgIconSepa",
            file: "IconSepa",
            component: SvgIconSepa,
            keywords: "lastschrift",
          },
          {
            kind: "svg",
            tile: "payment",
            label: "Bancontact",
            name: "SvgIconBancontact",
            file: "IconBancontact",
            component: SvgIconBancontact,
          },
        ],
      },
    ],
  },
]
