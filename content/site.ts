import type { StaticImageData } from "next/image";
import codelabProblems from "@/public/projects/codelab-problems.png";
import portfolioHome from "@/public/projects/quoc-portfolio-home.png";
import type { Locale, Text } from "./i18n";

export const profile = {
  email: "tranquoc1301@gmail.com",
  github: "https://github.com/tranquoc1301",
  linkedin: "https://www.linkedin.com/in/quoctran13",
};

export const projects: {
  // Last part of the project's URL: keep it stable once published.
  slug: string;
  title: Text;
  metaTitle: Text;
  description: Text;
  link: string;
  tags: string[];
  // Imported, so Next.js knows the size and reserves the right space.
  image: StaticImageData;
  preview: { image: StaticImageData; crop: string; sizes: string };
  imageAlt: Text;
  highlights: Record<Locale, string[]>;
}[] = [
  {
    slug: "codelab",
    title: { en: "CodeLab", vi: "CodeLab", ja: "CodeLab" },
    metaTitle: {
      en: "CodeLab – AI Coding Practice Platform · Tran Quoc",
      vi: "CodeLab – Nền tảng luyện lập trình với AI · Trần Quốc",
      ja: "CodeLab – AIヒント付きプログラミング学習｜Tran Quoc",
    },
    description: {
      en: "A coding practice platform that gives AI hints on failed submissions and recommends what to solve next.",
      vi: "Nền tảng luyện lập trình, dùng AI gợi ý cách sửa bài nộp sai và đề xuất bài nên luyện tiếp.",
      ja: "不正解だった提出コードに対してAIがヒントを出し、次に解くべき問題を提案するプログラミング学習プラットフォームです。",
    },
    link: "https://github.com/tranquoc1301/CodeLab",
    image: codelabProblems,
    preview: {
      image: codelabProblems,
      // On phones, frame the first three problem titles.
      crop: "w-[360%] -translate-x-[30.5%] -translate-y-[48.5%] sm:w-[145%] sm:-translate-x-1/2 sm:-translate-y-[16%]",
      sizes: "(min-width: 768px) 43rem, (min-width: 640px) 145vw, 360vw",
    },
    imageAlt: {
      en: "Problems page with topic filters, a search box and a list of exercises labeled by difficulty.",
      vi: "Trang danh sách bài tập với bộ lọc chủ đề, ô tìm kiếm và nhãn độ khó của từng bài.",
      ja: "トピックの絞り込み、検索欄、難易度付きの問題一覧が並ぶ問題ページ。",
    },
    highlights: {
      en: [
        "Write code in the Monaco Editor and get it judged by Judge0, test case by test case.",
        "Step-by-step LLM hints that guide the fix without giving away the answer.",
        "Skill tracking with Deep Knowledge Tracing to recommend problems for weak topics.",
        "Admin pages to manage problems, topics, users and submissions.",
      ],
      vi: [
        "Viết code trên Monaco Editor, chấm bằng Judge0 theo từng test case.",
        "LLM gợi ý từng bước để tự sửa lỗi, không đưa thẳng đáp án.",
        "Theo dõi kỹ năng bằng Deep Knowledge Tracing để đề xuất bài cho phần còn yếu.",
        "Trang quản trị bài tập, chủ đề, người dùng và bài nộp.",
      ],
      ja: [
        "Monaco Editorでコードを書き、Judge0でテストケースごとに採点します。",
        "LLMが答えを直接示さず、修正に向けたヒントを段階的に提示します。",
        "Deep Knowledge Tracingで習熟度を追跡し、苦手な分野の問題を提案します。",
        "問題、トピック、ユーザー、提出コードを管理する管理画面があります。",
      ],
    },
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  },
  {
    slug: "quoc-portfolio",
    title: { en: "Quoc Portfolio", vi: "Quoc Portfolio", ja: "Quoc Portfolio" },
    metaTitle: {
      en: "Quoc Portfolio – Multilingual Next.js 16 Website · Tran Quoc",
      vi: "Quoc Portfolio – Website đa ngôn ngữ với Next.js 16 · Trần Quốc",
      ja: "Quoc Portfolio – Next.js 16製の多言語サイト｜Tran Quoc",
    },
    description: {
      en: "A multilingual portfolio on the Next.js 16 App Router, with a contact form that sends real email through Gmail SMTP.",
      vi: "Portfolio đa ngôn ngữ trên Next.js 16 App Router, có form liên hệ gửi mail thật qua Gmail SMTP.",
      ja: "Next.js 16 App Routerで作成した多言語対応のポートフォリオサイトです。お問い合わせフォームからGmail SMTPで実際にメールを送信できます。",
    },
    link: "https://github.com/tranquoc1301/quoc-portfolio",
    image: portfolioHome,
    preview: {
      image: portfolioHome,
      crop: "w-[165%] -translate-x-1/2 -translate-y-[19.5%]",
      sizes: "(min-width: 768px) 49rem, 165vw",
    },
    imageAlt: {
      en: "English home page in light mode, with a greeting, a short introduction and two buttons.",
      vi: "Trang chủ tiếng Anh ở chế độ sáng, gồm lời chào, đoạn giới thiệu ngắn và hai nút bấm.",
      ja: "ライトモードの英語版トップページ。挨拶、短い自己紹介、2つのボタンが表示されている。",
    },
    highlights: {
      en: [
        "English, Vietnamese and Japanese interface, with light and dark mode.",
        "Contact form with validation, a honeypot field and rate limiting.",
        "SEO basics: sitemap, social preview image and structured data.",
      ],
      vi: [
        "Giao diện tiếng Anh, tiếng Việt và tiếng Nhật, có chế độ sáng và tối.",
        "Form liên hệ có kiểm tra dữ liệu, chống spam và giới hạn tần suất gửi.",
        "SEO cơ bản: sitemap, ảnh xem trước khi chia sẻ và dữ liệu có cấu trúc.",
      ],
      ja: [
        "英語・ベトナム語・日本語に対応し、ライトモードとダークモードがあります。",
        "お問い合わせフォームには、入力チェック、ハニーポット、送信回数の制限があります。",
        "サイトマップ、SNS共有用の画像、構造化データなど、基本的なSEO対策を行っています。",
      ],
    },
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Nodemailer"],
  },
];

