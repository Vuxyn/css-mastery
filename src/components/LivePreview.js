"use client";
import React from 'react';
import styles from './components.module.css';

export default function LivePreview({ title, children }) {
  return (
    <div className={styles.previewContainer}>
      <div className={styles.previewHeader}>
        <span className={styles.previewTitle}>{title || 'Live Preview'}</span>
      </div>
      <div className={styles.previewCanvasWrapper}>
        <div className={styles.previewCanvas}>
          {children}
        </div>
      </div>
    </div>
  );
}
