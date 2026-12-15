import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Notebook } from '@/components/Notebook';
import { SITE_URL } from '@/lib/site';

const url = `${SITE_URL}/my-headcanons`;
const title = 'My Headcanons | Headcanon Generator';
const description = 'Find, edit and export headcanons and writing drafts saved in this browser.';

export const metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Headcanon Generator', type: 'website' },
  twitter: { card: 'summary', title, description },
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
