'use server'

export default async function Footer() {
  return (
    <>
      <footer className="w-full py-6 h-auto flex gap-3 justify-center">
        <div>
          Diseñado por <a href="https://logosperu.com.pe/" className="text-rojo_section font-bold">Logos Perú .</a>
        </div>
        <div>
          © {new Date().getFullYear()} Todos los derechos reservados.
        </div>
      </footer>
    </>
  )
}