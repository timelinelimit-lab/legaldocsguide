import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import type {Props} from '@theme-original/DocSidebar/Desktop/CollapseButton';
import styles from './styles.module.css';

export default function CollapseButton({onClick}: Props): ReactNode {
  return (
    <button
      type="button"
      title={translate({
        id: 'theme.docs.sidebar.collapseButtonTitle',
        message: 'Thu gọn thanh bên',
        description: 'The title attribute for collapse button of doc sidebar',
      })}
      aria-label={translate({
        id: 'theme.docs.sidebar.collapseButtonAriaLabel',
        message: 'Thu gọn thanh bên',
        description: 'The title attribute for collapse button of doc sidebar',
      })}
      className={clsx(styles.collapseSidebarButton)}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={styles.collapseSidebarButtonIcon}
        aria-hidden="true"
      >
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
      </svg>
    </button>
  );
}
