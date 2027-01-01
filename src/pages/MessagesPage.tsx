import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tabs } from '../components/ui/Tabs';
import { getIcon } from '../config/icons';
import { fetchConversations, markThreadRead, sendMessage } from '../services/api';
import type { Conversation } from '../types';

const TABS = ['All', 'Unread', 'Mentions', 'Archived'];

/** SCREEN 12: Messages & Communication Center — tabs + conversation list + chat thread, matching the wireframe. */
export function MessagesPage() {
  const [conversations, setConversations] = useState<Record<string, Conversation>>({});
  const [activeThreadId, setActiveThreadId] = useState<string>('');
  const [draft, setDraft] = useState('');
  const [tab, setTab] = useState('All');

  const PaperclipIcon = getIcon('Paperclip');
  const SendIcon = getIcon('Send');

  useEffect(() => {
    fetchConversations().then((data) => {
      setConversations(data);
      const firstId = Object.keys(data)[0];
      if (firstId) setActiveThreadId(firstId);
    });
  }, []);

  const totalUnread = Object.values(conversations).reduce((sum, c) => sum + c.unread, 0);
  const activeThread = conversations[activeThreadId];

  const visibleConversations = useMemo(() => {
    const all = Object.values(conversations);
    if (tab === 'Unread') return all.filter((c) => c.unread > 0);
    if (tab === 'Archived') return [];
    return all; // 'All' and 'Mentions' (demo: mentions shows everyone too)
  }, [conversations, tab]);

  const openThread = async (id: string) => {
    setActiveThreadId(id);
    const updated = await markThreadRead(id);
    setConversations(updated);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeThreadId) return;
    const updated = await sendMessage(activeThreadId, draft.trim());
    setConversations(updated);
    setDraft('');
  };

  if (!activeThread) {
    return <div className="text-sm text-slate-400 py-20 text-center">Loading conversations…</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid lg:grid-cols-3 min-h-[560px]"
    >
      <div className="border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <h1 className="font-bold text-slate-900">Acme • Project Messages</h1>
          <div className="text-[11px] text-slate-500 mt-1">
            Unread {String(totalUnread).padStart(2, '0')} • Mentions 02 • Files 12 • Participants 08
          </div>
          <div className="mt-3">
            <Tabs tabs={TABS} active={tab} onChange={setTab} activeClass="bg-blue-600 text-white" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {visibleConversations.length === 0 && (
            <div className="p-6 text-center text-xs text-slate-400">No conversations in this view.</div>
          )}
          {visibleConversations.map((c, i) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => openThread(c.id)}
              className={`w-full p-4 text-left hover:bg-slate-50 flex items-start gap-3 ${activeThreadId === c.id ? 'bg-blue-50/70' : ''}`}
            >
              <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center shrink-0">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-sm text-slate-900 truncate">{c.name}</span>
                  {c.unread > 0 && (
                    <span className="bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shrink-0">
                      {c.unread}
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 mt-0.5 truncate">{c.role} • {c.subtitle}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 flex flex-col">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div className="font-bold text-sm">{activeThread.name}</div>
            <div className="text-xs text-slate-500">{activeThread.role}</div>
          </div>
          <div className="flex items-center gap-2 text-xs bg-slate-100 px-3 py-1.5 rounded-lg">
            <PaperclipIcon className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-medium">Test_Report_v1.pdf • 2.4 MB</span>
          </div>
        </div>

        <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-slate-50/50">
          <AnimatePresence initial={false}>
            {activeThread.messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex flex-col ${m.mine ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-md px-4 py-2.5 rounded-2xl text-sm ${m.mine ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-800'}`}>
                  {m.text}
                </div>
                <span className="text-[10px] text-slate-400 mt-1">{m.sender} • {m.time}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-3 bg-amber-50 border-t border-amber-200 text-xs text-amber-800 px-4">
          <strong>Next action:</strong> Confirm test results and schedule the next review meeting.
        </div>

        <form onSubmit={handleSend} className="p-3 border-t border-slate-200 flex gap-2 bg-white">
          <button type="button" className="p-2 rounded-xl text-slate-400 hover:bg-slate-100" aria-label="Attach file">
            <PaperclipIcon className="w-4 h-4" />
          </button>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a context-linked message..."
            className="flex-1 px-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <SendIcon className="w-4 h-4" /> Send
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
