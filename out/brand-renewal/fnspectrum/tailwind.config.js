/** FnSpectrum 사이트 — 색·글꼴·그리드 (plan/phase-2/05, 시안 E)
 *  강조 #0C3178 = BIM 펀드 그룹(Fund) · 글자 #1C1C3A · 면 #F4F2F1/#EAE7E5 = BIM 룩앤필
 *  화면 나눔: md 768(8단) · lg 901(12단, 콘텐츠 최대 1280) — QuantiWise 와 같음
 */
module.exports = {
  content: ['./*.html', './assets/site.js'],
  theme: {
    screens: { md: '768px', lg: '901px' },
    extend: {
      colors: {
        ink: { DEFAULT: '#1C1C3A', 2: '#45435A' },
        surface: { DEFAULT: '#F4F2F1', 2: '#EAE7E5' },
        accent: { DEFAULT: '#0C3178', press: '#09265E', light: '#A9BEEF', soft: '#E6EBF5' },
        dark: { DEFAULT: '#14163A' },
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
