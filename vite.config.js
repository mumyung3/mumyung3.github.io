import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite 설정: React 코드(JSX)를 브라우저가 읽을 수 있게 바꿔 주는 플러그인을 켠다.
export default defineConfig({
  plugins: [react()],
})
