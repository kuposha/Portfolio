export default function ProjectArtwork({ project }) {
  return <img className="villa-screenshot" src={project.image} alt={project.alt} loading="lazy" />;
}
