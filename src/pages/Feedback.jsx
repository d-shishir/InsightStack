import { useState } from 'react';
import {
  MessageCircle,
  Star,
  ThumbsUp,
  ThumbsDown,
  Send,
  CheckCircle,
  Smile,
  Meh,
  Frown,
  Sparkles,
} from 'lucide-react';
import '../styles/pages.css';

const feedbackTypes = [
  { id: 'general', label: 'General Feedback', icon: MessageCircle },
  { id: 'feature', label: 'Feature Request', icon: Sparkles },
  { id: 'bug', label: 'Bug Report', icon: Frown },
  { id: 'praise', label: 'Praise', icon: Star },
];

const moods = [
  { id: 'happy', icon: Smile, label: 'Great', color: '#22C55E' },
  { id: 'neutral', icon: Meh, label: 'Okay', color: '#F59E0B' },
  { id: 'sad', icon: Frown, label: 'Poor', color: '#EF4444' },
];

export default function Feedback() {
  const [type, setType] = useState('general');
  const [mood, setMood] = useState(null);
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setMessage('');
      setRating(0);
      setMood(null);
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="page-wrapper">
        <div className="feedback-success stagger-item">
          <div className="feedback-success__icon">
            <CheckCircle size={64} color="var(--color-success)" />
          </div>
          <h2 className="feedback-success__title">Thank You!</h2>
          <p className="feedback-success__text">Your feedback has been submitted successfully. We appreciate your input and will use it to improve InsightStack.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Feedback</h1>
          <p className="page-subtitle">Help us improve InsightStack with your feedback</p>
        </div>
      </div>

      <div className="feedback-layout">
        {/* Left: Form */}
        <div className="card feedback-form-card">
          <form onSubmit={handleSubmit}>
            {/* Type selector */}
            <div className="feedback-section">
              <label className="feedback-label">What type of feedback?</label>
              <div className="feedback-types">
                {feedbackTypes.map(ft => {
                  const Icon = ft.icon;
                  return (
                    <button
                      key={ft.id}
                      type="button"
                      className={`feedback-type-btn ${type === ft.id ? 'feedback-type-btn--active' : ''}`}
                      onClick={() => setType(ft.id)}
                    >
                      <Icon size={18} />
                      <span>{ft.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Overall mood */}
            <div className="feedback-section">
              <label className="feedback-label">How's your experience?</label>
              <div className="feedback-moods">
                {moods.map(m => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      className={`feedback-mood ${mood === m.id ? 'feedback-mood--active' : ''}`}
                      onClick={() => setMood(m.id)}
                      style={mood === m.id ? { borderColor: m.color, background: `${m.color}10`, color: m.color } : undefined}
                    >
                      <Icon size={28} />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Star rating */}
            <div className="feedback-section">
              <label className="feedback-label">Rate your experience</label>
              <div className="feedback-stars">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    className="feedback-star"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    <Star
                      size={28}
                      fill={(hoverRating || rating) >= star ? '#F59E0B' : 'transparent'}
                      color={(hoverRating || rating) >= star ? '#F59E0B' : 'var(--color-text-muted)'}
                    />
                  </button>
                ))}
                {rating > 0 && (
                  <span className="feedback-star-label">
                    {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
                  </span>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="feedback-section">
              <label className="feedback-label">Tell us more</label>
              <textarea
                className="feedback-textarea"
                placeholder="Share your thoughts, ideas, or report issues..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={5}
              />
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn--primary feedback-submit" disabled={!message.trim()}>
              <Send size={15} /> Submit Feedback
            </button>
          </form>
        </div>

        {/* Right: Info */}
        <div className="feedback-info">
          <div className="card feedback-info-card stagger-item" style={{ animationDelay: '0.1s' }}>
            <div className="feedback-info-card__icon" style={{ background: 'rgba(40, 127, 113, 0.1)', color: '#287F71' }}>
              <ThumbsUp size={20} />
            </div>
            <h4>We Value Your Input</h4>
            <p>Every piece of feedback helps us build a better product for you.</p>
          </div>
          <div className="card feedback-info-card stagger-item" style={{ animationDelay: '0.2s' }}>
            <div className="feedback-info-card__icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366F1' }}>
              <Sparkles size={20} />
            </div>
            <h4>Feature Requests</h4>
            <p>Have an idea? We track all feature requests and prioritize based on demand.</p>
          </div>
          <div className="card feedback-info-card stagger-item" style={{ animationDelay: '0.3s' }}>
            <div className="feedback-info-card__icon" style={{ background: 'rgba(235, 134, 42, 0.1)', color: '#EB862A' }}>
              <MessageCircle size={20} />
            </div>
            <h4>Quick Response</h4>
            <p>Our team reviews feedback daily and typically responds within 24 hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
