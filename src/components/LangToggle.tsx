'use client';

import { useRef } from 'react';
import { abstract } from '@/content/en';

export function LangToggle() {
  const ref = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className="english" onClick={() => ref.current?.showModal()} aria-haspopup="dialog">EN 요약</button>
    <dialog className="abstract" ref={ref} lang="en" aria-labelledby="abstract-title">
      <div className="kicker">{abstract.status}</div>
      <h2 id="abstract-title">{abstract.title}</h2>
      <p>{abstract.body}</p>
      <form method="dialog"><button>Close</button></form>
    </dialog>
  </>;
}
