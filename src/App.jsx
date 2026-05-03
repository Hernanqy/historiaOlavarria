import React from "react";

const periods = [
  { label: "Prehistoria", detail: "Paisaje, fauna, primeros rastros", icon: "⛰️" },
  { label: "Pueblos originarios", detail: "Memoria territorial y voces silenciadas", icon: "👥" },
  { label: "Fundación y frontera", detail: "La ciudad como cruce de historias", icon: "📍" },
  { label: "Trabajo e industria", detail: "Canteras, ferrocarril, cemento, oficios", icon: "🏭" },
  { label: "Barrios y comunidad", detail: "Clubes, escuelas, sociedades, migraciones", icon: "🤝" },
  { label: "Olavarría actual", detail: "Presente vivo y futuro compartido", icon: "🕰️" },
];

const stories = [
  "La voz de las trabajadoras y los trabajadores",
  "Memorias barriales y familiares",
  "Fotografías recuperadas",
  "Relatos de pueblos originarios",
  "Historias de inmigrantes y oficios",
  "Archivos escolares, clubes y sociedades"
];

const schoolModules = [
  {
    title: "Módulo 1",
    subtitle: "Antes de la ciudad",
    text: "Paisaje, megafauna, primeros rastros humanos y territorio prehistórico.",
  },
  {
    title: "Módulo 2",
    subtitle: "Pueblos originarios",
    text: "Saberes, territorialidad, memorias y presencias muchas veces invisibilizadas.",
  },
  {
    title: "Módulo 3",
    subtitle: "Fundación y frontera",
    text: "El fuerte, los primeros pobladores y la conformación inicial de Olavarría.",
  },
  {
    title: "Módulo 4",
    subtitle: "Trabajo e industria",
    text: "Canteras, ferrocarril, fábricas, oficios y cultura del trabajo.",
  },
];



