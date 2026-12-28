---
version: alpha
name: program-weekly-comparison
description: 모의매매 장세 점검과 네 전략의 매도 방식별 성과 비교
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

## 일일 손실 제한과 수집 내역
로컬 복기에서 주간 집계 다음에 날짜별 실험을 최신순으로 배치한다. A/B별 기존 수익률, 가상 청산 수익률, 시각과 생략 세션 수를 표시한다. 과거 자료와 비교 제외일에 설명을 붙인다. 세션 상세에서는 전략별 누락 시각과 원인을 접어서 제공한다.

## 네 전략 비교와 거래별 가격 흐름

- 운용 화면과 결과 화면에 동일한 전략 카드를 배치한다. 한 열에서 시작해 넓은 화면에서는 두 열로 표시한다. 운용 화면의 선택 버튼은 해당 전략의 잔고·후보·거래·로그를 함께 전환한다.
- 가격 흐름은 접이식 표로 제공한다. 작은 화면에서는 표 안에서 가로로 스크롤한다. 직전 흐름과 매수 후 관측 범위, 청산 수익률, 표본 수를 표시하며 미관측 값은 대시로 구분한다.
- 주간 네 전략 공통 비교에는 포함·제외 세션 수를 표시한다. 기존 A/B 판정은 별도 영역에 유지한다. 이전 세션에는 없는 전략의 카드를 만들지 않는다.

## 청산 후 가격 범위

가격 흐름 표에서 시세 표본 수와 1분봉 수를 구분한다. 수집 봉 수와 대상 봉 수를 함께 표시하고 수집 중·대상 없음·일부 누락·조회 실패를 구분한다. 청산 이전과 과거 세션에는 기존 관측 범위를 유지한다.

## 매도 방식별 가상 성과

각 전략에 5분 고정, 1분 고정, 5분 추적 순으로 비용 후 수익률·원화 손익·청산과 승리 횟수·생략 매수 수를 표시한다. 5분 고정 대비 차이는 퍼센트포인트로 표시한다. 작은 화면에서는 한 열, 넓은 화면에서는 세 열을 사용한다. 세션별 가상 매도 상세와 주간 비교는 접어서 볼 수 있다. 계산 중에는 로컬 결과 파일을 다시 읽고, 이전 세션에 가상 실험 정보가 없으면 영역을 표시하지 않는다.
