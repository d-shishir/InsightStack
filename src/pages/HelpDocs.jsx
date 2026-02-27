import { useState } from 'react';
import {
  Search,
  BookOpen,
  Rocket,
  Code2,
  Shield,
  Zap,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  MessageCircle,
  Mail,
  PlayCircle,
  FileText,
} from 'lucide-react';
import '../styles/pages.css';

const categories = [
  { id: 'start', label: 'Getting Started', icon: Rocket, color: '#287F71',
    articles: [
      { title: 'Quick Start Guide', desc: 'Set up your InsightStack dashboard in under 5 minutes' },
      { title: 'Understanding the Dashboard', desc: 'Navigate through key metrics and visualizations' },
      { title: 'Connecting Data Sources', desc: 'Link your analytics and business tools' },
      { title: 'Setting Up Your Team', desc: 'Invite members and configure roles' },
    ]
  },
  { id: 'api', label: 'API & Integrations', icon: Code2, color: '#6366F1',
    articles: [
      { title: 'REST API Reference', desc: 'Complete API documentation for developers' },
      { title: 'Webhooks Configuration', desc: 'Set up real-time event notifications' },
      { title: 'Third-party Integrations', desc: 'Connect Slack, Zapier, and more' },
    ]
  },
  { id: 'security', label: 'Security & Privacy', icon: Shield, color: '#EB862A',
    articles: [
      { title: 'Data Encryption', desc: 'How we protect your data at rest and in transit' },
      { title: 'Two-Factor Authentication', desc: 'Enable 2FA for enhanced security' },
      { title: 'GDPR Compliance', desc: 'Our compliance with data protection regulations' },
    ]
  },
  { id: 'performance', label: 'Performance Tips', icon: Zap, color: '#22C55E',
    articles: [
      { title: 'Optimizing Dashboard Load', desc: 'Best practices for faster page loads' },
      { title: 'Data Caching Strategies', desc: 'Improve query performance with caching' },
    ]
  },
];

const faqData = [
  { q: 'How do I reset my password?', a: 'Go to Account Settings > Security > Change Password. You can also use the "Forgot Password" link on the login page.' },
  { q: 'Can I export my data?', a: 'Yes! Click the Export button on any page or use the API to programmatically export data in CSV, JSON, or PDF formats.' },
  { q: 'How many team members can I add?', a: 'Free plans support up to 3 team members. Pro plans support up to 20, and Enterprise plans have unlimited seats.' },
  { q: 'Is there a mobile app?', a: 'We currently offer a fully responsive web application that works on all devices. Native mobile apps are on our roadmap for Q3 2025.' },
  { q: 'How do I cancel my subscription?', a: 'Go to Account Settings > Billing > Manage Subscription. You can cancel anytime and your access will continue until the billing period ends.' },
];

export default function HelpDocs() {
  const [search, setSearch] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState('start');

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Help & Documentation</h1>
          <p className="page-subtitle">Find answers, guides, and resources</p>
        </div>
      </div>

      {/* Hero search */}
      <div className="help-hero card">
        <h2 className="help-hero__title">How can we help you?</h2>
        <div className="help-hero__search">
          <Search size={18} className="help-hero__search-icon" />
          <input
            type="text"
            placeholder="Search documentation, guides, and FAQs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="help-hero__search-input"
          />
        </div>
        <div className="help-hero__tags">
          {['Dashboard', 'API', 'Billing', 'Security', 'Team Management'].map(tag => (
            <button key={tag} className="help-hero__tag">{tag}</button>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid-4" style={{ margin: 'var(--space-5) 0' }}>
        {[
          { icon: BookOpen, label: 'Documentation', desc: 'Full product docs', color: '#287F71' },
          { icon: PlayCircle, label: 'Video Tutorials', desc: '15+ video guides', color: '#6366F1' },
          { icon: MessageCircle, label: 'Community', desc: 'Join discussions', color: '#EB862A' },
          { icon: Mail, label: 'Contact Support', desc: 'Get help fast', color: '#EC4899' },
        ].map((link, i) => (
          <div key={i} className="card help-quick-link stagger-item" style={{ animationDelay: `${i * 0.08}s` }}>
            <div className="help-quick-link__icon" style={{ background: `${link.color}15`, color: link.color }}>
              <link.icon size={22} />
            </div>
            <div>
              <h4 className="help-quick-link__title">{link.label}</h4>
              <p className="help-quick-link__desc">{link.desc}</p>
            </div>
            <ExternalLink size={14} className="help-quick-link__arrow" />
          </div>
        ))}
      </div>

      <div className="help-main-layout">
        {/* Knowledge Base */}
        <div className="help-kb">
          <h3 className="help-section-title">Knowledge Base</h3>
          {categories.map(cat => {
            const Icon = cat.icon;
            const isExpanded = expandedCategory === cat.id;
            return (
              <div key={cat.id} className="card help-kb-category stagger-item">
                <button
                  className="help-kb-category__header"
                  onClick={() => setExpandedCategory(isExpanded ? null : cat.id)}
                >
                  <div className="help-kb-category__icon" style={{ background: `${cat.color}15`, color: cat.color }}>
                    <Icon size={18} />
                  </div>
                  <span className="help-kb-category__label">{cat.label}</span>
                  <span className="help-kb-category__count">{cat.articles.length} articles</span>
                  <ChevronDown
                    size={16}
                    className={`help-kb-category__chevron ${isExpanded ? 'help-kb-category__chevron--open' : ''}`}
                  />
                </button>
                {isExpanded && (
                  <div className="help-kb-category__articles">
                    {cat.articles.map((article, i) => (
                      <button key={i} className="help-kb-article">
                        <FileText size={15} className="help-kb-article__icon" />
                        <div>
                          <div className="help-kb-article__title">{article.title}</div>
                          <div className="help-kb-article__desc">{article.desc}</div>
                        </div>
                        <ChevronRight size={14} className="help-kb-article__arrow" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="help-faq">
          <h3 className="help-section-title">Frequently Asked Questions</h3>
          {faqData.map((faq, i) => (
            <div key={i} className="card help-faq-item stagger-item" style={{ animationDelay: `${i * 0.06}s` }}>
              <button
                className="help-faq-item__question"
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={16}
                  className={`help-faq-item__chevron ${expandedFaq === i ? 'help-faq-item__chevron--open' : ''}`}
                />
              </button>
              {expandedFaq === i && (
                <div className="help-faq-item__answer">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
