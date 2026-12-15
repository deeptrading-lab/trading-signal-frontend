---
version: alpha
name: program-weekly-comparison
description: 모의매매 장세 점검과 두 전략의 성과 비교
colors:
  primary: "#1f3b4d"
  surface: "#ffffff"
  text-strong: "#0f1419"
  surface-muted: "#f6f8fa"
typography:
  body-md:
    fontFamily: Pretendard
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
components:
  action:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  metric:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-strong}"
---

# 모의매매 비교
## Overview
시작 대기, 확인 중, 관망 사유 한 문장, 운용 상태를 구별한다.
## Colors
기존 surface, surface-muted, text-strong, text-muted와 signal-up/down 토큰을 재사용한다. 부호와 승무패도 명시한다.
## Typography
본문은 body-sm, 수익률은 굵은 tabular-nums로 표시한다.
## Layout
작은 화면에서는 두 전략을 위아래로, sm부터 나란히 표시한다. 주간 결과는 최신순으로 배치한다.
## Components
전략별 수익률, 비용 가정과 승무패, 보유와 거래 내역 전환 버튼을 제공한다. 주간 결과에 제외 표본과 보류 사유를 표시한다.
## Do's and Don'ts
실제 수익으로 오인하지 않도록 모의 체결과 추정 비용을 구별한다. 자동 승격을 암시하지 않는다.
