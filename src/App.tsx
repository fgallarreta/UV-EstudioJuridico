const services = [
  {
    number: "01",
    slug: "laboral",
    title: "Laboral",
    description:
      "Defendemos tus derechos en cada etapa de la relación laboral, con respuestas claras y acompañamiento cercano.",
    items: ["Despidos", "Accidentes", "Liquidaciones"],
    detail:
      "Intervenimos tanto en la prevención como en la resolución de conflictos laborales, acompañando a trabajadores y empleadores con una estrategia clara.",
    solutions: ["Despidos y desvinculaciones", "Accidentes y enfermedades laborales", "Liquidaciones e indemnizaciones", "Intercambio telegráfico", "Conciliaciones laborales", "Asesoramiento preventivo"],
    documents: ["Recibos de sueldo y constancias de registración", "Telegramas, cartas documento y comunicaciones", "Contrato o datos del vínculo laboral", "Certificados médicos o constancias del accidente, si corresponde"],
    process: [
      { title: "Ordenamos el vínculo", description: "Revisamos tareas, fechas, comunicaciones y la documentación laboral disponible." },
      { title: "Evaluamos opciones", description: "Analizamos el conflicto y los caminos posibles según tu situación." },
      { title: "Definimos los pasos", description: "Acordamos cómo avanzar y qué documentación o gestiones pueden hacer falta." },
    ],
  },
  {
    number: "02",
    slug: "civil",
    title: "Civil",
    description:
      "Asesoramiento para proteger tu patrimonio, ordenar acuerdos y resolver conflictos de forma estratégica.",
    items: ["Patrimonial", "Contratos", "Propiedad"],
    detail:
      "Abordamos conflictos entre particulares y protegemos tus intereses patrimoniales mediante soluciones jurídicas sólidas y sostenibles.",
    solutions: ["Redacción y revisión de contratos", "Conflictos patrimoniales", "Propiedad y posesión", "Cobro de deudas", "Incumplimientos contractuales", "Mediaciones y acuerdos"],
    documents: ["Contratos, presupuestos o acuerdos relacionados", "Comprobantes de pagos, deudas o gastos", "Mensajes y comunicaciones entre las partes", "Escrituras u otra documentación del bien, si corresponde"],
    process: [
      { title: "Entendemos el conflicto", description: "Identificamos a las partes, los acuerdos y qué resultado estás buscando." },
      { title: "Revisamos antecedentes", description: "Analizamos contratos, comunicaciones y documentación patrimonial pertinente." },
      { title: "Buscamos una salida", description: "Evaluamos alternativas de negociación, mediación o las acciones que correspondan." },
    ],
  },
  {
    number: "03",
    slug: "danos-y-perjuicios",
    title: "Daños y perjuicios",
    description:
      "Evaluamos tu caso y trabajamos para obtener una reparación justa por los daños que sufriste.",
    items: ["Accidentes de tránsito", "Accidentes personales", "Daños ilícitos"],
    detail:
      "Analizamos el alcance del daño, reunimos la documentación necesaria y reclamamos la reparación integral que corresponde.",
    solutions: ["Accidentes de tránsito", "Lesiones y accidentes personales", "Daño material y moral", "Reclamos ante aseguradoras", "Responsabilidad civil", "Negociaciones y juicios"],
    documents: ["Fotos, videos y datos de testigos, si los hay", "Constancias médicas y estudios relacionados", "Denuncia, datos del otro involucrado y de la aseguradora", "Comprobantes de gastos, reparaciones o daños"],
    process: [
      { title: "Registramos lo ocurrido", description: "Armamos una cronología del hecho y reunimos la información disponible." },
      { title: "Documentamos los daños", description: "Revisamos constancias médicas, materiales y gastos vinculados al caso." },
      { title: "Evaluamos el reclamo", description: "Conversamos sobre alternativas y próximos pasos según los antecedentes." },
    ],
  },
  {
    number: "04",
    slug: "sucesiones-y-divorcios",
    title: "Sucesiones y divorcios",
    description:
      "Te acompañamos con sensibilidad y precisión jurídica en decisiones familiares importantes.",
    items: ["Sucesiones", "Divorcios", "Acuerdos familiares"],
    detail:
      "Brindamos contención y claridad jurídica para transitar procesos familiares y sucesorios de la manera más ordenada posible.",
    solutions: ["Sucesiones testamentarias", "Sucesiones intestadas", "Divorcio de común acuerdo", "Divorcio unilateral", "Convenios reguladores", "División de bienes"],
    documents: ["DNI y datos de las personas involucradas", "Partidas o certificados familiares que tengas disponibles", "Testamento o información sobre bienes, si corresponde", "Acuerdos previos y documentación sobre bienes o responsabilidades familiares"],
    process: [
      { title: "Escuchamos a la familia", description: "Conversamos sobre la situación, las personas involucradas y tus prioridades." },
      { title: "Revisamos la información", description: "Identificamos qué documentación existe y qué cuestiones necesitan ordenarse." },
      { title: "Acordamos cómo avanzar", description: "Evaluamos alternativas para llevar adelante el trámite con claridad y cuidado." },
    ],
  },
  {
    number: "05",
    slug: "comercial-empresarial",
    title: "Comercial · Empresarial",
    description:
      "Soluciones legales pensadas para dar respaldo y previsibilidad a tu actividad comercial.",
    items: ["Contratos", "Sociedades", "Asesoramiento integral"],
    detail:
      "Trabajamos junto a empresas y emprendimientos para anticipar riesgos, ordenar relaciones comerciales y acompañar su crecimiento.",
    solutions: ["Contratos comerciales", "Constitución de sociedades", "Conflictos societarios", "Asesoramiento corporativo", "Negociaciones comerciales", "Prevención de contingencias"],
    documents: ["Contratos, órdenes de compra y facturas relacionadas", "Estatuto, actas o documentación societaria disponible", "Comunicaciones y acuerdos con clientes, proveedores o socios", "Descripción de la actividad y del objetivo de la consulta"],
    process: [
      { title: "Conocemos la operación", description: "Entendemos la actividad, las partes involucradas y el objetivo comercial." },
      { title: "Detectamos necesidades", description: "Revisamos contratos y documentación para identificar temas a resolver o prevenir." },
      { title: "Proponemos alternativas", description: "Definimos próximos pasos que acompañen la operación y sus prioridades." },
    ],
  },
  {
    number: "06",
    slug: "otros-servicios",
    title: "Otros servicios",
    description:
      "No todos los conflictos tienen una etiqueta. Te escuchamos y te acompañamos en la búsqueda de una solución.",
    items: ["Análisis personalizado", "Estrategia legal", "Acompañamiento"],
    detail:
      "Si tu situación no encaja en una categoría tradicional, la estudiamos de manera integral para identificar el camino jurídico adecuado.",
    solutions: ["Evaluación inicial del caso", "Investigación jurídica", "Diseño de estrategia", "Mediación y negociación", "Derivación especializada", "Seguimiento personalizado"],
    documents: ["Una breve cronología de lo ocurrido", "Contratos, notificaciones o expedientes que tengas", "Mensajes y comunicaciones relacionados", "Comprobantes u otros antecedentes que ayuden a entender el caso"],
    process: [
      { title: "Nos contás qué pasó", description: "Empezamos por tu relato, tus dudas y lo que necesitás resolver." },
      { title: "Identificamos el tema", description: "Revisamos los antecedentes para entender qué aspectos jurídicos pueden estar involucrados." },
      { title: "Trazamos un camino", description: "Te explicamos alternativas y, si hace falta, cómo continuar con asesoramiento específico." },
    ],
  },
];

