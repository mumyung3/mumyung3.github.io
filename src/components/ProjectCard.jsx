// 개념: props, 조건부 렌더링 → docs/react-concepts.md
// 대표 프로젝트(featured: true)용 큰 카드. 프로젝트 하나를 props로 받아 그린다.
import { Link } from 'react-router'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function ProjectCard({ project }) {
  const { pick } = useLanguage()

  return (
    <article>
      {/* TODO(5단계): 썸네일 (project.image) */}
      <p>{project.date} · {project.tech.join(' · ')}</p>
      <h3>
        <Link to={`/projects/${project.id}`}>{pick(project.title)}</Link>
      </h3>
      <p>{pick(project.summary)}</p>
      {project.github && <a href={project.github}>GitHub ↗</a>}
      {project.demo && <a href={project.demo}>Demo ↗</a>}
    </article>
  )
}

export default ProjectCard
