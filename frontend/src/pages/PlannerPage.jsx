import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  autoPlanWeek,
  clearPlannerWeek,
  createStudySession,
  deleteStudySession,
  getPlannerItems,
  getPlannerWeek,
  markPlannerDayComplete,
  updateMe,
  updateStudySession,
} from '../services/api.js';
import Loading, { ErrorState } from '../components/Loading.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { WeeklyBars } from '../components/charts.jsx';

const addDays = (ymd, n) => {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

const dayName = (ymd) =>
  new Date(`${ymd}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

const hours = (m) => `${Math.round((m / 60) * 10) / 10} h`;

const PRESETS = [
  { label: '⚡ 20m Quick Review', minutes: 20, title: 'Concept & Quiz Review' },
  { label: '💻 30m Coding Practice', minutes: 30, title: 'Hands-on Coding Drills' },
  { label: '🧠 45m Deep Study', minutes: 45, title: 'Core Skill Focus & Problem Solving' },
  { label: '🛠 60m Project Lab', minutes: 60, title: 'Portfolio Project Implementation' },
  { label: '📐 90m Architecture', minutes: 90, title: 'System Architecture & Testing' },
];

function SessionRow({ session, busy, onChange, onDelete }) {
  const [actual, setActual] = useState(session.completedMinutes);
  useEffect(() => {
    setActual(session.completedMinutes);
  }, [session.completedMinutes]);

  return (
    <div className={`session session-${session.status}`}>
      <div className="session-main">
        <strong>{session.title}</strong>
        <span className="muted small">
          {session.plannedMinutes} min planned
          {session.status === 'done' && ` • ${session.completedMinutes} min logged`}
        </span>
      </div>
      <div className="session-actions">
        {session.status === 'done' && (
          <label className="small muted">
            Actual{' '}
            <input
              className="input input-mini"
              type="number"
              min="0"
              max="600"
              value={actual}
              disabled={busy}
              onChange={(e) => setActual(e.target.value)}
              onBlur={() => {
                const n = Number(actual);
                if (Number.isInteger(n) && n >= 0 && n <= 600 && n !== session.completedMinutes) {
                  onChange({ completedMinutes: n });
                } else {
                  setActual(session.completedMinutes);
                }
              }}
            />{' '}
            min
          </label>
        )}
        <div className="status-switch" role="group" aria-label={`Status of ${session.title}`}>
          {[
            ['planned', 'Planned'],
            ['done', 'Done'],
            ['skipped', 'Skipped'],
          ].map(([value, label]) => (
            <button
              key={value}
              className={session.status === value ? 'active' : ''}
              disabled={busy}
              onClick={() => session.status !== value && onChange({ status: value })}
            >
              {label}
            </button>
          ))}
          <button disabled={busy} onClick={onDelete} aria-label={`Delete ${session.title}`} title="Delete session">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PlannerPage() {
  const [week, setWeek] = useState(null);
  const [weekStart, setWeekStart] = useState(undefined); // undefined = current week
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [planning, setPlanning] = useState(false);
  const [form, setForm] = useState({ title: '', itemId: '', date: '', minutes: 45 });
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all' | 'planned' | 'done' | 'skipped'
  const [updatingGoal, setUpdatingGoal] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      const data = await getPlannerWeek(weekStart);
      setWeek(data);
      setForm((f) =>
        f.date && data.days.some((d) => d.date === f.date)
          ? f
          : { ...f, date: data.days.some((d) => d.date === data.today) ? data.today : data.weekStart }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [weekStart]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    getPlannerItems().then(setItems).catch(() => setItems([]));
  }, []);

  const run = async (fn) => {
    setActionError('');
    setActionSuccess('');
    try {
      await fn();
      await load();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const onAdd = async (e) => {
    if (e) e.preventDefault();
    const linked = items.find((i) => String(i.id) === form.itemId);
    const title = form.title.trim() || linked?.title || '';
    if (!title) {
      setActionError('Give the session a title or pick a roadmap item.');
      return;
    }
    setAdding(true);
    await run(() =>
      createStudySession({
        title,
        plannedDate: form.date,
        plannedMinutes: Number(form.minutes),
        ...(linked ? { roadmapItemId: linked.id } : {}),
      })
    );
    setForm((f) => ({ ...f, title: '', itemId: '' }));
    setActionSuccess('Session added successfully!');
    setAdding(false);
    setTimeout(() => setActionSuccess(''), 3000);
  };

  const applyPreset = (preset) => {
    setForm((f) => ({
      ...f,
      title: preset.title,
      minutes: preset.minutes,
    }));
  };

  const onAutoPlan = async (replaceExisting = false) => {
    setPlanning(true);
    setActionError('');
    setActionSuccess('');
    try {
      await autoPlanWeek(week.weekStart, replaceExisting);
      await load();
      setActionSuccess(replaceExisting ? 'Generated fresh balanced study week!' : 'Auto-planned sessions added!');
      setTimeout(() => setActionSuccess(''), 3500);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setPlanning(false);
    }
  };

  const [confirmReset, setConfirmReset] = useState(false);

  const onClearWeek = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setPlanning(true);
    setConfirmReset(false);
    await run(() => clearPlannerWeek(week.weekStart));
    setPlanning(false);
    setActionSuccess('Weekly schedule cleared.');
    setTimeout(() => setActionSuccess(''), 3000);
  };

  const onMarkDayDone = async (date) => {
    await run(() => markPlannerDayComplete(date));
    setActionSuccess(`All sessions for ${dayName(date)} marked done!`);
    setTimeout(() => setActionSuccess(''), 3000);
  };

  const onAdjustGoalHours = async (targetHours) => {
    setUpdatingGoal(true);
    try {
      await updateMe({ weeklyStudyHours: targetHours });
      await load();
      setActionSuccess(`Weekly study goal updated to ${targetHours} hours!`);
      setTimeout(() => setActionSuccess(''), 3000);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setUpdatingGoal(false);
    }
  };

  const shift = (n) => {
    setLoading(true);
    setWeekStart(addDays(week.weekStart, 7 * n));
  };

  if (loading && !week) return <Loading label="Loading your weekly planner…" />;
  if (error && !week) return <ErrorState message={error} onRetry={load} />;

  const s = week.summary;
  const isCurrent = week.weekStart <= week.today && week.today <= week.weekEnd;
  const label = `${dayName(week.weekStart)} – ${dayName(week.weekEnd)}`;
  const currentGoalHours = Math.round(s.targetMinutes / 60);
  const isGoalReached = s.goalPercent >= 100;

  return (
    <div className="stack">
      {/* Header */}
      <div className="page-head row-between">
        <div>
          <h1>Weekly Study Planner</h1>
          <p>Organize your practice sessions, track completed minutes, and achieve your learning targets.</p>
        </div>
        <div className="row" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${confirmReset ? 'btn-danger' : 'btn-ghost'}`}
            onClick={onClearWeek}
            disabled={planning}
            title="Clear week schedule"
          >
            {confirmReset ? 'Confirm Reset Week' : 'Reset Week'}
          </button>
          {confirmReset && !planning && (
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          )}
          <div className="row" style={{ gap: '0.4rem' }}>
            <button className="btn btn-primary btn-sm" disabled={planning} onClick={() => onAutoPlan(false)}>
              {planning ? 'Planning…' : '⚡ Auto-Plan Remaining'}
            </button>
            <button
              className="btn btn-ghost btn-sm"
              disabled={planning}
              onClick={() => onAutoPlan(true)}
              title="Replace current week with balanced distribution"
            >
              Fresh Week
            </button>
          </div>
        </div>
      </div>

      {actionError && <div className="form-error" role="alert">{actionError}</div>}
      {actionSuccess && <div className="form-success" role="status">{actionSuccess}</div>}

      {/* Goal Reached Celebration Banner */}
      {isGoalReached && (
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, rgba(52, 211, 153, 0.2), rgba(34, 211, 238, 0.15))',
            borderColor: 'rgba(52, 211, 153, 0.5)',
            padding: '1rem 1.25rem',
          }}
        >
          <div className="row-between">
            <div className="row">
              <span style={{ fontSize: '1.8rem' }}>🎉</span>
              <div>
                <strong>Weekly Study Goal Achieved ({s.goalPercent}%)!</strong>
                <p className="small muted" style={{ margin: 0 }}>
                  You logged {hours(s.completedMinutes)} of your {hours(s.targetMinutes)} goal. Superb consistency!
                </p>
              </div>
            </div>
            <span className="badge badge-imp-1">Goal Completed</span>
          </div>
        </div>
      )}

      {/* Navigation & Progress Overview Card */}
      <div className="card">
        <div className="row-between" style={{ marginBottom: '1.25rem' }}>
          <div className="row">
            <button className="btn btn-ghost btn-sm" onClick={() => shift(-1)} aria-label="Previous week">
              ← Prev Week
            </button>
            <strong style={{ fontSize: '1.05rem' }}>{label}</strong>
            <button className="btn btn-ghost btn-sm" onClick={() => shift(1)} aria-label="Next week">
              Next Week →
            </button>
            {!isCurrent && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setLoading(true);
                  setWeekStart(undefined);
                }}
              >
                Go to Current Week
              </button>
            )}
          </div>
          <div className="row" style={{ gap: '0.75rem' }}>
            <span className="badge badge-imp-2" style={{ fontSize: '0.82rem', padding: '0.35rem 0.75rem' }}>
              🔥 {week.streakDays}-day streak
            </span>
            <Link to="/help" className="btn btn-ghost btn-sm" title="Learn how weekly planning works">
              Planner Guide ?
            </Link>
          </div>
        </div>

        <div className="grid grid-3">
          <div>
            <ProgressBar value={s.goalPercent} label={`Weekly Target (${hours(s.targetMinutes)})`} />
            <div className="row-between" style={{ marginTop: '0.4rem' }}>
              <span className="muted small">{hours(s.completedMinutes)} completed</span>
              <span className="small" style={{ fontWeight: '600', color: isGoalReached ? 'var(--good)' : 'var(--primary-2)' }}>
                {s.goalPercent}%
              </span>
            </div>
          </div>

          <div>
            <ProgressBar value={s.completionPercent} label="Scheduled Time Finished" />
            <div className="row-between" style={{ marginTop: '0.4rem' }}>
              <span className="muted small">
                {hours(s.completedMinutes)} of {hours(s.plannedMinutes)} planned
              </span>
              <span className="small" style={{ fontWeight: '600' }}>
                {s.completionPercent}%
              </span>
            </div>
          </div>

          <div className="count-box" style={{ padding: '0.6rem 0.8rem' }}>
            <strong>
              {s.sessionsDone} / {s.sessionsTotal}
            </strong>
            <span className="small muted">Sessions completed</span>
          </div>
        </div>

        {/* Quick Goal Target Adjuster */}
        <div
          style={{
            marginTop: '1.25rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div className="small muted">
            Weekly Study Target: <strong style={{ color: 'var(--text)' }}>{currentGoalHours} hours/week</strong>
          </div>
          <div className="row" style={{ gap: '0.35rem' }}>
            <span className="small muted" style={{ marginRight: '0.3rem' }}>Set Goal:</span>
            {[3, 5, 8, 10, 15, 20].map((h) => (
              <button
                key={h}
                disabled={updatingGoal}
                onClick={() => onAdjustGoalHours(h)}
                className={`btn btn-sm ${currentGoalHours === h ? 'btn-primary' : 'btn-ghost'}`}
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.78rem' }}
              >
                {h}h
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Session Presets & Add Form */}
      <form className="card planner-form" onSubmit={onAdd}>
        <div className="row-between" style={{ marginBottom: '0.75rem' }}>
          <h2>Add a Study Session</h2>
          <div className="row" style={{ gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="small muted">Presets:</span>
            {PRESETS.map((p) => (
              <button
                key={p.minutes}
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="ps-item">Roadmap Item (optional)</label>
            <select
              id="ps-item"
              className="input"
              value={form.itemId}
              onChange={(e) => setForm({ ...form, itemId: e.target.value })}
            >
              <option value="">— none / custom session —</option>
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.title}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="ps-title">Session Title</label>
            <input
              id="ps-title"
              className="input"
              maxLength={200}
              placeholder={items.find((i) => String(i.id) === form.itemId)?.title || 'e.g. Python functions & data structures drills'}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="ps-date">Target Day</label>
            <select
              id="ps-date"
              className="input"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            >
              {week.days.map((d) => (
                <option key={d.date} value={d.date}>
                  {dayName(d.date)} {d.date === week.today ? '(Today)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="ps-min">Duration (Minutes)</label>
            <input
              id="ps-min"
              className="input"
              type="number"
              min="10"
              max="600"
              step="5"
              value={form.minutes}
              onChange={(e) => setForm({ ...form, minutes: e.target.value })}
            />
          </div>
        </div>

        <button className="btn btn-ghost" type="submit" disabled={adding}>
          {adding ? 'Adding Session…' : '+ Schedule Session'}
        </button>
      </form>

      {/* Filter Tabs */}
      <div className="row-between" style={{ marginTop: '0.5rem' }}>
        <div className="row" style={{ gap: '0.4rem' }}>
          <span className="small muted">Filter:</span>
          {[
            ['all', `All (${s.sessionsTotal})`],
            ['planned', 'Pending'],
            ['done', `Done (${s.sessionsDone})`],
            ['skipped', 'Skipped'],
          ].map(([val, labelText]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              className={`badge ${filter === val ? 'badge-imp-2' : ''}`}
              style={{
                cursor: 'pointer',
                background: filter === val ? 'rgba(124, 92, 255, 0.4)' : undefined,
                border: '1px solid var(--border)',
              }}
            >
              {labelText}
            </button>
          ))}
        </div>
      </div>

      {/* Week Grid */}
      <div className="week-grid">
        {week.days.map((d) => {
          const daySessions = d.sessions.filter((sess) => (filter === 'all' ? true : sess.status === filter));
          const dayPlanned = d.sessions.filter((sess) => sess.status !== 'skipped').reduce((sum, s) => sum + s.plannedMinutes, 0);
          const dayCompleted = d.sessions.filter((sess) => sess.status === 'done').reduce((sum, s) => sum + s.completedMinutes, 0);
          const hasPending = d.sessions.some((sess) => sess.status === 'planned');

          return (
            <div className={d.date === week.today ? 'card day today' : 'card day'} key={d.date}>
              <div className="row-between" style={{ marginBottom: '0.4rem' }}>
                <h3>
                  {dayName(d.date)}
                  {d.date === week.today && (
                    <span className="badge badge-imp-2" style={{ marginLeft: '0.4rem' }}>
                      Today
                    </span>
                  )}
                </h3>
                {dayPlanned > 0 && (
                  <span className="small muted">
                    {dayCompleted}/{dayPlanned}m
                  </span>
                )}
              </div>

              {daySessions.length === 0 ? (
                <p className="muted small" style={{ fontStyle: 'italic', margin: '0.8rem 0' }}>
                  No sessions scheduled.
                </p>
              ) : (
                daySessions.map((sess) => (
                  <SessionRow
                    key={sess.id}
                    session={sess}
                    busy={busyId === sess.id}
                    onChange={async (change) => {
                      setBusyId(sess.id);
                      await run(() => updateStudySession(sess.id, change));
                      setBusyId(null);
                    }}
                    onDelete={async () => {
                      setBusyId(sess.id);
                      await run(() => deleteStudySession(sess.id));
                      setBusyId(null);
                    }}
                  />
                ))
              )}

              {/* Day Actions */}
              <div className="row" style={{ marginTop: '0.75rem', gap: '0.4rem' }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                  onClick={() => setForm((f) => ({ ...f, date: d.date }))}
                  title={`Select ${dayName(d.date)} in form`}
                >
                  + Add to Day
                </button>
                {hasPending && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', color: 'var(--good)' }}
                    onClick={() => onMarkDayDone(d.date)}
                    title="Mark all pending sessions today as done"
                  >
                    ✓ Mark Day Done
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 8-Week Historical Performance */}
      <div className="card">
        <div className="row-between">
          <h2>8-Week Historical Trend</h2>
          <span className="small muted">Target: {hours(s.targetMinutes)} per week</span>
        </div>
        <p className="muted small" style={{ marginBottom: '1rem' }}>
          Weekly completed hours against your study target over the past two months.
        </p>
        <WeeklyBars weeks={week.history} targetMinutes={s.targetMinutes} />
      </div>
    </div>
  );
}
