// 작은 프로젝트(featured: false)용 한 줄짜리 항목
import { Link } from 'react-router'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function ProjectListItem({ project }) {
  const { pick } = useLanguage()

  return (
    <li>
      <span>{project.date}</span>{' '}
      <Link to={`/projects/${project.id}`}>{pick(project.title)}</Link>{' '}
      <span>— {pick(project.summary)}</span>
    </li>
  )
}

export default ProjectListItem
