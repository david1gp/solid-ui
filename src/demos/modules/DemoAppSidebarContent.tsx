import { mdiCameraOutline } from "@adaptive-ds/mdi/mdiCameraOutline.js"
import { mdiLockReset } from "@adaptive-ds/mdi/mdiLockReset.js"
import { mdiShieldAccountOutline } from "@adaptive-ds/mdi/mdiShieldAccountOutline.js"
import { For, type Element as JSXElement, Match, Show, Switch } from "solid-js"
import { Input } from "#ui/input/input/Input.jsx"
import { Button } from "#ui/interactive/button/Button.jsx"
import { toastAdd } from "#ui/interactive/toast/toastAdd.js"
import { AppSettingsPanel } from "#ui/modules/app_sidebar/AppSettingsPanel.jsx"
import { AppSidebarCssAvatar } from "#ui/modules/app_sidebar/AppSidebarCssAvatar.jsx"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { classArr } from "#ui/utils/classArr.js"
import type { demoAppSidebarStateCreate } from "./demoAppSidebarStateCreate.js"

/** Main area of the app sidebar demos: page placeholder or the settings pages; the look comes from the classes. */
export function DemoAppSidebarContent(p: {
  state: ReturnType<typeof demoAppSidebarStateCreate>
  /** Surface of the settings cards. */
  cardClass: string
  /** Background of the sticky save bar. */
  saveBarClass?: string
  placeholderClass?: string
}) {
  const state = p.state
  return (
    <Show
      when={state.active() === state.settingsPageKey}
      fallback={
        <>
          <h1 class={"text-2xl font-semibold mb-6"}>{state.pageTitle()}</h1>
          <p class={classArr("text-muted-foreground", p.placeholderClass)}>{state.placeholderText()}</p>
        </>
      }
    >
      <h1 class={"text-2xl font-semibold mb-6"}>{state.settingsPageLabel()}</h1>
      <Switch>
        <Match when={state.settingsPage() === "profile"}>
          <form
            class={"flex flex-col gap-3 max-w-2xl"}
            onSubmit={(e) => {
              e.preventDefault()
              state.profile.save()
            }}
          >
            <SettingsCard class={p.cardClass}>
              <div class={"flex items-center gap-4 pb-4 mb-4 border-b border-neutral-200 dark:border-white/10"}>
                <div class={"size-16 shrink-0 rounded-full overflow-hidden"}>
                  <AppSidebarCssAvatar />
                </div>
                <div class={"flex flex-col gap-1 min-w-0"}>
                  <span class={"text-sm font-medium"}>Profilbild</span>
                  <span class={"text-xs text-neutral-500 dark:text-neutral-400"}>JPG oder PNG, max. 2 MB</span>
                </div>
                <Button
                  variant={"outline"}
                  class={"ml-auto gap-2 text-sm"}
                  onClick={() => toastAdd({ title: "Bild-Upload ist in der Demo nicht verfügbar", duration: 3000 })}
                >
                  <Icon path={mdiCameraOutline} class={"size-4"} />
                  Bild ändern
                </Button>
              </div>
              <div class={"grid gap-4 sm:grid-cols-2"}>
                <Field label={"Vorname"} for={"settings-first-name"}>
                  <Input
                    id={"settings-first-name"}
                    autocomplete={"given-name"}
                    value={state.profile.firstNameDraft.get()}
                    onInput={(e) => state.profile.firstNameDraft.set(e.currentTarget.value)}
                  />
                </Field>
                <Field label={"Nachname"} for={"settings-last-name"}>
                  <Input
                    id={"settings-last-name"}
                    autocomplete={"family-name"}
                    value={state.profile.lastNameDraft.get()}
                    onInput={(e) => state.profile.lastNameDraft.set(e.currentTarget.value)}
                  />
                </Field>
                <Field label={"Telefonnummer"} for={"settings-phone"} class={"sm:col-span-2"}>
                  <Input
                    id={"settings-phone"}
                    type={"tel"}
                    autocomplete={"tel"}
                    value={state.profile.phoneDraft.get()}
                    onInput={(e) => state.profile.phoneDraft.set(e.currentTarget.value)}
                  />
                </Field>
              </div>
            </SettingsCard>
            <SaveBar class={p.saveBarClass} dirty={state.profile.dirty()} onDiscard={state.profile.discard} />
          </form>
        </Match>
        <Match when={state.settingsPage() === "account"}>
          <div class={"flex flex-col gap-6 max-w-2xl"}>
            <form
              class={"flex flex-col gap-3"}
              // Own German validation message instead of the browser's (English) native popup.
              novalidate
              onSubmit={(e) => {
                e.preventDefault()
                state.account.save()
              }}
            >
              <SectionTitle>Konto</SectionTitle>
              <SettingsCard class={p.cardClass}>
                <div class={"grid gap-4"}>
                  <Field label={"Benutzername"} for={"settings-username"}>
                    <Input
                      id={"settings-username"}
                      autocomplete={"username"}
                      value={state.account.usernameDraft.get()}
                      onInput={(e) => state.account.usernameDraft.set(e.currentTarget.value)}
                    />
                  </Field>
                  <Field label={"E-Mail-Adresse"} for={"settings-email"}>
                    <Input
                      id={"settings-email"}
                      type={"email"}
                      autocomplete={"email"}
                      value={state.account.emailDraft.get()}
                      onInput={(e) => state.account.emailDraft.set(e.currentTarget.value)}
                    />
                    <Show
                      when={state.account.pendingEmail.get()}
                      fallback={
                        <span class={"text-xs font-normal text-neutral-500 dark:text-neutral-400"}>
                          Änderungen werden erst nach Bestätigung per E-Mail wirksam.
                        </span>
                      }
                    >
                      {(pending) => (
                        <div
                          class={
                            "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-normal text-amber-700 dark:text-amber-400"
                          }
                        >
                          <span>
                            Bestätigung ausstehend: Wir haben einen Link an <strong>{pending()}</strong> gesendet.
                          </span>
                          <button
                            type={"button"}
                            class={"underline cursor-pointer"}
                            onClick={() => toastAdd({ title: `Link erneut an ${pending()} gesendet`, duration: 3000 })}
                          >
                            Erneut senden
                          </button>
                          <button
                            type={"button"}
                            class={"underline cursor-pointer"}
                            onClick={state.account.confirmEmail}
                          >
                            Bestätigen (Demo)
                          </button>
                          <button
                            type={"button"}
                            class={"underline cursor-pointer"}
                            onClick={() => state.account.pendingEmail.set(undefined)}
                          >
                            Abbrechen
                          </button>
                        </div>
                      )}
                    </Show>
                  </Field>
                </div>
              </SettingsCard>
              <SaveBar class={p.saveBarClass} dirty={state.account.dirty()} onDiscard={state.account.discard} />
            </form>
            <div class={"flex flex-col gap-3"}>
              <SectionTitle>Sicherheit</SectionTitle>
              <SettingsCard class={p.cardClass}>
                <SettingsRow
                  icon={mdiLockReset}
                  title={"Passwort"}
                  description={`Zuletzt geändert: ${state.password.changedAt()}`}
                  action={
                    <Show when={!state.password.formOpen.get()}>
                      <Button variant={"outline"} class={"text-sm"} onClick={() => state.password.formOpen.set(true)}>
                        Passwort ändern
                      </Button>
                    </Show>
                  }
                />
                <Show when={state.password.formOpen.get()}>
                  <form
                    class={"grid gap-4 pt-2 pb-4 border-b border-neutral-200 dark:border-white/10"}
                    onSubmit={(e) => {
                      e.preventDefault()
                      state.password.change()
                    }}
                  >
                    <Field label={"Aktuelles Passwort"} for={"settings-password-current"}>
                      <Input
                        id={"settings-password-current"}
                        type={"password"}
                        autocomplete={"current-password"}
                        value={state.password.current.get()}
                        onInput={(e) => state.password.current.set(e.currentTarget.value)}
                      />
                    </Field>
                    <div class={"grid gap-4 sm:grid-cols-2"}>
                      <Field label={"Neues Passwort"} for={"settings-password-new"}>
                        <Input
                          id={"settings-password-new"}
                          type={"password"}
                          autocomplete={"new-password"}
                          value={state.password.next.get()}
                          onInput={(e) => state.password.next.set(e.currentTarget.value)}
                        />
                      </Field>
                      <Field label={"Neues Passwort bestätigen"} for={"settings-password-confirm"}>
                        <Input
                          id={"settings-password-confirm"}
                          type={"password"}
                          autocomplete={"new-password"}
                          value={state.password.confirm.get()}
                          onInput={(e) => state.password.confirm.set(e.currentTarget.value)}
                        />
                      </Field>
                    </div>
                    <Show
                      when={state.password.error()}
                      fallback={
                        <span class={"text-xs text-neutral-500 dark:text-neutral-400"}>Mindestens 8 Zeichen.</span>
                      }
                    >
                      <span role={"alert"} class={"text-xs text-red-600 dark:text-red-400"}>
                        {state.password.error()}
                      </span>
                    </Show>
                    <div class={"flex justify-end gap-2"}>
                      <Button variant={"ghost"} class={"text-sm"} onClick={state.password.close}>
                        Abbrechen
                      </Button>
                      <Button type={"submit"} variant={"contrast"} class={"text-sm"}>
                        Passwort aktualisieren
                      </Button>
                    </div>
                  </form>
                </Show>
                <SettingsRow
                  icon={mdiShieldAccountOutline}
                  title={"Zwei-Faktor-Authentifizierung"}
                  description={
                    state.twoFactor()
                      ? "Aktiv – Code per Authenticator-App"
                      : "Nicht aktiv – empfohlen für mehr Sicherheit"
                  }
                  action={
                    <Button variant={"outline"} class={"text-sm"} onClick={state.toggleTwoFactor}>
                      {state.twoFactor() ? "Deaktivieren" : "Aktivieren"}
                    </Button>
                  }
                />
              </SettingsCard>
            </div>
            <div class={"flex flex-col gap-3"}>
              <SectionTitle>Aktive Sitzungen</SectionTitle>
              <SettingsCard class={p.cardClass}>
                <For each={state.sessions()}>
                  {(session) => (
                    <SettingsRow
                      icon={session.icon}
                      title={session.device}
                      description={session.current ? `${session.location} · Dieses Gerät` : session.location}
                      action={
                        <Show when={!session.current}>
                          <Button variant={"outlineRed"} class={"text-sm"} onClick={() => state.endSession(session.id)}>
                            Abmelden
                          </Button>
                        </Show>
                      }
                    />
                  )}
                </For>
              </SettingsCard>
              <p class={"text-xs text-neutral-500 dark:text-neutral-400"}>Mitglied seit März 2024</p>
            </div>
          </div>
        </Match>
        <Match when={state.settingsPage() === "appearance"}>
          <AppSettingsPanel class={"max-w-2xl"} sections={state.sections} />
        </Match>
      </Switch>
    </Show>
  )
}

