import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

// Cấu trúc dữ liệu cho các thẻ tính năng theo phong cách Microsoft
type FeatureItem = {
  title: string;
  icon: string;
  description: ReactNode;
  link: string;
  linkLabel: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Bắt đầu nhanh',
    icon: '🚀',
    description: (
      <>
        Hướng dẫn cài đặt và thiết lập Add-in C-AI Legal trên Microsoft Word dành cho người dùng mới.
      </>
    ),
    link: '/docs/intro',
    linkLabel: 'Xem hướng dẫn cài đặt',
  },
  {
    title: 'Xử lý tài liệu (IDP)',
    icon: '📄',
    description: (
      <>
        Tìm hiểu cách hệ thống AI bóc tách, trích xuất và phân tích dữ liệu tự động từ các hợp đồng pháp lý.
      </>
    ),
    link: '/docs/tinh-nang/idp',
    linkLabel: 'Tìm hiểu tính năng',
  },
  {
    title: 'Kiểm toán & So sánh',
    icon: '⚖️',
    description: (
      <>
        Sử dụng AI để đối chiếu các phiên bản tài liệu, phát hiện điểm sai lệch và đánh giá rủi ro pháp lý.
      </>
    ),
    link: '/docs/tinh-nang/kiem-toan',
    linkLabel: 'Xem cách hoạt động',
  },
  {
    title: 'Tài liệu Kỹ thuật (API)',
    icon: '⚙️',
    description: (
      <>
        Tài liệu dành cho lập trình viên, hướng dẫn tích hợp hệ thống qua API và thư viện Office.js.
      </>
    ),
    link: '/docs/api',
    linkLabel: 'Tài liệu dành cho Dev',
  },
];

// Component hiển thị từng Thẻ (Fluent Card)
function Feature({title, icon, description, link, linkLabel}: FeatureItem) {
  return (
    <div className={clsx('col col--6', 'margin-bottom--lg')}>
      {/* Sử dụng class ms-card đã định nghĩa trong custom.css */}
      <Link to={link} className="ms-card">
        <div className="ms-card__icon">{icon}</div>
        <Heading as="h3" className="ms-card__title">{title}</Heading>
        <p className="ms-card__desc">{description}</p>
        <div className="ms-card__link">{linkLabel} &rarr;</div>
      </Link>
    </div>
  );
}

// Hàm render chính cho Component
export default function HomepageFeatures(): ReactNode {
  return (
    <section className="ms-features">
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}