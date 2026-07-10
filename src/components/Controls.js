"use client";
import React from 'react';
import styles from './components.module.css';

export default function Controls({ config, values, onChange }) {
  return (
    <div className={styles.controlsContainer}>
      {config.map((ctrl) => (
        <div key={ctrl.id} className={styles.controlGroup}>
          <label className={styles.controlLabel} htmlFor={ctrl.id}>
            {ctrl.label}
          </label>
          
          {ctrl.type === 'select' && (
            <select
              id={ctrl.id}
              className={styles.select}
              value={values[ctrl.id]}
              onChange={(e) => onChange(ctrl.id, e.target.value)}
            >
              {ctrl.options.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          )}

          {ctrl.type === 'range' && (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                id={ctrl.id}
                type="range"
                className={styles.input}
                min={ctrl.min}
                max={ctrl.max}
                step={ctrl.step || 1}
                value={parseFloat(values[ctrl.id]) || 0}
                onChange={(e) => onChange(ctrl.id, e.target.value + (ctrl.unit || 'px'))}
              />
              <span className={styles.controlLabel} style={{ minWidth: '40px' }}>
                {values[ctrl.id]}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
