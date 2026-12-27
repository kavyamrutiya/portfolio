import { useState } from 'react'

export default function RadarReveal() {
  const [pos, setPos] = useState(58)
  // The opening sweep is a CSS animation; it stops as soon as the visitor drags.
  const [touched, setTouched] = useState(false)

  return (
    <figure className="reveal">
      <div className={touched ? 'reveal-frame' : 'reveal-frame sweep'} style={{ '--pos': `${pos}%` }}>
        <img src="/sar/india-radar.webp" width="1024" height="1024" alt="Satellite radar image of a coastline in India. Water looks dark, land looks bright." />
        <img className="reveal-top" src="/sar/india-pred.webp" width="1024" height="1024" alt="" />
        <span className="reveal-line" aria-hidden="true" />
        <input
          type="range"
          min="0"
          max="100"
          step="0.5"
          value={pos}
          aria-label="Reveal the water predicted by the model"
          aria-valuetext={`${Math.round(pos)}% of the image shows the prediction`}
          onChange={(e) => {
            setTouched(true)
            setPos(Number(e.target.value))
          }}
        />
      </div>
      <figcaption>
        <strong>Drag across the image.</strong> Blue is the water my <span className="nb">U-Net</span> found in this satellite radar
        tile. It is one of the model&rsquo;s best results in India (IoU 0.87). Across all 68 tiles, IoU is 0.53.
      </figcaption>
    </figure>
  )
}
