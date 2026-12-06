export default function ProjectArtwork({ project, detail = false }) {
  const className = 'project-art art-' + project.visual + (detail ? ' detail-art' : '');

  return (
    <div className={className}>
      <div className="art-center">
        <img className="project-screenshot" src={import.meta.env.BASE_URL + project.image.slice(1)} alt={project.alt} loading="lazy" />
      </div>
    </div>
  );
}
