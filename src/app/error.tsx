"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-36">
      <h1 className="page-title">Sayfa yüklenemedi</h1>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="content-link" onClick={reset}>Tekrar dene</button>
        <Link href="/" className="content-link">Ana sayfa</Link>
      </div>
    </main>
  );
}
