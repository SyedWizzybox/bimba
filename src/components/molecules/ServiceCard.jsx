export function ServiceCard({ item }) {
  return (
    <article className="service-card tile">
      <div className="service-card-top">
        {/* <span className="service-index">{item.number}</span> */}
        {/* <span className="service-type">{item.type}</span> */}
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="card-bottom">
        <span>{item.duration}</span>
        <a href="#book">Book →</a>
      </div>
    </article>
  );
}