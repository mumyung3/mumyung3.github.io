// 개념: JSON 불러오기, 배열 map + key → docs/react-concepts.md
// 메인 페이지 (/). 내용은 전부 src/data/의 JSON에서 읽어 온다.
import profile from '../data/profile.json'
import projects from '../data/projects.json'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectListItem from '../components/ProjectListItem.jsx'

function Home() {
  const { t, pick } = useLanguage()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <>
      <section id="about">
        <p>00. {t('section.about')}</p>
        <h1>{pick(profile.name)}</h1>
        <p>{pick(profile.role)}</p>
        <p>{pick(profile.intro)}</p>
      </section>

      <section id="skills">
        <p>01. {t('section.skills')}</p>
        {profile.skills.map((s) => (
          <div key={s.group}>
            <strong>{s.group}</strong> {s.items.join(' · ')}
          </div>
        ))}
      </section>

      <section id="projects">
        <p>02. {t('section.projects')}</p>
        {featured.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
        <ul>
          {others.map((p) => (
            <ProjectListItem key={p.id} project={p} />
          ))}
        </ul>
      </section>

      <section id="contact">
        <p>03. {t('section.contact')}</p>
        <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>{' '}
        <a href={profile.contact.github}>GitHub ↗</a>
        {/* TODO(5단계): 이메일 복사 버튼 */}
      </section>
    </>
  )
}

export default Home
