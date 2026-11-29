// 개념: useParams(훅) → docs/react-concepts.md
// 프로젝트 상세 페이지 (/projects/:id). 주소의 id로 projects.json에서 프로젝트를 찾는다.
import { Link, useParams } from 'react-router'
import projects from '../data/projects.json'

function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  // 없는 id면 안내만 보여주고 끝낸다
  if (!project) {
    return (
      <article>
        <p>$ cat projects/{id}</p>
        <h2>프로젝트를 찾을 수 없습니다</h2>
        <Link to="/">← 메인으로</Link>
      </article>
    )
  }

  return (
    <article>
      <p>$ cat projects/{project.id}</p>
      <h1>{project.title.ko}</h1>
      <p>{project.date} · {project.tech.join(' · ')}</p>
      <p>{project.summary.ko}</p>
      {project.github && <a href={project.github}>GitHub ↗</a>}{' '}
      {project.demo && <a href={project.demo}>Demo ↗</a>}
      {/* TODO: 케이스 스터디 (아키텍처, 문제 / 해결 / 결과, 코드 블록) */}
      <p><Link to="/">← 메인으로</Link></p>
    </article>
  )
}

export default ProjectDetail
