"""서체로 조판한 로고 19종 이름과 큰 제목의 모든 이웃 글자 사이. 비는 이름 안 평균 대비가 아니라 nn/HH 기준. 실행: PYTHONIOENCODING=utf-8 py logos.py"""
from spacing import Font, FONTS, measure
N = "FnGuide.com DataGuide FnIndex WiseIndex CryptoGuide FundGuide PFGuide FnAIMS FnSpectrum FnARES CompanyGuide CompanyWise CompanyGlobal ETF Global Market Monitor FnSpace WiseReport FnAPI QuantiWise".split()
f = Font(FONTS["Fn1.34"]); seen = {}
for n in N:
    row = []
    for a, b in zip(n, n[1:]):
        t = a + b
        if t not in seen: seen[t] = measure(f, t)
        row.append(f"{t} {seen[t][0]:.0f}/{seen[t][1]:.0f}")
    print(n, "|", "  ".join(row))
print("최소거리 작은 순", [(t, round(v[1])) for t, v in sorted(seen.items(), key=lambda x: x[1][1])[:14]])
print("평균 작은 순", [(t, round(v[0])) for t, v in sorted(seen.items(), key=lambda x: x[1][0])[:14]])
