import Link from "next/link";
import { events } from "./data/events";

const featuredEvents = events.slice(0, 3);

export default function Home() {
  return (
    <div className="bg-body-tertiary">
      <div
        id="carouselExampleCaptions"
        className="carousel slide carousel-hero"
        style={{ marginTop: 58 }}
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to={0}
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          />
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to={1}
            aria-label="Slide 2"
          />
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to={2}
            aria-label="Slide 3"
          />
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="/img/carrousel/carousel-conference-talk-audience.webp"
              className="d-block w-100 carousel-hero-image"
              alt="Ponencia ante una audiencia"
            />
            <div className="carousel-caption d-none d-md-block text-start">
              <h2>Experiencias para eventos profesionales</h2>
              <p>
                Espacios, ponencias y produccion para encuentros que necesitan
                presencia y claridad.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/img/carrousel/carousel-corporate-conference-audience.webp"
              className="d-block w-100 carousel-hero-image"
              alt="Asistentes en una conferencia corporativa"
            />
            <div className="carousel-caption d-none d-md-block text-start">
              <h2>Congresos y summits de marca</h2>
              <p>
                Un mockup pensado para presentar eventos corporativos con una
                imagen sobria.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/img/carrousel/carousel-event-stage-auditorium.webp"
              className="d-block w-100 carousel-hero-image"
              alt="Auditorio listo para un evento"
            />
            <div className="carousel-caption d-none d-md-block text-start">
              <h2>Escenarios preparados para gran formato</h2>
              <p>
                Ideal para mostrar lanzamientos, auditorios y producciones con
                puesta en escena.
              </p>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="py-5">
        <section className="container">
          <div className="mb-4">
            <h2 className="fw-bold">Eventos destacados</h2>
            <p className="text-secondary mb-0">
              Una seleccion visual para el mockup de la plataforma.
            </p>
          </div>

          <div className="row g-4">
            {featuredEvents.map((event) => (
              <div className="col-12 col-md-6 col-lg-4" key={event.title}>
                <article className="card h-100 shadow-sm border-0">
                  <img
                    src={event.image}
                    className="card-img-top"
                    alt={event.title}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{event.title}</h5>
                    <p className="text-uppercase small text-secondary mb-2">
                      {event.date}
                    </p>
                    <p className="card-text text-secondary">
                      {event.description}
                    </p>
                    <Link
                      href={`/eventos/${event.slug}`}
                      className="btn btn-dark mt-auto"
                    >
                      Ver detalles
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link href="/eventos" className="btn btn-outline-dark">
              Ver todos los eventos
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
