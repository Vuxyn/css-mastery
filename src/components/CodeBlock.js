"use client";
import React, { useState } from 'react';
import styles from './components.module.css';

export default function CodeBlock({ htmlCode, cssCode }) {
  const [activeTab, setActiveTab] = useState('css'); // 'html' or 'css'

  const copyToClipboard = () => {
    const textToCopy = activeTab === 'html' ? htmlCode : cssCode;
    navigator.clipboard.writeText(textToCopy);
  };

  return (
    <div className={styles.codeBlockContainer}>
      <div className={styles.codeBlockHeader}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'css' ? styles.active : ''}`}
            onClick={() => setActiveTab('css')}
          >
            CSS
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'html' ? styles.active : ''}`}
            onClick={() => setActiveTab('html')}
          >
            HTML
          </button>
        </div>
        <button className={styles.copyButton} onClick={copyToClipboard}>
          Copy
        </button>
      </div>
      <pre className={styles.codeContent}>
        <code>
          {activeTab === 'html' ? htmlCode : cssCode}
        </code>
      </pre>
    </div>
  );
}
