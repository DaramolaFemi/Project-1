import type { Metadata } from 'next';
import Header from '@/components/Header';
import InxFooter from '@/components/InxFooter';
import InxCoffee from '@/components/InxCoffee';
import '@/components/inx.css';

export const metadata: Metadata = {
  title: 'INX Coffee Co. | Speciality coffee in Lincoln',
  description: 'Discover INX Coffee Co., speciality coffee, iced drinks, matcha, smoothies and sweet treats.',
  robots: { index: false, follow: false },
};

export default function CoffeePage() {
  return <><Header homeHref="/" skipTarget="#coffee" /><main id="top"><InxCoffee full /></main><InxFooter homeHref="/" /></>;
}
