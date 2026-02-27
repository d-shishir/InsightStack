import { useState, useMemo } from 'react';
import {
  Search,
  Star,
  Archive,
  Trash2,
  MailOpen,
  Mail,
  ChevronRight,
  Inbox,
  Send,
  File,
  AlertCircle,
} from 'lucide-react';
import { SkeletonTable } from '../components/cards/SkeletonLoader';
import { useApi } from '../hooks/useApi';
import { fetchMessages } from '../api/mockApi';
import '../styles/pages.css';

const TAG_COLORS = {
  Important: '#287F71',
  Urgent: '#EF4444',
  Feature: '#6366F1',
  System: '#ABBDD3',
  Business: '#EB862A',
  Bug: '#EF4444',
  Meeting: '#22C55E',
  Finance: '#F59E0B',
  Design: '#EC4899',
  Dev: '#8B5CF6',
};

const folders = [
  { id: 'inbox', label: 'Inbox', icon: Inbox, count: 3 },
  { id: 'sent', label: 'Sent', icon: Send, count: 0 },
  { id: 'drafts', label: 'Drafts', icon: File, count: 1 },
  { id: 'archive', label: 'Archive', icon: Archive, count: 0 },
  { id: 'spam', label: 'Spam', icon: AlertCircle, count: 0 },
];

export default function Messages() {
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [search, setSearch] = useState('');
  const { data: messages, loading } = useApi(fetchMessages, {}, []);

  const filtered = useMemo(() => {
    if (!messages) return [];
    if (!search) return messages;
    const q = search.toLowerCase();
    return messages.filter(m => m.subject.toLowerCase().includes(q) || m.sender.toLowerCase().includes(q));
  }, [messages, search]);

  const selected = useMemo(() => {
    if (selectedMsg === null) return null;
    return messages?.find(m => m.id === selectedMsg) || null;
  }, [selectedMsg, messages]);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Messages</h1>
          <p className="page-subtitle">Communication and notifications center</p>
        </div>
      </div>

      <div className="messages-layout">
        {/* Sidebar */}
        <div className="messages-sidebar card">
          <div className="messages-sidebar__folders">
            {folders.map(f => {
              const Icon = f.icon;
              return (
                <button
                  key={f.id}
                  className={`messages-sidebar__folder ${activeFolder === f.id ? 'messages-sidebar__folder--active' : ''}`}
                  onClick={() => setActiveFolder(f.id)}
                >
                  <Icon size={17} />
                  <span>{f.label}</span>
                  {f.count > 0 && <span className="messages-sidebar__count">{f.count}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message List */}
        <div className="messages-list card">
          <div className="messages-list__search">
            <Search size={15} className="messages-list__search-icon" />
            <input
              type="text"
              placeholder="Search messages..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="messages-list__search-input"
            />
          </div>
          <div className="messages-list__items">
            {loading ? <SkeletonTable rows={6} /> : filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state__icon">📭</div>
                <p className="empty-state__text">No messages found</p>
              </div>
            ) : filtered.map((msg, i) => (
              <button
                key={msg.id}
                className={`messages-list__item stagger-item ${selectedMsg === msg.id ? 'messages-list__item--selected' : ''} ${msg.unread ? 'messages-list__item--unread' : ''}`}
                style={{ animationDelay: `${i * 0.04}s` }}
                onClick={() => setSelectedMsg(msg.id)}
              >
                <div className="messages-list__avatar" style={{ background: `${TAG_COLORS[msg.tag] || '#ABBDD3'}20`, color: TAG_COLORS[msg.tag] || '#ABBDD3' }}>
                  {msg.avatar}
                </div>
                <div className="messages-list__content">
                  <div className="messages-list__top-row">
                    <span className="messages-list__sender">{msg.sender}</span>
                    <span className="messages-list__time">{msg.time}</span>
                  </div>
                  <div className="messages-list__subject">{msg.subject}</div>
                  <div className="messages-list__preview">{msg.preview}</div>
                </div>
                {msg.unread && <span className="messages-list__unread-dot" />}
              </button>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        <div className="messages-detail card">
          {selected ? (
            <div className="messages-detail__content stagger-item">
              <div className="messages-detail__header">
                <div className="messages-detail__avatar" style={{ background: `${TAG_COLORS[selected.tag] || '#ABBDD3'}20`, color: TAG_COLORS[selected.tag] || '#ABBDD3' }}>
                  {selected.avatar}
                </div>
                <div>
                  <div className="messages-detail__sender">{selected.sender}</div>
                  <div className="messages-detail__time">{selected.time}</div>
                </div>
                <span className="status-tag" style={{ marginLeft: 'auto', background: `${TAG_COLORS[selected.tag]}15`, color: TAG_COLORS[selected.tag] }}>
                  {selected.tag}
                </span>
              </div>
              <h2 className="messages-detail__subject">{selected.subject}</h2>
              <div className="messages-detail__body">
                <p>{selected.preview}</p>
                <p style={{ marginTop: 'var(--space-4)', color: 'var(--color-text-secondary)' }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p style={{ marginTop: 'var(--space-4)', color: 'var(--color-text-secondary)' }}>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
                </p>
              </div>
              <div className="messages-detail__actions">
                <button className="btn btn--primary">Reply</button>
                <button className="btn btn--outline">Forward</button>
                <button className="btn btn--outline"><Archive size={14} /></button>
                <button className="btn btn--outline" style={{ color: 'var(--color-danger)' }}><Trash2 size={14} /></button>
              </div>
            </div>
          ) : (
            <div className="empty-state" style={{ margin: 'auto' }}>
              <div className="empty-state__icon">💬</div>
              <p className="empty-state__text">Select a message to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
