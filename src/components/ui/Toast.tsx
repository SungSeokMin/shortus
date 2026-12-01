export function Toast({ message }: { message: string | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center"
    >
      {message && (
        <div className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white shadow-float">
          {message}
        </div>
      )}
    </div>
  )
}
