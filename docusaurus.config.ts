import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'C-AI Legal Docs',
  tagline: 'Tài liệu hướng dẫn & Tích hợp Add-in Microsoft Word',
  favicon: 'img/logo.png',

  future: {
    v4: true,
  },

  // Thay đổi domain này thành URL thực tế của bạn sau khi deploy
  url: 'https://c-ai-legal-docs.vercel.app',
  baseUrl: '/',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'], // Hỗ trợ đa ngôn ngữ
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Đã xóa thuộc tính editUrl để ẩn nút "Edit this page"
          admonitions: true, // Thêm dòng này để chắc chắn bật Callouts
        },
        blog: false, // Tắt blog để tập trung vào tài liệu
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
// 1. KHAI BÁO THEME TÌM KIẾM TẠI ĐÂY
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ["vi", "en"], // Hỗ trợ tiếng Việt
        indexDocs: true,        // Chỉ tìm kiếm trong phần Hướng dẫn (Docs)
        indexBlog: false,
        indexPages: false,
      },
    ],
  ],
  themeConfig: {
    // 2. CẤU HÌNH THU GỌN MỤC LỤC (SIDEBAR)
    docs: {
      sidebar: {
        hideable: true,               // Hiển thị nút bấm để thu gọn/mở rộng toàn bộ Sidebar
        autoCollapseCategories: true, // Khi mở thư mục này, tự động thu gọn thư mục khác
      },
    },
    image: 'img/c-ai-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true, // Tự động đổi màu theo hệ điều hành
    },
    navbar: {
      title: '',
      logo: {
        alt: 'C-AI Legal Logo',
        src: 'https://clegal.vn/assets/C-AILegalLogo--hBk1ia8.png',
        href: '/',
        target: '_self',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Hướng dẫn sử dụng',
        },
        {
          to: '/training',
          position: 'left',
          label: 'Video hướng dẫn',
        },
        // Đã xóa hoàn toàn icon/link trỏ về GitHub trên thanh điều hướng
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Hướng dẫn',
          items: [
            { label: 'Giới thiệu hệ thống', to: '/docs/intro' },
            { label: 'Tra cứu văn bản pháp luật', to: '/docs/tra-cuu-van-ban-phap-luat/tong_quan' },
            { label: 'Trợ lý AI', to: '/docs/tro_ly_ai/tro_ly_ai' },
            { label: 'Kho tài liệu', to: '/docs/tro_ly_ai/kho_tai_lieu' },
          ],
        },
        {
          title: 'Tính năng',
          items: [
            { label: 'Tìm kiếm nâng cao', to: '/docs/tra-cuu-van-ban-phap-luat/tim-kiem-nang-cao' },
            { label: 'Đồ thị quan hệ', to: '/docs/tra-cuu-van-ban-phap-luat/do-thi-quan-he' },
            { label: 'Luồng sử dụng tiêu biểu', to: '/docs/tra-cuu-van-ban-phap-luat/luong-su-dung-tieu-bieu' },
            { label: 'Video hướng dẫn', to: '/training' },
          ],
        },
        {
          title: 'Liên kết',
          items: [
            { label: 'C-AI Legal Platform', href: 'https://clegal.vn' },
            { label: 'Hỗ trợ kỹ thuật', href: 'mailto:support@cmcai.vn' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} C-AI Legal · CMC AI. Được xây dựng với Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark, // Giao diện code block chuẩn VS Code
    },
  } satisfies Preset.ThemeConfig,
};

export default config;