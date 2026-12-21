// SPDX-License-Identifier: MIT
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Orbe } from "../../components";
import { ease, progress } from "../../lib/motion";
import {
  Burbuja,
  C,
  CabeceraChat,
  Caja,
  camara,
  contorno,
  Cursor,
  entra,
  Escribiendo,
  FIJO,
  type Mensaje,
  mono,
  PaginaGenerica,
  sans,
  Telefono,
  useSalida,
  vidrio,
} from "./comun";
import { cuando, ESCENAS } from "./tiempos";

// ---------- 1 · Gancho ----------
// Sitio sin agente: el cliente tiene dudas, busca en la página y no hay a quién preguntarle.
const Duda: React.FC<{ texto: string; en: number; x: number; y: number; giro: number }> = ({ texto, en, x, y, giro }) => {
  const frame = useCurrentFrame();
  if (frame < en) return null;
  return (
    <Caja
      x={x}
      y={y}
      w={420}
      style={{
        ...vidrio(0),
        padding: "22px 30px",
        textAlign: "center",
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 58,
        color: "#fff",
        transform: `rotate(${giro}deg) translateY(${Math.sin((frame - en) / 14) * 6}px)`,
        ...entra(frame, en, 40, 10),
      }}
    >
      {texto}
    </Caja>
  );
};

export const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const out = useSalida(1);
  const cliente = cuando(1, "cliente");
  const acerca = progress(frame, cliente, 30, camara);
  const reloj = progress(frame, cliente, 8, ease.in);
  const precios = cuando(1, "precios");
  const servicios = cuando(1, "servicios");
  const quien = cuando(1, "quién");
  const busca = progress(frame, cuando(1, "dudas"), quien - cuando(1, "dudas"), ease.inOut);
  const vacio = progress(frame, quien - 4, 10);
  const apaga = progress(frame, cuando(1, "preguntarle"), 24);
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1 + 0.12 * out})` }}>
      <Caja x={90} y={285} w={900} style={{ textAlign: "center", opacity: 1 - reloj, transform: `translateY(${-30 * reloj}px)` }}>
        <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 190, letterSpacing: "-0.05em", lineHeight: 1, color: "#fff" }}>11:00</div>
        <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 56, color: C.accent, marginTop: 6 }}>de la noche</div>
      </Caja>
      <Telefono
        style={{
          left: 230,
          top: 280,
          transform: `translateY(${(1 - acerca) * 190}px) scale(${0.64 + 0.36 * acerca})`,
        }}
      >
        {/* La página se acerca mientras el cliente busca la respuesta. */}
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.06 * busca})`, transformOrigin: "50% 30%" }}>
          <PaginaGenerica luz={1 - 0.6 * apaga} />
        </div>
        <Cursor desde={[330, 420]} hasta={[200, 640]} sale={cuando(1, "dudas")} clic={servicios + 4} />
        {/* Donde iría el chat no hay nada. */}
        <div
          style={{
            position: "absolute",
            right: 28,
            bottom: 28,
            width: 132,
            height: 132,
            borderRadius: "50%",
            border: "5px dashed rgba(18,50,79,0.6)",
            display: "grid",
            placeItems: "center",
            fontFamily: sans,
            fontWeight: 800,
            fontSize: 70,
            color: "rgba(18,50,79,0.7)",
            opacity: vacio,
            transform: `scale(${0.7 + 0.3 * vacio})`,
          }}
        >
          ?
        </div>
        <div
          style={{
            position: "absolute",
            right: 180,
            bottom: 70,
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 44,
            color: "#12324F",
            opacity: vacio,
          }}
        >
          Sin chat
        </div>
      </Telefono>
      <Duda texto="¿Precios?" en={precios} x={60} y={90} giro={-4} />
      <Duda texto="¿Servicios?" en={servicios} x={600} y={135} giro={4} />
    </AbsoluteFill>
  );
};

