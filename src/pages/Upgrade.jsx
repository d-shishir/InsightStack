import { useState } from 'react';
import {
  Check,
  Zap,
  Shield,
  BarChart3,
  Users,
  Database,
  Headphones,
  Star,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import '../styles/pages.css';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: '/month',
    desc: 'For individuals getting started',
    color: '#ABBDD3',
    features: [
      '3 dashboards',
      '1,000 API calls/mo',
      'Basic analytics',
      '7-day data retention',
      'Email support',
    ],
    cta: 'Current Plan',
    current: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    period: '/month',
    desc: 'For growing teams and businesses',
    color: '#287F71',
    popular: true,
    features: [
      'Unlimited dashboards',
      '50,000 API calls/mo',
      'Advanced analytics',
      '90-day data retention',
      'Priority support',
      'Custom reports',
      'Team collaboration (20 seats)',
      'API access',
    ],
    cta: 'Upgrade to Pro',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    period: '/month',
    desc: 'For large organizations',
    color: '#6366F1',
    features: [
      'Everything in Pro',
      'Unlimited API calls',
      'Custom integrations',
      'Unlimited data retention',
      'Dedicated account manager',
      'SLA guarantees',
      'SSO & SAML',
      'Audit logs',
      'Custom contracts',
    ],
    cta: 'Contact Sales',
  },
];

const highlights = [
  { icon: BarChart3, label: 'Advanced Analytics', desc: 'Deeper insights with predictive analytics and custom metrics' },
  { icon: Users, label: 'Team Collaboration', desc: 'Shared dashboards, comments, and role-based access control' },
  { icon: Database, label: 'Extended Retention', desc: 'Keep your data longer for trend analysis and reporting' },
  { icon: Shield, label: 'Enterprise Security', desc: 'SSO, SAML, audit logs, and compliance certifications' },
  { icon: Headphones, label: 'Priority Support', desc: 'Direct access to our engineering team with guaranteed SLAs' },
  { icon: Sparkles, label: 'AI Insights', desc: 'AI-powered anomaly detection and automated reporting' },
];

export default function Upgrade() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="page-wrapper">
      <div className="upgrade-hero">
        <div className="upgrade-hero__badge">
          <Zap size={14} /> Upgrade Your Plan
        </div>
        <h1 className="upgrade-hero__title">Unlock the Full Power of InsightStack</h1>
        <p className="upgrade-hero__subtitle">Get deeper insights, advanced features, and priority support</p>

        {/* Billing toggle */}
        <div className="upgrade-toggle">
          <span className={`upgrade-toggle__label ${!annual ? 'upgrade-toggle__label--active' : ''}`}>Monthly</span>
          <button
            className={`upgrade-toggle__switch ${annual ? 'upgrade-toggle__switch--active' : ''}`}
            onClick={() => setAnnual(!annual)}
          >
            <span className="upgrade-toggle__knob" />
          </button>
          <span className={`upgrade-toggle__label ${annual ? 'upgrade-toggle__label--active' : ''}`}>
            Annual <span className="upgrade-toggle__save">Save 20%</span>
          </span>
        </div>
      </div>

      {/* Pricing cards */}
      <div className="upgrade-plans">
        {plans.map((plan, i) => (
          <div
            key={plan.id}
            className={`card upgrade-plan stagger-item ${plan.popular ? 'upgrade-plan--popular' : ''}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {plan.popular && <div className="upgrade-plan__badge">Most Popular</div>}
            <div className="upgrade-plan__header">
              <h3 className="upgrade-plan__name" style={{ color: plan.color }}>{plan.name}</h3>
              <p className="upgrade-plan__desc">{plan.desc}</p>
            </div>
            <div className="upgrade-plan__price">
              <span className="upgrade-plan__amount">
                ${annual ? Math.round(plan.price * 0.8) : plan.price}
              </span>
              <span className="upgrade-plan__period">{plan.period}</span>
            </div>
            <ul className="upgrade-plan__features">
              {plan.features.map((f, j) => (
                <li key={j} className="upgrade-plan__feature">
                  <Check size={16} color={plan.color} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              className={`btn upgrade-plan__cta ${plan.current ? 'btn--outline' : plan.popular ? 'btn--primary' : 'btn--outline'}`}
              disabled={plan.current}
            >
              {plan.cta} {!plan.current && <ArrowRight size={15} />}
            </button>
          </div>
        ))}
      </div>

      {/* Feature highlights */}
      <div className="upgrade-highlights">
        <h2 className="upgrade-highlights__title">Why Upgrade?</h2>
        <div className="grid-3">
          {highlights.map((h, i) => (
            <div key={i} className="card upgrade-highlight stagger-item" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="upgrade-highlight__icon">
                <h.icon size={22} />
              </div>
              <h4>{h.label}</h4>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
