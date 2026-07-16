export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-6">
          <div className="absolute inset-0 border-2 border-dark-700 rounded-full" />
          <div className="absolute inset-0 border-2 border-gold-500 rounded-full border-t-transparent animate-spin" />
        </div>
        <p className="text-dark-400 text-sm animate-pulse">Загрузка...</p>
      </div>
    </div>
  )
}
