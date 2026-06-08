import { venues } from "../data/venues";

export default function SalasPage() {
  return (
    <section className="container py-5" style={{ marginTop: 58 }}>
      <div className="mb-4">
        <h1 className="fw-bold">Salas y locales</h1>
        <p className="text-secondary mb-0">
          Espacios donde se realizan eventos, congresos y encuentros
          profesionales.
        </p>
      </div>

      <div className="row g-4">
        {venues.map((venue) => (
          <div className="col-12 col-md-6 col-lg-4" key={venue.name}>
            <article className="card h-100 border-0 shadow-sm">
              <img
                src={venue.image}
                className="card-img-top"
                alt={venue.name}
              />
              <div className="card-body">
                <h5 className="card-title">{venue.name}</h5>
                <p className="text-secondary mb-2">{venue.location}</p>
                <p className="card-text mb-0">
                  <strong>Aforo:</strong> {venue.capacity}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
