import React from 'react';
import { useLocation } from '@docusaurus/router';

/* ────────────────────────────────────────────────────────────────
   SVG Social Icons
   ──────────────────────────────────────────────────────────────── */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 5.895 5.45-5.895zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────────
   Navigation Data
   ──────────────────────────────────────────────────────────────── */
const NAV_COLS = [
  {
    title: 'Về C-AI Legal',
    items: [
      { label: 'Giới thiệu hệ sinh thái', href: 'https://clegal.vn' },
      { label: 'Đội ngũ chuyên gia',       href: 'https://clegal.vn' },
      { label: 'Cơ hội nghề nghiệp',       href: 'https://clegal.vn' },
      { label: 'Tin tức & Sự kiện',         href: 'https://clegal.vn' },
    ],
  },
  {
    title: 'Giải pháp',
    items: [
      { label: 'Trợ lý ảo pháp lý',   href: 'https://clegal.vn' },
      { label: 'Rà soát hợp đồng AI', href: 'https://clegal.vn' },
      { label: 'So sánh văn bản AI',   href: 'https://clegal.vn' },
      { label: 'Tra cứu VBQPPL',       href: 'https://clegal.vn' },
    ],
  },
  {
    title: 'Hỗ trợ',
    items: [
      { label: 'Trung tâm trợ giúp',   href: 'https://clegal.vn' },
      { label: 'Hướng dẫn sử dụng',    href: '/docs/intro' },
      { label: 'Bảng giá dịch vụ',     href: 'https://clegal.vn' },
      { label: 'Liên hệ hỗ trợ',       href: 'mailto:support@copenai.vn' },
    ],
  },
  {
    title: 'Chính sách',
    items: [
      { label: 'Chính sách bảo mật',          href: 'https://clegal.vn' },
      { label: 'Chính sách thanh toán',        href: 'https://clegal.vn' },
      { label: 'Chính sách vận chuyển',        href: 'https://clegal.vn' },
      { label: 'Hướng dẫn thanh toán VNPAY',  href: 'https://clegal.vn' },
    ],
  },
];

const SOCIAL_LINKS = [
  { href: 'https://facebook.com/clegal',   label: 'Facebook',   Icon: FacebookIcon  },
  { href: 'https://linkedin.com/company/clegal', label: 'LinkedIn',  Icon: LinkedInIcon  },
  { href: 'https://twitter.com/clegal',    label: 'X (Twitter)', Icon: XIcon         },
  { href: 'https://instagram.com/clegal',  label: 'Instagram',  Icon: InstagramIcon  },
  { href: 'https://tiktok.com/@clegal',    label: 'TikTok',     Icon: TikTokIcon     },
];

/* ────────────────────────────────────────────────────────────────
   Bộ Công Thương badge (CSS-drawn shield)
   ──────────────────────────────────────────────────────────────── */
function BctBadge() {
  return (
    <div className="cl-badge-bct" title="Đã thông báo với Bộ Công Thương">
      <svg className="cl-badge-bct__shield" viewBox="0 0 36 40" fill="none" aria-hidden="true">
        <path
          d="M18 1L3 7.5V20c0 9.5 6.5 18.3 15 20.5C27.5 38.3 34 29.5 34 20V7.5L18 1z"
          fill="#1565C0"
        />
        <path
          d="M11 20.5l5 5 9-10"
          stroke="white"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="cl-badge-bct__text">
        <span>ĐÃ THÔNG BÁO</span>
        <span>BỘ CÔNG THƯƠNG</span>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   Slim Docs Footer (Microsoft Learn style)
   ──────────────────────────────────────────────────────────────── */

function SlimFooter() {
  return (
    <footer className="cl-footer cl-footer--slim">
      <div className="cl-footer__bottom">
        <div className="container cl-footer__bottom-row">
          <div className="cl-footer__social" aria-label="Mạng xã hội">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="cl-social-icon"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
          <div className="cl-footer__copy">
            <p>
              C-AI LEGAL là giải pháp SaaS hàng đầu về nghiệp vụ Pháp lý &amp; Doanh nghiệp
              tại Việt Nam, thuộc hệ sinh thái chuyên sâu của C-OpenAI.
            </p>
            <p>© 2026 C-AI LEGAL BY C-OPENAI. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────────────────────
   Footer Component
   ──────────────────────────────────────────────────────────────── */
export default function Footer() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/docs') || pathname.startsWith('/training')) return <SlimFooter />;

  return (
    <footer className="cl-footer">

      {/* ── Top: brand info + nav columns ── */}
      <div className="cl-footer__top">
        <div className="container cl-footer__grid">

          {/* Brand / company info */}
          <div className="cl-footer__brand">

            {/* Logo */}
            <div className="cl-footer__logo-wrap">
              <img
                src="https://clegal.vn/assets/C-AILegalLogo--hBk1ia8.png"
                alt="C-AI Legal logo"
                className="cl-footer__logo-img"
              />
            </div>

            {/* Company name */}
            <p className="cl-footer__company">CÔNG TY CỔ PHẦN CMC OPENAI</p>

            {/* Structured info */}
            <ul className="cl-footer__info">
              <li>
                <span className="cl-info-label">MÃ SỐ THUẾ</span>
                {' '}<strong>0111183616</strong>
                {' · '}NGÀY CẤP:{' '}<strong>19/08/2025</strong>
              </li>
              <li>
                <span className="cl-info-label">NƠI CẤP</span>
                {' '}Sở Kế hoạch và Đầu tư TP. Hà Nội
              </li>
              <li>
                <span className="cl-info-label">EMAIL</span>
                {' '}
                <a href="mailto:support@copenai.vn" className="cl-footer__email">
                  support@copenai.vn
                </a>
              </li>
              <li>
                <span className="cl-info-label">ĐỊA CHỈ</span>
                {' '}CMC Tower, Số 11 phố Duy Tân, Phường Cầu Giấy, Quận Cầu Giấy, Hà Nội
              </li>
            </ul>

            <BctBadge />
          </div>

          {/* Navigation columns */}
          <nav className="cl-footer__nav" aria-label="Footer">
            {NAV_COLS.map((col) => (
              <div key={col.title} className="cl-footer__col">
                <h4 className="cl-footer__col-title">{col.title}</h4>
                <ul className="cl-footer__col-list">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="cl-footer__link"
                        {...(item.href.startsWith('http') && {
                          target: '_blank',
                          rel: 'noopener noreferrer',
                        })}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* ── Bottom bar: social + copyright ── */}
      <div className="cl-footer__bottom">
        <div className="container cl-footer__bottom-row">

          {/* Social icons */}
          <div className="cl-footer__social" aria-label="Mạng xã hội">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="cl-social-icon"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="cl-footer__copy">
            <p>
              C-AI LEGAL là giải pháp SaaS hàng đầu về nghiệp vụ Pháp lý &amp; Doanh nghiệp
              tại Việt Nam, thuộc hệ sinh thái chuyên sâu của C-OpenAI.
            </p>
            <p>© 2026 C-AI LEGAL BY C-OPENAI. ALL RIGHTS RESERVED.</p>
          </div>

        </div>
      </div>

    </footer>
  );
}