function Button({ children, variant = "solid" }) {
  const base = "rounded-full px-7 py-3 text-base font-semibold transition shadow-sm";
  const styles = variant === "outline"
    ? "border border-[#9a876f] bg-transparent text-[#2c251d] hover:bg-white/40"
    : "bg-[#8c4b31] text-white hover:bg-[#713b28]";
  return <button className={`${base} ${styles}`}>{children}</button>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4efe5] text-[#2c251d]">
      <header className="sticky top-0 z-30 border-b border-[#d8cbb8] bg-[#f4efe5]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8c4b31] text-xl text-white shadow-sm">
              📖
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">Historia Viva de Olavarría</p>
              <p className="text-xs uppercase tracking-[0.25em] text-[#7a6a58]">memoria · comunidad · territorio</p>
            </div>
          </div>
          <nav className="hidden gap-7 text-sm font-medium text-[#5d5146] md:flex">
  <a href="#inicio">Inicio</a>
  <a href="#linea-tiempo">Línea de tiempo</a>
  <a href="#historias">Historias no contadas</a>
  <a href="#escuelas">Escuelas</a>
  <a href="#archivo">Archivo</a>
  <a href="#participa">Participá</a>
</nav>
          <button className="rounded-full bg-[#2f5f5b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244b48]">Sumar relato</button>
        </div>
      </header>

      <main>
       <section id="inicio" className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#8c4b31 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-[#cdbb9d] bg-white/45 px-4 py-2 text-sm text-[#6f5b45]">
                Desde la prehistoria hasta el presente
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-tight md:text-7xl">
                Una ciudad contada por su gente.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5d5146]">
                Un recorrido visual, humano y participativo por la historia de Olavarría: sus paisajes antiguos, sus pueblos, sus barrios, sus trabajos, sus luchas y las memorias que todavía no entraron en los libros.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button>Explorar línea de tiempo</Button>
                <Button variant="outline">Ver historias no contadas</Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-[2rem] border border-[#d5c7af] bg-[#ded1bd] p-5 shadow-2xl">
                <div className="h-full rounded-[1.5rem] bg-[linear-gradient(160deg,#72523d,#d7bd8b_42%,#2f5f5b)] p-5 text-white">
                  <div className="flex h-full flex-col justify-between rounded-[1.2rem] border border-white/25 bg-black/10 p-5 backdrop-blur-[1px]">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-white/80">Archivo comunitario</p>
                      <h2 className="mt-4 text-4xl font-bold leading-tight">Fotos, voces y mapas para volver a mirar la ciudad.</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl bg-white/18 p-4">Mapa de memorias</div>
                      <div className="rounded-2xl bg-white/18 p-4">Relatos orales</div>
                      <div className="rounded-2xl bg-white/18 p-4">Álbum familiar</div>
                      <div className="rounded-2xl bg-white/18 p-4">Lugares olvidados</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

       <section id="linea-tiempo" className="mx-auto max-w-7xl px-6 py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#8c4b31]">recorrido principal</p>
              <h2 className="mt-3 text-4xl font-extrabold">Línea de tiempo expandida</h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#d8cbb8] bg-white/45 px-4 py-3 text-sm text-[#6f5b45]">
              🔎 Buscar por barrio, año, persona o tema
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {periods.map((item) => (
              <div key={item.label} className="rounded-3xl border border-[#dacbb5] bg-white/55 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e3d1b7] text-2xl">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold">{item.label}</h3>
                <p className="mt-2 leading-6 text-[#66594c]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="historias" className="bg-[#2f5f5b] px-6 py-16 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/65">enfoque editorial</p>
              <h2 className="mt-3 text-4xl font-extrabold">La historia no contada</h2>
              <p className="mt-5 leading-8 text-white/78">
                La página invita a reconstruir la memoria colectiva desde abajo: testimonios, imágenes, objetos, cartas, oficios, clubes, escuelas, barrios y familias.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {stories.map((story) => (
                <div key={story} className="rounded-3xl border border-white/15 bg-white/10 p-5">
                  <div className="mb-4 text-2xl text-[#f0cf8c]">🎙️</div>
                  <p className="font-semibold">{story}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


<section id="escuelas" className="mx-auto max-w-7xl px-6 py-16">
  <div className="rounded-[2rem] bg-[#e1d2bc] p-8 md:p-12">
    <div className="mb-10 grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-[#8c4b31]">
          escuelas
        </p>
        <h2 className="mt-3 text-4xl font-extrabold">
          Un recorrido anual para trabajar la historia de Olavarría en el aula.
        </h2>
        <p className="mt-4 max-w-2xl leading-8 text-[#5d5146]">
          Un espacio pensado para docentes y estudiantes, organizado en módulos
          temáticos. Cada módulo incluirá una parte teórica, una propuesta
          práctica y un juego asociado para aprender desde la experiencia.
        </p>
      </div>

      <div className="rounded-3xl bg-[#f4efe5] p-5 shadow-sm">
        <div className="mb-3 h-3 w-24 rounded-full bg-[#8c4b31]/30" />
        <div className="mb-3 h-3 w-full rounded-full bg-[#8c4b31]/15" />
        <div className="mb-3 h-3 w-5/6 rounded-full bg-[#8c4b31]/15" />
        <div className="mt-6 rounded-2xl bg-[#2f5f5b] p-4 text-center font-semibold text-white">
          Ingresar al espacio de escuelas
        </div>
      </div>
    </div>

    <div className="grid gap-4 md:grid-cols-2">
      {schoolModules.map((module) => (
        <div
          key={module.title}
          className="rounded-3xl border border-[#dacbb5] bg-[#f4efe5] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-[#8c4b31]">
            {module.title}
          </p>
          <h3 className="mt-3 text-2xl font-bold">{module.subtitle}</h3>
          <p className="mt-3 leading-7 text-[#66594c]">{module.text}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#e1d2bc] px-4 py-3 text-sm font-semibold text-[#2c251d]">
              Teoría
            </div>
            <div className="rounded-2xl bg-[#e1d2bc] px-4 py-3 text-sm font-semibold text-[#2c251d]">
              Práctica
            </div>
            <div className="rounded-2xl bg-[#2f5f5b] px-4 py-3 text-sm font-semibold text-white">
              Juego
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>



     <section id="participa" className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-[2rem] bg-[#e1d2bc] p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#8c4b31]">participación</p>
                <h2 className="mt-3 text-4xl font-extrabold">Cada vecino puede ser archivo.</h2>
                <p className="mt-4 max-w-2xl leading-8 text-[#5d5146]">
                  Un formulario simple permitiría subir recuerdos, fotografías, audios o datos de lugares para sumar al mapa histórico comunitario.
                </p>
              </div>
              <div className="rounded-3xl bg-[#f4efe5] p-5 shadow-sm">
                <div className="mb-3 h-3 w-24 rounded-full bg-[#8c4b31]/30" />
                <div className="mb-3 h-3 w-full rounded-full bg-[#8c4b31]/15" />
                <div className="mb-3 h-3 w-5/6 rounded-full bg-[#8c4b31]/15" />
                <div className="mt-6 rounded-2xl bg-[#2f5f5b] p-4 text-center font-semibold text-white">Compartir mi historia</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