// ---------- 2 · Contraste ----------
const Lado: React.FC<{ mensajes: Mensaje[]; luz: number; sube?: number }> = ({ mensajes, luz, sube = 0 }) => (
  <AbsoluteFill style={{ background: "#0D1C2E", filter: `brightness(${luz}) saturate(${luz})`, display: "flex", flexDirection: "column" }}>
    <div style={{ height: 30, background: "#133455" }} />
    <CabeceraChat size={58} />
    <div style={{ flex: 1, overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: "30px 22px", transform: `translateY(${-sube}px)` }}>
        {mensajes.map((m, i) => (
          <Burbuja key={i} m={m} size={60} />
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

export const Contraste: React.FC = () => {
  const frame = useCurrentFrame();
  const out = useSalida(2);
  // Sin agente: la página se apaga y se va. Con agente: pregunta y respuesta.
  const cierra = cuando(2, "otra");
  const cae = progress(frame, cierra, 16, ease.in);
  const con = cuando(2, "Con");
  const centra = progress(frame, con - 6, 28, camara);
  const apaga = progress(frame, cuando(2, "Cierra"), 20);
  const pregunta = cuando(2, "pregunta");
  const contesta = cuando(2, "contesta") - 6;
  const etiqueta = { ...contorno, fontFamily: sans, fontWeight: 700, fontSize: 60, textAlign: "center" } as const;
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1 + 0.3 * out})`, transformOrigin: "50% 40%" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - progress(frame, cierra + 10, 6, ease.in),
          transform: `translateY(${cae * 1100}px) rotate(${cae * -16}deg)`,
          transformOrigin: "30% 60%",
        }}
      >
        <Caja x={100} y={330} w={420} style={{ ...etiqueta, color: "#C3CED8", ...entra(frame, 4) }}>Sin agente</Caja>
        <div style={entra(frame, 4, 60, 12)}>
          <Telefono style={{ left: 0, top: 270, transform: "scale(0.66)" }}>
            <PaginaGenerica luz={1 - 0.7 * apaga} />
          </Telefono>
        </div>
      </div>
      <Caja x={560 - 230 * centra} y={330 - 55 * centra} w={420} style={{ ...etiqueta, color: C.accent, ...entra(frame, 9) }}>Con agente</Caja>
      <div style={entra(frame, 9, 60, 12)}>
        <Telefono
          style={{
            left: 460 - 230 * centra,
            top: 270 + 46 * centra,
            transform: `scale(${0.66 + 0.2 * centra})`,
            boxShadow: `0 50px 120px rgba(0,0,0,0.6), 0 0 ${130 * centra}px rgba(79,195,207,0.4)`,
          }}
        >
          <Lado
            luz={1}
            mensajes={[
              { de: "visitante", en: pregunta, partes: ["¿Qué servicios", "tienen y cuánto", "cuestan?"] },
              { de: "agente", en: contesta, partes: ["Con gusto, le", "comparto servicios", "y precios."] },
            ]}
          />
        </Telefono>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3 · Tres negocios ----------
const NEGOCIOS = [
  {
    nombre: "Consultorio dental",
    fondo: "#E6F5FA",
    tinta: "#0F4A63",
    tono: "#2F93B3",
    icono: "M12 5.5C10 3.8 5 3.400 5 8.500c0 3 1.200 4.500 1.700 7.200.400 2.200.700 4.800 1.900 4.800 1.600 0 1.200-5.800 3.400-5.800s1.800 5.800 3.400 5.800c1.200 0 1.500-2.600 1.900-4.800.500-2.700 1.700-4.200 1.700-7.200 0-5.100-5-4.700-7-3z",
  },
  {
    nombre: "Cafetería",
    fondo: "#FBEFDD",
    tinta: "#5A3214",
    tono: "#C9772B",
    icono: "M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M8 3v3M12 3v3",
  },
  {
    nombre: "Gimnasio",
    fondo: "#E9E5FB",
    tinta: "#32206B",
    tono: "#7457D6",
    icono: "M3 9.500v5M6 7v10M6 12h12M18 7v10M21 9.500v5",
  },
] as const;

const PaginaNegocio: React.FC<{ i: number; en: number }> = ({ i, en }) => {
  const frame = useCurrentFrame();
  if (frame < en) return null;
  const n = NEGOCIOS[i];
  // Contorno primero en 6 cuadros y relleno después, como en la referencia 2.
  const contorno = progress(frame, en, 6);
  const relleno = progress(frame, en + 5, 8);
  return (
    <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - contorno) * 100}% 0 0)`, background: n.fondo }}>
      <Caja x={36} y={26} w={728} style={{ fontFamily: sans, fontWeight: 700, fontSize: 58, color: n.tinta }}>{n.nombre}</Caja>
      <Caja x={36} y={126} w={440} h={240} style={{ borderRadius: 28, border: `4px solid ${n.tono}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: n.tono, opacity: relleno }} />
        <svg
          viewBox="0 0 24 24"
          width={190}
          height={190}
          fill="none"
          stroke={relleno > 0.5 ? "#fff" : n.tinta}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: "absolute", left: 121, top: 21 }}
        >
          <path d={n.icono} />
        </svg>
      </Caja>
      {[0, 1, 2].map((k) => (
        <Caja key={k} x={504} y={126 + k * 84} w={260} h={72} style={{ borderRadius: 20, border: `4px solid ${n.tono}`, background: `rgba(255,255,255,${relleno})`, padding: "22px 22px" }}>
          <div style={{ width: [170, 130, 190][k], height: 20, borderRadius: 10, background: n.tinta, opacity: 0.55 * relleno }} />
        </Caja>
      ))}
    </AbsoluteFill>
  );
};

export const Negocios: React.FC = () => {
  const frame = useCurrentFrame();
  const { largo } = ESCENAS[2];
  const cambios = [cuando(3, "consultorio") - 8, cuando(3, "cafetería") - 8, cuando(3, "gimnasio") - 8];
  const sinDato = cuando(3, "Y") - 4;
  const turnos: { de: number; mensajes: Mensaje[] }[] = [
    {
      de: cambios[0],
      mensajes: [
        { de: "visitante", en: cambios[0] + 10, partes: ["¿Precio de una limpieza?"] },
        { de: "agente", en: cuando(3, "da"), partes: ["La limpieza dental", "cuesta 800 pesos."] },
      ],
    },
    {
      de: cambios[1],
      mensajes: [
        { de: "visitante", en: cambios[1] + 10, partes: ["¿A qué hora abren?"] },
        { de: "agente", en: cuando(3, "dice"), partes: ["Abrimos a las 7:00", "de la mañana."] },
      ],
    },
    {
      de: cambios[2],
      mensajes: [
        { de: "visitante", en: cambios[2] + 10, partes: ["¿Precio de inscripción?"] },
        { de: "agente", en: cuando(3, "explica"), partes: ["La inscripción", "cuesta 300 pesos."] },
      ],
    },
    {
      de: sinDato,
      mensajes: [
        { de: "visitante", en: sinDato + 6, partes: ["¿Tienen alberca?"] },
        { de: "agente", en: cuando(3, "lo") - 2, partes: ["No tengo ese dato. Le paso", "el WhatsApp: 555 000 0000"], paso: 14 },
      ],
    },
  ];
  const turno = turnos.findLast((t) => frame >= t.de);
  // Todo se encoge hacia el orbe de la escena siguiente.
  const enc = progress(frame, largo - 6, 13, ease.in);
  return (
    <AbsoluteFill
      style={{
        opacity: 1 - progress(frame, largo + 2, 5, ease.in),
        transform: `scale(${1 - 0.8 * enc})`,
        transformOrigin: "540px 500px",
      }}
    >
      <Caja x={140} y={272} w={800} style={{ ...contorno, fontFamily: sans, fontWeight: 600, fontSize: 42, color: "#DCE7EF", textAlign: "center", ...entra(frame, cambios[0]) }}>
        Ejemplos ficticios
      </Caja>
      <Caja
        x={140}
        y={340}
        w={800}
        h={890}
        style={{
          borderRadius: 40,
          overflow: "hidden",
          border: "3px solid rgba(255,255,255,0.28)",
          background: "#0D1C2E",
          boxShadow: "0 50px 120px rgba(0,0,0,0.5)",
          ...entra(frame, 3, 60, 12),
        }}
      >
        <div style={{ height: 54, background: "#1B2B40", display: "flex", alignItems: "center", gap: 14, padding: "0 28px" }}>
          {["#FF6B6B", "#F5C04E", "#4ECB71"].map((c) => (
            <div key={c} style={{ width: 18, height: 18, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div style={{ position: "relative", height: 400, background: "#14263B", overflow: "hidden" }}>
          <Caja x={36} y={26} w={728} style={{ fontFamily: sans, fontWeight: 700, fontSize: 58, color: "#fff" }}>Tu negocio</Caja>
          {["Servicios", "Precios", "Horarios"].map((d, k) => (
            <Caja
              key={d}
              x={36}
              y={126 + k * 84}
              w={728}
              h={70}
              style={{
                ...vidrio(progress(frame, cuando(3, "información") + k * 5, 5)),
                borderRadius: 20,
                boxShadow: "none",
                display: "flex",
                alignItems: "center",
                padding: "0 26px",
                fontFamily: sans,
                fontWeight: 600,
                fontSize: 44,
                color: "#fff",
                ...entra(frame, 10 + k * 5),
              }}
            >
              {d}
            </Caja>
          ))}
          {NEGOCIOS.map((_, i) => (
            <PaginaNegocio key={i} i={i} en={cambios[i]} />
          ))}
        </div>
        <div style={{ height: 436, boxSizing: "border-box", display: "flex", flexDirection: "column", borderTop: `3px solid ${C.accent}` }}>
          <CabeceraChat size={42} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, padding: "24px 26px" }}>
            {turno ? (
              <>
                {turno.mensajes.map((m, i) => (
                  <Burbuja key={`${turno.de}-${i}`} m={m} size={48} />
                ))}
                <Escribiendo size={48} de={turno.mensajes[0].en + 8} a={turno.mensajes[1].en} />
              </>
            ) : (
              <Escribiendo size={48} de={cuando(3, "negocio")} a={cambios[0]} />
            )}
          </div>
        </div>
      </Caja>
    </AbsoluteFill>
  );
};

// ---------- 4 · Revelado ----------
export const Revelado: React.FC = () => {
  const frame = useCurrentFrame();
  const out = useSalida(4);
  const p = progress(frame, 5, 14);
  const abre = progress(frame, cuando(4, "crea-agente-web") - 4, 22, ease.inOut);
  const opciones = [
    { en: cuando(4, "Si"), foco: cuando(4, "agrega"), t: "Ya tengo sitio", s: "Le agrega el chat" },
    { en: cuando(4, "Si", 2), foco: cuando(4, "construye"), t: "Aún no tengo", s: "Construye uno sencillo" },
  ];
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${-160 * out}px)` }}>
      <Caja x={330} y={290} w={420} style={{ opacity: p, transform: `scale(${0.82 + 0.18 * p})` }}>
        <Orbe size={280} rings={progress(frame, 16, 14)} />
      </Caja>
      <Caja
        x={90}
        y={745}
        w={900}
        style={{
          textAlign: "center",
          fontFamily: mono,
          fontWeight: 800,
          fontSize: 98,
          letterSpacing: "-0.035em",
          color: "#fff",
          whiteSpace: "nowrap",
          clipPath: `inset(-10% ${(1 - abre) * 100}% -10% 0)`,
        }}
      >
        crea-agente-web
      </Caja>
      <Caja x={90} y={885} w={900} style={{ ...contorno, textAlign: "center", fontFamily: sans, fontSize: 54, color: "#C6D6E2", ...entra(frame, cuando(4, "skill")) }}>
        Skill para <b style={{ color: "#fff" }}>Claude Code</b>
      </Caja>
      {opciones.map((o, i) => (
        <Caja
          key={o.t}
          x={140 + i * 412}
          y={1000}
          w={388}
          h={222}
          style={{ ...vidrio(progress(frame, o.foco, 4)), padding: "30px 28px", fontFamily: sans, ...entra(frame, o.en) }}
        >
          <div style={{ fontWeight: 700, fontSize: 46, color: "#fff", whiteSpace: "nowrap" }}>{o.t}</div>
          <div style={{ fontSize: 42, lineHeight: 1.25, color: C.accent, marginTop: 10 }}>{o.s}</div>
        </Caja>
      ))}
    </AbsoluteFill>
  );
};
