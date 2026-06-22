import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import {
  Search24Regular,
  ChatHelp24Regular,
  DocumentText24Regular,
  Book24Regular,
  Filter24Regular,
  BranchCompare24Regular,
  TableSimple24Regular,
  ArrowTrending24Regular,
  ShieldLock24Regular,
  ArrowRight16Regular,
  Play16Regular,
} from '@fluentui/react-icons';

// Quick-access cards (top row) — link to real doc pages
const QuickCards = [
  {
    tag: 'TRA CỨU',
    title: 'Văn bản pháp luật',
    Icon: Search24Regular,
    link: '/docs/tra-cuu-van-ban-phap-luat/tong_quan',
  },
  {
    tag: 'TRỢ LÝ AI',
    title: 'C-AI Legal Chatbot',
    Icon: ChatHelp24Regular,
    link: '/docs/tro_ly_ai/tro_ly_ai',
  },
  {
    tag: 'KHO TÀI LIỆU',
    title: 'Quản lý tài liệu nội bộ',
    Icon: Book24Regular,
    link: '/docs/tro_ly_ai/kho_tai_lieu',
  },
  {
    tag: 'TỔNG QUAN',
    title: 'Giới thiệu hệ thống',
    Icon: DocumentText24Regular,
    link: '/docs/intro',
  },
];

// Feature cards (bottom grid) — link to real doc pages
const FeatureCards = [
  {
    title: 'Tìm kiếm nâng cao',
    desc: 'Lọc văn bản theo loại, cơ quan ban hành, tình trạng hiệu lực và khoảng thời gian chỉ trong vài giây.',
    Icon: Filter24Regular,
    link: '/docs/tra-cuu-van-ban-phap-luat/tim-kiem-nang-cao',
  },
  {
    title: 'Đồ thị quan hệ',
    desc: 'Trực quan hóa liên kết tham chiếu, sửa đổi và bãi bỏ giữa các văn bản liên quan.',
    Icon: BranchCompare24Regular,
    link: '/docs/tra-cuu-van-ban-phap-luat/do-thi-quan-he',
  },
  {
    title: 'Kết quả tìm kiếm',
    desc: 'Xem, sắp xếp và so sánh kết quả theo dạng danh sách hoặc bảng với trích dẫn điều khoản.',
    Icon: TableSimple24Regular,
    link: '/docs/tra-cuu-van-ban-phap-luat/ket-qua-tim-kiem',
  },
  {
    title: 'Luồng sử dụng tiêu biểu',
    desc: 'Hướng dẫn kịch bản từng bước từ tra cứu đến đọc văn bản gốc và chia sẻ kết quả.',
    Icon: ArrowTrending24Regular,
    link: '/docs/tra-cuu-van-ban-phap-luat/luong-su-dung-tieu-bieu',
  },
  {
    title: 'Hỏi đáp pháp lý',
    desc: 'Đặt câu hỏi tự nhiên, nhận phân tích có căn cứ pháp lý và liên kết trực tiếp đến văn bản gốc.',
    Icon: ChatHelp24Regular,
    link: '/docs/tro_ly_ai/tro_ly_ai',
  },
  {
    title: 'Bộ lọc đang áp dụng',
    desc: 'Quản lý và xoá nhanh các bộ lọc đang kích hoạt ngay trên thanh kết quả tìm kiếm.',
    Icon: ShieldLock24Regular,
    link: '/docs/tra-cuu-van-ban-phap-luat/bo-loc-ang-ap-dung-active-filters',
  },
];

function HeroBanner() {
  return (
    <div className="ms-hero">
      <div className="container">
        <div className="ms-hero__eyebrow">
          <DocumentText24Regular style={{ width: 12, height: 12 }} />
          Tài liệu kỹ thuật · C-AI Legal Platform
        </div>

        <h1 className="ms-hero__title">
          <span className="ms-hero__title-prefix">Tài liệu</span>
          C‑AI Legal
        </h1>

        <p className="ms-hero__subtitle">
          Hướng dẫn sử dụng đầy đủ cho hệ thống tra cứu, hỏi đáp pháp lý và quản lý kho tài liệu thông minh hàng đầu Việt Nam.
        </p>

        <div className="ms-hero__actions">
          <Link to="/docs/intro" className="ms-btn-primary">
            Bắt đầu ngay
            <ArrowRight16Regular style={{ width: 14, height: 14 }} />
          </Link>
          <Link to="/training" className="ms-btn-secondary">
            <Play16Regular style={{ width: 14, height: 14 }} />
            Xem video hướng dẫn
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      title="Tài liệu C-AI Legal"
      description="Hướng dẫn sử dụng hệ thống C-AI Legal — tra cứu pháp luật, trợ lý AI và kho tài liệu">

      <HeroBanner />

      <main className="container ms-cards-section">

        {/* Quick Access */}
        <section style={{ marginBottom: '3rem' }}>
          <p className="ms-section-label">Truy cập nhanh</p>
          <div className="row">
            {QuickCards.map((item, idx) => (
              <div key={idx} className={clsx('col col--3', 'margin-bottom--md')}>
                <Link to={item.link} className="ms-card-fluent ms-card-horizontal">
                  <div className="ms-card-horizontal__icon">
                    <item.Icon style={{ width: 20, height: 20 }} />
                  </div>
                  <div>
                    <div className="ms-card-horizontal__tag">{item.tag}</div>
                    <h3 className="ms-card-horizontal__title">{item.title}</h3>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Guides */}
        <section>
          <p className="ms-section-label">Hướng dẫn tính năng</p>
          <h2 className="ms-section-title">Khám phá theo nghiệp vụ</h2>
          <div className="row">
            {FeatureCards.map((item, idx) => (
              <div key={idx} className={clsx('col col--4', 'margin-bottom--lg')}>
                <Link to={item.link} className="ms-card-fluent ms-card-vertical">
                  <div className="ms-card-vertical__icon">
                    <item.Icon style={{ width: 20, height: 20 }} />
                  </div>
                  <h3 className="ms-card-vertical__title">{item.title}</h3>
                  <p className="ms-card-vertical__desc">{item.desc}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>

      </main>
    </Layout>
  );
}
