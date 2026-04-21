import { useState, useEffect } from 'react'

function HUD() {
  const [signal, setSignal] = useState(92)
  const [velocity, setVelocity] = useState(24.5)
  const [temp, setTemp] = useState(22)
  const [signalHistory, setSignalHistory] = useState(Array(10).fill(92))
  const [velocityHistory, setVelocityHistory] = useState(Array(10).fill(24.5))
  const [tempHistory, setTempHistory] = useState(Array(10).fill(22))

  useEffect(() => {
    const interval = setInterval(() => {
      setSignal(prev => {
        const change = (Math.random() - 0.5) * 8
        const newVal = Math.max(75, Math.min(100, prev + change))
        setSignalHistory(h => [...h.slice(1), newVal])
        return newVal
      })
      
      setVelocity(prev => {
        const change = (Math.random() - 0.5) * 3
        const newVal = Math.max(15, Math.min(35, prev + change))
        setVelocityHistory(h => [...h.slice(1), newVal])
        return newVal
      })
      
      setTemp(prev => {
        const change = (Math.random() - 0.5) * 2
        const newVal = Math.max(18, Math.min(28, prev + change))
        setTempHistory(h => [...h.slice(1), newVal])
        return newVal
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const MiniGraph = ({ data, max, min }) => {
    const normalized = data.map(v => ((v - min) / (max - min)) * 100)
    const points = normalized.map((v, i) => `${i * 10},${100 - v}`).join(' ')
    
    return (
      <svg className="w-24 h-10" viewBox="0 0 90 100" preserveAspectRatio="none">
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-purple-400"
        />
      </svg>
    )
  }

  return (
    <div className="fixed inset-0 z-[3] pointer-events-none">
      {/* Top Left - Power */}
      <div className="absolute top-6 left-6 bg-purple-950/20 backdrop-blur-sm border border-purple-500/30 rounded-lg px-4 py-3 flex items-center gap-3">
        <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <div>
          <div className="text-purple-300/60 text-xs">POWER</div>
          <div className="text-purple-200 text-lg font-mono">87%</div>
        </div>
      </div>

      {/* Top Right - Signal */}
      <div className="absolute top-6 right-6 bg-purple-950/20 backdrop-blur-sm border border-purple-500/30 rounded-lg px-4 py-3 w-64">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
          </svg>
          <div className="flex-1">
            <div className="text-purple-300/60 text-xs">SIGNAL</div>
            <div className="text-purple-200 text-lg font-mono">{signal.toFixed(0)}%</div>
          </div>
          <MiniGraph data={signalHistory} max={100} min={75} />
        </div>
      </div>

      {/* Below Top Right 1st - Velocity */}
      <div className="absolute top-28 right-6 bg-purple-950/20 backdrop-blur-sm border border-purple-500/30 rounded-lg px-4 py-3 w-64">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <div className="flex-1">
            <div className="text-purple-300/60 text-xs">VELOCITY</div>
            <div className="text-purple-200 text-lg font-mono">{velocity.toFixed(1)} m/s</div>
          </div>
          <MiniGraph data={velocityHistory} max={35} min={15} />
        </div>
      </div>

      {/* Below Top Right 2nd - Temperature */}
      <div className="absolute top-[13.5rem] right-6 bg-purple-950/20 backdrop-blur-sm border border-purple-500/30 rounded-lg px-4 py-3 w-64">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <div className="flex-1">
            <div className="text-purple-300/60 text-xs">TEMP</div>
            <div className="text-purple-200 text-lg font-mono">{temp.toFixed(1)}°C</div>
          </div>
          <MiniGraph data={tempHistory} max={28} min={18} />
        </div>
      </div>
    </div>
  )
}

export default HUD
