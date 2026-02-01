import React, { useMemo, useState } from 'react';

const daysOfWeek = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
];

const RecurrencePatternGenerator = () => {
  const [pattern, setPattern] = useState('daily');
  const [time, setTime] = useState('10:30'); // HH:mm (24h)
  const [selectedDays, setSelectedDays] = useState([]); // weekly
  const [date, setDate] = useState(1); // monthly day 1–31

  const handlePatternChange = (e) => {
    const next = e.target.value;
    setPattern(next);
    // reset non-applicable fields for clarity
    if (next === 'daily') {
      setSelectedDays([]);
    } else if (next === 'weekly') {
      // keep time; days start empty
      setSelectedDays([]);
    } else if (next === 'monthly') {
      setSelectedDays([]);
      if (date < 1 || date > 31) setDate(1);
    }
  };

  const handleTimeChange = (e) => setTime(e.target.value || '00:00');

  const handleDayChange = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleDateChange = (e) => {
    const n = Number(e.target.value);
    if (Number.isNaN(n)) return;
    const clamped = Math.min(31, Math.max(1, n));
    setDate(clamped);
  };

  const getOrdinalSuffix = (n) => {
    const v = n % 100;
    if (v >= 11 && v <= 13) return `${n}th`;
    switch (n % 10) {
      case 1: return `${n}st`;
      case 2: return `${n}nd`;
      case 3: return `${n}rd`;
      default: return `${n}th`;
    }
  };

  const generateDescription = useMemo(() => {
    if (pattern === 'daily') {
      return `Runs every day at ${time}.`;
    }
    if (pattern === 'weekly') {
      if (selectedDays.length === 0) {
        return `Runs every week at ${time}.`;
      }
      const daysText = selectedDays.sort(
        (a, b) => daysOfWeek.indexOf(a) - daysOfWeek.indexOf(b)
      ).join(', ');
      return `Runs every week on ${daysText} at ${time}.`;
    }
    // monthly
    return `Runs every month on the ${getOrdinalSuffix(date)} day at ${time}.`;
  }, [pattern, time, selectedDays, date]);

  return (
    <div className="recurrence-form">
      <div className="form-group">
        <label htmlFor="pattern">Recurrence Pattern</label>
        <select id="pattern" value={pattern} onChange={handlePatternChange}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="time">Time</label>
        <input
          type="time"
          id="time"
          className="time-input"
          value={time}
          onChange={handleTimeChange}
        />
      </div>

      {pattern === 'weekly' && (
        <div className="form-group">
          <label>Days of Week</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {daysOfWeek.map((d) => (
              <label key={d} style={{ display: 'inline-flex', gap: 4 }}>
                <input
                  type="checkbox"
                  checked={selectedDays.includes(d)}
                  onChange={() => handleDayChange(d)}
                />
                {d}
              </label>
            ))}
          </div>
        </div>
      )}

      {pattern === 'monthly' && (
        <div className="form-group">
          <label htmlFor="date">Day of Month</label>
          <input
            id="date"
            type="number"
            min={1}
            max={31}
            value={date}
            onChange={handleDateChange}
            style={{ width: 90 }}
          />
        </div>
      )}

      <div className="description">
        <h3>Generated Description:</h3>
        <p>{generateDescription}</p>
      </div>
    </div>
  );
};

export default RecurrencePatternGenerator;