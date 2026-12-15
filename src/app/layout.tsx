import type { Metadata } from 'next';
import './globals.css';
import { ReadingProgress } from '@/components/ReadingProgress';
import { Nav } from '@/components/Nav';

const title = 'Cosmic Generator at 2050 — 화성에서 답장이 오는 동안';
const description = '화성의 답장이 오기 전 지구의 AI는 세 번 바뀌었다. 계층적 추상화로 읽는 2026–2056년의 미래 시나리오와 전력·산업 모형.';
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article', locale: 'ko_KR' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <a className="skip" href="#intro">본문 바로가기</a>
        <ReadingProgress />
        <Nav />
        {children}
      </body>
    </html>
  );
}
