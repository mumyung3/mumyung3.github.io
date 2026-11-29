// 작은 프로젝트(featured: false)용 한 줄짜리 항목
import { Link } from 'react-router'

function ProjectListItem({ project }) {
  return (
    <li>
      <span>{project.date}</span>{' '}
      <Link to={`/projects/${project.id}`}>{project.title.ko}</Link>{' '}
      <span>— {project.summary.ko}</span>
    </li>
  )
}

export default ProjectListItem
