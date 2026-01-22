import React, { useMemo, useState } from 'react'
import VideoModal from './VideoModal.jsx'

function Badge({ kind }) {
  const map = {
    lecture: 'bg-slate-100 text-slate-700',
    reading: 'bg-amber-50 text-amber-700',
    guest: 'bg-purple-50 text-purple-700',
    supplement: 'bg-emerald-50 text-emerald-700',
    exam: 'bg-rose-50 text-rose-700'
  }
  const cls = map[kind] || map.lecture
  const label = kind.charAt(0).toUpperCase() + kind.slice(1)
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${cls}`}>
      {label}
    </span>
  )
}

export default function SyllabusTable({ rows }) {
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState({ open: false, title: '', videoId: '' })
  const baseUrl = (import.meta?.env?.BASE_URL || '/').trim()

  function resolveHref(path) {
    if (!path) return ''
    if (/^https?:\/\//i.test(path)) return path
    const cleaned = String(path).replace(/^\/+/, '')
    return baseUrl.endsWith('/') ? `${baseUrl}${cleaned}` : `${baseUrl}/${cleaned}`
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r) => {
      const hay = `${r.date} ${r.topic} ${r.readings} ${r.module || ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query, rows])

  return (
    <section aria-label="Syllabus" className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 className="font-heading text-xl font-semibold text-slate-900">Syllabus</h2>
          <p className="text-sm text-slate-600">
            For searching use the search bar with keywords. Real-time search filters the table.
          </p>
        </div>
        <div className="w-full sm:w-80">
          <label className="text-sm font-medium text-slate-700">Search</label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Transformers, Word2Vec, tokenization"
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-[900px] w-full border-collapse text-sm">
          <thead className="bg-slate-50 text-left text-slate-700">
            <tr>
              <th className="whitespace-nowrap px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Topic</th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold">Lecture Notes</th>
              <th className="px-4 py-3 font-semibold">Readings</th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold">Supplemental Video</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, idx) => (
              <tr
                key={`${r.date}-${r.topic}-${idx}`}
                className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}
              >
                <td className="whitespace-nowrap px-4 py-3 align-top text-slate-700">
                  <div className="flex items-center gap-2">
                    <span>{r.date}</span>
                    <Badge kind={r.kind} />
                  </div>
                </td>
                <td className="px-4 py-3 align-top">
                  <div className="font-medium text-slate-900">{r.topic}</div>
                  {r.module ? (
                    <div className="mt-1 text-xs text-slate-600">Module seed: {r.module}</div>
                  ) : null}
                </td>
                <td className="whitespace-nowrap px-4 py-3 align-top">
                  {r.notes ? (
                    <a
                      href={resolveHref(r.notes)}
                      className="inline-flex items-center rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      PDF
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">—</span>
                  )}
                </td>
                <td className="px-4 py-3 align-top text-slate-700">{r.readings}</td>
                <td className="whitespace-nowrap px-4 py-3 align-top">
                  <button
                    type="button"
                    onClick={() => setModal({ open: true, title: r.topic, videoId: r.videoId || '' })}
                    className="inline-flex items-center rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    {r.videoId ? 'Watch' : 'Add video'}
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-600">
                  No matches. Try a different keyword.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <VideoModal
        open={modal.open}
        title={modal.title}
        videoId={modal.videoId}
        onClose={() => setModal({ open: false, title: '', videoId: '' })}
      />

      <p className="text-xs text-slate-500">
        With Mobile: the table Scrolls horizontally.
      </p>
    </section>
  )
}
