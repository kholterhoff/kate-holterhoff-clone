import { ImageResponse } from 'next/og'

export const alt = 'Kate Holterhoff: fiction and nonfiction about biology, technology, and the imagination'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px',
        background: '#f7f6f2',
        color: '#17191a',
        fontFamily: 'Georgia, serif',
      }}
    >
      <div style={{ fontSize: 28, letterSpacing: 4, textTransform: 'uppercase', color: '#1c5045' }}>
        kateholterhoff.com
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 96, lineHeight: 1.05 }}>Kate Holterhoff</div>
        <div style={{ fontSize: 40, marginTop: 24, color: '#5a5f5d' }}>
          Fiction and nonfiction about biology, technology, and the imagination
        </div>
      </div>
      <div style={{ height: 6, width: 160, background: '#1c5045' }} />
    </div>,
    size
  )
}
