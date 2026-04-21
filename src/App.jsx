import './App.css'
import Feed from './Feed'
import HUD from './HUD'
import Belt from './Belt'

function App() {

  return (
    <div className="fixed inset-0 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/40 to-black animate-[gradientShift_15s_ease_infinite] bg-[length:400%_400%]" />
      <div className="absolute inset-0 bg-gradient-to-tr from-black via-purple-950/30 to-black animate-[gradientShift_20s_ease-in-out_infinite] bg-[length:400%_400%] opacity-70" />
      <div className="absolute inset-0 blur-[100px] bg-gradient-to-r from-purple-950/50 via-black to-purple-950/40 animate-[gradientShift_25s_ease_infinite] bg-[length:400%_400%]" />
      <Feed />
      <HUD />
      <Belt />
      <div className="relative z-[2] text-white">Nocturno</div>
    </div>
  )
}

export default App
