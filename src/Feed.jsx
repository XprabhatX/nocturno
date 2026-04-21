function Feed() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] z-[1] overflow-hidden pointer-events-none">
      <div className="absolute inset-0 shadow-[inset_0_0_150px_80px_rgba(0,0,0,0.9)] z-10 pointer-events-none" />
      <iframe
        src="https://www.youtube.com/embed/CH_ZSMXW4_o?autoplay=1&mute=1&loop=1&playlist=CH_ZSMXW4_o&controls=0&showinfo=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3"
        allow="autoplay"
        className="w-full h-full border-none pointer-events-none scale-[1.5]"
      />
    </div>
  )
}

export default Feed
