import Link from 'next/link';
import blocks from './incoming-links.json';

export function RelatedKidsArticles({ id }: { id: string }) {
  const block = blocks.find(item => item.id === id);
  if (!block) return null;
  return <aside className="mx-auto my-8 max-w-5xl rounded-xl border border-[#E6E0D6] bg-[#FDFBF7] p-6 text-[#5A4D41] md:p-7" aria-label="関連するこども矯正の解説">
    <p className="mb-4 text-sm leading-7">{block.body}</p>
    <ul className="grid gap-3 text-sm leading-7">
      {block.links.map(link => <li key={link.path}><Link href={link.path} className="font-bold text-[#395B45] underline decoration-[#C5A572] underline-offset-4 hover:decoration-[#395B45]">{link.label}<span aria-hidden="true"> →</span></Link></li>)}
    </ul>
  </aside>;
}
