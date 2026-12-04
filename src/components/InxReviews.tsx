import ReviewRopeLayout from './ReviewRopeLayout';
import './inx-reviews.css';

// Google listing snapshot checked 2026-12-03, place ID ChIJm4sk1opbeEgRYF2rz8RvPQ0.
// Highlights are excerpts / summaries of accessible feedback, not invented full reviews.
const maps = 'https://www.google.com/maps/search/?api=1&query=INX+Tattoo+Studio+137+High+Street+Lincoln&query_place_id=ChIJm4sk1opbeEgRYF2rz8RvPQ0';
const writeReview = 'https://search.google.com/local/writereview?placeid=ChIJm4sk1opbeEgRYF2rz8RvPQ0';
const highlights = [
  { topic: 'THE PEOPLE', quote: 'Lovely people great service and a fair price.', detail: 'Clients describe a relaxed, welcoming team that puts nervous visitors at ease.' },
  { topic: 'THE WORK', quote: 'quality of their work is outstanding', detail: 'Feedback highlights attention to detail, personal designs and satisfaction with finished tattoos.' },
  { topic: 'THE SPACE', quote: 'love the layout of the studio', detail: 'Visitors praise the clean, open studio and comfortable atmosphere.' },
] as const;

export default function InxReviews() {
  return (
    <section id="reviews" className="inx-reviews" aria-labelledby="inx-reviews-title">
      <div className="inx-reviews-wrap">
        <header className="inx-reviews-heading">
          <div>
            <p className="inx-reviews-kicker">WORD OF MOUTH / LINCOLN</p>
            <h2 id="inx-reviews-title">GOOD INK.<br /><em>Better company.</em></h2>
          </div>
          <p>Don't just take our word for it. See what people have said about their time in the studio, from the first conversation to the finished piece.</p>
        </header>
        <ReviewRopeLayout>
          <aside className="inx-reviews-rating" aria-label="Google rating: 4.9 out of 5 from 111 reviews, checked 3 December 2026">
            <span className="inx-rope-anchor inx-rope-anchor-right" aria-hidden="true" />
            <p className="inx-reviews-source">GOOGLE REVIEWS</p>
            <div className="inx-reviews-score"><strong>4.9</strong><span>/ 5</span></div>
            <div className="inx-reviews-stars" aria-hidden="true">★★★★★</div>
            <p className="inx-reviews-count">111 reviews on Google</p>
            <a className="inx-reviews-google" href={maps} target="_blank" rel="noreferrer">READ GOOGLE REVIEWS</a>
            <a className="inx-reviews-write" href={writeReview} target="_blank" rel="noreferrer">Leave a review</a>
            <small>Rating snapshot · 3 Dec 2026</small>
          </aside>
          <div className="inx-reviews-notes">
            {highlights.map((item, index) => (
              <article className="inx-review-note" key={item.topic}>
                <span className="inx-rope-anchor inx-rope-anchor-left" aria-hidden="true" />
                {index < highlights.length - 1 && <span className="inx-rope-anchor inx-rope-anchor-right" aria-hidden="true" />}
                <p className="inx-review-topic">{item.topic}</p>
                <blockquote><span aria-hidden="true" className="inx-review-quote-mark">“</span><p>{item.quote}”</p></blockquote>
                <p className="inx-review-detail">{item.detail}</p>
                <a href={maps} target="_blank" rel="noreferrer" className="inx-review-source">GOOGLE REVIEW HIGHLIGHT</a>
              </article>
            ))}
          </div>
        </ReviewRopeLayout>
        <div className="inx-reviews-booking">
          <div><p className="inx-reviews-kicker">YOUR TURN</p><h3>Got something in mind?</h3><p>Choose your artist and follow their booking or enquiry link. Availability and prices are confirmed by the artist.</p></div>
          <a className="inx-reviews-book" href="#book">FIND YOUR ARTIST</a>
        </div>
      </div>
    </section>
  );
}
