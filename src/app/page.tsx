export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400">
        Design in Figma → we&apos;ll implement it here. Deploy to Vercel from GitHub.
      </p>
      <section className="mt-12 grid gap-8 sm:grid-cols-2 max-w-2xl text-center">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold mb-2">Hero</h2>
          <p className="text-sm text-gray-500">Your intro + CTA</p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold mb-2">Projects</h2>
          <p className="text-sm text-gray-500">Work & links</p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold mb-2">About</h2>
          <p className="text-sm text-gray-500">Bio & skills</p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold mb-2">Contact</h2>
          <p className="text-sm text-gray-500">Email / social</p>
        </div>
      </section>
    </main>
  );
}