type Service = (typeof services)[number];

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M14 7l5 5-5 5" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 3.2A12.6 12.6 0 0 0 5.3 22.5L3.7 28.3l6-1.6A12.6 12.6 0 1 0 16 3.2Z" />
    <path d="M12 10.2c-.3-.7-.7-.7-1-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.4 1.4-1.4 3.4s1.5 4 1.7 4.3c.2.3 2.9 4.5 7.1 6.1 3.5 1.4 4.2 1.1 5 .9.8-.1 2.5-1 2.8-2 .3-.9.3-1.8.2-2-.1-.2-.4-.3-.9-.6l-3-1.4c-.4-.2-.8-.3-1.1.3-.3.5-1.1 1.4-1.4 1.7-.2.3-.5.3-1 .1a10.2 10.2 0 0 1-3.6-2.2 13.6 13.6 0 0 1-2.5-3.1c-.3-.5 0-.7.2-1l.7-.8c.2-.2.3-.5.5-.8.1-.3 0-.6-.1-.8L12 10.2Z" />
  </svg>
);

function ServiceDetail({ service }: { service: Service }) {
  return (
    <div className="app-shell detail-page">
      <header className="site-header detail-site-header">
        <div className="header-main">
          <a className="lawyer-id" href="./#inicio" aria-label="Volver al inicio">
            <span className="lawyer-id-person">
              <span>Urbano</span>
              <small>T:XIII F:79</small>
            </span>
            <span className="lawyer-id-person">
              <span>Vitolo</span>
              <small>T:XIII F:141</small>
            </span>
          </a>
          <a className="header-logo" href="./#inicio" aria-label="Urbano Vitolo Estudio Jurídico">
            <span className="header-logo-mark" aria-hidden="true">
              <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="" />
            </span>
            <span className="header-logo-wordmark" aria-hidden="true">
              <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="" />
            </span>
          </a>
          <a className="header-cta" href="./#servicios">
            Volver
            <Arrow />
          </a>
        </div>
      </header>

      <main>
        <section className="detail-hero">
          <a className="detail-back" href="./#servicios">
            <span>←</span> Todos los servicios
          </a>
          <div className="detail-hero-grid">
            <div>
              <p className="eyebrow">Área de práctica · {service.number}</p>
              <h1>{service.title}</h1>
            </div>
            <p>{service.detail}</p>
          </div>
          <div className="detail-outline-number" aria-hidden="true">
            {service.number}
          </div>
        </section>

        <section className="detail-content">
          <div className="detail-intro">
            <p className="section-label">Cómo podemos ayudarte</p>
            <h2>Alternativas para tu situación.</h2>
            <p>
              Estos son algunos de los temas que trabajamos dentro de esta área. Revisamos cada consulta según
              sus circunstancias y te explicamos las opciones disponibles.
            </p>
          </div>
          <div className="solution-list">
            {service.solutions.map((solution, index) => (
              <div className="solution-row" key={solution}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{solution}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-documents">
          <div className="detail-documents-intro">
            <p className="section-label">Para la primera consulta</p>
            <h2>¿Qué información puede ayudar?</h2>
            <p>
              Esta lista es orientativa. No hace falta que tengas todo para conversar: contanos qué pasó y te
              indicamos qué sería útil reunir para tu situación.
            </p>
          </div>
          <ul className="document-list">
            {service.documents.map((document) => (
              <li key={document}>{document}</li>
            ))}
          </ul>
        </section>

        <section className="detail-process">
          <p className="section-label">Cómo abordamos esta área</p>
          <div className="process-grid">
            {service.process.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="detail-cta">
          <p className="section-label">Primera consulta</p>
          <h2>Conversemos sobre tu caso.</h2>
          <p>Una orientación a tiempo puede hacer la diferencia.</p>
          <a
            className="button button-light"
            href={`https://wa.me/5492494382895?text=${encodeURIComponent(
              `Hola, encontré el estudio en la página web y quisiera hacer una consulta sobre ${service.title}.`,
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            Consultar por WhatsApp
            <Arrow />
          </a>
        </section>
      </main>

      <footer>
        <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="Urbano Vitolo Estudio Jurídico" />
        <div>
          <p>Urbano Vitolo · Estudio Jurídico</p>
          <small>Asesoramiento legal con compromiso y cercanía.</small>
        </div>
        <a className="footer-back" href="./#servicios">Ver todos los servicios</a>
      </footer>

      <a
        className="whatsapp-float"
        href={`https://wa.me/5492494382895?text=${encodeURIComponent(
          `Hola, encontré el estudio en la página web y quisiera hacer una consulta sobre ${service.title}.`,
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Consultar por WhatsApp"
      >
        <span className="whatsapp-label">
          <strong>¿Necesitás ayuda?</strong>
          Escribinos
        </span>
        <span className="whatsapp-icon">
          <WhatsAppIcon />
        </span>
      </a>
    </div>
  );
}

function AboutView() {
  const whatsappHref = `https://wa.me/5492494382895?text=${encodeURIComponent(
    "Hola, encontré el estudio en la página web y quisiera hacer una consulta.",
  )}`;

  return (
    <div className="app-shell detail-page">
      <header className="site-header detail-site-header">
        <div className="header-main">
          <a className="lawyer-id" href="./#inicio" aria-label="Volver al inicio">
            <span className="lawyer-id-person">
              <span>Urbano</span>
              <small>T:XIII F:79</small>
            </span>
            <span className="lawyer-id-person">
              <span>Vitolo</span>
              <small>T:XIII F:141</small>
            </span>
          </a>
          <a className="header-logo" href="./#inicio" aria-label="Urbano Vitolo Estudio Jurídico">
            <span className="header-logo-mark" aria-hidden="true">
              <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="" />
            </span>
            <span className="header-logo-wordmark" aria-hidden="true">
              <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="" />
            </span>
          </a>
          <a className="header-cta" href="./#inicio">
            Inicio
            <Arrow />
          </a>
        </div>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="./#inicio">Página principal</a>
          <a href="./#servicios">Servicios</a>
          <a href="?vista=nosotros" aria-current="page">Nosotros</a>
          <a href="./#contacto">Mi primera consulta</a>
          <a href="./#preguntas">Preguntas frecuentes</a>
        </nav>
      </header>

      <main>
        <section className="detail-hero about-page-hero">
          <div className="about-logo-background" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="" />
          </div>
          <div className="about-hero-content">
            <div className="about-presentation">
              <div className="about-welcome-copy">
                <p>Saludos y bienvenidos al sitio web de nuestro estudio.</p>
                <p>
                  Somos los Dres. Tobias Urbano y Enzo Vitolo. Nos conocimos como compañeros en la Facultad de Derecho,
                  compartimos los mismos valores y una visión común; somos apasionados del Derecho.
                </p>
                <p>
                  El ejercicio de la profesión nos llevó a trabajar juntos. Nuestra dinámica de trabajo y la vocación
                  por resolver conflictos nos impulsaron a continuar compartiendo este camino profesional.
                </p>
                <p>
                  Comprendemos que, a través de la profesión, podemos transformar la vida y la realidad de las personas
                  frente a las injusticias y la invisibilización de sus derechos.
                </p>
                <p>
                  El Derecho rige la vida de las personas desde el nacimiento hasta el fallecimiento. Muchas veces, el
                  desconocimiento de la ley da lugar a aprovechamientos injustos; por eso, estamos para ayudarte y
                  acompañarte a sortear los obstáculos que se presenten.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-people" aria-label="Abogados del estudio">
          <article className="about-person">
            <div className="about-person-header">
              <img
                className="about-person-photo"
                src={`${import.meta.env.BASE_URL}fotoEnzo.jpeg`}
                alt="Enzo Vitolo"
              />
              <div>
                <p className="section-label">Abogado</p>
                <h2>Enzo Vitolo</h2>
                <p className="about-person-role">Colegio de Abogados de Azul · Tomo XII, Folio 141</p>
              </div>
            </div>
            <p>
              Ejerce libremente la profesión de abogado como matriculado en la Provincia de Buenos Aires por el
              Colegio de Abogados de Azul con el Tomo XII Folio 141.
            </p>
            <p>
              Es Diplomado en Gestión Jurídica Municipal por la Asesoría General de Gobierno de la Provincia de
              Buenos Aires y se desempeña como asesor legal de la Secretaría Legal y Técnica de la Municipalidad
              de Tandil desde el año 2023, colaborando y asesorando a diversas áreas del organismo público.
            </p>
            <p>
              Cuenta con formación pedagógica y desarrolla tareas vinculadas a la docencia en la Facultad de
              Ciencias Jurídicas de la Universidad Fasta de Tandil en las áreas de Derecho Romano, Derecho
              Ambiental y de los Recursos Naturales y Derecho Internacional Privado.
            </p>
            <p>
              En la misma casa de estudios produce actividades de extensión universitaria y de investigación
              jurídica de interés con producciones y publicaciones en diversas revistas de Derecho nacionales e
              internacionales.
            </p>
          </article>
          <article className="about-person">
            <div className="about-person-header">
              <img
                className="about-person-photo"
                src={`${import.meta.env.BASE_URL}fotoTobias.jpeg`}
                alt="Tobias Urbano"
              />
              <div>
                <p className="section-label">Abogado</p>
                <h2>Tobias Urbano</h2>
                <p className="about-person-role">Colegio de Abogados de Azul · Tomo XII, Folio 79</p>
              </div>
            </div>
            <p>
              Ejerce libremente la profesión de abogado como matriculado en la Provincia de Buenos Aires por el
              Colegio de Abogados de Azul con el Tomo XII Folio 79.
            </p>
            <p>
              Asimismo, se incorporó como asesor legal de la Secretaría Legal y Técnica de la Municipalidad de
              Tandil en el año 2024.
            </p>
            <p>
              Realizó diversas capacitaciones vinculadas al Derecho Laboral, con amplios conocimientos en
              relaciones laborales, accidentes de trabajo y ART.
            </p>
            <p>
              Añadió a su haber capacitaciones en legal-tech y nuevas tecnologías.
            </p>
          </article>
        </section>

        <section className="detail-cta">
          <p className="section-label">Primera consulta</p>
          <h2>Conversemos sobre tu caso.</h2>
          <p>Escribinos desde la página y contanos cómo podemos ayudarte.</p>
          <a className="button button-light" href={whatsappHref} target="_blank" rel="noreferrer">
            Consultar por WhatsApp
            <Arrow />
          </a>
        </section>
      </main>

      <footer>
        <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="Urbano Vitolo Estudio Jurídico" />
        <div>
          <p>Urbano Vitolo · Estudio Jurídico</p>
          <small>Asesoramiento legal con compromiso y cercanía.</small>
        </div>
        <a className="footer-back" href="./#inicio">Volver al inicio</a>
      </footer>

      <a className="whatsapp-float" href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp">
        <span className="whatsapp-label">
          <strong>¿Necesitás ayuda?</strong>
          Escribinos
        </span>
        <span className="whatsapp-icon">
          <WhatsAppIcon />
        </span>
      </a>
    </div>
  );
}

export default function App() {
  const query = new URLSearchParams(window.location.search);
  const selectedService = services.find((service) => service.slug === query.get("servicio"));

  if (selectedService) {
    return <ServiceDetail service={selectedService} />;
  }

  if (query.get("vista") === "nosotros") {
    return <AboutView />;
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-main">
          <a className="lawyer-id" href="#inicio" aria-label="Ir al inicio">
            <span className="lawyer-id-person">
              <span>Urbano</span>
              <small>T:XIII F:79</small>
            </span>
            <span className="lawyer-id-person">
              <span>Vitolo</span>
              <small>T:XIII F:141</small>
            </span>
          </a>
          <a className="header-logo" href="#inicio" aria-label="Urbano Vitolo Estudio Jurídico">
            <span className="header-logo-mark" aria-hidden="true">
              <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="" />
            </span>
            <span className="header-logo-wordmark" aria-hidden="true">
              <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="" />
            </span>
          </a>
          <a className="header-cta" href="#contacto">
            Consultar
            <Arrow />
          </a>
        </div>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#inicio">Página principal</a>
          <a href="#servicios">Servicio jurídico</a>
          <a href="?vista=nosotros">Nosotros</a>
          <a href="#contacto">Mi primera consulta</a>
          <a href="#preguntas">Preguntas frecuentes</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-glow" />
          <div className="hero-content">
            <p className="eyebrow">
              Estudio jurídico · Atención personalizada · Tandil · J. N. Fernández · Alrededores
            </p>
            <h1>
              Cercanía y Transparencia.
              <br />
              <span>La defensa que merecés.</span>
            </h1>
            <p className="hero-copy">
              Brindamos el asesoramiento personalizado necesario para tu tranquilidad.
            </p>
            <div className="hero-actions">
              <a
                className="button button-light"
                href={`https://wa.me/5492494382895?text=${encodeURIComponent(
                  "Hola, encontré el estudio en la página web y quisiera hacer una consulta.",
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                Consulta por WhatsApp
                <Arrow />
              </a>
            </div>
          </div>
          <div className="hero-mark" aria-hidden="true">
            UV
          </div>
          <div className="scroll-note">
            <span />
            Deslizá para conocer más
          </div>
        </section>

        <section className="services" id="servicios">
          <div className="services-heading">
            <p className="section-label">Áreas de práctica</p>
            <h2>Servicios jurídicos</h2>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-number">{service.number}</div>
                <div className="service-main">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <a
                  className="service-link"
                  href={`?servicio=${service.slug}`}
                  aria-label={`Consultar por ${service.title}`}
                >
                  Quiero saber más
                  <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contacto">
          <div>
            <h2>¿Cómo es la primera consulta?</h2>
            <ol className="contact-steps">
              <li>Te entrevistamos y escuchamos los hechos.</li>
              <li>Analizamos el derecho aplicable y tus opciones.</li>
              <li>Producimos un estudio legal exhaustivo y brindamos un diagnóstico.</li>
              <li>
                Te explicamos los pasos a seguir y elaboramos un presupuesto para que tomes una decisión fundada y
                consciente.
              </li>
              <li>Te acompañamos durante todo el curso del trámite o del proceso.</li>
            </ol>
          </div>
          <div className="contact-actions">
            <a
              className="button button-dark"
              href={`https://wa.me/5492494382895?text=${encodeURIComponent(
                "Hola, encontré el estudio en la página web y quisiera hacer una consulta.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Escribinos por WhatsApp
              <Arrow />
            </a>
            <a
              className="button button-mail"
              href={`mailto:contacto@urbanovitolo.invalid?subject=${encodeURIComponent(
                "Consulta desde el sitio web",
              )}&body=${encodeURIComponent(
                "Hola, encontré el estudio en la página web y quisiera hacer una consulta.",
              )}`}
            >
              Escribinos por email
              <Arrow />
            </a>
          </div>
        </section>

        <section className="faq" id="preguntas">
          <div>
            <p className="section-label">Información útil</p>
            <h2>Preguntas frecuentes</h2>
          </div>
          <div className="faq-list">
            <details>
              <summary>
                ¿Cómo es la primera consulta?
                <span>+</span>
              </summary>
              <p>Nos contás brevemente tu situación, revisamos la información inicial y te orientamos sobre los próximos pasos.</p>
            </details>
            <details>
              <summary>
                ¿Qué documentación necesito?
                <span>+</span>
              </summary>
              <p>Depende de cada caso. Si tenés contratos, recibos, cartas documento o fotografías, podés tenerlos a mano.</p>
            </details>
            <details>
              <summary>
                ¿Atienden de manera virtual?
                <span>+</span>
              </summary>
              <p>Sí. Coordinamos consultas presenciales o virtuales según tu ubicación y preferencia.</p>
            </details>
          </div>
        </section>
      </main>

      <footer>
        <img src={`${import.meta.env.BASE_URL}urbano-vitolo-logo-transparent.png`} alt="Urbano Vitolo Estudio Jurídico" />
        <div>
          <p>Urbano Vitolo · Estudio Jurídico</p>
          <small>Asesoramiento legal con compromiso y cercanía.</small>
        </div>
        <small>© {new Date().getFullYear()} · Todos los derechos reservados</small>
      </footer>

      <a
        className="whatsapp-float"
        href={`https://wa.me/5492494382895?text=${encodeURIComponent(
          "Hola, encontré el estudio en la página web y quisiera hacer una consulta.",
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Consultar por WhatsApp"
      >
        <span className="whatsapp-label">
          <strong>¿Necesitás ayuda?</strong>
          Escribinos
        </span>
        <span className="whatsapp-icon">
          <WhatsAppIcon />
        </span>
      </a>
    </div>
  );
}
