import Link from 'next/link';
import pages from '@/content/cms-index.json';
import {pageMetadata} from '@/lib/metadata';
import {MotionCard,SplitHeading} from '@/components/ui/motion-system';
export const metadata=pageMetadata('Community notes','home');
export default function ContentIndex(){return <section className="container page-content"><SplitHeading as="h1">Community notes.</SplitHeading><p>Updates from DSC UHAMKA.</p>{pages.length ? (pages as {slug:string;title:string;description:string}[]).map((p,i)=><MotionCard as="article" className="feature-card" key={p.slug} index={i} hoverLift={-4}><h2><Link href={`/content/${p.slug}`}>{p.title}</Link></h2><p>{p.description}</p></MotionCard>) : <p className="feature-card">No community notes published yet. Explore our events while you wait.</p>}</section>}
