/** QuantiWise 브랜드 사이트 — 색·글꼴·그리드 (plan/phase-2/03 그리드 · 04)
 *  강조 #007ACC · 서브 배경 #2D2D30 = BIM QuantiWise(B2C 독립 체계)
 *  글자 #1C1C3A · 면 #F4F2F1/#EAE7E5 = BIM 룩앤필
 *  화면 나눔: md 768(8단) · lg 901(12단, 콘텐츠 최대 1280)
 */
module.exports = {
  content: ['./*.html', './assets/site.js'],
  theme: {
    screens: { md: '768px', lg: '901px' },
    extend: {
      colors: {
        ink: { DEFAULT: '#1C1C3A', 2: '#45435A' },
        surface: { DEFAULT: '#F4F2F1', 2: '#EAE7E5' },
        accent: { DEFAULT: '#007ACC', press: '#00629F', light: '#4FB3F0' },
        dark: { DEFAULT: '#2D2D30' },
        names: '#8A879A',
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
        logo: ['"FnGuide Logotype"', 'Pretendard', 'sans-serif'],
      },
      maxWidth: { content: '1280px' },
    },
  },
  plugins: [],
};