export type Project = (typeof projects)[number];

// [name, icon file in public/icons]
export const skills = {
  erp: [["Odoo 19", "odoo.svg"]],
  frontend: [
    ["HTML", "html.svg"],
    ["CSS", "css.svg"],
    ["JavaScript", "javascript.svg"],
    ["TypeScript", "typescript.svg"],
    ["React", "react.svg"],
    ["Next.js", "nextjs.svg"],
    ["Tailwind CSS", "tailwind.svg"],
    ["Bootstrap", "bootstrap.svg"],
  ],
  backend: [
    ["Python", "python.svg"],
    ["Node.js", "node.svg"],
    ["Express", "express.svg"],
    ["Flask", "flask.svg"],
    ["MySQL", "mysql.svg"],
    ["PostgreSQL", "postgresql.svg"],
  ],
  tools: [
    ["Git/GitHub", "github.svg"],
    ["GitLab", "gitlab.svg"],
    ["VS Code", "vscode.svg"],
    ["Figma", "figma.svg"],
    ["Jira", "jira.svg"],
  ],
  ai: [
    ["Claude Code", "claude-code.svg"],
    ["OpenCode", "opencode.svg"],
    ["Kilo Code", "kilo-code.svg"],
  ],
  os: [
    ["Windows", "windows.svg"],
    ["Linux", "linux.svg"],
  ],
};

export const spokenLanguages = [
  ["vietnamese", "vietnamese.svg"],
  ["english", "english.svg"],
  ["japanese", "japanese.svg"],
] as const;

