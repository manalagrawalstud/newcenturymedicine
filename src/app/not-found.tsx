import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-page flex min-h-[40vh] flex-col items-center justify-center text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-2 text-3xl font-bold text-herb-900">Page not found</h1>
        <p className="mt-3 max-w-md text-herb-700">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-7 flex gap-3">
          <Link href="/" className="btn-primary">Back home</Link>
          <Link href="/products" className="btn-outline">Browse products</Link>
        </div>
      </div>
    </section>
  );
}
