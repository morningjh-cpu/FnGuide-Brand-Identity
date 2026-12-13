/** CompanyWise 기업현황 시안 (plan/phase-3/01)
 *  글자·브랜드 #1C1C3A = BIM CompanyWise(B2B 계약상품) · 면 #F4F2F1/#EAE7E5 = BIM 룩앤필
 *  오름 #D0233A · 내림 #1F5BD1 (국내 시세 관례) · 숫자는 고정폭 숫자(tabular-nums)
 */
module.exports = {
  content: ['./*.html', './assets/site.js'],
  theme: {
    screens: { md: '768px', lg: '1024px', xl: '1280px' },
    extend: {
      colors: {
        ink: { DEFAULT: '#1C1C3A', 2: '#45435A', 3: '#66637A' },
        surface: { DEFAULT: '#F4F2F1', 2: '#EAE7E5', 3: '#DCD8D5' },
        up: '#D0233A', down: '#1F5BD1',
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
        logo: ['"FnGuide Logotype"', 'Pretendard', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
