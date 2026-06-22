import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import {
  Timer24Regular,
  CursorHover24Regular,
  DocumentSave24Regular,
  Share24Regular,
  Bot24Regular,
  WindowApps24Regular,
  Laptop24Regular,
  Lightbulb24Regular,
} from '@fluentui/react-icons';

const TrainingModules = [
  { title: 'Khởi đầu nhanh', Icon: Timer24Regular, link: '/training/welcome' },
  { title: 'Bắt đầu sử dụng Add-in', Icon: CursorHover24Regular, link: '/training/welcome' },
  { title: 'Xử lý & Lưu tài liệu', Icon: DocumentSave24Regular, link: '/training/welcome' },
  { title: 'Chia sẻ & Phối hợp', Icon: Share24Regular, link: '/training/welcome' },
  { title: 'Làm việc với C-AI Legal', Icon: Bot24Regular, link: '/training/welcome' },
  { title: 'Khai thác tối đa Word', Icon: WindowApps24Regular, link: '/training/welcome' },
  { title: 'Làm việc từ xa', Icon: Laptop24Regular, link: '/training/welcome' },
  { title: 'Các tính năng nổi bật', Icon: Lightbulb24Regular, link: '/training/welcome' },
];

export default function VideoTrainingHome() {
  return (
    <Layout
      title="Video Hướng dẫn"
      description="Học cách sử dụng C-AI Legal qua video hướng dẫn trực quan">
      <main className="container">
        <h1 className="ms-training-title">Video hướng dẫn C-AI Legal</h1>

        <div className="row" style={{ marginBottom: '4rem' }}>
          {TrainingModules.map((item, idx) => (
            <div key={idx} className={clsx('col col--3')}>
              <Link to={item.link} className="ms-training-card">
                <div className="ms-training-card__box">
                  <item.Icon style={{ width: 48, height: 48 }} />
                </div>
                <div className="ms-training-card__text">{item.title}</div>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
