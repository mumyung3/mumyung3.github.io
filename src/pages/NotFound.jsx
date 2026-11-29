// 없는 주소로 들어왔을 때 보여주는 페이지
import { Link } from 'react-router'

function NotFound() {
  return (
    <section>
      <p>$ cd ???</p>
      <h2>404: page not found</h2>
      <Link to="/">← 메인으로</Link>
    </section>
  )
}

export default NotFound
