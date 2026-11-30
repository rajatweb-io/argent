'use client'

import { Button } from '@rajatweb/argent'
import { useState } from 'react'

export function Code({ children, label }: { children: string; label: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(children)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Copying is blocked: the code can still be selected.
    }
  }
  return (
    <div className="code" data-theme="dark">
      <pre tabIndex={0} aria-label={label}>
        <code>{children}</code>
      </pre>
      <Button size="sm" variant="outline" onClick={copy}>
        {copied ? 'Copied' : 'Copy'}
      </Button>
      <span role="status" className="visually-hidden">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}
