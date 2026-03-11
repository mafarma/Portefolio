import React, { useState, useEffect, useRef } from 'react'

const LOG_MESSAGES = [
  { service: 'PocketBase', action: '[INSERT] nouveau visiteur #', type: 'info' },
  { service: 'Analytics', action: 'requête résolue en ', type: 'success' },
  { service: 'Cache', action: 'hit ratio ', type: 'warning' },
  { service: 'N8N', action: 'workflow "contact-saved" déclenché', type: 'info' },
  { service: 'Health check', action: 'tous les services OK', type: 'success' },
  { service: 'IA Inférence', action: 'modèle Malaria v2 appelé : ', type: 'info' },
  { service: 'Auth', action: 'session PocketBase renouvelée : user_', type: 'success' },
]

const TerminalLogs: React.FC = () => {
  const [logs, setLogs] = useState<{ id: number; text: string; time: string }[]>([])
  const logContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const addLog = () => {
      const now = new Date()
      const time = now.toLocaleTimeString('fr-FR', { hour12: false })
      const template = LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)]
      
      let detail = ''
      if (template.service === 'PocketBase') detail = Math.floor(Math.random() * 999).toString()
      if (template.service === 'Analytics') detail = Math.floor(Math.random() * 45) + 'ms'
      if (template.service === 'Cache') detail = (Math.random() * 10 + 90).toFixed(1) + '%'
      if (template.service === 'IA Inférence') detail = 'R2=0.94'
      if (template.service === 'Auth') detail = Math.random().toString(36).substring(7)

      const logText = `[${template.service}] › ${template.action}${detail}`
      
      setLogs(prev => [...prev.slice(-10), {
        id: Date.now(),
        text: logText,
        time: time
      }])
    }

    const interval = setInterval(addLog, 3000)
    addLog() // Initial log

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [logs])

  return (
    <div className="w-full h-[300px] bg-[#06090F] border border-glass-border rounded-xl flex flex-col overflow-hidden font-mono text-[11px]">
      <div className="bg-[#0E1620] px-4 py-2 border-b border-glass-border flex justify-between items-center">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
        </div>
        <span className="text-text-muted text-[10px] uppercase tracking-widest">DataBase Monitor</span>
      </div>
      
      <div 
        ref={logContainerRef}
        className="flex-grow p-4 overflow-y-auto scrollbar-hide space-y-1.5"
      >
        <div className="text-accent-cyan mb-2">┌─ DataBase Monitor ─────────────────────┐</div>
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3">
            <span className="text-text-muted">[{log.time}]</span>
            <span className="text-text-primary">{log.text}</span>
          </div>
        ))}
        {logs.length > 0 && (
          <div className="text-accent-cyan mt-2">└────────────────────────────────────────┘</div>
        )}
      </div>
    </div>
  )
}

export default TerminalLogs