function SettingsCard(p: { class: string; children: JSXElement }) {
  return <div class={classArr("p-4 rounded-2xl border", p.class)}>{p.children}</div>
}

/** Save/discard actions for a settings form; sticky so they stay reachable on long forms. */
function SaveBar(p: { class?: string; dirty: boolean; onDiscard: () => void }) {
  return (
    <div
      class={classArr(
        "sticky bottom-0 -mx-1 px-1 py-3 flex items-center justify-end gap-3 backdrop-blur-xl border-t border-transparent",
        p.class,
      )}
    >
      <span class={"mr-auto text-xs text-neutral-500 dark:text-neutral-400"} aria-live={"polite"}>
        {p.dirty ? "Ungespeicherte Änderungen" : "Alle Änderungen gespeichert"}
      </span>
      <Button variant={"ghost"} class={"text-sm"} disabled={!p.dirty} onClick={() => p.onDiscard()}>
        Verwerfen
      </Button>
      <Button type={"submit"} variant={"contrast"} class={"text-sm"} disabled={!p.dirty}>
        Speichern
      </Button>
    </div>
  )
}

function SectionTitle(p: { children: JSXElement }) {
  return <h2 class={"text-sm font-semibold text-neutral-500 dark:text-neutral-400"}>{p.children}</h2>
}

function SettingsRow(p: { icon: string; title: string; description: string; action?: JSXElement }) {
  return (
    <div class={"flex items-center gap-3 py-3 border-b border-neutral-200 dark:border-white/10 last:border-b-0"}>
      <Icon path={p.icon} class={"size-5 text-neutral-500 dark:text-neutral-400"} />
      <div class={"flex flex-col min-w-0"}>
        <span class={"text-sm font-medium"}>{p.title}</span>
        <span class={"text-xs text-neutral-500 dark:text-neutral-400"}>{p.description}</span>
      </div>
      <div class={"ml-auto shrink-0"}>{p.action}</div>
    </div>
  )
}

function Field(p: { label: string; for: string; class?: string; children: JSXElement }) {
  return (
    <div class={`flex flex-col gap-1.5 text-sm font-medium ${p.class ?? ""}`}>
      <label for={p.for}>{p.label}</label>
      {p.children}
    </div>
  )
}
