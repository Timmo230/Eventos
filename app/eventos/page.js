import Link from "next/link";
import { events } from "../data/events";

export default function EventosPage() {
  return (
    <section className="container py-5" style={{ marginTop: 58 }}>
      <div className="mb-4">
        <h1 className="fw-bold">Todos los eventos</h1>
        <p className="text-secondary mb-0">
          Listado breve con imagen, titulo y fecha para el mockup.
        </p>
      </div>

      <div className="row g-4">
        {events.map((event) => (
          <div className="col-12 col-sm-6 col-lg-4" key={event.title}>
            <article className="card h-100 shadow-sm border-0">
              <img
                src={event.image}
                className="card-img-top"
                alt={event.title}
              />
              <div className="card-body">
                <p className="text-uppercase small text-secondary mb-2">
                  {event.date}
                </p>
                <h5 className="card-title">{event.title}</h5>
                <Link href={`/eventos/${event.slug}`} className="btn btn-outline-dark btn-sm">
                  Abrir detalle
                </Link>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
