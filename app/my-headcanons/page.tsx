import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Notebook } from '@/components/Notebook';
export const metadata = {
  title: 'My Headcanons',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export default function Page() {
  return (
    <>
      <Navigation />
      <Notebook />
      <Footer />
    </>
  );
}
