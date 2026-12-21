import './globals.css';

export const metadata = {
  title: 'অর্ধনারীশ্বর — নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ',
  description:
    '১–১৩ মুখী, গণেশ ও গৌরীশংকর রুদ্রাক্ষ, হাতে গাঁথা মালা ও ব্রেসলেট। নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ।',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
