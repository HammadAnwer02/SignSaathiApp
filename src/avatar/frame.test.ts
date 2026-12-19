import { describe, expect, it } from 'vitest'
import { stageView } from './frame'

describe('stageView', () => {
  it('needs no offset when the canvas is the stage', () => {
    expect(stageView({ left: 114, width: 642 }, { left: 114, width: 642 })).toBeNull()
    expect(stageView({ left: 114, width: 642.3 }, { left: 114, width: 642 })).toBeNull()
  })

  it('places the stage in a canvas that runs further on the left than the right', () => {
    // iPad landscape: the canvas reaches the screen's edge on the left and the panel on the right
    expect(stageView({ left: 114, width: 642 }, { left: 0, width: 780 })).toEqual({ fullWidth: 642, x: -114, width: 780 })
  })

  it('centres the stage in a canvas that runs as far either side', () => {
    expect(stageView({ left: 16, width: 408 }, { left: 0, width: 440 })).toEqual({ fullWidth: 408, x: -16, width: 440 })
  })

  it('draws a mirrored canvas the other way round, so the flip puts the signer back on the stage', () => {
    expect(stageView({ left: 114, width: 642 }, { left: 0, width: 780 }, true)).toEqual({ fullWidth: 642, x: -24, width: 780 })
    expect(stageView({ left: 16, width: 408 }, { left: 0, width: 440 }, true)?.x).toBe(-16)
    expect(stageView({ left: 0, width: 642 }, { left: 0, width: 642 }, true)).toBeNull()
  })

  it('keeps the stage inside the canvas', () => {
    expect(stageView({ left: 0, width: 642 }, { left: 20, width: 700 })?.x).toBe(0)
    expect(stageView({ left: 200, width: 642 }, { left: 0, width: 700 })?.x).toBe(-58)
  })
})
