import { useMemo, useState } from 'react';
import { AppFrame, Icon } from './shared.jsx';

const seedNotifications = [
  { id: 'n1', type: 'comment', title: 'Maya replied to your opportunity', copy: '“This direction feels like a thoughtful fit.”', meta: '2h ago', unread: true },
  { id: 'n2', type: 'people', title: 'New community connection', copy: 'Theo Alvarez started following your profile.', meta: 'Yesterday', unread: true },
  { id: 'n3', type: 'briefcase', title: 'Your proposal was viewed', copy: 'The client opened your Brand strategy proposal.', meta: '2 days ago', unread: false },
  { id: 'n4', type: 'checkCircle', title: 'Profile updated successfully', copy: 'Your profile details are now visible to the network.', meta: '3 days ago', unread: false }
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = window.localStorage.getItem('apx-notifications');
      return saved ? JSON.parse(saved) : seedNotifications;
    } catch {
      return seedNotifications;
    }
  });
  const [filter, setFilter] = useState('All');

  const persist = (next) => {
    setNotifications(next);
    window.localStorage.setItem('apx-notifications', JSON.stringify(next));
  };
  const unreadCount = notifications.filter((notification) => notification.unread).length;
  const visible = useMemo(() => filter === 'Unread' ? notifications.filter((notification) => notification.unread) : notifications, [filter, notifications]);
  const markRead = (id) => persist(notifications.map((notification) => notification.id === id ? { ...notification, unread: false } : notification));
  const markAllRead = () => persist(notifications.map((notification) => ({ ...notification, unread: false })));
  const dismiss = (id) => persist(notifications.filter((notification) => notification.id !== id));

  return (
    <AppFrame current="notifications">
      <div className="notifications-page" id="top">
        <main className="container notifications-main">
          <header className="notifications-header">
            <div><span className="section-kicker">Workspace / updates</span><h1>Notifications<span className="title-dot">.</span></h1><p>Keep track of replies, connections, proposals, and profile activity.</p></div>
            <div className="notifications-header-actions"><span className="notifications-count">{unreadCount} unread</span>{unreadCount > 0 && <button className="notifications-mark-all" type="button" onClick={markAllRead}>Mark all as read</button>}</div>
          </header>
          <div className="notifications-tabs"><button className={filter === 'All' ? 'is-active' : ''} type="button" onClick={() => setFilter('All')}>All <span>{notifications.length}</span></button><button className={filter === 'Unread' ? 'is-active' : ''} type="button" onClick={() => setFilter('Unread')}>Unread <span>{unreadCount}</span></button></div>
          <section className="notifications-list" aria-label="Notifications">
            {visible.length === 0 ? <div className="notifications-empty"><Icon name="checkCircle" size={26} /><strong>You’re all caught up</strong><span>There are no unread notifications right now.</span></div> : visible.map((notification) => <article className={`notification-item ${notification.unread ? 'is-unread' : ''}`} key={notification.id} onClick={() => markRead(notification.id)}><span className="notification-icon"><Icon name={notification.type} size={19} /></span><div className="notification-copy"><strong>{notification.title}</strong><p>{notification.copy}</p><time>{notification.meta}</time></div><div className="notification-actions">{notification.unread && <span className="notification-unread-dot" aria-label="Unread" />}{!notification.unread && <button type="button" onClick={(event) => { event.stopPropagation(); dismiss(notification.id); }} aria-label={`Dismiss ${notification.title}`}><Icon name="close" size={16} /></button>}</div></article>)}
          </section>
        </main>
      </div>
    </AppFrame>
  );
}
