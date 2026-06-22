import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import type {Props} from '@theme-original/DocRoot/Layout/Sidebar/ExpandButton';
import styles from './styles.module.css';

export default function DocRootLayoutSidebarExpandButton({
  toggleSidebar,
}: Props): ReactNode {
  return (
    <button
      type="button"
      className={styles.expandButton}
      title={translate({
        id: 'theme.docs.sidebar.expandButtonTitle',
        message: 'Mở rộng thanh bên',
        description: 'The ARIA label and title attribute for expand button of doc sidebar',
      })}
      aria-label={translate({
        id: 'theme.docs.sidebar.expandButtonAriaLabel',
        message: 'Mở rộng thanh bên',
        description: 'The ARIA label and title attribute for expand button of doc sidebar',
      })}
      onClick={toggleSidebar}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.expandButtonIcon}
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="15" height="15" rx="2"/>
        <line x1="7.5" y1="2.5" x2="7.5" y2="17.5"/>
      </svg>
    </button>
  );
}
