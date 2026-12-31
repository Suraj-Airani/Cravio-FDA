import { useState } from 'react';
import { Star } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import RatingBadge from '../common/RatingBadge';
import Button from '../common/Button';

export default function RestaurantReviews({ restaurant }) {
  const { user, userReviews, addReview } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const customReviews = userReviews[restaurant.id] || [];
  const allReviews = [...customReviews, ...(restaurant.reviews || [])];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addReview(restaurant.id, {
      id: `rev-${Date.now()}`,
      author: user?.name || 'Verified Cravio Foodie',
      rating,
      date: 'Just now',
      tag: 'DELIVERY',
      text: comment.trim(),
    });
    setComment('');
  };

  return (
    <div className="max-w-[720px] flex flex-col gap-6">
      <form
        onSubmit={handleSubmit}
        className="p-4"
        style={{
          borderRadius: 'var(--radius-pill)',
          border: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-bg-subtle)',
        }}
      >
        <h3
          style={{
            fontSize: 'var(--text-card)',
            fontWeight: 'var(--font-medium)',
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-7)',
          }}
        >
          Rate your experience with {restaurant.name}
        </h3>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                padding: 'var(--space-4) var(--space-8)',
                borderRadius: 'var(--radius-xl)',
                border: `1px solid ${
                  rating >= value ? 'var(--color-bg-dark)' : 'var(--color-border-strong)'
                }`,
                backgroundColor:
                  rating >= value ? 'var(--color-bg-dark)' : 'var(--color-surface)',
                color: rating >= value ? 'var(--color-text-inverse)' : 'var(--color-text-body)',
                fontSize: 'var(--text-caption)',
                fontWeight: 'var(--font-semibold)',
                cursor: 'pointer',
              }}
            >
              <span>{value}</span>
              <Star size={11} fill="currentColor" strokeWidth={0} />
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share what you liked about food taste, packaging, or delivery time..."
          aria-label="Review comment"
          className="w-full p-2.5 mb-2.5 text-sm resize-y"
          style={{
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--color-border-strong)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text-primary)',
          }}
        />

        <Button type="submit" disabled={!comment.trim()}>
          Publish Review
        </Button>
      </form>

      <div className="flex flex-col gap-4">
        <h3
          style={{
            fontSize: 'var(--text-title)',
            fontWeight: 'var(--font-medium)',
            color: 'var(--color-text-primary)',
          }}
        >
          Customer Reviews ({allReviews.length})
        </h3>

        {allReviews.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            No written reviews yet. Be the first to review {restaurant.name}!
          </p>
        ) : (
          allReviews.map((rev) => (
            <article
              key={rev.id}
              className="pb-4"
              style={{ borderBottom: '1px solid var(--color-border)' }}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: 'var(--radius-circle)',
                      backgroundColor: 'var(--color-accent-tint-strong)',
                      color: 'var(--color-accent)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'var(--font-semibold)',
                    }}
                  >
                    {rev.author.slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <div
                      className="text-base font-medium"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      {rev.author}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                      {rev.date}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <RatingBadge rating={rev.rating} />
                  <span
                    className="text-xs font-medium"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {rev.tag}
                  </span>
                </div>
              </div>

              <p
                className="text-sm"
                style={{ lineHeight: 'var(--lh-body)', color: 'var(--color-text-body)' }}
              >
                {rev.text}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
