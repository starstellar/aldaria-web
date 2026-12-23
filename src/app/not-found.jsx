import Boton from "@/components/Boton";

export const metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NoEncontrada() {
  return (
    <section className="contenedor py-28 text-center">
      <p className="sobre text-[#5B6F63]">Error 404</p>
      <h1 className="mt-4 text-4xl font-semibold">No encontramos esa página</h1>
      <p className="mx-auto mt-4 max-w-md">Puede que el enlace haya cambiado. Vuelve al inicio o escríbenos.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Boton href="/">Ir al inicio</Boton>
        <Boton href="/solicitar-demostracion" variante="contorno">Solicitar una demostración</Boton>
      </div>
    </section>
  );
}