// Newest first.
export const experience: {
  company: string;
  logo?: string;
  role: string;
  period: Text;
  intro?: Text;
  points: { label: Text; text: Text }[];
  tags: string[];
}[] = [
  {
    company: "A1 Consulting",
    logo: "/icons/a1-consulting.svg",
    role: "Technical Consultant (Fresher)",
    period: { en: "03/2026 – 12/2026", vi: "03/2026 – 12/2026", ja: "2026/03 – 2026/12" },
    intro: {
      en: "Designed and developed features on Odoo 19, an enterprise management system.",
      vi: "Thiết kế và phát triển tính năng trên phần mềm quản lý doanh nghiệp Odoo 19.",
      ja: "企業向け業務管理システムOdoo 19の機能を設計・開発しました。",
    },
    points: [
      {
        label: { en: "Requirements", vi: "Tiếp nhận yêu cầu", ja: "要件の引き継ぎ" },
        text: {
          en: "Took over business analysis results from the Functional Consultant.",
          vi: "Tiếp nhận kết quả phân tích nghiệp vụ từ Functional Consultant.",
          ja: "Functional Consultantから業務分析の結果を引き継ぎ。",
        },
      },
      {
        label: { en: "Manufacturing", vi: "Sản xuất", ja: "製造" },
        text: {
          en: "Built features for production planning, bills of materials and manufacturing orders.",
          vi: "Xây dựng tính năng kế hoạch sản xuất, định mức nguyên vật liệu và lệnh sản xuất.",
          ja: "生産計画、部品表（BoM）、製造オーダーの機能を開発。",
        },
      },
      {
        label: { en: "Quality", vi: "Chất lượng", ja: "品質管理" },
        text: {
          en: "Built features for quality control points and checks at each production stage.",
          vi: "Xây dựng tính năng điểm kiểm soát và kiểm tra chất lượng theo công đoạn.",
          ja: "工程ごとの品質管理ポイントと品質検査の機能を開発。",
        },
      },
      {
        label: { en: "Maintenance", vi: "Bảo trì", ja: "設備保全" },
        text: {
          en: "Built features for preventive maintenance schedules and equipment maintenance requests.",
          vi: "Xây dựng tính năng lịch bảo trì phòng ngừa và yêu cầu bảo trì thiết bị.",
          ja: "予防保全スケジュールと設備の保全依頼の機能を開発。",
        },
      },
      {
        label: { en: "Customization", vi: "Tùy chỉnh", ja: "カスタマイズ" },
        text: {
          en: "Customized data models, views and business logic with Python and XML.",
          vi: "Tùy chỉnh mô hình dữ liệu, giao diện và logic nghiệp vụ bằng Python, XML.",
          ja: "PythonとXMLでデータモデル、画面、業務ロジックをカスタマイズ。",
        },
      },
    ],
    tags: ["Odoo 19", "Python", "XML"],
  },
  {
    company: "Sun Asterisk",
    logo: "/icons/sun-asterisk.svg",
    role: "Frontend Developer (Intern)",
    period: { en: "11/2025 – 01/2026", vi: "11/2025 – 01/2026", ja: "2025/11 – 2026/01" },
    points: [
      {
        label: { en: "Frontend", vi: "Frontend", ja: "フロントエンド" },
        text: {
          en: "Developed responsive web features in React.js and TypeScript, guided by senior developers.",
          vi: "Phát triển tính năng web responsive bằng React.js và TypeScript, dưới sự hướng dẫn của lập trình viên senior.",
          ja: "シニア開発者の指導のもと、React.jsとTypeScriptでレスポンシブなWeb機能を開発。",
        },
      },
      {
        label: { en: "Teamwork", vi: "Làm việc nhóm", ja: "チーム開発" },
        text: {
          en: "Collaborated on team projects using Git Flow and GitHub Pull Request workflows.",
          vi: "Phối hợp trong dự án nhóm theo Git Flow và quy trình Pull Request trên GitHub.",
          ja: "Git FlowとGitHubのPull Requestを使ったチーム開発に参加。",
        },
      },
    ],
    tags: ["React", "TypeScript", "Git/GitHub"],
  },
];

// Newest first.
export const education: {
  name: Text;
  logo: string;
  period: string;
  major?: Text;
  // Without a label it is the graduation project; `project` is its slug in `projects`.
  results?: { label?: Text; value: string; outOf?: string; project?: string }[];
}[] = [
  {
    name: {
      en: "Danang University of Science and Technology",
      vi: "Trường Đại học Bách khoa – Đại học Đà Nẵng",
      ja: "ダナン工科大学",
    },
    logo: "/education/dut.webp",
    period: "2022 – 2026",
    major: {
      en: "Information Technology – Japanese Language",
      vi: "Công nghệ thông tin – Ngoại ngữ Nhật",
      ja: "情報技術・日本語コース",
    },
    results: [
      { label: { en: "GPA", vi: "GPA", ja: "GPA" }, value: "3.40", outOf: "4.0" },
      { value: "8.50", outOf: "10", project: "codelab" },
      { label: { en: "JLPT", vi: "JLPT", ja: "JLPT" }, value: "N3" },
      { label: { en: "English", vi: "Tiếng Anh", ja: "英語" }, value: "B1" },
    ],
  },
  {
    name: {
      en: "Nguyen Trai High School",
      vi: "Trường THPT Nguyễn Trãi",
      ja: "グエンチャイ高校",
    },
    logo: "/education/nguyen-trai.webp",
    period: "2020 – 2022",
  },
];
