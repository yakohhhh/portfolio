import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useContent } from '../i18n'
import { Icon } from './ui'

declare global {
  interface Window {
    globatics?: (...args: unknown[]) => void
  }
}

/* Clé lue par le script Globatics avant chaque envoi : « true » = ne rien envoyer.
   On l'écrit aussi soi-même, pour que le refus tienne même si le script est bloqué. */
const IGNORE_KEY = 'globatics_ignore'

const isOptedOut = () => {
  try {
    return localStorage.getItem(IGNORE_KEY) === 'true'
  } catch {
    return false
  }
}

/** Lien « Confidentialité » du pied de page + la fenêtre qu'il ouvre. */
export default function PrivacyLink({ className = '' }: { className?: string }) {
  const t = useContent().privacy
  const dialog = useRef<HTMLDialogElement>(null)
  const pressedOnBackdrop = useRef(false)
  const [optedOut, setOptedOut] = useState(false)
  const label = useContent().ui.footer.privacy

  const open = () => {
    setOptedOut(isOptedOut())
    dialog.current?.showModal()
    // La page ne défile plus derrière la fenêtre (comme pour le menu mobile).
    document.documentElement.style.overflow = 'hidden'
  }

  const onClose = () => {
    document.documentElement.style.overflow = ''
    disarm() // appui commencé sur le bouton de refus mais relâché ailleurs : rien n'a été décidé
  }

  /* Le script écoute les clics sur document, avant React : on écrit le refus dès
     l'appui pour que le clic sur ce bouton ne soit lui-même jamais envoyé.
     (Dans l'autre sens, la clé est encore présente au moment du clic.) */
  const arm = () => {
    if (optedOut) return
    try {
      localStorage.setItem(IGNORE_KEY, 'true')
    } catch {
      /* stockage indisponible */
    }
  }
  const disarm = () => {
    if (optedOut) return
    try {
      localStorage.removeItem(IGNORE_KEY)
    } catch {
      /* stockage indisponible */
    }
  }

  const toggle = () => {
    const next = !optedOut
    try {
      window.globatics?.(next ? 'optout' : 'optin')
    } catch {
      /* script absent ou bloqué : la clé locale suffit */
    }
    try {
      if (next) localStorage.setItem(IGNORE_KEY, 'true')
      else localStorage.removeItem(IGNORE_KEY)
    } catch {
      /* stockage indisponible (navigation privée stricte) */
    }
    setOptedOut(isOptedOut())
  }

  return (
    <>
      <button type="button" onClick={open} className={`underline-offset-4 transition-colors hover:text-white hover:underline ${className}`}>
        {label}
      </button>
      {createPortal(
      <dialog
        ref={dialog}
        aria-labelledby="privacy-title"
        onClose={onClose}
        onPointerDown={(e) => {
          pressedOnBackdrop.current = e.target === dialog.current
        }}
        onClick={(e) => {
          // Ferme seulement si l'appui ET le relâchement ont lieu sur le voile :
          // ni un double-clic sur le lien, ni une sélection de texte qui déborde.
          if (pressedOnBackdrop.current && e.detail <= 1 && e.target === dialog.current) dialog.current.close()
          pressedOnBackdrop.current = false
        }}
        className="privacy-dialog m-auto max-h-[min(86svh,760px)] w-[min(92vw,640px)] overflow-hidden rounded-[28px] border border-white/10 bg-[#111114] p-0 text-left font-sans text-[17px] normal-case tracking-normal text-white shadow-2xl"
      >
        <div className="flex max-h-[min(86svh,760px)] flex-col">
          <div className="flex items-start justify-between gap-6 border-b border-white/[0.07] px-7 pb-5 pt-7">
            <div>
              <h2 id="privacy-title" className="font-display text-[24px] font-semibold tracking-[-0.03em]">
                {t.title}
              </h2>
              <p className="mt-1 text-[13px] text-white/55">{t.updated}</p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={t.close}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.07] text-white/70 transition-colors hover:bg-white/[0.12] hover:text-white"
            >
              <Icon name="x" size={16} />
            </button>
          </div>
          <div className="overflow-y-auto px-7 py-6">
            <dl className="space-y-5">
              {t.sections.map((s) => (
                <div key={s.title}>
                  <dt className="label !text-[11px] text-white/55">{s.title}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-[#b4b4bb]">{s.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-[14px] text-white/70" role="status">
                <span className={`h-2 w-2 shrink-0 rounded-full ${optedOut ? 'bg-white/30' : 'bg-[#30d158]'}`} />
                {optedOut ? t.optedOut : t.optedIn}
              </p>
              <button
                type="button"
                onClick={toggle}
                onPointerDown={arm}
                onPointerCancel={disarm}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && arm()}
                className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-[14px] font-medium text-white transition-colors hover:border-white/40"
              >
                {optedOut ? t.optIn : t.optOut}
              </button>
            </div>
          </div>
        </div>
      </dialog>,
        document.body,
      )}
    </>
  )
}
