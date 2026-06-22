import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Play24Filled, CaretRight16Filled } from '@fluentui/react-icons';

export default function WelcomeVideo() {
  return (
    <Layout title="Welcome to C-AI Legal" description="Video hướng dẫn tổng quan">
      <div className="ms-article-container">
        
        <h1 className="ms-article-header">Welcome to C-AI Legal</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', color: 'var(--ms-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          <CaretRight16Filled style={{ marginRight: '4px' }}/> Applies To: C-AI Word Add-in, Enterprise
        </div>

        {/* Khung Video Placeholder */}
        <div className="ms-video-player">
          {/* Ở môi trường thực tế, bạn có thể thay <div> này bằng thẻ <video> hoặc <iframe> YouTube */}
          <div className="ms-play-btn">
            <Play24Filled style={{ width: '32px', height: '32px' }} />
          </div>
        </div>

        {/* Nội dung bài viết */}
        <div className="ms-article-content">
          <p>
            C-AI Legal là một ứng dụng Add-in trên Microsoft Word giúp đội ngũ pháp lý của bạn duy trì sự có tổ chức và xử lý hợp đồng tự động—tất cả ở cùng một nơi. Dưới đây là cái nhìn nhanh về các tính năng chính:
          </p>

          <ul>
            <li>
              <strong>Bóc tách thông tin (IDP)</strong> - Tự động trích xuất các điều khoản, thời hạn và giá trị hợp đồng từ file PDF/Word được tải lên.
            </li>
            <li>
              <strong>Kiểm toán & So sánh</strong> - Xem mọi thay đổi giữa các phiên bản tài liệu. Tính năng này đồng bộ trực tiếp với dữ liệu lịch sử chỉnh sửa.
            </li>
            <li>
              <strong>Trợ lý AI</strong> - Trong một số trường hợp, nếu tổ chức của bạn đã thiết lập kết nối API, bạn có thể tra cứu luật trực tiếp ngay trên khung chat của Word.
            </li>
            <li>
              <strong>Hoạt động</strong> - Bắt kịp tất cả các cảnh báo rủi ro pháp lý, thông báo và đề xuất sửa đổi chưa đọc.
            </li>
          </ul>

          <p>
            Sử dụng thanh công cụ ở góc phải màn hình Word để tìm kiếm các điều khoản cụ thể, thực hiện hành động nhanh và khởi chạy các kịch bản kiểm duyệt.
          </p>

          <hr className="ms-article-divider" />

          {/* Section: Tải ứng dụng */}
          <h3>Get the app you want</h3>
          <div className="row" style={{ marginTop: '1.5rem' }}>
            <div className="col col--6">
              <ul style={{ listStyleType: 'square', paddingLeft: '1.2rem' }}>
                <li style={{ marginBottom: '1rem' }}>
                  <Link href="#">Download C-AI Add-in</Link> for your desktop (Windows or macOS).
                </li>
                <li>
                  Or just use C-AI on the web at <Link href="#">https://c-ai.clegal.vn</Link>.
                </li>
              </ul>
            </div>
            <div className="col col--6">
              {/* Giả lập hình ảnh minh họa bằng một khối màu xám */}
              <div style={{ width: '100%', height: '180px', backgroundColor: '#f3f2f1', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a19f9d' }}>
                [ App Mockup Image ]
              </div>
            </div>
          </div>

          <hr className="ms-article-divider" />

          {/* Section: Want more? */}
          <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '1rem' }}>Want more?</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <Link href="#">C-AI Legal help</Link>
            <Link href="#">C-AI Legal Quick Start</Link>
          </div>

        </div>
      </div>
    </Layout>
  );
}