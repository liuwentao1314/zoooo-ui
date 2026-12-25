import { useEffect, useState, useRef, useMemo } from 'react'
import { Copy, Check, Link2 } from 'lucide-react'
import Prism from 'prismjs'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-tsx'
import 'prismjs/components/prism-dart'
import 'prismjs/components/prism-c'
import 'prismjs/components/prism-cpp'

export function CopyButton({ text, link = false }: { text: string; link?: boolean }) {
  const [status, show] = useState('')
  const timer = useRef(0)
  useEffect(() => {
    show('')
    return () => clearTimeout(timer.current)
  }, [text])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      show('已复制')
    } catch {
      const area = document.createElement('textarea')
      area.style.cssText = 'position:fixed;inset:0;opacity:0'
      area.value = text
      document.body.appendChild(area)
      area.select()
      try {
        show(document.execCommand('copy') ? '已复制' : '请手动复制')
      } catch {
        show('请手动复制')
      } finally {
        area.remove()
      }
    }
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => show(''), 1800)
  }
  return (
    <button
      className={'copy ' + (link ? 'link' : '')}
      onClick={copy}
      title={link ? '复制链接' : '复制代码'}
      aria-label={link ? '复制链接' : '复制代码'}
      aria-live="polite"
    >
      {status === '已复制' ? <Check size={15} /> : link ? <Link2 size={16} /> : <Copy size={15} />}
      {status || (!link && '复制代码')}
    </button>
  )
}

export function Source({ text, lang }: { text: string; lang: string }) {
  const html = useMemo(
    () => (Prism.languages[lang] ? Prism.highlight(text, Prism.languages[lang], lang) : null),
    [text, lang]
  )
  return (
    <pre tabIndex={0}>
      {html ? <code dangerouslySetInnerHTML={{ __html: html }} /> : <code>{text}</code>}
    </pre>
  )
}
