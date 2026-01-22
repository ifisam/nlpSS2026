import React from 'react'
import Navbar from './components/Navbar.jsx'
import SyllabusTable from './components/SyllabusTable.jsx'
import { syllabus } from './data/syllabus.js'

const tools = [
  {
    title: 'Hugging Face',
    desc: 'Models, datasets, tokenizers, and training utilities.',
    href: 'https://huggingface.co'
  },
  {
    title: 'PyTorch',
    desc: 'The deep learning framework used in most modern NLP research.',
    href: 'https://pytorch.org'
  },
  {
    title: 'OpenAI Documentation',
    desc: 'APIs, examples, and best practices for deploying LLM-based systems.',
    href: 'https://platform.openai.com/docs'
  },
  {
    title: 'CL Trier GitHub',
    desc: 'Official GitHub for Computational Linguistics at Trier University.',
    href: 'https://github.com/cl-trier'
  }
]

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      <div className="mt-3 text-slate-700">{children}</div>
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-10">
        <section id="home" className="scroll-mt-24">
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Natural Language Processing (NLP)
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              Portal for Summer 2026 NLP course at Universität Trier.
            </p>
            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              <div className="font-medium text-slate-900">All schedule content will be updated.</div>
              <ul className="mt-1 list-disc pl-5">
                <li>Check the topics, links, and Supplementary videos for each week.</li>
                <li>Use the StudIP for assignments and other course materials, booking appointments, Time-table, etc.</li>
              </ul>
            </div>


          </div>
        </section>

        <section id="syllabus" className="scroll-mt-24">
          <SyllabusTable rows={syllabus} />
        </section>

        <Section id="assignments" title="Assignments">
          <div className="space-y-3">
            <p className="text-sm text-slate-700">
              Placeholder. Typical cadence: 3–5 problem sets + a short reading reflection.
            </p>
            <ul className="list-disc pl-5 text-sm">
              <li>Assignment 1: Text representation and similarity (TF-IDF + Word2Vec).</li>
              <li>Assignment 2: Sequence labeling (LSTMs / CRFs) — placeholder module.</li>
              <li>Assignment 3: Transformer fine-tuning & evaluation — placeholder module.</li>
            </ul>
          </div>
        </Section>

        <Section id="project" title="Project">
          <div className="space-y-3">
            <p className="text-sm">
              A standard NLP project track: proposal → milestone → final report + short presentation.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { t: 'Proposal', d: 'Problem statement, dataset, baseline, evaluation plan.' },
                { t: 'Milestone', d: 'Working system + preliminary results and risks.' },
                { t: 'Final', d: 'Report, code, and reproducibility checklist.' }
              ].map((c) => (
                <div key={c.t} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="font-medium text-slate-900">{c.t}</div>
                  <div className="mt-1 text-sm text-slate-700">{c.d}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-center">
              <img
                src={`${import.meta.env.BASE_URL}images/xkcd_data.png`}
                alt="xkcd comic about data quality"
                className="max-w-full rounded-lg border border-slate-200 shadow-sm"
              />
              <p className="mt-2 text-xs text-slate-500">Image courtesy of <a href="https://xkcd.com" target="_blank" rel="noreferrer" className="underline text-slate-500 hover:text-slate-700">xkcd.com</a></p>
            </div>
          </div>
        </Section>

        <Section id="resources" title="Resources">
          <div className="space-y-5">
            <div>
              <h3 className="font-heading text-lg font-semibold text-slate-900">Key Tools</h3>
              <p className="mt-1 text-sm text-slate-700">
                Quick links for implementation and reference.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {tools.map((t) => (
                <a
                  key={t.title}
                  href={t.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-slate-900 group-hover:text-accent">{t.title}</div>
                    <span className="text-xs text-slate-500">External</span>
                  </div>
                  <div className="mt-2 text-sm text-slate-700">{t.desc}</div>
                </a>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="font-medium text-slate-900">PDF lecture notes included</div>
              <p className="mt-1 text-sm text-slate-700">
                This repo already contains your uploaded PDFs under <span className="font-mono">public/lectures/</span> so links work out of the box.
              </p>
            </div>
          </div>
        </Section>

        <footer className="border-t border-slate-200 pt-6 text-sm text-slate-600">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} NLP Course Portal</span>
            <span className="text-xs">Minimal, fast, and content-driven.</span>
          </div>
        </footer>
      </main>
    </div>
  )
}
