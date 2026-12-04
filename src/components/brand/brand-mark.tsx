export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  )
}

export function CircuitArtwork() {
  return (
    <div className="circuit-art" aria-hidden="true">
      <div className="circuit-diagram">
        <span className="circuit-frame circuit-frame-a" />
        <span className="circuit-frame circuit-frame-b" />
        <span className="circuit-wire circuit-wire-a" />
        <span className="circuit-wire circuit-wire-b" />
        <span className="circuit-node circuit-node-a" />
        <span className="circuit-node circuit-node-b" />
        <span className="circuit-node circuit-node-c" />
        <span className="circuit-node circuit-node-d" />
        <span className="circuit-signal" />
        <span className="circuit-spark">+</span>
      </div>
    </div>
  )
}
