import { useState, useRef, useEffect } from 'react'
import { menuOptions } from './menuOptions'

function Belt() {
  const [isHovered, setIsHovered] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [velocity, setVelocity] = useState(0)
  const [selectedOption, setSelectedOption] = useState('converse')
  const beltRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const handleWheel = (e) => {
      if (isHovered) {
        e.preventDefault()
        const delta = e.deltaY > 0 ? 1 : -1
        setVelocity(prev => prev + delta * 1.5)
      }
    }

    const element = beltRef.current
    if (element) {
      element.addEventListener('wheel', handleWheel, { passive: false })
    }

    return () => {
      if (element) {
        element.removeEventListener('wheel', handleWheel)
      }
    }
  }, [isHovered])

  useEffect(() => {
    const animate = () => {
      if (Math.abs(velocity) > 0.05) {
        setRotation(prev => prev + velocity)
        setVelocity(prev => prev * 0.95)
        animationRef.current = requestAnimationFrame(animate)
      } else {
        setVelocity(0)
      }
    }

    if (velocity !== 0) {
      animationRef.current = requestAnimationFrame(animate)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [velocity])

  // Initialize rotation to align selected option at top
  useEffect(() => {
    const selectedIndex = menuOptions.findIndex(opt => opt.id === selectedOption)
    const totalOptions = menuOptions.length
    const angleStep = 180 / (totalOptions + 1)
    const selectedAngle = (selectedIndex + 1) * angleStep
    // Rotate so selected item is at -90 degrees (top)
    setRotation(90 - selectedAngle)
  }, [selectedOption])

  const handleOptionClick = (option) => {
    setSelectedOption(option.id)
    option.action()
  }

  const getVisibleOptions = () => {
    const selectedIndex = menuOptions.findIndex(opt => opt.id === selectedOption)
    return [
      menuOptions[(selectedIndex - 1 + menuOptions.length) % menuOptions.length],
      menuOptions[selectedIndex],
      menuOptions[(selectedIndex + 1) % menuOptions.length]
    ]
  }

  const visibleOptions = getVisibleOptions()
  const totalOptions = menuOptions.length
  const angleStep = 180 / (totalOptions + 1)

  return (
    <div
      ref={beltRef}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[3]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Collapsed State - Dot with 3 options */}
      <div 
        className={`relative transition-all duration-500 ease-out ${
          isHovered ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'
        }`}
        style={{ width: '200px', height: '120px' }}
      >
        {/* Center Dot */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-purple-500/60 backdrop-blur-sm border border-purple-400/50 rounded-full cursor-pointer" />
        
        {/* 3 Options in semicircle */}
        {visibleOptions.map((option, index) => {
          const positions = [
            { x: -60, y: 40 },  // Left
            { x: 0, y: 80 },    // Top
            { x: 60, y: 40 }    // Right
          ]
          const pos = positions[index]
          const isSelected = option.id === selectedOption

          return (
            <div
              key={option.id}
              className="absolute cursor-pointer transition-all duration-300"
              style={{
                left: `calc(50% + ${pos.x}px)`,
                bottom: `${pos.y}px`,
                transform: 'translate(-50%, 0)'
              }}
              onClick={() => handleOptionClick(option)}
            >
              <div className={`px-4 py-2 rounded-full backdrop-blur-sm border transition-all whitespace-nowrap ${
                isSelected 
                  ? 'bg-purple-500/40 border-purple-400/70 text-purple-100 scale-110' 
                  : 'bg-purple-950/30 border-purple-500/30 text-purple-300/70'
              }`}>
                <span className="text-sm font-medium">{option.title}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Expanded State - Full Semicircle */}
      <div 
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 transition-all duration-500 ease-out ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'
        }`}
        style={{ width: '320px', height: '160px' }}
      >
        {/* Semicircle Arc */}
        <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="0.3" />
              <stop offset="50%" stopColor="rgb(168, 85, 247)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path
            d="M 20 160 A 140 140 0 0 1 300 160"
            fill="none"
            stroke="url(#arcGradient)"
            strokeWidth="2"
            className="backdrop-blur-sm"
          />
        </svg>

        {/* Menu Options on Arc */}
        <div 
          className="absolute inset-0"
          style={{ 
            transform: `rotate(${rotation}deg)`, 
            transformOrigin: '160px 160px',
            transition: velocity === 0 ? 'transform 0.3s ease-out' : 'none',
            filter: Math.abs(velocity) > 1 ? `blur(${Math.min(Math.abs(velocity) * 0.2, 2)}px)` : 'none'
          }}
        >
          {menuOptions.map((option, index) => {
            const angle = (index + 1) * angleStep - 90
            const radius = 140
            const x = 160 + Math.cos((angle * Math.PI) / 180) * radius
            const y = 160 + Math.sin((angle * Math.PI) / 180) * radius
            
            // Calculate actual position after rotation
            const rotatedAngle = angle + rotation
            // Normalize to 0-360 range
            let normalizedAngle = ((rotatedAngle % 360) + 360) % 360
            
            // If item goes below (0-180 degrees), wrap it to the other side
            if (normalizedAngle > 0 && normalizedAngle < 180) {
              // Calculate how far past 0 or 180 it went
              const distancePast = normalizedAngle < 90 ? normalizedAngle : 180 - normalizedAngle
              // Wrap to opposite side
              normalizedAngle = normalizedAngle < 90 ? 360 - distancePast : 180 + distancePast
            }
            
            // Only show items in upper semicircle (180-360 degrees)
            const isVisible = normalizedAngle >= 180 && normalizedAngle <= 360
            const isSelected = option.id === selectedOption

            // Calculate wrapped position
            const wrappedAngle = normalizedAngle - rotation
            const wrappedX = 160 + Math.cos((wrappedAngle * Math.PI) / 180) * radius
            const wrappedY = 160 + Math.sin((wrappedAngle * Math.PI) / 180) * radius

            return (
              <div
                key={option.id}
                className={`absolute cursor-pointer transition-all duration-200 ${
                  isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                style={{
                  left: `${wrappedX}px`,
                  top: `${wrappedY}px`,
                  transform: `translate(-50%, -50%) rotate(${-rotation}deg)`
                }}
                onClick={() => handleOptionClick(option)}
              >
                <div className={`px-5 py-2.5 rounded-full backdrop-blur-md border transition-all whitespace-nowrap ${
                  isSelected 
                    ? 'bg-purple-500/50 border-purple-400/80 text-purple-50 shadow-lg shadow-purple-500/30 scale-110' 
                    : 'bg-purple-950/40 border-purple-500/40 text-purple-300 hover:bg-purple-500/30 hover:border-purple-400/60'
                }`}>
                  <span className="text-sm font-medium">{option.title}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Center Dot */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-500/70 backdrop-blur-sm border border-purple-400/60 rounded-full" />
      </div>
    </div>
  )
}

export default Belt
