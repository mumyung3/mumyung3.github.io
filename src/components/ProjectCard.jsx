// 개념: props, 조건부 렌더링 → docs/react-concepts.md
// 대표 프로젝트(featured: true)용 큰 카드. 프로젝트 하나를 props로 받아 그린다.
import { Link } from 'react-router'

function ProjectCard({ project }) {
  return (
    <article>
      {/* TODO(5단계): 썸네일 (project.image) */}
      <p>{project.date} · {project.tech.join(' · ')}</p>
      <h3>
        <Link to={`/projects/${project.id}`}>{project.title.ko}</Link>
      </h3>
      <p>{project.summary.ko}</p>
      {project.github && <a href={project.github}>GitHub ↗</a>}
      {project.demo && <a href={project.demo}>Demo ↗</a>}
    </article>
  )
}

export default ProjectCard
