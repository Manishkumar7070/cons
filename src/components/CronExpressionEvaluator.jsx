import React, { useMemo, useState } from 'react';

const CronExpressionEvaluator = () => {
  const [input, setInput] = useState('* * * * * *');
  const [parts, setParts] = useState(['*', '*', '*', '*', '*', '*']);
  const [invalid, setInvalid] = useState(false);

  const handleInputChange = (e) => {
    const raw = e.target.value;
    setInput(raw);

    // normalize whitespace, tolerate extra spaces
    const tokens = raw.trim().split(/\s+/).filter(Boolean);

    if (tokens.length !== 6) {
      setParts(['*', '*', '*', '*', '*', '*']);
      setInvalid(raw.trim().length > 0); // only mark invalid when something is typed
      return;
    }

    setInvalid(false);
    setParts(tokens.map(t => t.trim()));
  };

  const labels = useMemo(
    () => ['Seconds', 'Minutes', 'Hours', 'Days', 'Month', 'Day of Week'],
    []
  );

  return (
    <div className="cron-evaluator">
      <div className="cron-inputs">
        <label htmlFor="cronInput">Cron Expression</label>
        <input
          type="text"
          id="cronInput"
          value={input}
          onChange={handleInputChange}
          placeholder="e.g., 0 */5 * * * *"
        />
      </div>

      <div className="cron-fields-preview">
        <h4>Parsed Fields</h4>
        {labels.map((label, idx) => {
          const value = parts[idx] ?? '*';
          const active = value !== '*';
          return (
            <div className="cron-field" key={label}>
              <strong>{label}:</strong> {value} {active ? '(active)' : ''}
            </div>
          );
        })}
        {invalid && (
          <div className="field-indicator" style={{ color: 'crimson' }}>
            Invalid cron format. Expected 6 space-separated fields.
          </div>
        )}
      </div>
    </div>
  );
};

export default CronExpressionEvaluator;