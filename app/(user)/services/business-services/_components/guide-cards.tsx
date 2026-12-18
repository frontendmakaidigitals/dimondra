import Link from "next/link";

import { guideHref, type Guide } from "./guides";

const GuideCards = ({ guides }: { guides: Guide[] }) => (
  <div className="blog-grid">
    {guides.map((g) => (
      <Link key={g.slug} className="blog-card" href={guideHref(g.slug)}>
        <span className="thumb">
          <img alt="" loading="lazy" src={g.image} />
        </span>
        <span className="body">
          <h3>{g.title}</h3>
          <span className="exc">{g.excerpt}</span>
          <span className="more">Read More »</span>
        </span>
      </Link>
    ))}
  </div>
);

export default GuideCards;
