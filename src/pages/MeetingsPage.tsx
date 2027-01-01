import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs } from '../components/ui/Tabs';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { MeetingRow } from '../components/ui/MeetingRow';
import { getIcon } from '../config/icons';
import { useWorkspace } from '../context/WorkspaceContext';
import { createMeeting, fetchMeetings } from '../services/api';
import type { Meeting, MeetingStatus } from '../types';

const TABS: MeetingStatus[] = ['Upcoming', 'Scheduled', 'Completed'];

// A small static month grid for May 2027 (demo-fixed to match the wireframe's sample dates).
const CALENDAR_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const HIGHLIGHTED_DAYS = new Set([18, 24, 26]);
const TODAY = 24;

/** SCREEN 6: Meetings & Collaboration Center — list + calendar panel + filters, matching the wireframe. */
export function MeetingsPage() {
  const { showToast } = useWorkspace();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [tab, setTab] = useState<MeetingStatus>('Upcoming');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', with: '', date: '28 May', time: '03:00 PM', type: 'Video Call' });

  const ChevronIcon = getIcon('ChevronDown');
  const CalendarIcon = getIcon('Calendar');

  useEffect(() => {
    fetchMeetings().then(setMeetings);
  }, []);

  const visible = useMemo(() => meetings.filter((m) => m.status === tab), [meetings, tab]);

  const handleAddMeeting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.with.trim()) return;
    const updated = await createMeeting(form);
    setMeetings(updated);
    setShowModal(false);
    setForm({ title: '', with: '', date: '28 May', time: '03:00 PM', type: 'Video Call' });
    setTab('Upcoming');
    showToast('Meeting scheduled successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Meetings &amp; Collaboration Center</h1>
          <p className="text-sm text-slate-500">Coordinate cross-role meetings, notes, and follow-ups</p>
        </div>
        <Button onClick={() => setShowModal(true)} iconName="Plus" className="bg-teal-600 hover:bg-teal-700">
          New Meeting
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-5">
          <Tabs tabs={TABS} active={tab} onChange={(t) => setTab(t as MeetingStatus)} activeClass="bg-teal-600 text-white" />

          <div className="grid md:grid-cols-2 gap-5">
            {visible.length === 0 && <EmptyState title={`No ${tab.toLowerCase()} meetings`} />}
            {visible.map((m, i) => (
              <MeetingRow key={m.id} meeting={m} index={i} onJoin={(meeting) => showToast(`Opening virtual room for ${meeting.with}`)} />
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {/* Calendar panel, matching the wireframe's monthly view with a highlighted day */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                <CalendarIcon className="w-4 h-4 text-teal-600" /> May 2027
              </h3>
              <div className="flex gap-1">
                <button className="p-1 rounded hover:bg-slate-100"><ChevronIcon className="w-3.5 h-3.5 rotate-90 text-slate-400" /></button>
                <button className="p-1 rounded hover:bg-slate-100"><ChevronIcon className="w-3.5 h-3.5 -rotate-90 text-slate-400" /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-400 mb-1">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={`${d}-${i}`}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 5 }).map((_, i) => <div key={`pad-${i}`} />)}
              {CALENDAR_DAYS.map((day) => {
                const isToday = day === TODAY;
                const hasMeeting = HIGHLIGHTED_DAYS.has(day);
                return (
                  <motion.div
                    key={day}
                    whileHover={{ scale: 1.1 }}
                    className={`relative w-7 h-7 flex items-center justify-center text-xs rounded-full cursor-pointer ${
                      isToday ? 'bg-teal-600 text-white font-bold' : hasMeeting ? 'bg-teal-50 text-teal-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {day}
                    {hasMeeting && !isToday && <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-teal-500" />}
                  </motion.div>
                );
              })}
            </div>
            <Button variant="secondary" className="w-full mt-4 text-xs" onClick={() => showToast('Opening full calendar view')}>
              View Full Calendar
            </Button>
          </Card>

          {/* Filters panel */}
          <Card className="space-y-4">
            <h3 className="font-bold text-sm text-slate-900">Filters</h3>
            <div>
              <div className="text-xs font-semibold text-slate-600 mb-1.5">Meeting Type</div>
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50">
                <option>All Types</option>
                <option>Video Call</option>
                <option>1:1 Advisory</option>
                <option>Virtual Room</option>
                <option>Project Review</option>
              </select>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-600 mb-1.5">Participants</div>
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50">
                <option>All Participants</option>
                <option>TechNova Solutions</option>
                <option>Dr. Rajesh Mehta</option>
                <option>IIT Mumbai</option>
              </select>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-600 mb-1.5">Status</div>
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50">
                <option>All Status</option>
                {TABS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </Card>
        </div>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Schedule New Meeting">
        <form onSubmit={handleAddMeeting} className="space-y-4">
          <input
            required
            placeholder="Meeting Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 text-sm border rounded-lg border-slate-200"
          />
          <input
            required
            placeholder="Participant / Organization"
            value={form.with}
            onChange={(e) => setForm({ ...form, with: e.target.value })}
            className="w-full px-3 py-2 text-sm border rounded-lg border-slate-200"
          />
          <div className="grid grid-cols-2 gap-3">
            <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-3 py-2 text-sm border rounded-lg border-slate-200" />
            <input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="px-3 py-2 text-sm border rounded-lg border-slate-200" />
          </div>
          <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">Save Meeting</Button>
        </form>
      </Modal>
    </div>
  );
}
