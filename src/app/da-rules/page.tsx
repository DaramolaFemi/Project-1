import type { Metadata } from 'next';
import Header from '@/components/Header';
import InxFooter from '@/components/InxFooter';
import '@/components/inx.css';
import './rules.css';

export const metadata: Metadata = {
  title: 'DA RULES | 2026 Studio Policies | INX Tattoo Studio',
  description: 'Read the INX tattoo studio policies on age, identification, booking fees, cancellations and rescheduling.',
  robots: { index: false, follow: false },
};

export default function RulesPage() {
  return (
    <>
      <Header homeHref="/" skipTarget="#rules-content" />
      <main id="top" className="inx-rules">
        <section id="rules-content" className="inx-rules-sheet" aria-labelledby="rules-title">
          <header className="inx-rules-heading">
            <div><p className="inx-rules-kicker">INX / 2026 STUDIO POLICIES</p><h1 id="rules-title">DA <span>RULES.</span></h1></div>
            <p>Before you get inked. The studio's published booking and appointment policies, in one place.</p>
          </header>
          <div className="inx-rules-content">
            <article>
              <h2>ID &amp; age</h2>
              <p>The studio's 2026 policy requires you to be at least 18 years old to get a tattoo or enter the studio. Bring valid photo ID. The studio states that without ID, the tattoo will not proceed and the booking fee is not refunded.</p>
            </article>
            <article>
              <h2>Booking fee</h2>
              <p>All tattoos require a booking fee to secure the appointment. The published studio policy describes the fee as non-refundable, including for a change of mind, illness (client or artist), and personal emergencies.</p>
              <p>If you can no longer attend, the studio offers to transfer your deposit to a gift card that can be used within 12 months.</p>
              <p>By booking, the studio expects clients to have read and understood its policies and to take responsibility for their tattoo and healing process once completed.</p>
            </article>
            <article>
              <h2>Cancellations &amp; rescheduling</h2>
              <p>Give at least 48 hours' notice to reschedule unless there is an emergency. This gives your artist time to fill the appointment slot.</p>
              <p>If you have an emergency, contact the studio, even on the day of your appointment. The published policy allows the deposit to be transferred to another date a maximum of two times.</p>
            </article>
            <article>
              <h2>No shows</h2>
              <p>Failure to attend without a prior message results in loss of the deposit under the studio's published policy. Your next tattoo will need to be paid for upfront. Repeated no shows may result in refusal of future bookings.</p>
            </article>
          </div>
          <aside className="inx-rules-note"><strong>PLEASE NOTE.</strong><p>This is a summary of the studio's supplied 2026 policy. Confirm the terms with your artist before booking. Nothing on this page is intended to limit your statutory consumer rights.</p></aside>
        </section>
      </main>
      <InxFooter homeHref="/" />
    </>
  );
}
