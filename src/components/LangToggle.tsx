'use client';

import { useRef } from 'react';
import { abstract } from '@/content/en';

// React 18 predates the HTML dialog commands. Retain the click fallback for older browsers.
const openAbstract = { commandfor: 'english-abstract', command: 'show-modal' };

export function LangToggle() {
  const ref = useRef<HTMLDialogElement>(null);
  return <>
    <button
      type="button" className="english" aria-haspopup="dialog" {...openAbstract}
      onClick={event => {
        if (!('commandForElement' in event.currentTarget)) ref.current?.showModal();
      }}
    >
      <span lang="en">EN</span> 요약
    </button>
    <dialog id={openAbstract.commandfor} className="abstract" ref={ref} lang="en" aria-labelledby="abstract-title">
      <div className="kicker">{abstract.status}</div>
      <h2 id="abstract-title">{abstract.title}</h2>
      <p>{abstract.body}</p>
      <form method="dialog"><button>Close</button></form>
    </dialog>
  </>;
}
