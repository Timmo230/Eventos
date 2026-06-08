import { events } from "../data/events";

export default function AgendaPage() {
  return (
    <section className="container py-5" style={{ marginTop: 58 }}>
      <div className="mb-4">
        <h1 className="fw-bold">Agenda de eventos</h1>
        <p className="text-secondary mb-0">
          Otra pagina de eventos con un resumen visual de cada cita.
        </p>
      </div>

      <div className="row row-cols-1 g-3">
        {events.map((event) => (
          <div className="col" key={`${event.title}-${event.date}`}>
            <article className="card border-0 shadow-sm overflow-hidden">
              <div className="row g-0 align-items-center">
                <div className="col-md-4">
                  <img
                    src={event.image}
                    className="img-fluid h-100 w-100 object-fit-cover"
                    alt={event.title}
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <p className="text-uppercase small text-secondary mb-2">
                      {event.date}
                    </p>
                    <h5 className="card-title">{event.title}</h5>
                    <p className="card-text text-secondary mb-0">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
