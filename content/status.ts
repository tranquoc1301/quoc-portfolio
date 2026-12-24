import type { Locale } from "./i18n";

// Kept out of the dictionaries: the error pages are client components, so every
// page downloads whatever they import.
export const statusText: Record<
  Locale,
  {
    notFound: { title: string; text: string };
    error: { title: string; text: string };
    retry: string;
    home: string;
  }
> = {
  en: {
    notFound: {
      title: "Page not found",
      text: "The page you are looking for does not exist.",
    },
    error: {
      title: "Something went wrong",
      text: "An unexpected error occurred. Please try again.",
    },
    retry: "Try again",
    home: "Back to home",
  },
  vi: {
    notFound: {
      title: "Không tìm thấy trang",
      text: "Trang bạn tìm không tồn tại.",
    },
    error: {
      title: "Đã xảy ra lỗi",
      text: "Đã có lỗi không mong muốn. Vui lòng thử lại.",
    },
    retry: "Thử lại",
    home: "Về trang chủ",
  },
  ja: {
    notFound: {
      title: "ページが見つかりません",
      text: "お探しのページは存在しません。",
    },
    error: {
      title: "問題が発生しました",
      text: "予期しないエラーが発生しました。もう一度お試しください。",
    },
    retry: "再試行",
    home: "ホームに戻る",
  },
};
