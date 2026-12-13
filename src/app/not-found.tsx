import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-36">
      <h1 className="page-title">Sayfa bulunamadı</h1>
      <p className="text-brand-muted">Aradığınız sayfa taşınmış veya adresi değişmiş olabilir.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="content-link">Ana sayfa</Link>
        <Link href="/etkinlikler" className="content-link">Etkinlikler</Link>
      </div>
    </main>
  );
}
