import "./hero-bg.css"

export default function HeroBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
>
      <div className="bg-grid h-full w-full" />
    </div>
  )
}
