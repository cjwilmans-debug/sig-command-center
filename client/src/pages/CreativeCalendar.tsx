/*
 * Creative Calendar — Content and event calendar
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { calendarEvents } from '@/lib/gapMockData';
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CreativeCalendar() {
  const { selectedBrandId } = useBrand();
  const [currentMonth, setCurrentMonth] = useState(1); // Feb = 1
  const [currentYear, setCurrentYear] = useState(2026);

  const events = useMemo(() => {
    let data = calendarEvents;
    if (selectedBrandId) data = data.filter(e => !e.brandId || e.brandId === selectedBrandId);
    return data;
  }, [selectedBrandId]);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  const getEventsForDay = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const today = new Date();
  const isToday = (day: number) => today.getDate() === day && today.getMonth() === currentMonth && today.getFullYear() === currentYear;

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
              Creative Calendar
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">Content deadlines, launches, promotions, and Amazon events</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Event
          </button>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between">
          <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-accent/20 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h2 className="text-sm font-semibold">{MONTHS[currentMonth]} {currentYear}</h2>
          <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-accent/20 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4">
          {[
            { label: 'Amazon Event', color: '#F59E0B' },
            { label: 'Launch', color: '#3B82F6' },
            { label: 'Content Deadline', color: '#EF4444' },
            { label: 'Promotion', color: '#8B5CF6' },
            { label: 'Review', color: '#10B981' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
              <span className="text-[10px] text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="rounded-xl border border-border/30 overflow-hidden" style={{ background: 'oklch(0.14 0.025 260 / 60%)' }}>
          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-border/20" style={{ background: 'oklch(0.12 0.025 260)' }}>
            {DAYS.map(day => (
              <div key={day} className="p-2.5 text-center text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{day}</div>
            ))}
          </div>
          {/* Day Cells */}
          <div className="grid grid-cols-7">
            {blanks.map(i => <div key={`b-${i}`} className="min-h-[100px] border-r border-b border-border/10 p-2" />)}
            {days.map(day => {
              const dayEvents = getEventsForDay(day);
              return (
                <div key={day} className={cn("min-h-[100px] border-r border-b border-border/10 p-2 hover:bg-accent/5 transition-colors",
                  isToday(day) && "bg-[oklch(0.55_0.25_290_/_5%)]")}>
                  <div className={cn("text-xs font-medium mb-1", isToday(day) ? "text-[oklch(0.65_0.20_290)]" : "text-muted-foreground")}>
                    {isToday(day) ? (
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[oklch(0.55_0.25_290)] text-white text-[10px]">{day}</span>
                    ) : day}
                  </div>
                  <div className="space-y-0.5">
                    {dayEvents.map(event => (
                      <div key={event.id} className="px-1.5 py-0.5 rounded text-[9px] font-medium truncate cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: `${event.color}20`, color: event.color }}>
                        {event.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
          <h3 className="text-sm font-semibold mb-3">Upcoming Events</h3>
          <div className="space-y-2">
            {events.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6).map(event => (
              <div key={event.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/10 transition-colors">
                <div className="w-2 h-8 rounded-full" style={{ backgroundColor: event.color }} />
                <div className="flex-1">
                  <div className="text-xs font-medium">{event.title}</div>
                  <div className="text-[10px] text-muted-foreground">{event.brand || 'All Brands'} · {event.date}</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-medium capitalize" style={{ backgroundColor: `${event.color}15`, color: event.color }}>
                  {event.type.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
