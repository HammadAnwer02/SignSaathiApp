// The signer is framed for the stage, but the canvas may run on past the stage at its sides, so a hand reaching out
// isn't cut off in mid-air where the stage happens to end. The canvas then shows the stage's own view carried on.

export interface Box {
  left: number
  width: number
}

/**
 * Where the stage sits within a wider canvas, as PerspectiveCamera.setViewOffset takes it: the full view is the
 * stage's, and the canvas is the part of it starting `x` across (negative: left of the stage), `width` wide.
 * `flipped`: the canvas is shown mirrored, so it is drawn the other way round and the flip puts the stage back.
 * null when the canvas is the stage, near enough.
 */
export function stageView(stage: Box, canvas: Box, flipped = false): { fullWidth: number; x: number; width: number } | null {
  const fullWidth = Math.min(canvas.width, Math.max(1, stage.width))
  if (canvas.width - fullWidth < 0.5) return null
  // how far the canvas runs past the stage on the left, as drawn
  const before = flipped ? canvas.left + canvas.width - (stage.left + stage.width) : stage.left - canvas.left
  // keep the stage inside the canvas, whatever the layout says
  const x = Math.min(0, Math.max(fullWidth - canvas.width, -before))
  return { fullWidth, x, width: canvas.width }
}
