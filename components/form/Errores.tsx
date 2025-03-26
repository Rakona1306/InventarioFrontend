export default function Errores ({ errores }: { errores?: string[] }) {
  return (
    <div className="flex flex-col gap-1">
      {
        errores && errores.map((error, index) => {
          return (
            <span className="text-red-500" key={index}>* {error}</span>
          )
        })
      }
    </div>
  )
}