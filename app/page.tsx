import Invitation from '@/components/Invitation';
import { listSlots, musicSrc } from '@/lib/assets';

export default function Home() {
  return <Invitation env={{ slots: listSlots(), music: musicSrc() }} />;
}
