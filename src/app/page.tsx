export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=2400&q=80')",
      }}
    >
      {/* Overlay så man kan se teksten */}
      <div className="min-h-screen bg-black/65">
        <main className="mx-auto max-w-5xl px-6 py-20 text-white">
          <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <h1 className="text-4xl font-semibold leading-tight">
              <span>En skade der ikke vil hele eller gå væk?</span>
              <br />
              <span>Kom ind og få en gratis konsultation!</span>
            </h1>

            <div className="mt-6 text-lg text-white/90 space-y-4">
              <p>Vi har speciale inde for føglende områder</p>

              {/* liste */}
              <ul className="list-disc space-y-2 pl-6">
                <li>Knæskader: ACL, menisk overbelastning og styrkefunktion</li>
                <li>Skulderproblemer: rotator cuff skader, impingement og stabilitet</li>
                <li>Ryg: styrkebaseret rehabilitering og tilbagevende smerter</li>
              </ul>

              <p>
                Vores signatur tilgang er BFR-rehabilitering (Blood Flow Restriction Training)
                som er en banebrydende metode til at fremskynde helingsprocessen og forbedre
                muskelstyrken med minimal belastning på kroppen. Vil du gøre noget ved det,
                så tag fat i os.

              </p>

              <p>
                Kontakt via mail <br />
                <a
                  href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                  className="underline font-medium"
                >
                  super@fysioterapeut.dk
                </a>
              </p>

              <p>
                eller smid en besked på tlf <br />
                <a
                  href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                  className="underline font-medium"
                >
                  +45 xx xx xx xx
                </a>
              </p>

              <p className="font-semibold">
                Husk hjælpen er sku ikke gratis DU!!!
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
