import { useMemo } from 'react'
import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function enhanceCodeBlockMarkup(html: string) {
  return html.replace(/<pre\b([^>]*)>([\s\S]*?)<\/pre>/g, (_match, attrs: string, body: string) => {
    const label = /\bdata-code-label="([^"]*)"/.exec(attrs)?.[1] ?? 'Code'
    const escapedLabel = escapeHtml(label)
    return `<div class="code-block" data-code-block>
<div class="code-toolbar">
<span class="code-label">${escapedLabel}</span>
<span class="code-actions">
<button type="button" class="code-copy" data-copy-code aria-label="Copy ${escapedLabel} code">Copy</button>
<span class="sr-only" role="status" data-copy-status></span>
</span>
</div>
<pre${attrs} tabindex="0" role="region" aria-label="${escapedLabel} code">${body}</pre>
</div>`
  })
}

function copyCode(button: HTMLButtonElement) {
  const block = button.closest<HTMLElement>('[data-code-block]')
  if (!block) return
  const code = block.querySelector('pre code')?.textContent ?? block.querySelector('pre')?.textContent ?? ''
  const status = block.querySelector<HTMLElement>('[data-copy-status]')
  const previousTimer = Number(button.dataset.resetTimer || 0)
  if (previousTimer) window.clearTimeout(previousTimer)

  const showResult = (label: string, message: string) => {
    button.textContent = label
    if (status) status.textContent = message
    button.dataset.resetTimer = String(window.setTimeout(() => {
      button.textContent = 'Copy'
      if (status) status.textContent = ''
      delete button.dataset.resetTimer
    }, 2000))
  }

  try {
    const write = navigator.clipboard?.writeText(code)
    if (!write) {
      showResult('Copy failed', 'Could not copy code')
      return
    }
    void write
      .then(() => showResult('Copied', 'Code copied to clipboard'))
      .catch(() => showResult('Copy failed', 'Could not copy code'))
  } catch {
    showResult('Copy failed', 'Could not copy code')
  }
}

/** Renders converted page HTML. Internal links navigate client-side; everything else behaves normally. */
export function HtmlContent({ html, className, enhanceCodeBlocks = false }: { html: string; className?: string; enhanceCodeBlocks?: boolean }) {
  const navigate = useNavigate()
  const content = useMemo(() => (enhanceCodeBlocks ? enhanceCodeBlockMarkup(html) : html), [enhanceCodeBlocks, html])

  function onClick(e: MouseEvent<HTMLDivElement>) {
    const copyButton = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-copy-code]')
    if (copyButton) {
      e.preventDefault()
      copyCode(copyButton)
      return
    }
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as HTMLElement).closest('a')
    const href = a?.getAttribute('href')
    if (!a || !href || a.target === '_blank' || !href.startsWith('/') || href.startsWith('//')) return
    e.preventDefault()
    navigate(href)
  }
  return <div className={cn('legacy', className)} onClick={onClick} dangerouslySetInnerHTML={{ __html: content }} />
}
