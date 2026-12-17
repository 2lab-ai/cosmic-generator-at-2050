import './globals.css';
import { ReadingProgress } from '@/components/ReadingProgress';
import { Nav } from '@/components/Nav';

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
