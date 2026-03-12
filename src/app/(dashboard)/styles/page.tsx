'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { STYLE_PACKS } from '@/lib/stylePacks'

interface SupabasePack {
  id: string
  name: string
  description?: string
  status?: string
  example_count?: number
  created_at?: string
}

export default function StyleLibraryPage() {
  const router = useRouter()
  const [supabasePacks, setSupabasePacks] = useState<SupabasePack[]>([])
  const [deleting, setDeleting] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/style-packs')
      .then(r => r.json())
      .then(d => setSupabasePacks(d.data || []))
      .catch(() => {})
  }, [])

  async function deletePack(id: string) {
    setDeleting(id)
    try {
      const res = await fetch(`/api/style-packs/${id}`, { method: 'DELETE' })
      if (res.ok) setSupabasePacks(prev => prev.filter(p => p.id !== id))
    } catch {}
    setDeleting(null)
    setConfirmDelete(null)
  }

  async function deleteAll() {
    setDeleting('all')
    for (const pack of supabasePacks) {
      await fetch(`/api/style-packs/${pack.id}`, { method: 'DELETE' })
    }
    setSupabasePacks([])
    setDeleting(null)
    setConfirmDelete(null)
  }

  return (
    <div style={{ padding: '32px 40px', maxWidth: 700 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text)', margin: '0 0 4px' }}>Edit Styles</h1>
      <p style={{ fontSize: 14, color: 'var(--text3)', marginBottom: 28 }}>
        5 built-in edit styles — each one controls how your video gets cut, paced, and captioned.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 48 }}>
        {STYLE_PACKS.map(pack => (
          <div key={pack.id} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '18px 22px',
            display: 'flex', alignItems: 'center', gap: 16,
          }}>
            <span style={{ fontSize: 26, flexShrink: 0 }}>{pack.emoji}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{pack.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>
                {pack.paceLabel} · {pack.targetDuration}s target · {pack.captionStyle === 'bold_center' ? 'Bold center captions' : 'Bottom third captions'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 4 }}>{pack.description}</div>
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 8 }}>
                {pack.tags.map(tag => (
                  <span key={tag} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: 'rgba(91,140,255,0.12)', color: 'var(--accent)' }}>{tag}</span>
                ))}
                {pack.removeFiller && <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: 'rgba(34,197,94,0.12)', color: '#22c55e' }}>Filler removed</span>}
                {pack.addMusic && <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: 'rgba(168,85,247,0.12)', color: '#a855f7' }}>Music</span>}
              </div>
            </div>
            <button
              onClick={() => router.push('/projects/new')}
              style={{ padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600, background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
              Use →
            </button>
          </div>
        ))}
      </div>

      {supabasePacks.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', margin: 0 }}>Saved Packs</h2>
              <p style={{ fontSize: 13, color: 'var(--text3)', margin: '4px 0 0' }}>
                {supabasePacks.length} pack{supabasePacks.length !== 1 ? 's' : ''} — click 🗑 to delete
              </p>
            </div>
            {supabasePacks.length > 1 && (
              confirmDelete === 'all' ? (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: 'var(--text3)' }}>Delete all {supabasePacks.length}?</span>
                  <button onClick={deleteAll} disabled={deleting === 'all'}
                    style={{ padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 700, background: '#ef4444', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    {deleting === 'all' ? 'Deleting...' : 'Yes, delete all'}
                  </button>
                  <button onClick={() => setConfirmDelete(null)}
                    style={{ padding: '6px 12px', borderRadius: 8, fontSize: 13, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text3)', cursor: 'pointer' }}>
                    Cancel
                  </button>
                </div>
              ) : (
                <button onClick={() => setConfirmDelete('all')}
                  style={{ padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, border: '1px solid rgba(248,113,113,0.4)', background: 'transparent', color: '#f87171', cursor: 'pointer' }}>
                  🗑 Delete All
                </button>
              )
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {supabasePacks.map(pack => (
              <div key={pack.id} style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 12, padding: '14px 18px',
                display: 'flex', alignItems: 'center', gap: 14,
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{pack.name}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 10,
                      background: pack.status === 'analyzed' ? 'rgba(34,197,94,0.15)' : 'rgba(250,204,21,0.15)',
                      color: pack.status === 'analyzed' ? '#22c55e' : '#facc15' }}>
                      {(pack.status || 'draft').toUpperCase()}
                    </span>
                  </div>
                  {pack.description && (
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{pack.description}</div>
                  )}
                </div>
                {confirmDelete === pack.id ? (
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button onClick={() => deletePack(pack.id)} disabled={deleting === pack.id}
                      style={{ padding: '5px 12px', borderRadius: 7, fontSize: 12, fontWeight: 700, background: '#ef4444', color: '#fff', border: 'none', cursor: 'pointer' }}>
                      {deleting === pack.id ? '...' : 'Delete'}
                    </button>
                    <button onClick={() => setConfirmDelete(null)}
                      style={{ padding: '5px 10px', borderRadius: 7, fontSize: 12, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text3)', cursor: 'pointer' }}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmDelete(pack.id)}
                    style={{ padding: '5px 10px', borderRadius: 7, fontSize: 13, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text3)', cursor: 'pointer', flexShrink: 0 }}>
                    🗑
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
