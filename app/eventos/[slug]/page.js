import Link from "next/link";
import { notFound } from "next/navigation";
import { events } from "../../data/events";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  return (
    <section className="container py-5" style={{ marginTop: 58 }}>
      <div className="row g-5 align-items-start">
        <div className="col-12 col-lg-7">
          <img
            src={event.image}
            alt={event.title}
            className="img-fluid rounded shadow-sm w-100"
          />
        </div>

        <div className="col-12 col-lg-5">
          <p className="text-uppercase small text-secondary mb-2">
            {event.date}
          </p>
          <h1 className="fw-bold mb-3">{event.title}</h1>
          <p className="text-secondary">{event.description}</p>

          <div className="card border-0 shadow-sm mt-4">
            <div className="card-body">
              <p className="mb-2">
                <strong>Lugar:</strong> {event.location}
              </p>
              <p className="mb-0">
                <strong>Horario:</strong> {event.schedule}
              </p>
            </div>
          </div>

          <div className="mt-4 d-flex gap-2">
            <Link href="/eventos" className="btn btn-dark">
              Volver a eventos
            </Link>
            <Link href="/salas" className="btn btn-outline-dark">
              Ver salas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
