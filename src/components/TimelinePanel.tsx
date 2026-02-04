import { useState } from 'react';
import { TimelineEntry } from '../types';

interface TimelinePanelProps {
  timeline: TimelineEntry[];
  onChange: (timeline: TimelineEntry[]) => void;
}

const eventTypes: Array<{ value: TimelineEntry['type']; label: string; icon: string }> = [
  { value: 'onset', label: 'Symptom Onset', icon: '🔴' },
  { value: 'change', label: 'Status Change', icon: '📊' },
  { value: 'trigger', label: 'Trigger/Event', icon: '⚡' },
  { value: 'visit', label: 'Clinical Visit', icon: '🏥' },
];

export default function TimelinePanel({ timeline, onChange }: TimelinePanelProps) {
  const [newEntry, setNewEntry] = useState<TimelineEntry>({
    date: new Date().toISOString().split('T')[0],
    event: '',
    type: 'onset',
  });

  const addEntry = () => {
    if (newEntry.event.trim()) {
      onChange([...timeline, newEntry]);
      setNewEntry({
        date: new Date().toISOString().split('T')[0],
        event: '',
        type: 'onset',
      });
    }
  };

  const removeEntry = (index: number) => {
    onChange(timeline.filter((_, i) => i !== index));
  };

  const sortedTimeline = [...timeline].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-2xl">📅</span>
        Timeline
      </h2>

      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
          <input
            type="date"
            value={newEntry.date}
            onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
            className="input-field text-sm"
          />
          <select
            value={newEntry.type}
            onChange={(e) => setNewEntry({ ...newEntry, type: e.target.value as TimelineEntry['type'] })}
            className="input-field text-sm"
          >
            {eventTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.icon} {type.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newEntry.event}
            onChange={(e) => setNewEntry({ ...newEntry, event: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && addEntry()}
            className="input-field text-sm"
            placeholder="Event description..."
          />
        </div>
        <button onClick={addEntry} className="btn-primary w-full">
          Add Timeline Entry
        </button>
      </div>

      <div className="space-y-2">
        {sortedTimeline.length === 0 ? (
          <div className="text-center text-gray-400 py-4 text-sm">
            No timeline entries yet. Add events to track symptom progression.
          </div>
        ) : (
          sortedTimeline.map((entry, index) => {
            const typeInfo = eventTypes.find(t => t.value === entry.type);
            return (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="text-2xl">{typeInfo?.icon}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-gray-800">{entry.event}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(entry.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })} • {typeInfo?.label}
                      </div>
                    </div>
                    <button
                      onClick={() => removeEntry(timeline.indexOf(entry))}
                      className="text-red-500 hover:text-red-700 text-xl"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
