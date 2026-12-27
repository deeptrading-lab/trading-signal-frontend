# HANDOFF — 작업 인수인계 로그

> 새 작업을 시작할 때 **이 파일의 최근 5개 항목 + [SESSION_NOTES.md](SESSION_NOTES.md) 최신 1~2개** 를 먼저 읽고 컨텍스트를 잡는다.
> 본인이 다시 돌아왔을 때도 동일하게 확인한다 (어디까지 했는지 잊었을 때).
>
> - **자동 append (QA 통과 시점)**: PR에 `qa-passed` 라벨이 붙으면 [.github/workflows/handoff-append.yml](.github/workflows/handoff-append.yml) 가 **그 PR의 feature 브랜치 자체에** HANDOFF 항목을 commit한다. 별도 PR을 만들지 않고 같은 PR diff에 포함되어 Reviewer가 머지 직전 최종 점검할 때 함께 검토된다.
> - **다음 작업 후보 자동 추출**: PR 본문에 `## 다음 작업` (또는 `## Next steps`, `## Follow-up`, `## 후속`) 섹션이 있으면 그 내용이 자동으로 채워진다. **절대적 지시가 아니라 후보**이므로 다음 작업자는 참고만 하고 우선순위·문맥에 따라 자유롭게 결정한다.
> - **머지 전 최종 점검**: Reviewer 또는 작성자는 머지 직전 자동 생성된 HANDOFF 항목을 읽고 사실관계·다음 작업 후보가 적절한지 확인한다. 부적절하면 그 PR에서 직접 수정 후 머지.
> - **수동 append (선택)**: PR 단위 메모(WIP, 디버깅 발견, 후속 TODO)는 이 파일 하단에 직접 추가해도 된다.
> - **세션 단위 메모는 [SESSION_NOTES.md](SESSION_NOTES.md) 에**: 여러 PR + 사용자 합의 + follow-up 표가 섞인 세션 마무리 정리는 본 파일 자동화로 못 잡으므로 별도 파일에 자유서술로 남긴다.

## 포맷

각 항목은 다음 구조를 따른다.

```markdown
### YYYY-MM-DD — 제목 (#PR / slug)

- **slug**: `slug-name` · **author**: @handle
- **PR**: https://github.com/.../pull/N
- **요약**: 한 줄 요약
- **현재 상태**: main 머지됨 / 후속 필요 / 운영 모니터링 중
- **PR 본문**: PR description 발췌 (자동 채워짐)
- **다음 작업 후보**: PR 본문의 `## 다음 작업` 섹션 발췌 (자동 채워짐, 후보일 뿐 강제 아님)
```

**PR 작성 팁**: PR 본문에 `## 다음 작업` 섹션을 넣어두면 HANDOFF에 자동 반영된다. 예시:

```markdown
## 다음 작업
- 운영 환경에서 N일 모니터링 후 알림 임계값 재조정
- 관련 slug `xyz` 의 후속 PR 진행
```

수동 메모(PR 없는 경우)는 `### YYYY-MM-DD — [WIP] 제목` 형태로 적는다.

---

## 로그

<!-- 새 항목은 이 줄 아래에 자동/수동으로 append된다. 위쪽이 최신이 아니라 아래쪽이 최신이다. -->

### 2026-05-02 — [BACKFILL] HANDOFF 도입 시점 누적 컨텍스트

이 항목은 HANDOFF 자동화 도입 전의 누적 상태를 1회 정리한 것이다. 이후 항목은 PR 단위로 자동 생성된다.

- **author**: @HY0118

**최근 머지된 작업 (최신순)**

- #26 — 코디네이터 봇 셋업 가이드 갱신 (owner 메타변수 + 후속 PR 결과 반영)
- #23 — 디자인 가이드 산출물 DESIGN.md 포맷 표준화
- #22 — references/rules 잔존 도메인 키워드 평문 정정
- #20 — 코디네이터 코드 정리 (dispatcher 추출 + placeholder 가드 + 미사용 import 제거)
- #19 — 코디네이터 PRD/QA 잔존 도메인 키워드 평문 정정
- #18 — feature 브랜치 산출물 commit 규칙 추가
- #16 — 코디네이터 docstring·가이드 잔존 노출 정정
- #14 — 코디네이터 컴플라이언스 가드 모듈 분리 + 응답 발사 가드 도입
- #13 — 코디네이터 진입점 `.env` 자동 로딩
- #12 — Slack 메시지 subtype 가드 추가
- #11 — 이슈 우선순위 정책 (P0/P1/P2) 추가
- #3 — 코디네이터 인바운드 데몬 도입 (Socket Mode)

> **NOTE (2026-05-05)**: 아래 "진행 중 (open)" / "TODO" 두 소섹션은 backfill 시점 (2026-05-02) 의 스냅샷으로, **이미 모두 처리되어 stale 상태**다. 자연어 봇이 정보원으로 인용해 사실관계 오답을 낸 사례가 있어 strikethrough 처리했다. **현재 진행 중인 작업은 본 파일 최하단 항목 + GitHub PR/이슈 라벨로 확인** 한다.
>
> ~~PR #25 / PR #27 / Issue #24 모두 머지·종료 완료. 자세한 entry 는 본 파일 하단 자동 생성 항목 참조.~~

~~**진행 중 (open)** *(stale, 위 NOTE 참조)*~~

- ~~**PR #25** `feature/slack-dev-relay` — QA 통과 후 머지됨 (`8063b68`). 본 파일 하단 자동 entry 참조.~~
- ~~**PR #27** `feature/handoff-system` — 머지됨 (자기 자신 자가 트리거 케이스 검증 통과).~~
- ~~**Issue #24** `[slack-dev-relay]` — PR #25 머지로 close.~~

~~**TODO / 다음 작업 후보** *(stale, 위 NOTE 참조)*~~

- ~~PR #25 QA 진행 → `qa-passed` 라벨 부여 — 완료~~
- ~~PR #27 (HANDOFF 시스템) `qa-passed` → Reviewer → 머지 — 완료~~
- ~~HANDOFF 자동화 동작 확인 후 1~2주 운영 — 진행 중 (정상 동작 확인됨, PR #27/#25 entry 가 자동 추가된 것이 그 증거)~~
- ~~본 backfill 항목은 PR #27 머지 후 첫 자동 entry 가 추가되기 전까지 임시 기준점 역할 — 역할 종료~~

### 2026-05-01 — HANDOFF 인수인계 로그 + qa-passed 시점 자동 append 워크플로우 (#27)

- **slug**: `handoff-system` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/27
- **요약**: HANDOFF 인수인계 로그 + qa-passed 시점 자동 append 워크플로우
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > 두 사람이 비동기로 작업할 때 **직전에 무엇이 머지되었고 무엇이 남았는지**를 빠르게 따라잡기 위한 시스템.
  > 
  > - [docs/HANDOFF.md](docs/HANDOFF.md): 작업 시작 전 최근 5개 항목을 읽는 단일 진입점
  > - [.github/workflows/handoff-append.yml](.github/workflows/handoff-append.yml): `qa-passed` 라벨이 붙은 시점에 **해당 PR의 feature 브랜치 자체**에 HANDOFF 항목을 자동 commit
  > - [AGENTS.md](AGENTS.md): 작업 시작 전 HANDOFF 확인 + 운영 섹션 + Reviewer 게이트에 HANDOFF 점검 항목 추가
  > 
  > ## 동작 방식
  > 
  > 1. PR이 QA를 통과하여 `qa-passed` 라벨이 붙음
  > 2. 워크플로우가 그 PR의 head 브랜치를 checkout
  > 3. PR 번호·제목·작성자·slug·본문 발췌·"다음 작업 후보"를 `docs/HANDOFF.md` 에 append
  > 4. **같은 feature 브랜치에 commit + push** (별도 chore PR 만들지 않음)
  > 5. Reviewer가 코드 + HANDOFF 항목을 한 번에 최종 점검 후 머지
  > 
  > PR 본문에 `## 다음 작업` 섹션이 있으면 자동으로 추출되어 HANDOFF에 후보로 기재됩니다 (강제 아님).
  > 
  > 멱등성: 같은 PR에 라벨이 재부착되어도 `(#PR번호)` 가 이미 있으면 skip.
  > 
  > ## Test plan
  > 
  > - [ ] 이 PR을 QA 통과 처리하여 `qa-passed` 라벨을 부여 → 워크플로우가 동일 브랜치(`feature/handoff-system`)에 HANDOFF 항목을 commit하는지 확인
  > - [ ] 자동 추가된 HANDOFF 항목이 사실관계대로인지 검토
  > - [ ] 라벨을 떼었다가 재부착해도 중복 entry가 생기지 않는지 확인 (멱등성)
  > - [ ] PR 본문의 `## 다음 작업` 섹션이 HANDOFF "다음 작업 후보" 로 잘 추출되는지 확인
  > 
  > ## 다음 작업
  > 
  > - 머지 후 다음 PR부터는 본문에 `## 다음 작업` 섹션을 의식적으로 작성하여 HANDOFF 추적 품질 확인
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 머지 후 다음 PR부터는 본문에 `## 다음 작업` 섹션을 의식적으로 작성하여 HANDOFF 추적 품질 확인
  - 1~2주 운영 후 본문 발췌 길이(현재 30줄)가 너무 길면 축소 검토
  - main 브랜치 보호 규칙이 있다면 `github-actions[bot]` 의 feature 브랜치 push 가 막히지 않는지 첫 트리거 시 확인

### 2026-05-05 — feat(slack-dev-relay): MVP 데몬 구현 (#25)

- **slug**: `slack-dev-relay` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/25
- **요약**: feat(slack-dev-relay): MVP 데몬 구현 — Slack DM 명령으로 로컬 Claude Agent SDK 세션을 트리거하는 단일 프로세스 봇. PR amend 로 구독 모드 인증(claude CLI 승계) 추가, `.env.local` 분리.
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (사용자 PC + Slack 워크스페이스에서 수동 검증 완료, audit log/취소 흐름/구독 모드 시작 로그까지 확인)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > `docs/prd/slack-dev-relay.md` 의 MVP 데몬을 구현합니다. Slack DM 명령을 받아 로컬 큐에 적재하고 Block Kit 버튼으로 2단계 승인을 받아 Claude Agent SDK 세션을 트리거하는 단일 프로세스 봇입니다.
  > 
  > Closes #24
  > 
  > ## 변경 범위
  > 
  > ### 신규 패키지: `ai/dev_relay/`
  > - `__init__.py` / `main.py` — Socket Mode 진입점, audit log, rate limit, graceful shutdown
  > - `config.py` — 환경변수 검증 (xoxb / xapp / sk-ant prefix + placeholder 차단)
  > - `auth.py` — 화이트리스트 + user_id 마스킹 (앞 6자)
  > - `queue.py` — SQLite 단일 파일 (`~/.local/state/dev_relay/queue.db`), 멱등성·동시 1건·재시작 복구
  > - `dispatcher.py` — 3개 명령 (`status` / `review pr <N>` / `merge pr <N>`) 파싱 + destructive op 1차 차단
  > - `agent_runner.py` — SDK 호출 worker thread + destructive op 2차 차단
  > - `slack_renderer.py` — Block Kit 빌더 + 발사 직전 컴플라이언스 가드 + 정적 템플릿 import 시점 검증
  > 
  > ### 신규 테스트: `ai/tests/dev_relay/`
  > - `test_dispatcher.py` — 36 케이스 (명령 파싱·정규화·destructive 검출)
  > - `test_queue.py` — 13 케이스 (멱등성·상태 전이·재시작 시뮬레이션)
  > - `test_auth.py` — 17 케이스 (화이트리스트·마스킹·액션 페이로드)
  > - `test_compliance.py` — 39 케이스 (runtime 가드·Block Kit 빌더·PRD/소스 정적 검사)
  > - `test_config.py` — 추가 (필수/선택 토큰, auth_mode, 마스킹·placeholder·prefix 검증)
  > 
  > ### 의존성
  > - `ai/requirements.txt` 에 `claude-agent-sdk>=0.1.72,<0.2` 추가
  > 
  > ### amend (구독 모드 + .env.local)
  > - `ANTHROPIC_API_KEY` 를 선택으로 강등 — 미설정 시 구독 모드 (`claude` CLI 인증 승계)
  > - 시작 로그에 `auth_mode=api_key|subscription` 1라인
  > - dotenv 로딩 `.env` → `.env.local` (override=True). 공유 저장소이므로 개인 토큰은 `.env.local` 격리
- **다음 작업 후보** (절대적 지시 아님):
  - 실 reviewer agent 통합 PR (AC-4 / AC-5 2단계 / AC-14 의 deferred 항목을 살리는 후속 PRD/PR)
  - launchd plist 자동 설치 (PRD 부록 B) 가 필요해질 시점에 별도 PRD
  - 구독 quota 사용량 모니터링 (Max 20x 한도 진단) — 일상 운영 데이터가 쌓이면 cost-aware-llm-pipeline 가드 통합 검토

### 2026-05-05 — chore: Makefile — daemon/test/install 명령 정리 (#33) / pip → python -m pip 후속 fix (#34)

- **slug**: `makefile` · **author**: @HY0118 (수동 entry — chore 라벨이라 qa-passed 자동 append 미적용)
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/33 + https://github.com/deeptrading-lab/trading-signal-engine/pull/34
- **요약**: 데몬 실행·테스트 등 평문으로 PRD 부록에만 적혀 있던 명령을 루트 `Makefile` 한 장으로 모음. 두 봇 (coordinator / dev_relay) 데몬 타겟 분리. 이후 `pip` shim 없는 venv (uv-managed 등) 회귀를 `python -m pip` 으로 일반화 fix.
- **현재 상태**: 둘 다 main 머지 완료 (`bf45789`, `84532a6`).
- **다음 작업 후보**:
  - HANDOFF.md / README.md 에 "make help 부터 보세요" 한 줄 추가 검토 (별도 docs PR)
  - 명령이 더 늘면 그때 pyproject.toml + 콘솔 entry point 마이그레이션 검토

### 2026-05-05 — [WIP] feat(dev-relay): Phase 1 자연어 분기 — A.2 수동 검증 중 (#32)

- **slug**: `dev-relay-natural-language` · **author**: @HY0118 (수동 WIP entry — qa-passed 라벨 부여 시점에 정식 자동 entry 가 위에 append 됨)
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/32 — 라벨 `impl-ready`, QA 대기 중.
- **요약**: PRD `dev-relay-natural-language` Phase 1 (read-only 자연어 에이전트 루프) 구현. SDK 0.1.73 / Haiku 분류 + Sonnet 응답 / PreToolUse hook / 30분 만료 세션 / B-2 URL placeholder escape.
- **현재 상태**:
  - 자동 테스트 484건 통과 (회귀 0건)
  - 수동 검증 진행 중: A.1 (PASS, 추정), A.2 (부분 PASS — 응답 도착·Block Kit 분할·다중 정보원 종합 OK / 단 사실관계 오류 발견 — 본 backfill stale 인용이 원인 → 본 PR 로 수정), A.3~A.8 미진행
  - 수동 검증 중 SDK 버그 1건 발견·수정: `HookJSONOutput()` 호출 → `'types.UnionType' object is not callable` 에러. fix 커밋 `c8e69ce`. PR #32 에 통합.
- **다음 작업 후보**:
  - A.3~A.8 마저 진행해 전체 부록 A QA 완료
  - QA 보고서 (`docs/qa/dev-relay-natural-language.md`) 작성 후 `qa-passed` 라벨
  - **shell metachar 정책 완화 후속 PR** (`feat/dev-relay-shell-pipe-allow`) — `| head` / `2>/dev/null` 같은 read-only 패턴 한정 허용. A.2 검증 중 LLM 이 `gh pr view ... 2>/dev/null || ...` 시도하다 차단된 사례 다수.

### 2026-05-05 — chore(dev-relay): audit.jsonl 0600 권한 + _RateLimiter 단위 테스트 (#36)

- **slug**: `slack-dev-relay-audit-perm-ratelimit-test` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/36
- **요약**: chore(dev-relay): audit.jsonl 0600 권한 + _RateLimiter 단위 테스트
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 이슈 #28 follow-up 의 1번 항목 (audit 0600 + RateLimiter 테스트) 만 처리하는 mini-PR. shutdown watchdog (#28 의 다른 항목) 은 별도 PR 로 다룬다.
  > 
  > ## 변경 사항
  > 
  > 1. **`audit.jsonl` 0600 권한 적용** — `ai/dev_relay/main.py::_append_audit` 가 신규 파일 생성 시 `os.chmod(path, 0o600)` 호출. 이미 존재하는 파일은 사용자가 명시적으로 권한을 풀어둔 경우를 존중해 건드리지 않음. PRD `docs/prd/slack-dev-relay.md` §3.8 "로컬 파일 권한 — 파일 0600" 준수.
  > 2. **`_RateLimiter` 단위 테스트 추가** — `ai/tests/dev_relay/test_rate_limiter.py`. AC-15 회귀 보호 4 케이스:
  >    - 같은 user_id 5초 내 3회 통과 / 4회째 차단
  >    - 윈도우 경과 후 카운터 리셋
  >    - 다른 user_id 독립 카운터
  >    - 정확히 윈도우 경계 시각 (5.0초) 동작 명세 (`bucket[0] < cutoff` 동작 못박기)
  > 
  > `time.monotonic` 의존 회피를 위해 `now=` 인자를 주입해 결정론적 테스트.
  > 
  > ## 의도적으로 하지 않은 것
  > 
  > - `_RateLimiter` 모듈 추출 — 이슈 #28 본문의 권고이지 요구사항이 아님. blast radius 최소화를 위해 별도 PR 로 다룬다.
  > - shutdown watchdog (#28 의 별도 항목) — 다음 PR.
  > 
  > ## 수용 기준 체크리스트
  > 
  > - [x] 신규 audit.jsonl 파일이 0600 권한으로 생성된다
  > - [x] 기존 파일은 chmod 호출 없이 그대로 둔다
  > - [x] `_RateLimiter` 4 케이스 테스트 통과
  > - [x] 전체 회귀: `pytest ai/tests/ -q` 509 passed
  > - [x] 빠른 재현: `pytest ai/tests/dev_relay/test_rate_limiter.py -v`
  > 
  > ## 참고
  > 
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-05 — fix(dev-relay): AgentRunner.shutdown(timeout) watchdog 보강 (#37)

- **slug**: `slack-dev-relay-shutdown-watchdog` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/37
- **요약**: fix(dev-relay): AgentRunner.shutdown(timeout) watchdog 보강
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 범위
  > Issue #28 항목 2 (shutdown watchdog) + PR #36 nit 이월 1건.
  > 
  > ## 배경
  > `AgentRunner.shutdown(timeout=...)` 은 timeout 인자를 받지만 `ThreadPoolExecutor.shutdown` 이 timeout 을 지원하지 않아 무시되고 있었다. 호출 측 `ai/dev_relay/main.py:809` 에서 30초 timeout 을 넘기지만 실제로는 무한 대기. PRD `docs/prd/slack-dev-relay.md` §3.7 (graceful shutdown 30초 timeout) 의 의도를 코드로 보장한다.
  > 
  > ## 변경
  > ### 1) `AgentRunner.shutdown` watchdog (`ai/dev_relay/agent_runner.py`)
  > - `wait=True` + `timeout` 지정: 별도 daemon thread (`dev-relay-agent-shutdown`) 에서 `executor.shutdown(wait=True)` 를 수행하고 `thread.join(timeout)` 로 대기. timeout 만료 시 `executor.shutdown(wait=False)` 로 신규 task 만 차단하고 WARNING 로그 (`shutdown timeout exceeded (%.1fs) — forcing`).
  > - `wait=True` + `timeout=None`: 기존 동작 (무한 대기) 유지.
  > - `wait=False`: 기존 동작 (즉시 반환) 유지.
  > - docstring 의 "호출자가 별도 watchdog thread 로 강제 종료를 구현한다" 문구 제거.
  > - 호출 측 `main.py:809` 는 손대지 않음 (회귀 보호).
  > 
  > ### 2) PR #36 nit 이월 (`ai/dev_relay/main.py::_append_audit`)
  > - docstring 한 줄: `"부모 디렉터리는 default_db_path() 호출 측에서 0700 으로 보장된다"` → `"부모 디렉터리(0700) 는 JobQueue::_ensure_dir_secure 가 보장한다."`. 코드 동작 변경 없음.
  > 
  > ## 테스트 (`ai/tests/dev_relay/test_agent_runner_shutdown.py`, 신규)
  > - 빠른 task → timeout 안 걸림, watchdog WARNING 0건.
  > - 느린 task (2s sleep) → `timeout=0.2` 만료 후 ~0.3초 이내 반환 + WARNING 1건.
  > - `timeout=None` → watchdog 미등록, 정상 종료.
  > - `wait=False` → watchdog 미등록, 즉시 반환.
  > 
  > 전체 회귀: `pytest -q` → 513 passed, 0 failures.
  > 
  > ## 수용 기준
  > - [x] `AgentRunner.shutdown(wait=True, timeout=T)` 가 T 초 안에 반환된다 (worker task 가 더 오래 걸려도).
  > - [x] timeout 만료 시 WARNING 로그 (`shutdown timeout exceeded`) 가 한 번 남는다.
  > - [x] `wait=True, timeout=None` / `wait=False` 기존 호출은 회귀 없음.
  > - [x] 호출 측 `main.py:809` 무수정.
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-05 — docs: SESSION_NOTES.md 신설 + 직전·당일 세션 backfill (#38)

- **slug**: `handoff-session-notes` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/38
- **요약**: docs: SESSION_NOTES.md 신설 + 직전·당일 세션 backfill
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - 세션 단위 자유서술 메모 파일 [docs/SESSION_NOTES.md](docs/SESSION_NOTES.md) 신설.
  > - HANDOFF 자동화는 PR 본문 `## 다음 작업` 섹션만 추출 → **여러 PR + 사용자 합의 + follow-up 표가 섞인 세션 마무리 정리는 누락**. 직전 세션의 P1/P2/P3 follow-up 5건이 어떤 파일에도 안 남아 이번 세션 시작 시 사용자가 직접 이미지로 공유해야 했음.
  > - 직전 세션(2026-05-05) + 당일 세션(2026-05-06) backfill, HANDOFF.md 안내에 SESSION_NOTES 참조 한 줄 추가.
  > - 누락 QA 리포트 2건(PR #36/#37 머지 시점에 포함됐어야 함) 동봉.
  > 
  > ## 변경 요약
  > 
  > - `docs/SESSION_NOTES.md` 신설 — 형식 가이드, 작성 시점, 정책, 2026-05-05/06 두 항목.
  > - `docs/HANDOFF.md` 상단 안내 보강 — "세션 단위 메모는 SESSION_NOTES.md 에" 한 줄.
  > - `docs/qa/slack-dev-relay-audit-perm-ratelimit-test.md` (PR #36 누락분 동봉).
  > - `docs/qa/slack-dev-relay-shutdown-watchdog.md` (PR #37 누락분 동봉).
  > 
  > ## 설계 결정 (3개 옵션 중)
  > 
  > | 옵션 | 채택 | 이유 |
  > |---|---|---|
  > | 1. Stop hook 자동화 | X | 마찰 ↑, 사용자가 안 쓸 가능성 |
  > | 2. PR 템플릿에 `## 다음 작업` 강제 | X | 세션 단위(여러 PR 묶음)는 여전히 못 잡음 |
  > | **3. 별도 SESSION_NOTES.md** | **O** | HANDOFF 자동화 단순성 유지 + 자유서술로 사각 보완 |
  > 
  > ## Test plan
  > 
  > - [x] `docs/SESSION_NOTES.md` 형식 가이드와 두 backfill 항목이 일관 (위 과거, 아래 최신).
  > - [x] `docs/HANDOFF.md` 안내가 SESSION_NOTES 와 모순 없음 (PR 단위 vs 세션 단위 책임 분리 명확).
  > - [x] QA 리포트 2건 내용 자체는 이미 검증된 것 (PR #36/#37 QA 통과 시점에 작성).
  > - [ ] reviewer/QA 가 본 PR 자체를 검토.
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) 다음 세션 시작 시 본 PR 의 SESSION_NOTES 최신 항목을 컨텍스트로 사용. 동작이 의도대로면 정책 정착, 아니면 옵션 1/2 추가 검토.
  - `dev-relay-agent-integration` PRD 초안 [별도 PR](docs/prd/dev-relay-agent-integration.md) 로 처리 (사용자 검토 후).
  - shell metachar 정책 완화 (`feat/dev-relay-shell-pipe-allow`) — 직전 세션 P1, 추천 다음 트랙 1순위.

### 2026-05-05 — docs(qa): handoff-session-notes 리포트 backfill (#39)

- **slug**: `qa-handoff-session-notes-backfill` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/39
- **요약**: docs(qa): handoff-session-notes 리포트 backfill
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - PR #38 머지 후 사후 작성된 QA 리포트(`docs/qa/handoff-session-notes.md`)를 단독 chore PR 로 backfill.
  > - 리포트 자체는 PR #38 QA 통과 시점에 검증된 것 (5/5 AC PASS, 회귀 513 passed). 본 PR 에서 다시 검증 불필요.
  > 
  > ## 배경
  > 
  > PR #38 자체에 QA 리포트를 동봉하지 못한 이유 — QA 에이전트가 PR #38 머지 직후 리포트를 작성했고 (자동 hook 없음), main 으로 commit 되지 않은 채 워킹 디렉토리에만 남아 있었다. 새 세션에서 untracked 상태로 발견되어 분리 PR 로 처리.
  > 
  > ## Test plan
  > 
  > - [x] 파일 내용은 PR #38 QA 통과 시점에 이미 검증됨.
  > - [ ] reviewer 가 본 PR 자체를 검토 (docs-only chore).
  > 
  > ## 다음 작업
  > 
  > - (구조 보강 후순위) QA 에이전트가 PR 머지 직후 리포트를 자동 동봉하도록 자동화 검토 — 본 PR 처럼 backfill 필요 사례가 반복되면 진행.
  > 
  > ## Refs
  > 
  > - PR #38 (SESSION_NOTES 도입, merged `3dbb3ca`)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (구조 보강 후순위) QA 에이전트가 PR 머지 직후 리포트를 자동 동봉하도록 자동화 검토 — 본 PR 처럼 backfill 필요 사례가 반복되면 진행.

### 2026-05-05 — docs(handoff): SESSION_NOTES.md read 의무화 (manager·status·AGENTS) (#40)

- **slug**: `session-notes-read-mandate` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/40
- **요약**: docs(handoff): SESSION_NOTES.md read 의무화 (manager·status·AGENTS)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > 직전 세션에서 SESSION_NOTES.md 가 도입됐지만(#38), 그 read 의무를 manager 서브에이전트·status 스킬·AGENTS.md 진입 안내 어디에도 명시 안 했다. 결과: 다음 세션 Claude 가 `/status` 호출 시 SESSION_NOTES 를 무시하고 HANDOFF/`gh`/AGENTS.md 만 참고해 **사용자 합의(\"PRD 검토 후 PR 등록\")를 무시한 권고**를 함. 본 PR 로 read 의무를 명시한다.
  > 
  > ## 변경
  > 
  > - `AGENTS.md`
  >   - 상단 진입 안내(line 6): "HANDOFF 최근 5개" → "**SESSION_NOTES 최신 1~2개 + HANDOFF 최근 5개**" 로 보강.
  >   - 문서 표(line 15-): `docs/SESSION_NOTES.md` 행 추가, 두 파일의 책임 분담 명시.
  >   - §"작업 인수인계" 섹션 보강: 두 파일이 보완 관계임 + 시작 전 읽는 순서(SESSION_NOTES → HANDOFF) + 누락 시 사례.
  > - `.claude/agents/manager.md`: "작업 시작 전 필수 read" 절 신설. 리포트 끝에 두 파일 read 사실을 1줄로 명시 강제.
  > - `.claude/commands/status.md`: manager 호출 프롬프트에 동일 의무 + 직전 세션 합의 반영 지시 추가.
  > 
  > ## Test plan
  > 
  > - [ ] 본 PR 머지 후 새 Claude 세션에서 `/status` 호출 시 manager 가 SESSION_NOTES 최신 항목을 실제로 읽고, 리포트 끝에 read 사실을 1줄로 명시하는지 확인.
  > - [ ] PRD `dev-relay-agent-integration` 가 untracked 상태로 남아 있어도 manager 가 \"의도된 보류\"(SESSION_NOTES 미결·블록 절 명시) 임을 인지해 즉시 PR 화 권고를 안 하는지 확인.
  > 
  > ## 다음 작업
  > 
  > - 다른 서브에이전트(pm/qa/reviewer/devops/backend-dev/frontend-dev/ux-designer)도 SESSION_NOTES read 가 필요한지 검토. 본 PR 은 manager 만 다룬다 — pipeline 흐름 외 직접 호출은 manager 가 진입점이므로.
  > - (운영 1~2주 후) SESSION_NOTES read 의무가 실제로 새 세션 권고 품질을 끌어올렸는지 평가. 안 됐으면 hook 자동화 검토.
  > 
  > ## Refs
  > 
  > - 누락 사례: 2026-05-06 세션 마무리 직후 새 세션 `/status` 결과.
  > - PR #38 (SESSION_NOTES.md 도입, merged \`3dbb3ca\`).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 다른 서브에이전트(pm/qa/reviewer/devops/backend-dev/frontend-dev/ux-designer)도 SESSION_NOTES read 가 필요한지 검토. 본 PR 은 manager 만 다룬다 — pipeline 흐름 외 직접 호출은 manager 가 진입점이므로.
  - (운영 1~2주 후) SESSION_NOTES read 의무가 실제로 새 세션 권고 품질을 끌어올렸는지 평가. 안 됐으면 hook 자동화 검토.

### 2026-05-05 — docs(session-notes): 2026-05-06 오후 세션 정리 append (#41)

- **slug**: `session-notes-2026-05-06-late` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/41
- **요약**: docs(session-notes): 2026-05-06 오후 세션 정리 append
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > 오늘 오후 세션 마무리 정리 + SESSION_NOTES 작성 정책 갱신.
  > 
  > - SESSION_NOTES.md 에 2026-05-06 오후 항목 append (PR #39/#40 흐름 + 다음 세션 시작 포인트 7건)
  > - **정책 갱신**: SESSION_NOTES 단독 PR 금지 — HANDOFF 자동화 컨벤션과 통일해 **세션 마지막 작업 PR 의 같은 브랜치에 append** 하고 함께 머지. 본 PR 자체는 정책 도입 메타 작업 케이스.
  > - AGENTS.md §"작업 인수인계" 섹션에 동일 정책 명시.
  > 
  > ## 변경
  > 
  > - `docs/SESSION_NOTES.md` — 2026-05-06 오후 항목 append + 형식 가이드에 "별도 PR 금지" 절 추가
  > - `AGENTS.md` — §"작업 인수인계" 에 SESSION_NOTES 작성 방식 정책 추가
  > 
  > ## Test plan
  > 
  > - [x] SESSION_NOTES.md 형식 가이드와 신규 항목 일관 (위 과거 / 아래 최신)
  > - [x] AGENTS.md 정책이 SESSION_NOTES 본문 정책과 모순 없음
  > - [ ] reviewer/QA 검증
  > 
  > ## 다음 작업
  > 
  > - 내일부터는 본 정책 적용. 세션 마지막 PR 이 정해질 때까지 SESSION_NOTES 항목 작성 보류.
  > - PRD `dev-relay-agent-integration` 사용자 검토 후 별도 PR (다음 세션 첫 트랙).
  > - Issue #28 본문 strikethrough (사용자 동의 후, 외부 가시 액션).
  > - shell metachar 정책 완화 — 다음 세션 추천 1순위.
  > 
  > ## Refs
  > 
  > - 이전 세션 마무리(#38)에서 SESSION_NOTES 도입, read 의무화(#40), QA backfill(#39) 흐름.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 내일부터는 본 정책 적용. 세션 마지막 PR 이 정해질 때까지 SESSION_NOTES 항목 작성 보류.
  - PRD `dev-relay-agent-integration` 사용자 검토 후 별도 PR (다음 세션 첫 트랙).
  - Issue #28 본문 strikethrough (사용자 동의 후, 외부 가시 액션).
  - shell metachar 정책 완화 — 다음 세션 추천 1순위.

### 2026-05-06 — feat(dev-relay): 에이전트 통합 — reviewer 결과·실 머지·동시성 큐 적재 (#43)

- **slug**: `dev-relay-agent-integration` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/43
- **요약**: feat(dev-relay): 에이전트 통합 — reviewer 결과·실 머지·동시성 큐 적재
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > 상위 PRD `slack-dev-relay.md` deferred 3건(AC-4 reviewer 결과 + Block Kit 버튼, AC-5 2단계 실 머지, AC-14 동시성 큐 적재) 을 reproducible 하게 통합한다. 본 PRD: docs/prd/dev-relay-agent-integration.md (#42).
  > 
  > ### 트리거 / 참고
  > - 트리거 Issue: #28
  > - 상위 PRD: docs/prd/slack-dev-relay.md
  > - 본 PRD: docs/prd/dev-relay-agent-integration.md
  > - 선행 PR: #25 (slack-dev-relay), #37 (AgentRunner shutdown)
  > 
  > ### 구현 결정 (PRD §10 표 그대로)
  > - **Worker 루프**: 데몬 시작 시 백그라운드 thread 1개 (`JobPicker`). `JobQueue.pending` 을 1초 폴링 (`DEFAULT_POLL_INTERVAL_S`). oldest-first 1건 dequeue → `pending → running` atomic 전이 (`claim_next_pending`).
  > - **reviewer 호출**: `AgentRunner.run_callable` 경유. `nl_sdk_runtime` 와 별도 진입점 (`_build_reviewer`). 결과는 `ReviewResult(summary, findings, detail)` — `[머지 검토]` `[상세 보기]` 버튼 발사 + `ReviewDetailCache(LRU)` 에 본문 저장. `[상세 보기]` 캐시 유실 시 `TEMPLATE_REVIEW_DETAIL_LOOKUP_FAILED` 안내 + audit `reviewer_detail_lookup_failed`.
  > - **머지 호출**: `_perform_merge` (merger 모듈) — `AgentRunner` 우회. `gh pr merge <N> --squash --delete-branch` 고정 (PRD §10). `validate_approval` 이 화이트리스트 user_id + action_id + payload 의 idempotency_key·job_id 일치를 통과한 경우에만 호출.
  > - **Block Kit 페이로드 v2**: `pr=<N>;key=<idempotency_key>;job=<job_id>` 신규 포맷. `[머지 검토]` `[승인]` `[취소]` `[상세 보기]` 모두 본 포맷. legacy `build_action_value`/`parse_action_value` 는 호환성 유지용으로 남김.
  > - **destructive 가드 회귀**: `is_destructive` 가 \`gh pr merge\` 를 차단하지 않음을 회귀 테스트로 명시 (`test_merger.py::TestDispatcherDoesNotBlockGhMerge`). 기존 `git reset --hard`, `force push`, `branch -d`, `clean -fd` 차단은 그대로.
  > - **실패 분류 5개** (`failures.py`): `destructive_blocked` / `sdk_timeout` / `github_unauthorized` / `github_unprocessable` / `compliance_blocked` + `unknown_error` fallback. 각 분류별 사용자 노출 메시지는 PRD §3.5 표 그대로 정적 템플릿 (`TEMPLATE_FAIL_*`).
  > - **신규 audit kind 7개**: `reviewer_started`, `reviewer_done`, `reviewer_failed`, `reviewer_detail_lookup_failed`, `merge_started`, `merge_done`, `merge_failed`. 기존 `command_received`/`job_started`/`job_done` 라이프사이클과 협업.
  > - **재시작 머지 carve-out**: `audit_recovery.find_merge_in_flight_job_ids` 가 `merge_started` 후 종결 라인 없는 job_id 를 식별. `JobQueue.recover_running_as_failed(merge_in_flight_job_ids=...)` 가 carve-out job 은 `unknown` 으로 남기고 사용자 안내 (`TEMPLATE_MERGE_CARVE_OUT_NOTICE`).
  > - **컴플라이언스**: 신규 메시지·버튼 라벨·audit kind 명·신규 PRD 본문·신규 모듈 모두 `ai/coordinator/_compliance.py` `FORBIDDEN_KEYWORDS` 통과. `test_compliance.py` 정적 검사가 본 PRD 산출물도 커버.
  > 
  > ### 신규 모듈 (재사용 인프라 재구현 금지 원칙 준수)
  > - `ai/dev_relay/worker.py` — `JobPicker`, `JobHandler` 시그니처. `AgentRunner` 그대로 사용.
  > - `ai/dev_relay/reviewer.py` — `ReviewResult`, `ReviewDetailCache`, `truncate_findings`. SDK 호출 자체는 caller-injected.
  > - `ai/dev_relay/merger.py` — `validate_approval`, `perform_merge`, `classify_merge_stderr`, `extract_sha`. 외부 프로세스 호출도 caller-injected.
  > - `ai/dev_relay/failures.py` — `FailureClassification`, `classify_exception`, `classify_github_status`, `user_message_for`.
  > - `ai/dev_relay/audit_recovery.py` — `find_merge_in_flight_job_ids`.
  > - `ai/dev_relay/queue.py` 추가: `claim_next_pending`, `mark_unknown`, `recover_running_as_failed` 시그니처 확장 (failed/unknown 분리).
  > - `ai/dev_relay/slack_renderer.py` 추가: `build_action_value_v2`/`parse_action_value_v2`/`ActionPayloadV2`, 7개 신규 정적 템플릿.
  > 
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-06 — feat(dev-relay): Bash 가드 pipe(|) 부분 허용 — segment 분리 + 재귀 검증 (#45)

- **slug**: `dev-relay-shell-pipe-allow` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/45
- **요약**: feat(dev-relay): Bash 가드 pipe(|) 부분 허용 — segment 분리 + 재귀 검증
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > NL 세션 read-only 가드(`ai/dev_relay/tool_policy.py`)에 **`|` (pipe) 부분 허용** 로직을 추가했습니다. 양쪽 segment 가 모두 read-only 화이트리스트에 들어맞을 때만 통과시키고, 다른 metachar 6종(`>`, `>>`, `<`, `&`, `;`, `` ` ``, `\$()`)은 거부 유지.
  > 
  > - 트리거 PRD: [docs/prd/dev-relay-shell-pipe-allow.md](docs/prd/dev-relay-shell-pipe-allow.md) (#44 머지됨)
  > - 변경 대상: `ai/dev_relay/tool_policy.py` 단일 파일 (호출 측 변경 없음)
  > - 신규 reason / audit kind / 외부 인터페이스 변경 **0건**
  > 
  > ## 수용 기준 체크리스트
  > 
  > - [x] **AC-PIPE-1** 양쪽 RO pipe 허용 (12건 parametrize, `TestBashPipeAllowed`)
  > - [x] **AC-PIPE-2** 우회 시도 13종 거부 (PRD §3.5 매트릭스, `TestBashPipeBypassDenied`)
  > - [x] **AC-PIPE-3** 기존 단일 명령 회귀 0건 (88 → 125 case 모두 pass)
  > - [x] **AC-PIPE-4** segment 수 상한 5 — 6 segment `parse_error`, 5 segment 통과
  > - [x] **AC-PIPE-5** 빈 segment / 토큰화 오류 (`||`, leading/trailing pipe, unclosed quote)
  > - [x] **AC-PIPE-6** destructive 1차 차단 우선순위 (`TestBashDestructiveDenied` 보강 2건)
  > - [x] **AC-PIPE-7** 다른 metachar 잔존 거부 (3건)
  > - [x] **AC-PIPE-8** 컴플라이언스 정적 검사 — PRD 본문 0 hit, `test_dev_relay_source_clean` 자동 커버
  > - [x] **AC-PIPE-9** NL hook 통합 회귀 (`TestNLPipeHookIntegration` 3건 — SDK PreToolUse 시나리오)
  > 
  > ## 구현 핵심
  > 
  > 1. `_evaluate_bash(command, *, depth=0)` — internal depth parameter 추가 (max 1, fail-fast)
  > 2. destructive 1차 차단 → 토큰화 → `|` 검출 시 `_evaluate_pipe_segments` 분기
  > 3. `_evaluate_pipe_segments` — 토큰 기준 분할, 빈 segment / 상한 검사, 잔존 metachar 검사, 각 segment `_evaluate_bash(depth=1)` 재귀
  > 4. 한 segment 라도 거부되면 그 segment 의 reason 그대로 전파 (audit 가독성)
  > 5. 모듈 상수 `_MAX_PIPE_SEGMENTS = 5` 노출
  > 
  > ## 우회 매트릭스 13건 통과 확인 (AC-PIPE-2)
  > 
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-12 — feat(dev-relay): NL 분기 process-wide 직렬화 — threading.Lock 단일 인스턴스 (#48)

- **slug**: `dev-relay-nl-serialize-impl` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/48
- **요약**: feat(dev-relay): NL 분기 process-wide 직렬화 — threading.Lock 단일 인스턴스
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > PRD [`docs/prd/dev-relay-nl-serialize.md`](../blob/main/docs/prd/dev-relay-nl-serialize.md) (#46) 의 옵션 C — process-wide 단일 mutex 직렬화 — 구현.
  > 
  > `_handle_natural_language` 진입 직후 모듈 스코프 `threading.Lock` 을 `acquire(blocking=False)` 로 시도. 실패 시 즉시 안내 1줄 발사 + 거절 + `nl_busy_rejected` audit 1줄 기록. `try/finally` 로 release 강제.
  > 
  > ## 변경 파일
  > 
  > - `ai/dev_relay/main.py` (+145 / -64) — 모듈 스코프 락·flag·busy 안내 상수, `_emit_nl_busy_notice` 헬퍼, `_handle_natural_language` 가드 블록.
  > - `ai/tests/dev_relay/test_handle_command_nl_serialize.py` (신규 +414) — AC-NLS-1~6, 9 + 예외 시 락 release 단위 테스트 9건.
  > - `docs/SESSION_NOTES.md` (+46) — 2026-05-07 세션 entry 동봉 (정책: 단독 SESSION_NOTES PR 금지).
  > 
  > ## 수용 기준 매핑
  > 
  > | AC | 시나리오 | 테스트 |
  > |---|---|---|
  > | AC-NLS-1 | 같은 thread_ts 동시 두 NL — 두 번째 거절, SDK 1건 | `TestNLSerializeSameThread::test_concurrent_same_thread_second_rejected` |
  > | AC-NLS-2 | 다른 thread_ts 동시 두 NL — 두 번째 거절 (process-wide) | `TestNLSerializeDifferentThread::test_concurrent_different_thread_second_rejected` |
  > | AC-NLS-3 | turn 종료 후 재진입 정상 처리 | `TestNLSerializeSequential::test_sequential_second_call_succeeds` |
  > | AC-NLS-4 | structured 진행 중 NL — 차단되지 않음 (별도 락) | `TestNLSerializeStructuredCoexist::test_structured_in_flight_does_not_block_nl` |
  > | AC-NLS-5 | rate_limiter 우선 발동 — busy 미발사 | `TestNLSerializeRateLimitInterop::test_rate_limit_fires_first_no_busy` |
  > | AC-NLS-6 | audit `nl_busy_rejected` 1줄 + 필드 정확히 4개 | `TestNLSerializeAudit::test_busy_audit_record_fields_exact` |
  > | AC-NLS-7 | 컴플라이언스 정적 검사 0 hit | `test_compliance.py` (변경 없음, main.py 자동 커버) |
  > | AC-NLS-8 | 기존 NL + structured 테스트 0 fail | `pytest ai/tests/dev_relay/` 489 passed |
  > | AC-NLS-9 | shutdown — 진행 중 graceful, 새 진입 거절 | `TestNLSerializeShutdown` 2건 |
  > | §7 위험1 | 예외 발생 시 락 release | `TestNLSerializeLockReleaseOnException::test_lock_released_when_sonnet_raises` |
  > 
  > ## 테스트 결과
  > 
  > ```
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 머지 후 1~2주 `nl_busy_rejected` 발생 빈도 모니터링 (PRD §6.3 / SESSION_NOTES follow-up 7번).
  - 빈도가 높으면 옵션 A (`JobQueue` 통합) 또는 옵션 B (thread_ts 별 lock map) 재설계 — 후속 PRD.

### 2026-05-12 — chore(dev-relay): NL shutdown flag wire — PR #48 reviewer P2 후속 (#49)

- **slug**: `dev-relay-nl-shutdown-wire` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/49
- **요약**: chore(dev-relay): NL shutdown flag wire — PR #48 reviewer P2 후속
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > PR #48 (`dev-relay-nl-serialize` impl, commit `40efb0c`) 머지 직후 reviewer 가 남긴 P2 후속 메모 2건을 본 chore PR 로 처리. 자가 self-review 한계는 비범위 (별도 운영자 트랙).
  > 
  > reviewer 코멘트 원문:
  > - **P2-1**: `_emit_nl_busy_notice` 가드 위반 fallback 시 audit 만 기록되고 사용자 무발사 — 의도된 안전망 (외부 노출 사고 우선 차단). 운영 모니터링에서 `compliance: blocked busy notice` 에러 로그 빈도 추적 권장.
  > - **P2-2**: `_nl_shutdown_flag.set()` 호출 측 미통합 — `AgentRunner.shutdown` 와 묶는 후속 PR 필요.
  > 
  > ## 변경 사항
  > 
  > ### P2-2 본체 — NL shutdown wire (옵션 b 채택)
  > 
  > `ai/dev_relay/main.py` 에 통합 헬퍼 추가:
  > 
  > ```python
  > def shutdown_dev_relay(runner, *, timeout, logger=None):
  >     _nl_shutdown_flag.set()
  >     if logger is not None:
  >         logger.info("NL 분기 shutdown flag set — 신규 진입 거절 시작.")
  >     runner.shutdown(wait=True, timeout=timeout)
  > ```
  > 
  > `run()` 의 `finally` 절에서 기존 `runner.shutdown(...)` 직접 호출을 본 헬퍼로 단일화. 외부 시그니처 (`AgentRunner.shutdown`) 는 그대로 유지 — 회귀 0.
  > 
  > **옵션 비교**:
  > - (a) `AgentRunner.shutdown` 내부에서 `_nl_shutdown_flag.set()` — 모듈 전역 의존 도입, 책임 분리 위반 → 거절
  > - (b) 통합 헬퍼 `shutdown_dev_relay` (채택) — AgentRunner 책임 분리 유지 + NL flag set + 후속 정리를 같은 모듈에서 묶음
  > - (c) OS SIGTERM/SIGINT 핸들러에서 둘 다 호출 — lifecycle 분기점이 늘어남, 직접 호출 경로 미커버 → 거절
  > 
  > ### P2-1 — 가드 위반 fallback 정책 명문화
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (없음 — 본 PR 머지 후 PR #48 reviewer P2-1·P2-2 종결)
  - 별도 트랙은 SESSION_NOTES 2026-05-13 entry follow-up 표 참조 (A-3/A-4/A-5/B-1/B-2/C-1/C-2/C-3)

### 2026-05-12 — chore(dev-relay): audit record 에 user_id_masked 누락 fix (#50)

- **slug**: `dev-relay-audit-user-id` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/50
- **요약**: chore(dev-relay): audit record 에 user_id_masked 누락 fix
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > `ai/dev_relay/main.py` 의 `_append_audit` 호출 22 inline 블록 중 일부 audit kind 에 `user_id_masked` 필드가 누락되어 있어 audit 로그에서 사용자별 추적이 끊김. PR #25 reviewer Concern 후속으로 SESSION_NOTES.md follow-up 표 P2 항목에 4 세션 이월된 상태였음.
  > 
  > ## 식별 결과 (`_append_audit` inline 호출 분포)
  > 
  > | # | 위치 | kind | 사전 상태 |
  > |---|------|------|-----------|
  > | 1 | L293 | `destructive_blocked` | `"user"` 만 존재 → **fix** |
  > | 2 | L359 | `command_received` | `"user"` 만 존재 → **fix** |
  > | 3 | L460 | `nl_busy_rejected` | `user_id_masked` 이미 존재 (테스트 보장) |
  > | 4 | L555 | `session_started` | 누락 → **fix** |
  > | 5 | L571 | `session_resumed` | 누락 → **fix** |
  > | 6 | L721 | `button_action`/cancel_merge | `"user"` 만 존재 → **fix** |
  > | 7 | L741 | `button_action`/approve_merge | `"user"` 만 존재 → **fix** |
  > | 8 | L793 | `merge_failed` (validate) | 누락 → **fix** |
  > | 9 | L810 | `merge_started` | 누락 → **fix** |
  > | 10 | L823 | `merge_failed` (exception) | 누락 → **fix** |
  > | 11 | L841 | `merge_done` | 누락 → **fix** |
  > | 12 | L865 | `merge_failed` (outcome) | 누락 → **fix** |
  > | 13 | L891 | `button_action`/merge_review | `"user"` 만 존재 → **fix** |
  > | 14 | L941 | `reviewer_detail_lookup_failed` | 누락 → **fix** |
  > | 15 | L1107 | `reviewer_started` | 누락 → **fix** (picker 컨텍스트에 `job.user_id` 사용) |
  > | 16 | L1118 | `reviewer_failed` (no runtime) | 누락 → **fix** |
  > | 17 | L1142 | `reviewer_failed` (destructive) | 누락 → **fix** |
  > | 18 | L1162 | `reviewer_failed` (timeout) | 누락 → **fix** |
  > | 19 | L1182 | `reviewer_failed` (exception) | 누락 → **fix** |
  > | 20 | L1203 | `reviewer_done` | 누락 → **fix** |
  > | pass-through | L531, L1046 | NL agent / SDK hook callback | record 변수 경유 — `nl_agent.py` / `nl_sdk_runtime.py` 소관, 본 PR 범위 외 |
  > 
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-12 — chore(dev-relay): PR #43 reviewer P2-1·P2-3 후속 — validate_approval 재시작 거절 + blocks 가드 (#51)

- **slug**: `dev-relay-approval-guard-blocks` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/51
- **요약**: chore(dev-relay): PR #43 reviewer P2-1·P2-3 후속 — validate_approval 재시작 거절 + blocks 가드
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > PR #43 (`dev-relay-agent-integration`, merged `213ed69`) reviewer P2 후속 메모 3건 중 **P2-1 + P2-3 두 건**을 묶어 처리한다. P2-2 (reviewer NotImplementedError fallback) 는 reviewer wire 자체가 별도 큰 작업이라 본 PR 비범위.
  > 
  > [PR #43 review comment 인용](https://github.com/deeptrading-lab/trading-signal-engine/pull/43#issuecomment-4389053077):
  > 
  > ### P2-1 — `validate_approval(expected=None)` 재시작 후 fallback 약화
  > 
  > `ai/dev_relay/merger.py:83-89` 가 `expected_idempotency_key` / `expected_job_id` 가 `None` 이면 mismatch 검사를 skip 했음. 데몬 재시작 후 기존 reviewer 결과 메시지의 `[승인]` 클릭 시 `expected_approvals` 가 비어 `None` 으로 떨어져 idempotency_key backstop 을 통과시킬 수 없는 문제.
  > 
  > ### P2-3 — `_post_blocks_to_thread` 의 blocks 자체 정적 가드 미적용
  > 
  > `ai/dev_relay/main.py:1292` `_post_blocks_to_thread` 는 `text` 인자만 가드, `blocks` 의 부분 텍스트는 호출 측 (`build_review_result_blocks`) 의 `guard_text` 통과를 신뢰. 현 호출 경로상 안전하나, 미래 회귀 차단.
  > 
  > ## 채택 옵션 (a) 근거
  > 
  > - **P2-1 옵션 (a)**: `validate_approval` 내부에서 `expected_*` 가 None 이면 즉시 거절. 단일 정의 지점이라 회귀 안전, 호출 경로 1곳뿐.
  >   - 호출 측 (`handle_approve_merge`) 에서 `MergeRejection` 메시지를 새 reason 상수 `REJECTION_REASON_RESTART_NO_EXPECTED` 와 비교해 사용자 안내를 분기 (`TEMPLATE_RESTART_APPROVAL_REJECTED`).
  > - **P2-3 fallback 정책**: blocks 누설 발견 시 발사 차단 + text-only fallback (`FALLBACK_RESPONSE`) 1건 발사. `text` 인자도 마지막에 한 번 더 가드.
  > 
  > ## 변경 파일
  > 
  > - `ai/dev_relay/merger.py` — `validate_approval` 재시작 거절 로직 + `REJECTION_REASON_RESTART_NO_EXPECTED` 상수 추가
  > - `ai/dev_relay/slack_renderer.py` — `TEMPLATE_RESTART_APPROVAL_REJECTED` 신규 (한국어 1줄, 컴플라이언스 0 hit)
  > - `ai/dev_relay/main.py` — `handle_approve_merge` 의 분기 안내 + `_post_blocks_to_thread` blocks 정적 가드 + `_collect_block_user_facing_text` 헬퍼
  > - `ai/tests/dev_relay/test_merger.py` — 기존 relaxed 테스트를 P2-1 거절 케이스로 전환 + 한 쪽만 None 도 거절 확인 2건 추가
  > - `ai/tests/dev_relay/test_post_blocks_guard.py` (신규) — walker 단위 + blocks/text 가드 발사 차단 케이스 + 재시작 거절 통합 점검 (10 cases)
  > - `ai/tests/dev_relay/test_compliance.py` — 신규 템플릿 정적 검사 등록
  > 
  > ## 테스트 결과
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-14 — chore(dev-relay): PR #50/#51 reviewer P2 후속 묶음 — audit canonical + classify + walker (#52)

- **slug**: `dev-relay-audit-followups` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/52
- **요약**: chore(dev-relay): PR #50/#51 reviewer P2 후속 묶음 — audit canonical + classify + walker
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > PR #50 (audit `user_id_masked`) 와 PR #51 (validate_approval 재시작 거절 + blocks 가드) 의 reviewer P2 follow-up 7건을 묶어 처리.
  > 
  > **묶음 vs 분할 결정**: F-1 4건 + F-2 3건 모두 작은 변경 (대부분 docstring / 한 줄 추가 / 작은 함수 신설). reviewer 가 7건을 한 번에 봐도 부담이 분할 시 컨텍스트 전환 비용보다 낮다고 판단 → **1 PR 묶음 채택**.
  > 
  > ## 변경 사항
  > 
  > ### F-1 — PR #50 reviewer P2 4건 (audit user_id 후속)
  > 
  > 1. **SDK responder canonical 키 적용** (`ai/dev_relay/nl_agent.py` 6곳, `ai/dev_relay/nl_sdk_runtime.py` 2곳)
  >    - `nl_agent.py`: `llm_invoked` x3, `llm_classified` x1, `llm_response_blocked` x2 에 `user_id_masked` 키 병기. 기존 `"user"` 키는 back-compat 유지.
  >    - `nl_sdk_runtime.py`: PreToolUse hook 의 `tool_call` / `tool_denied` audit 에는 기존에 user 필드가 없었으므로 `user_id_masked` 만 신규 추가 (canonical 단일).
  > 
  > 2. **`target_kinds` 셋 갱신 의무 docstring 보강** (`test_audit_user_id_masked.py`)
  >    - `TestAuditSchemaRegression` 클래스·메서드 docstring 에 "신규 audit kind 추가 시 본 셋도 함께 업데이트하라" 명시. 정적 스캔이 source-of-truth 와 동기화돼야 신규 kind 누락을 자동으로 잡는다.
  > 
  > 3. **`"user"` 키 deprecation 시점 명시** (`_append_audit` docstring)
  >    - **2026-07-13 이후** (PR #50 머지 2026-05-13 기준 60일 window). 보수적으로 60일 채택. 실제 키 제거는 다운스트림 분석 도구 마이그레이션 확인 후 별도 PR (`D-1` 트랙).
  > 
  > 4. **`mask_user_id` 중복 호출 통일** (`main.py` `handle_cancel_merge` / `handle_approve_merge` / `handle_merge_review`)
  >    - `masked = mask_user_id(user_id)` 변수 1회 계산 후 재사용. 총 9곳 중복 호출 제거. 동작 변경 0.
  > 
  > ### F-2 — PR #51 reviewer P2 3건 (approval guard 후속)
  > 
  > 1. **`merge_failed` audit classification 세분화** (`ai/dev_relay/merger.py`, `main.py`)
  >    - 신규 상수 7개: `REJECTION_CATEGORY_RESTART_NO_EXPECTED` / `IDEMPOTENCY_MISMATCH` / `JOB_ID_MISMATCH` / `USER_NOT_ALLOWED` / `INVALID_PAYLOAD` / `UNEXPECTED_ACTION` / `OTHER`
  >    - 신규 함수 `classify_merge_rejection(exc)` — `MergeRejection` 메시지를 카테고리 라벨로 정규화.
  >    - `main.py` `handle_approve_merge` 의 `merge_failed` audit 에 `rejection_reason` 보조 키 추가. `classification: UNKNOWN_ERROR` 는 그대로 유지 — 두 차원을 분리해 분석 도구가 독립 카운트 가능 (enum 충돌 회피).
  > 
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-14 — feat(dev-relay): Phase 2 write 도구 + reviewer SDK wire — apply patch · commit · push + F-3 (#54)

- **slug**: `dev-relay-write-tools-impl` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/54
- **요약**: feat(dev-relay): Phase 2 write 도구 + reviewer SDK wire — apply patch · commit · push + F-3
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD #53 (`docs/prd/dev-relay-write-tools.md`) 의 Phase 2 — write 도구 (apply patch · commit · push) + reviewer SDK callable wire (F-3) 통합 구현.
  > 
  > ## 변경 사항
  > 
  > ### 신규 모듈
  > - `ai/dev_relay/write_tools.py` (517L) — apply patch / commit / push 코어 + destructive 가드 + dry-run preview
  > - `ai/dev_relay/write_runtime.py` (334L) — SDK 호출 wrapper (`nl_sdk_runtime` 패턴 재사용)
  > 
  > ### 수정
  > - `ai/dev_relay/main.py` — `_build_reviewer` 가 실 SDK callable 반환 (F-3 완수) + `_handle_write_command` / `_execute_*` / 버튼 핸들러 추가 + `_write_shutdown_flag` 도입
  > - `ai/dev_relay/dispatcher.py` — `apply patch pr=N` · `commit pr=N` · `push pr=N` 라우팅 + destructive 표지 강화 (`rm -rf`, `--force`, `--amend`, `--no-verify`, `force-with-lease` 등)
  > - `ai/dev_relay/slack_renderer.py` — write 도구 confirm Block Kit 빌더 + 13종 신규 템플릿 + 정적 가드 통과
  > 
  > ### 테스트
  > - `ai/tests/dev_relay/test_write_tools.py` (40건) — destructive 가드 + preview/perform 단위
  > - `ai/tests/dev_relay/test_dispatcher_write.py` (16건) — write 도구 명령 파싱
  > - `ai/tests/dev_relay/test_reviewer_sdk_wire.py` (10건) — F-3 wire + 응답 파싱
  > - `ai/tests/dev_relay/test_write_command_flow.py` (9건) — 명령 흐름 + shutdown · 멱등성 · rate limit · audit
  > - `ai/tests/dev_relay/test_shutdown_dev_relay.py` (+1건) — write flag set 회귀
  > 
  > ## AC 매핑
  > 
  > | AC | 항목 | 구현 | 테스트 |
  > |---|---|---|---|
  > | AC-WT-1 | reviewer SDK callable wire (F-3) | `write_runtime.make_reviewer_callable` + `_build_reviewer` | `test_reviewer_sdk_wire.py` |
  > | AC-WT-2 | apply patch 정상 흐름 | `_handle_write_command` + `apply_patch` + confirm | `test_write_tools.py::TestApplyPatch` |
  > | AC-WT-3 | commit 정상 흐름 | `_execute_commit` + `perform_commit` | `test_write_tools.py::TestPerformCommit` |
  > | AC-WT-4 | push 정상 흐름 | `_execute_push` + `perform_push` | `test_write_tools.py::TestPerformPush` |
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-15 — chore(dev-relay): PR #52/#54 reviewer P2 후속 묶음 — walker dedup · daemon join · force-with-lease · classify 방어 (#56)

- **slug**: `dev-relay-pr52-54-followups` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/56
- **요약**: chore(dev-relay): PR #52/#54 reviewer P2 후속 묶음 — walker dedup · daemon join · force-with-lease · classify 방어
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 본 chore PR 은 PR #52 (F-4) 와 PR #54 (F-5) 의 reviewer P2 follow-up 7건을 묶어 처리합니다. PR #52 패턴 그대로 묶음 진행.
  > 
  > PRD: 없음 (chore — 기존 PR reviewer 코멘트 후속).
  > 
  > ## F-4 — PR #52 reviewer P2 후속 (4건)
  > 
  > ### #1 walker dict-form 중복 수집 제거
  > - `ai/dev_relay/main.py` `_collect_block_user_facing_text` 의 `_BLOCK_USER_FACING_NON_TEXT_KEYS` 분기에서 inner `text` 직접 수집 후 `continue` 누락 → `_visit(value)` fallthrough 로 dict 재귀가 같은 inner 를 한 번 더 수집. 무해하나 `count == 1` 보장 위해 `continue` 추가.
  > - 회귀: `TestWalkerDictDedup` 3건.
  > 
  > ### #2 `"user"` 키 deprecation 시점 자동 가드
  > - PR #50 docstring 의 `2026-07-13` 시점을 pytest 정적 날짜 비교로 감시. 도달 시 `pytest.fail` 하여 retire 작업이 자연 트리거.
  > - CI 추가 없이 기존 pytest 흐름에 묶임 (부담 최소).
  > - 회귀: `TestUserKeyDeprecationDateGuard`.
  > 
  > ### #3 `handle_view_details` `mask_user_id` 패턴 통일
  > - `masked = mask_user_id(user_id)` 변수 1회 계산 후 재사용 (F-1 #4 패턴 그대로). 향후 추가 마스킹 호출 시 일관성 보장.
  > 
  > ### #4 `classify_merge_rejection` 비-`MergeRejection` 입력 방어 테스트
  > - 함수 시그니처는 이미 `MergeRejection | BaseException` 으로 받고 `str(exc)` 호출이라 안전 — 하지만 None/dict/str/임의 객체 입력 시 `OTHER` fallback 동작을 회귀로 묶음.
  > - 회귀: `TestClassifyMergeRejectionDefensive` 5건.
  > 
  > ## F-5 — PR #54 reviewer P2 후속 (3건)
  > 
  > ### #1 daemon worker graceful join
  > - `_active_write_workers: set[threading.Thread]` + `_active_write_workers_lock` 모듈 스코프 추가.
  > - `_spawn_write_worker` 가 wrapper closure 로 add/discard 자동 수행.
  > - 신규 `_join_active_write_workers(timeout, logger)` — timeout 을 thread 수로 공평 배분, hang 한 thread 가 다른 thread join 을 막지 않음. join timeout 초과 thread 는 로그 warning + daemon 강제 회수에 위임.
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-18 — feat(dev-relay): Phase 3 NL 자율 트리거 — write 의도 분류 + structured 변환 (AC-WT-7 해소) (#59)

- **slug**: `dev-relay-write-tools-nl-impl` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/59
- **요약**: feat(dev-relay): Phase 3 NL 자율 트리거 — write 의도 분류 + structured 변환 (AC-WT-7 해소)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD [`docs/prd/dev-relay-write-tools-nl.md`](../blob/main/docs/prd/dev-relay-write-tools-nl.md) (#58) AC-WTN-1~15 구현. PR #54 의 **AC-WT-7 (NL 자율 트리거 DEFERRED) 를 본 PR 로 완전 해소**.
  > 
  > ## 격차 해소
  > 
  > 기존 Phase 2 (PR #54) 까지의 NL 분기는 read-only 도구만 다뤘다. 사용자가 NL 으로 patch / commit / push 의도를 표현해도 봇이 안내만 하고 끝났다. 본 PR 은 다음을 추가한다:
  > 
  > - 자연어 → `WRITE_REQUEST` 라벨 분류 (기존 `nl_classifier` 확장).
  > - Sonnet 4.6 변환 SDK → strict JSON 출력 (`{tool, pr, confidence}`).
  > - 검증 통과 시 dispatcher 정규식 매치 가능 문자열 합성 (예: `apply patch pr=32`).
  > - Phase 2 `_handle_write_command` 그대로 재진입 → dry-run + 2단계 confirm + 적용.
  > - 변환 투명성 — confirm 다이얼로그에 NL 원문 + 변환된 structured 명령 표시.
  > 
  > ## AC 매핑 (15/15)
  > 
  > | AC | 검증 위치 | 상태 |
  > |---|---|---|
  > | AC-WTN-1 (`WRITE_REQUEST` 분류) | `test_write_tools_nl.py::TestWriteRequestLabel` + `TestNLWriteHappyPath` | PASS |
  > | AC-WTN-2 (NL → structured 변환) | `TestParseConversionResponse` + `TestNLWriteHappyPath` | PASS |
  > | AC-WTN-3 (Phase 2 재진입) | `TestNLWriteHappyPath::test_write_request_routes_to_conversion` | PASS |
  > | AC-WTN-4 (모호 거절) | `TestNLWriteAmbiguous` (4 케이스 parametrize) | PASS |
  > | AC-WTN-5 (confirm 취소) | Phase 2 `test_write_command_flow.py` 회귀 — 0 fail | PASS |
  > | AC-WTN-6 (destructive 다층) | `TestNLWriteDestructiveGuard` (NL 입력 + 분류 fallback) | PASS |
  > | AC-WTN-7 (동시성) | `TestNLTurnLockRegression` + 기존 NL serialize 테스트 0 fail | PASS |
  > | AC-WTN-8 (shutdown) | Phase 2 `test_shutdown_dev_relay.py` 회귀 — write_shutdown_flag 정합 | PASS |
  > | AC-WTN-9 (멱등성) | `TestNLWriteIdempotency::test_duplicate_client_msg_id_one_queue_row` | PASS |
  > | AC-WTN-10 (rate limit) | `TestNLWriteRateLimit` | PASS |
  > | AC-WTN-11 (audit 완전성) | `TestNLWriteHappyPath` — 4 종 신규 kind + Phase 2 chain | PASS |
  > | AC-WTN-12 (PRD 산문 스캔) | `test_compliance.py::test_prd_write_tools_nl_body_outside_code_is_clean` | PASS |
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-05-20 — chore: BE/AI 잔재 제거 및 .claude agents FE 컨텍스트 정리 (#6)

- **slug**: `chore/strip-backend-residue` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/6
- **요약**: chore: BE/AI 잔재 제거 및 .claude agents FE 컨텍스트 정리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경 요약
  > - `ai/` Python 트리(coordinator·llm·stock_signal·tests)와 BE 인프라(`Dockerfile` / `apprunner.yaml` / `Makefile` / `.dockerignore` / `skills/`) 제거 — engine 레포로 분리
  > - `docs/` BE 자산 제거: PRD 11건, QA 12건, references 2건(`slack-coordinator-bot-setup`, `slack-mcp-setup`), rules 2건(`ai.md` / `backend.md`), agents 2건(`.claude/agents/backend-dev.md`, `docs/agents/dev-backend.md`)
  > - `.env.example`: BE 섹션(Slack / Anthropic / OpenAI / WORKBENCH / HOST / PORT) 제거, FE 키(`FASTAPI_BASE_URL` / Supabase / `LOG_LEVEL`)만 유지
  > - `.claude/agents/*.md`: `Trading Signal Engine` → `Trading Signal Frontend` 일괄 교체, `devops` / `ux-designer` / `manager` 의 BE 흔적(Slack 알림·`ai/services` 경로·BE slug 예시)을 FE 맥락(Vercel·`app/page.tsx`·`signal-workbench-frontend-mvp`)으로 정리
  > 
  > ## 통계
  > - 85 files changed, +271 / -11,966
  > - 잔여 BE 흔적 grep 결과 0건 (`.claude/agents/` 전수 점검)
  > 
  > ## 의도적 보존 (이번 PR 범위 외)
  > - `.mcp.json` — 사용자 결정으로 로컬 유지. `.gitignore` 처리되어 레포 영향 없음
  > - `docs/qa/` 안 session-notes·handoff 류 4건 — 인수인계 historical 기록으로 보존
  > - `package-lock.json` 메타 변경 — 이번 정리와 무관한 lock 재정렬(84줄 삭제, `libc` optional 필드)이라 별도 처리
  > 
  > ## 검증
  > - npm 종속성·런타임 영향 없음 (Python 트리만 제거)
  > - TypeScript/ESLint 영향 없음 (FE 코드 미변경)
  > - 모든 변경은 워킹트리·커밋 단위 reversible
  > 
  > ## 다음 작업
  > - `app/page.tsx` 의 `http://127.0.0.1:8765` 직접 호출 → Next.js route handler 프록시(`app/api/workbench/analyze/route.ts`) 경유로 정정 (AGENTS.md "브라우저는 FastAPI를 직접 호출하지 않는다" 원칙)
  > - `README.md` / `AGENTS.md` 잔여 BE 표현 점검 (구조도·작업 원칙 절)
  > - `.mcp.json` 향후 처리 결정 (계속 로컬 유지 vs 제거)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `app/page.tsx` 의 `http://127.0.0.1:8765` 직접 호출 → Next.js route handler 프록시(`app/api/workbench/analyze/route.ts`) 경유로 정정 (AGENTS.md "브라우저는 FastAPI를 직접 호출하지 않는다" 원칙)
  - `README.md` / `AGENTS.md` 잔여 BE 표현 점검 (구조도·작업 원칙 절)
  - `.mcp.json` 향후 처리 결정 (계속 로컬 유지 vs 제거)

### 2026-05-20 — chore(cursor): .cursor BE 잔재 정리 (engine 레포로 분리 후속) (#7)

- **slug**: `chore/strip-cursor-be-residue` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/7
- **요약**: chore(cursor): .cursor BE 잔재 정리 (engine 레포로 분리 후속)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6 후속 — 처음 인벤토리에서 `.cursor/` 디렉토리를 표면만 봐 누락했던 BE 규칙·스킬을 마저 정리합니다.
  > 
  > ## 변경 요약
  > 
  > ### 삭제 (3건)
  > - `.cursor/skills/spring-api/` — Spring Boot REST API 관례 스킬(BE 전용)
  > - `.cursor/rules/backend.mdc` — Kotlin/Spring Trading Core 규칙, `globs: backend/**`
  > - `.cursor/rules/ai.mdc` — Python AI 서비스 규칙, `globs: ai/**`
  > 
  > ### 수정 (2건)
  > - `.cursor/rules/agents-workflow.mdc`
  >   - 역할 4: `Backend Dev (ai/·backend/ 구현)` → `API Integration Dev (app/api/**/route.ts·FASTAPI_BASE_URL 프록시·Supabase 연동 준비)`
  >   - 역할 7 DevOps: `Slack 알림·비용 모니터링` → `Vercel 배포(preview/production) 모니터링`
  >   - 경로 규칙: `backend/** → backend.mdc`, `ai/** → ai.mdc` 제거. `frontend/** → frontend.mdc` 를 `app/** → frontend.mdc` 로 정정
  > - `.cursor/rules/frontend.mdc`
  >   - `globs: frontend/**` → `globs: app/**` (이 레포는 Next.js App Router 단일 구조라 `frontend/` 디렉토리가 없음)
  > 
  > ## 통계
  > - 5 files changed, +6 / -41
  > - 잔여 BE 흔적 grep 결과 0건 (`.cursor/` 전수 점검)
  > 
  > ## 검증
  > - `npm run typecheck` — 0 에러
  > - `npm run lint` — 0 에러
  > - 영향 범위: Cursor IDE 사용자만(레포 빌드/런타임 영향 없음)
  > 
  > ## 다음 작업
  > - `app/page.tsx` 의 `http://127.0.0.1:8765` 직접 호출 → Next.js route handler 프록시(`app/api/workbench/analyze/route.ts`) 경유로 정정 (AGENTS.md "브라우저는 FastAPI를 직접 호출하지 않는다" 원칙) — PR #6 에서 이월
  > - `README.md` / `AGENTS.md` 잔여 BE 표현 점검 — PR #6 에서 이월
  > - `.mcp.json` 향후 처리 결정 (계속 로컬 유지 vs 제거) — PR #6 에서 이월
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `app/page.tsx` 의 `http://127.0.0.1:8765` 직접 호출 → Next.js route handler 프록시(`app/api/workbench/analyze/route.ts`) 경유로 정정 (AGENTS.md "브라우저는 FastAPI를 직접 호출하지 않는다" 원칙) — PR #6 에서 이월
  - `README.md` / `AGENTS.md` 잔여 BE 표현 점검 — PR #6 에서 이월
  - `.mcp.json` 향후 처리 결정 (계속 로컬 유지 vs 제거) — PR #6 에서 이월

### 2026-05-20 — docs(prd): 프론트엔드 재편 PRD 2개 (architecture + workbench-analyze) (#8)

- **slug**: `docs/prd-frontend-rebuild` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/8
- **요약**: docs(prd): 프론트엔드 재편 PRD 2개 (architecture + workbench-analyze)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6/#7 후속 — BE 분리 후 `app/page.tsx` 가 가정한 BE 인터페이스(`127.0.0.1:8765/api/bitcoin/brief` + BTC 단일 sizing 응답)가 실제 BE (`127.0.0.1:8000/api/workbench/analyze` + 6블록 응답)와 완전히 다름. PM 에이전트가 큰 재편을 두 PRD 로 분할 작성.
  > 
  > ## 변경 내용
  > 
  > ### 추가
  > - [`docs/prd/frontend-architecture-restructure.md`](docs/prd/frontend-architecture-restructure.md) (UI: no) — 선행 PRD
  >   - axios + TanStack Query v5 도입, 폴더 재구성, 타입 모듈, 클라이언트 함수·훅, route handler 보강, 입력 검증 함수
  >   - AC 11개. 직접 호출 금지·env 단일 진입·axios 인스턴스·TanStack Query 적용·타입 일치(`any` 0건)·route handler 4xx/5xx 통과·placeholder 안전 포함
  > - [`docs/prd/workbench-analyze-rebuild.md`](docs/prd/workbench-analyze-rebuild.md) (UI: yes) — 후속 PRD
  >   - BE 응답 6블록(`brief / feasibility / horizons / risk_plan / action / warnings`) 매핑 화면, ticker 검색 UX, 입력 사전 차단 UI
  >   - AC 15개. 수동 QA 시나리오 5개(AC-14) + 기본 접근성(AC-15) 포함
  >   - 디자이너 산출물 `docs/design/workbench-analyze-rebuild.md` 의존
  > 
  > ### 수정
  > - [`.claude/agents/api-integration-dev.md`](.claude/agents/api-integration-dev.md): `model: gpt-4` → `model: inherit` (engine 레포 잔재 — 다른 7개 에이전트와 통일)
  > 
  > ## PRD 분할 사유 (양 PRD §8 동일)
  > 1. 한 PR 묶으면 +1000 라인급, reviewer 부담 ↑
  > 2. 선행 PRD 만 머지된 시점에도 typecheck/build/라운드트립으로 회귀 가능 (UI 는 placeholder)
  > 3. 후속 PRD 가 디자이너 산출물 의존 → 묶으면 디자이너 단계가 아키텍처 진행 블로킹
  > 
  > ## 사용자 결정사항 (PRD 본문에 가정으로 못 박힘)
  > - 데이터 페칭: TanStack Query v5
  > - HTTP 클라이언트: axios
  > - BE 스펙 우선: 입력·응답·UX 모두 BE 제공 그대로
  > - 폴더 트리: page / component / query / lib / types 등 역할별 분리 (구체 트리는 FE Dev 재량)
  > 
  > ## OPEN QUESTION 11건
  > 선행 4건 + 후속 7건. 모두 PRD 본문 §9 에 PM 권고 동봉. 진입 차단 0건 — 디자이너 단계나 PM 권고로 자연스럽게 결정 예정.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 선행 PRD `frontend-architecture-restructure` 를 frontend-dev 에이전트가 `feature/frontend-architecture-restructure` 브랜치에서 구현
  - 선행 PR 머지 후 후속 PRD `workbench-analyze-rebuild` 에 대해 ux-designer 에이전트 호출 → `docs/design/workbench-analyze-rebuild.md` 작성
  - 디자이너 산출물 후 frontend-dev 구현 진입

### 2026-05-20 — feat: 프론트엔드 아키텍처 재편 (axios + TanStack Query + lib 분리) (#9)

- **slug**: `frontend-architecture-restructure` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/9
- **요약**: feat: 프론트엔드 아키텍처 재편 (axios + TanStack Query + lib 분리)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6 / #7 / #8 후속 — 선행 PRD [`frontend-architecture-restructure`](docs/prd/frontend-architecture-restructure.md) 구현. UI 변경 없음. 후속 PRD `workbench-analyze-rebuild` 가 본 PR 의 클라이언트·훅·타입·검증 함수를 그대로 import 한다.
  > 
  > ## 변경 요약
  > - **의존성**: `axios`, `@tanstack/react-query` v5 추가. 그 외 라이브러리 추가 없음.
  > - **폴더 신설**: `lib/api/` (axios 인스턴스 + 클라이언트 함수 + 통합 ApiError 매핑), `lib/query/` (queryKeys + 훅), `lib/types/` (WhitelistItem + AnalyzeRequest/Response · Brief · Feasibility · Horizons · RiskPlan · Action · Warnings), `lib/validation/` (`validateAnalyzePayload` 순수 함수).
  > - **App shell**: `app/providers.tsx` 신설 ('use client' QueryClientProvider, `useState` 로 QueryClient 1회 생성). `app/layout.tsx` 가 Providers 로 children 감쌈.
  > - **page placeholder**: 기존 `app/page.tsx` 의 BTC 단일 sizing UI 전면 제거. "재구성 중" 안내 placeholder 로 교체 (직접 호출 0건, 기존 디자인 토큰만 사용).
  > - **route handler 보강**: 두 핸들러에 `AbortSignal.timeout(30s)`, 통신 실패 시 502 + 한글 폴백, JSON 이외 Content-Type text 안전 폴백, 4xx/5xx body 그대로 통과.
  > - **tsconfig**: `@/*` path alias 추가 (App Router 컨벤션 정합).
  > - **.env.example**: `FASTAPI_BASE_URL` 주석에 engine 레포 LIVE 방법 명시.
  > - **OPEN QUESTION 대응** (PRD §9 PM 권고 그대로 채택):
  >   - Q2 QueryClient 기본값: `staleTime 30s`, `retry 1`, `refetchOnWindowFocus false` 채택. 후속 PRD 디자이너 단계에서 재검토 가능.
  >   - Q3 axios 에러 표준: `{ kind: 'validation' | 'whitelist_miss' | 'network' | 'server', message, status, detail }` 골격만 정의. 메시지 카피는 후속 PRD.
  >   - Q4 `offline` 토글: 타입·클라이언트 함수에 `offline?: boolean` 만 흘려두고 UI 노출 미결정.
  > 
  > ## AC 자가검증
  > - **AC-1 (직접 호출 금지)**: `git grep -nE "http://127\.0\.0\.1:(8000|8765)" -- app/` → 2건 (둘 다 `app/api/**/route.ts` 안의 `FASTAPI_BASE_URL` fallback, PRD 명시 예외). 클라이언트 코드 0건.
  > - **AC-2 (env 단일 진입)**: `FASTAPI_BASE_URL` 만 변경하면 dev/prod 전환. 코드 수정 불필요.
  > - **AC-3 (axios 단일 인스턴스)**: 클라이언트 측 `fetch(` 사용 0건. `lib/api/client.ts` 의 `httpClient` 인스턴스 하나만 사용. `app/api/**/route.ts` 안 server-side `fetch(` 만 허용.
  > - **AC-4 (TanStack Query 적용)**: `useWhitelistSearch` (useQuery) + `useAnalyzeWorkbench` (useMutation) 제공. `useState` + `useEffect` fetch 패턴 0건 (placeholder 페이지는 fetch 자체가 없음).
  > - **AC-5 (타입 일치)**: 6블록 + WhitelistItem 모두 `lib/types/*` 에 정의. 클라이언트 함수 반환 타입 일치. `lib/` 내 `any` 사용 0건.
  > - **AC-6 (입력 사전 차단)**: `validateAnalyzePayload(input, whitelist)` 가 5개 규칙 (capital_amount · target_return_pct · target_period_days · max_loss_pct · ticker 화이트리스트 멤버십) 모두 거절 + 한글 메시지 반환.
  > - **AC-7 (route handler 정합)**: 4xx/5xx body 그대로 통과 검증 — 화이트리스트 외 ticker → `{detail: "NVDA는 분석 가능한 화이트리스트에 없습니다"}` + 400 통과, 음수 capital → 422 + Pydantic detail 그대로 통과. 빈 본문·JSON 파싱 실패 시 한글 폴백 메시지 + 500.
  > - **AC-8 (build/typecheck/lint)**: `npm run typecheck` / `npm run lint` / `npm run build` 모두 0 에러.
  > - **AC-9 (폴더 분리)**: 타입(`lib/types/`) · HTTP 클라이언트(`lib/api/`) · 쿼리 훅(`lib/query/`) · 검증(`lib/validation/`) 모두 별도 모듈로 분리.
  > - **AC-10 (placeholder 안전)**: 새 `app/page.tsx` 가 빌드 통과, 직접 호출 0건, 화면에 "재구성 중" + 후속 PRD 명시.
  > - **AC-11 (whitelist 라운드트립)**: dev 서버에서 수동 확인 — `GET /api/whitelist/search?q=APPLE` 호출 시 BE 가 alias 매칭으로 `AAPL` 단일 결과를 그대로 반환. 본문은 `results: [{ ticker: "AAPL", aliases: ["APPLE"], ... }]`.
  > 
  > ## 검증
  > - `npm run typecheck` / `npm run lint` / `npm run build` 모두 0 에러
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 후속 PRD `workbench-analyze-rebuild` 도입 — `ux-designer` 에이전트로 `docs/design/workbench-analyze-rebuild.md` 작성 트리거 후 frontend-dev 가 본 PR 의 `useWhitelistSearch` · `useAnalyzeWorkbench` · `validateAnalyzePayload` · `WhitelistItem` · `AnalyzeRequest` · `AnalyzeResponse` 를 import 하여 화면 재구성.
  - `.mcp.json` 향후 처리 결정 — 이전 HANDOFF 에서 이월된 후보 (본 PR 범위 외).

### 2026-05-20 — docs(design+qa): workbench-analyze-rebuild DESIGN.md + PR #9 누락 QA 리포트 백필 (#10)

- **slug**: `design/workbench-analyze-rebuild` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/10
- **요약**: docs(design+qa): workbench-analyze-rebuild DESIGN.md + PR #9 누락 QA 리포트 백필
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #8 (PRD 2개 머지) · PR #9 (선행 PRD 구현) 후속 — 후속 PRD `workbench-analyze-rebuild` 의 디자인 산출물과 PR #9 의 QA 리포트가 main 에 누락된 것을 함께 정리.
  > 
  > ## 변경 요약
  > 
  > ### 추가 1: `docs/design/workbench-analyze-rebuild.md` (389 라인)
  > - Google Labs DESIGN.md 포맷 — YAML front matter 토큰 + Markdown 본문 (`docs/rules/design-md.md` 기준)
  > - 토큰: **16 colors / 10 typography / 6 spacing / 2 rounded / 21 components**
  > - 본문 섹션 순서 준수: Overview → Colors → Typography → Layout → Elevation & Depth → Shapes → Components → Do's and Don'ts
  > - 본문 외 추가 섹션:
  >   - **유저 시나리오 2건**: 해피 패스 (`AAPL`, 5%/30일) + 비현실 목표 강조 (`BTC-USD`, 50%/7일)
  >   - **핸드오프 명세 9개 상태별 컴포넌트·텍스트·토큰 표**: Empty, ticker 미선택, Validation, Loading, Success, feasibility 비현실, action vs brief 불일치, whitelist miss, BE 4xx/5xx·네트워크 실패
  >   - **OPEN QUESTION 7건 결정**: PM 권고 수용 5건(feasibility 강조 방식 · `capital_amount` 통화 · warnings 위치 · 라우트 위치 · 라이브러리 미도입 risk_plan 시각화) + 디자이너 결정 영역 2건(검색 UX 디테일 · `action` 6 라벨 한글 톤)
  > - ux-designer 에이전트 spawn 이 3회 연속 API 529 Overloaded 로 실패해 메인 에이전트가 ux-designer 정의·`docs/rules/design-md.md`·PRD §9 PM 권고를 그대로 따라 작성. 산출물 양식·품질 동일, 본문 끝 lint 메모 절에 작성 경위 명시.
  > 
  > ### 추가 2: `docs/qa/frontend-architecture-restructure.md` (238 라인) — PR #9 백필
  > - QA 에이전트가 PR #9 검증 시 작성한 리포트가 untracked 로 남아있던 것을 정리
  > - AC-1 ~ AC-11 모두 PASS · 에지 케이스 E1 ~ E11 모두 PASS · 결함 0건
  > - LIVE BE 라운드트립 5건 (whitelist alias / 6블록 응답 / whitelist miss / Pydantic 422 / placeholder) 검증
  > - 본 PR 머지 후 `docs/qa/` 가 진실의 단일 출처로 일관됨
  > 
  > ## DESIGN.md lint
  > ```
  > {
  >   "findings": [
  >     { "severity": "info", "message": "Design system defines 16 colors, 10 typography scales, 2 rounding levels, 6 spacing tokens, 21 components." }
  >   ],
  >   "summary": { "errors": 0, "warnings": 0, "infos": 1 }
  > }
  > ```
  > `npx @google/design.md lint docs/design/workbench-analyze-rebuild.md` → **errors=0 warnings=0** (PRD `signal-workbench-frontend-mvp` 의 산출 직전 검증 기준 충족).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 후속 PRD `workbench-analyze-rebuild` 를 frontend-dev 에이전트가 `feature/workbench-analyze-rebuild` 브랜치에서 구현. PR #9 의 `useWhitelistSearch` · `useAnalyzeWorkbench` · `validateAnalyzePayload` · 타입 모듈을 import 하여 본 디자인 가이드의 컴포넌트·상태·OPEN QUESTION 결정을 그대로 화면화.
  - 구현 PR 의 QA 시 본 DESIGN.md 의 토큰·핸드오프 명세 9 상태가 실제로 코드와 매핑되는지 검증.
  - `.mcp.json` 향후 처리 결정 — 이전 HANDOFF 에서 이월된 후보 (본 PR 범위 외).

### 2026-05-20 — feat: workbench-analyze-rebuild 화면 구현 — BE 6블록 + 종목 검색·자본 입력 폼 (#11)

- **slug**: `workbench-analyze-rebuild` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/11
- **요약**: feat: workbench-analyze-rebuild 화면 구현 — BE 6블록 + 종목 검색·자본 입력 폼
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6/#7/#8/#9/#10 후속 — 후속 PRD `workbench-analyze-rebuild` 화면 구현. 선행 PRD (PR #9) 의 클라이언트·훅·타입·검증 함수를 그대로 import.
  > 
  > ## 변경 요약
  > - 의존성 변경 없음 (axios·@tanstack/react-query 만 사용).
  > - `app/globals.css` 를 DESIGN.md front matter 토큰 그대로 CSS custom property 로 이식 (colors / spacing / rounded / typography). 기존 `--accent`·`--blue` 등 alias 는 선행 PRD placeholder 호환을 위해 보존.
  > - 신설: `components/workbench/*` (12개), `hooks/use-analyze-form.ts`, `hooks/use-ticker-search.ts`, `lib/copy/action-labels.ts`, `lib/copy/error-messages.ts`, `lib/formatters/money.ts`, `lib/formatters/pct.ts`.
  > - `app/page.tsx` 의 BTC 단일 placeholder 폐기 → 워크벤치 메인 (DESIGN.md OPEN QUESTION #7 결정: 메인 = 워크벤치).
  > - DESIGN.md OPEN QUESTION 7건 결정 그대로 채택 (자동완성 250ms / feasibility 비현실 강조 3트랙 / capital_amount 통화 보조 라벨 / action 한글 6라벨 / risk_plan 표+CSS 막대 / warnings = action 직후·feasibility 위 / 메인=워크벤치).
  > 
  > ## AC 자가검증
  > - AC-1 (BTC 단일 UI 제거) — `git grep -nE "btc_holding|news_snapshot|market_flow_snapshot" -- app/ lib/ components/ hooks/` 결과 0건.
  > - AC-2 (BE 6블록 매핑) — `ResultGroup` 이 action / warnings / feasibility / brief / risk_plan / horizons 카드 6개 매핑. `warnings` 빈 배열일 때는 섹션 자체 숨김.
  > - AC-3 (feasibility 강조) — `FeasibilityCard` 가 `UNREALISTIC` 일 때 `card-warn` 배경 + `badge-warn` "⚠ 비현실적인 목표예요" + 본문에 연환산 수치. 색·텍스트·이모지 세 트랙 모두로 전달.
  > - AC-4 (action vs brief 구분) — `BriefCard` 가 의미 그룹 비교 후 다르면 좌측 3px `--line` 보더 + caption "최종 권고와는 별개의 기술 신호예요." 매뉴얼 QA (a) 결과 `action=HOLD` vs `brief.action=ACTIONABLE_LONG` 에서 divergent 분기 동작 확인.
  > - AC-5 (whitelist 검색 UX) — `SearchPanel` 가 `useTickerSearch` 의 250ms debounce 결과를 드롭다운(role=listbox)에 표시, 키보드 ↑↓ + Enter / ESC / 마우스 클릭, 결과 1건도 자동 선택 X, alias 검색은 BE 가 `q=APPLE → AAPL` 처리.
  > - AC-6 (whitelist miss 메시지) — `validateAnalyzePayload` 에 직접 입력된 ticker 가 화이트리스트 멤버가 아니면 분석 버튼 비활성 + helper. BE 가 400 + 한글 detail 을 보내면 axios 인터셉터가 `kind=whitelist_miss` 매핑 → `ErrorCard` 가 그대로 노출 (NVDA 매뉴얼 QA 확인).
  > - AC-7 (입력 사전 차단) — `useAnalyzeForm.attemptSubmit` 이 `validateAnalyzePayload` 호출. 4필드 모두 한글 helper 가 placeholder/error 위치에 정합.
  > - AC-8 (로딩 상태) — `mutation.isPending` 시 분석 버튼 라벨 "분석 중" + `aria-busy=true` + `disabled`. 결과 영역은 `LoadingSkeleton` 4장.
  > - AC-9 (BE 에러 메시지) — `getErrorMessage` 가 한글 detail 이면 그대로 사용, 영문이면 kind 별 한글 fallback. 500/network 는 "엔진에 일시적인 문제가 발생했어요. 잠시 후 다시 시도해 주세요." + "다시 시도" 버튼.
  > - AC-10 (한글 톤) — ticker / BE enum / 단위(USD, KRW, %, 일) 외 모든 텍스트 한글.
  > - AC-11 (직접 호출 금지) — `git grep -nE "http://127\.0\.0\.1" -- app/page.tsx components/ hooks/ lib/copy/ lib/formatters/` 결과 0건. `git grep -nE "fetch\(" -- app/page.tsx components/ hooks/ lib/copy/ lib/formatters/` 결과 0건. 화면 코드는 `lib/api/*` 클라이언트 함수 + `lib/query/*` 훅만 사용.
  > - AC-12 (디자인 토큰 사용) — `git grep -nE "#[0-9a-fA-F]{3,6}" -- app/page.tsx components/ hooks/ lib/copy/ lib/formatters/` 결과 0건. 모든 색·간격·라운드·폰트 metric 은 `var(--<token>)` 만 사용.
  > - AC-13 (build/typecheck/lint) — `npm run typecheck` / `npm run lint` / `npm run build` 모두 0 에러.
  > - AC-14 (수동 QA 시나리오) — dev 환경 (`http://127.0.0.1:3000` + BE `127.0.0.1:8000`) 에서 5건 모두 동작 확인. 아래 "검증" 절 참조.
  > - AC-15 (기본 접근성) — 모든 폼 필드 `<label>` 연결, 검색 드롭다운 `role=listbox`/`role=option`/`aria-selected`, 분석 버튼 `aria-disabled`/`aria-busy`, 에러 카드 `role=alert aria-live=polite`, feasibility UNREALISTIC 강조는 색 + 텍스트 ("⚠ 비현실적인 목표예요") + 이모지 세 트랙. Tab 순서 검색 → capital → return → period → loss → 분석 → 결과.
  > 
  > ## DESIGN.md 정합
  > - 토큰 매핑: front matter 의 `colors`/`typography`/`spacing`/`rounded`/`components` 가 `app/globals.css` 의 `--<token>` 그룹으로 그대로 이식 (예: `colors.primary` → `--primary`, `colors.tertiary-soft` → `--tertiary-soft`, `rounded.pill` → `--rounded-pill`, `typography.mono-numeric` 의 fontFeature `tnum` → CSS `font-variant-numeric: tabular-nums`). 화면 코드는 hex/px 직타 0건.
  > - 핸드오프 명세 9 상태가 모두 매핑됨: 분석 전 (`EmptyState`) / ticker 미선택 (helper "분석할 종목을 먼저 선택해 주세요.") / 사전 차단 (`input-error` + `helper.is-critical`) / 로딩 (`LoadingSkeleton`) / 정상 (`ResultGroup` 6블록) / feasibility 비현실 (`FeasibilityCard.is-unrealistic`) / action vs brief 불일치 (`BriefCard.is-divergent`) / whitelist miss (`ErrorCard` + 한글 카피) / BE 4xx·5xx·network (`ErrorCard` + 다시 시도 버튼).
  > - OPEN QUESTION 7건 결정 그대로 채택: 자동완성 250ms / UNREALISTIC = card-warn + badge-warn + 본문 / 통화 보조 라벨 두 번째 칼럼 / action 6 한글 라벨 + 배지 색 / risk_plan 표 + CSS 막대 + RR 한 줄 / warnings = action 직후·feasibility 위 / 메인 = 워크벤치.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 본 PR 종결 후 후속 PRD 후보: (1) 화이트리스트 확장 (BE 작업) 시 placeholder 카피 "AAPL 또는 BTC-USD" 동적화. (2) `offline` 토글 UI 도입 PRD. (3) ai_summary 가 BE 에서 채워졌을 때 ActionCard reason 영역 카피 톤 재검토 (현재는 BE null 이라 미노출). (4) `.mcp.json` 정리 등 historical follow-up. 위 4건 모두 본 PR 범위 밖.

### 2026-05-20 — docs(prd+qa): tailwind-migration PRD + PR #11 누락 QA 리포트 백필 (#12)

- **slug**: `docs/prd-tailwind-migration` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/12
- **요약**: docs(prd+qa): tailwind-migration PRD + PR #11 누락 QA 리포트 백필
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #11 (workbench-analyze-rebuild) 머지 후 스타일링 전략 전환 — 사용자가 "css는 tailwind로 할려고해. global.css는 지양해야해. 디자인 토큰을 tailwind랑 같이 쓸수있게" 의사 표명. PM 에이전트가 단독 PRD 로 정리.
  > 
  > ## 변경 요약
  > 
  > ### 추가 1: `docs/prd/tailwind-migration.md` (174 라인, UI: yes)
  > - **목표**: globals.css 책임 축소 (Tailwind preflight + 잔여물만) / `var(--<token>)` 직접 참조 제거 / DESIGN.md → Tailwind theme 자동 동기화 / 시각 0 회귀
  > - **AC 12개**: Tailwind 도입·globals.css **100라인 미만**·`var(--)` 0건·DESIGN.md export 파이프라인·DESIGN.md 토큰 매핑·className 재작성·합성 토큰 일관 처리·시각 0 회귀·build/typecheck/lint·AGENTS.md 원칙 무회귀·컨벤션 문서 갱신·수동 QA 시나리오 3건
  > - **§8 영향 분석**: 순 -500 라인 추정 (globals.css 844 → 100 미만, tailwind config·theme import·className 재작성)
  > - **§9 OPEN QUESTION 8건**: Tailwind v3 채택·`tailwind.theme.json` 커밋·합성 토큰 (b) `@layer components` 우선·다크 모드 prefix 룰·export 어댑터 함수·preflight 잔여물 코멘트 의무화·PR 분할 — 모두 PM 권고 동봉
  > - **선후행**: PR #11 머지 후 진입. 디자이너 산출물 `docs/design/workbench-analyze-rebuild.md` 는 그대로 source-of-truth 로 활용 (재작성 X). `npm run design:sync` script 한 줄로 동기화.
  > 
  > ### 추가 2: `docs/qa/workbench-analyze-rebuild.md` (364 라인) — PR #11 백필
  > - QA 에이전트가 PR #11 검증 시 작성한 리포트가 untracked 로 남아있던 것을 정리 (PR #10 의 PR #9 QA 백필과 동일 패턴)
  > - AC-1 ~ AC-15 모두 PASS · 에지 케이스 모두 PASS · ad-hoc 검증 43/43 · 결함 0건
  > - LIVE BE 라운드트립 5건 (PR #11 AC-14 a~e) 검증
  > - 본 PR 머지 후 `docs/qa/` 가 진실의 단일 출처로 일관됨
  > 
  > ## 검증
  > - docs-only PR. 코드 변경 없음 — typecheck/lint/build 영향 0.
  > 
  > ## 다음 작업
  > - frontend-dev 에이전트가 `feature/tailwind-migration` 브랜치에서 본 PRD 를 구현. AC-7 (합성 토큰 처리) §9 PM 권고 (b) 따라 `@layer components` + `@apply` 우선. AC-8 시각 0 회귀를 PR #11 라운드트립 5건으로 자가검증.
  > - 구현 PR QA 시 본 PRD AC-12 (수동 QA 시나리오 a~c) 와 PR #11 AC-14 라운드트립 5건 동시 검증.
  > - 본 PR 범위 외 follow-up (reviewer nit 5건 · `.mcp.json` · placeholder 동적화 · `offline` 토글 · `ai_summary` 카피) 은 자연 흡수 케이스만 구현 PR 본문에 명시.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - frontend-dev 에이전트가 `feature/tailwind-migration` 브랜치에서 본 PRD 를 구현. AC-7 (합성 토큰 처리) §9 PM 권고 (b) 따라 `@layer components` + `@apply` 우선. AC-8 시각 0 회귀를 PR #11 라운드트립 5건으로 자가검증.
  - 구현 PR QA 시 본 PRD AC-12 (수동 QA 시나리오 a~c) 와 PR #11 AC-14 라운드트립 5건 동시 검증.
  - 본 PR 범위 외 follow-up (reviewer nit 5건 · `.mcp.json` · placeholder 동적화 · `offline` 토글 · `ai_summary` 카피) 은 자연 흡수 케이스만 구현 PR 본문에 명시.

### 2026-05-20 — tailwind-migration: Tailwind v3 도입 + globals.css 844→46라인 + var(--) 0건 (#13)

- **slug**: `tailwind-migration` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/13
- **요약**: tailwind-migration: Tailwind v3 도입 + globals.css 844→46라인 + var(--) 0건
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6/#7/#8/#9/#10/#11/#12 후속 — PRD `tailwind-migration` 구현. 시각·동작 0 회귀가 핵심.
  > 
  > ## 변경 요약 (커밋 단위 분리)
  > 
  > - `chore(tailwind)`: tailwindcss@3 + postcss + autoprefixer 추가, `tailwind.config.ts` + adapter, `tailwind.theme.json` 커밋, `design:sync` script, `globals.css` 844→46 (94% 감축), 합성 토큰은 `app/components.css` 분리
  > - `refactor(workbench)`: `app/page.tsx` + `components/workbench/*` 12개 className 재작성, `var(--)` 0건
  > - `docs(rules)`: `frontend.md` 에 Tailwind 컨벤션 한 줄, `design-md.md` 에 동기화 명령 한 줄
  > 
  > ## AC 자가검증
  > 
  > - AC-1 (Tailwind 도입): `npm ls tailwindcss` OK, `tailwind.config.ts` 존재, `globals.css` 최상단에 `@tailwind base/components/utilities` 3줄
  > - AC-2 (globals.css 축소): `wc -l app/globals.css` = **46** (목표 100 미만)
  > - AC-3 (var(--) 0건): `git grep -nE "var\(--" -- app/ components/` → exit 1 (no match)
  > - AC-4 (design:sync 동작): `npm run design:sync` → `tailwind.theme.json` 생성 확인, `tailwind.config.ts` 가 JSON import 후 어댑터 통과해 `theme.extend` 주입
  > - AC-5 (토큰 매핑): colors / spacing / borderRadius / fontSize / fontFamily 모두 Tailwind theme key 로 1:1 매핑 (어댑터에서 lineHeight·tnum 보완, body-strong fontSize 키만 제외 — colors `body-strong` 와 이름 충돌 회피)
  > - AC-6 (className 재작성): 12 컴포넌트 + `page.tsx` 모두 재작성, `style={{ }}` 안 hex/px 직타 0건 (동적 `left: ${pct}%` 만 허용 범위로 잔류)
  > - AC-7 (합성 토큰 일관성): PM 권고 (b) 채택 — `@layer components` + `@apply` 로 `card`, `card-elevated`, `card-warn`, `card-critical`, `badge-*`, `input(-error)`, `button-*`, `search-result-item(-focus)`, `price-bar-*`, `skeleton(-line)` 유지
  > - AC-8 (시각·동작 0 회귀): build 결과 CSS 의 토큰 색·간격·radius 가 main 과 1:1 동일 (선언만 Tailwind 로 이전). PR #11 의 수동 라운드트립 5건 (a~e) 은 BE LIVE 환경 필요 → QA 단계에서 dev 서버 + 실 BE 로 최종 확인 권장
  > - AC-9 (build/typecheck/lint): 세 명령 모두 0 에러 확인
  > - AC-10 (AGENTS.md 무회귀): 한글 톤 유지, `127.0.0.1` 직접 호출 0건, env 단일 진입, label·aria 그대로
  > - AC-11 (컨벤션 갱신): `docs/rules/frontend.md` + `docs/rules/design-md.md` 한 절씩 추가
  > - AC-12 (수동 QA 시나리오):
  >   - (a) `npm install` 직후 `npm run build` 통과 — 확인
  >   - (b) `tailwind.theme.json` 의 `tertiary` 를 `#ff00ff` 로 임시 변경 → `npm run build` → `.next/static/css/*.css` 에 `rgb(255 0 255)` 반영 확인, 복원 후 `rgb(15 118 110)` 재반영 확인
  >   - (c) PR #11 라운드트립 5건은 BE LIVE QA 단계로 위임
  > 
  > ## 시각 0 회귀
  > 
  > - CSS 빌드 결과의 토큰값 직접 비교: main 의 `:root --tertiary: #0f766e` ↔ 본 PR 의 Tailwind 생성 `.bg-tertiary { background-color: rgb(15 118 110) }` — 동일
  > - 모든 합성 토큰 클래스의 padding/radius/border 값이 DESIGN.md spec 과 동일 (build 출력 cross-check)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR #11 reviewer nit 5건 + `.mcp.json` 처리 + 화이트리스트 placeholder 동적화 + `offline` 토글 UI + `ai_summary` 카피 재검토 — 본 PR 범위 외이며 자연 흡수도 미발생, 별도 chore PRD 로 분리
  - 다크모드 PRD (DESIGN.md 토큰 prefix 유지하면서 `dark:` variant + alternate theme 로 도입) — 본 PR 의 토큰 구조가 그 도입을 단순화
  - shadcn/ui 도입 검토 PRD — Tailwind 가 전제됐으니 옵션 열림
  - Tailwind v4 마이그레이션 chore PRD — alpha 안정화 시점에 검토

### 2026-05-20 — docs(prd+qa): fe-conventions PRD + PR #13 누락 QA 리포트 백필 (#14)

- **slug**: `docs/prd-fe-conventions` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/14
- **요약**: docs(prd+qa): fe-conventions PRD + PR #13 누락 QA 리포트 백필
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6~#13 흐름 (BE 분리 → 아키텍처 → 화면 → Tailwind) 머지 직후 — 사용자가 세션 중 누적 결정한 FE 코드 구조·네이밍 컨벤션 8가지를 단독 PRD 로 정리.
  > 
  > ## 변경 요약
  > 
  > ### 추가 1: `docs/prd/fe-conventions.md` (338 라인, UI: no)
  > - **8개 컨벤션 영역** (§3.1~§3.8):
  >   - 카멜케이스 일원화 (kebab → camelCase / PascalCase)
  >   - 커스텀훅 의무화 (컴포넌트가 `useQuery~/useMutation~` 직접 import 금지)
  >   - `cn` 헬퍼 도입 (`clsx + tailwind-merge`)
  >   - `lib/query/*` → `hooks/query/*` 이동
  >   - 한 뎁스 더 도메인 분리 (`hooks/workbench/`, `lib/api/workbench/`, `lib/copy/workbench/` 등)
  >   - App Router `layout.tsx` 중첩 컨벤션 (문서화만, 실제 도입은 2번째 화면 시점)
  >   - `lib/formatters/` → `lib/utils/` 흡수, `lib/copy/` 는 i18n 여지로 유지
  >   - `docs/rules/frontend.md` 7개 절 추가
  > - **AC 12개** + **§8 영향 분석** (+100~200 라인 추정) + **§9 OPEN QUESTION 10건** (PM 권고 동봉)
  > - **사용자 결정 반영**: 파일명 `useQuery~~` / `useMutation~~` 프리픽스 채택 (§9 #5 가 `[RESOLVED]` 로 변경됨 — PM 의 "기존 명 유지" 권고는 사용자가 명시 결정으로 뒤집음)
  > - **커밋 분할 6단위 권고** (qa 백필 → 의존성 → 구조 재편 → 도메인 훅 흡수 → cn 도입 → 컨벤션 문서)
  > 
  > ### 추가 2: `docs/qa/tailwind-migration.md` (352 라인) — PR #13 백필
  > - QA 에이전트가 PR #13 검증 시 작성한 리포트가 untracked 로 남아있던 것 정리 (PR #10/#12 와 동일 패턴)
  > - AC-1 ~ AC-12 모두 PASS, 에지 12건 PASS, DESIGN.md → Tailwind theme 라이브 동기화 검증, 라운드트립 5건 BE LIVE 재현 PASS, 결함 0건
  > 
  > ## 검증
  > - docs-only PR. 코드 변경 없음 — typecheck/lint/build 영향 0.
  > 
  > ## 다음 작업
  > - frontend-dev 에이전트가 `feature/fe-conventions` 브랜치에서 본 PRD 구현. 커밋 분할 §8 권고 따라 6단위로.
  > - 영향 파일: 약 23개 (import 경로 갱신) + 13개 파일 이동·rename + `lib/utils/cn.ts` 신규 + `app/page.tsx` 도메인 훅 흡수 + `docs/rules/frontend.md` 확장.
  > - AC-10 (시각·동작 0 회귀) 의 QA 검증 = PR #11 라운드트립 5건 재현으로 갈음.
  > - 본 PRD 머지 후 별도 PRD 큐잉: **반응형 (PC 대응 + useBreakpoint)** — PM 위임 예정.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - frontend-dev 에이전트가 `feature/fe-conventions` 브랜치에서 본 PRD 구현. 커밋 분할 §8 권고 따라 6단위로.
  - 영향 파일: 약 23개 (import 경로 갱신) + 13개 파일 이동·rename + `lib/utils/cn.ts` 신규 + `app/page.tsx` 도메인 훅 흡수 + `docs/rules/frontend.md` 확장.
  - AC-10 (시각·동작 0 회귀) 의 QA 검증 = PR #11 라운드트립 5건 재현으로 갈음.
  - 본 PRD 머지 후 별도 PRD 큐잉: **반응형 (PC 대응 + useBreakpoint)** — PM 위임 예정.

### 2026-05-20 — fe-conventions — hooks/lib 도메인 분리 + camelCase + cn 헬퍼 + 도메인 훅 흡수 (#15)

- **slug**: `fe-conventions` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/15
- **요약**: fe-conventions — hooks/lib 도메인 분리 + camelCase + cn 헬퍼 + 도메인 훅 흡수
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6~#14 후속 — PRD `fe-conventions` 구현. 시각·동작 0 회귀가 핵심.
  > 
  > ## 변경 요약 (커밋 6단위)
  > 1. `chore(deps): clsx + tailwind-merge 도입` — cn 헬퍼의 런타임 의존
  > 2. `feat(utils): cn 헬퍼 추가` — `lib/utils/cn.ts` (clsx + twMerge, 기본 설정)
  > 3. `refactor(structure): hooks/lib 도메인 분리 + camelCase rename` — 13 파일 git mv + 함수명 갱신 + 23 파일 import 경로 갱신
  > 4. `refactor(workbench): TanStack Query 인터페이스 누출 제거` — `useAnalyzeRun` 신설, `app/page.tsx` 가 도메인 훅만 경유
  > 5. `refactor(workbench): cn 헬퍼 도입 — 조건부 className 합성 일원화` — BriefCard / FeasibilityCard / InputPanel / SearchPanel
  > 6. `docs(rules): FE 컨벤션 7개 절 추가` — `docs/rules/frontend.md` 확장
  > 
  > ## AC 자가검증
  > 
  > - **AC-1 (카멜케이스 일원화)** — `find hooks lib -name '*-*.ts' -o -name '*-*.tsx' | wc -l` = **0**. `hooks/query/` 페칭 훅은 `useQuery~` / `useMutation~` 프리픽스로 종류 식별 가능.
  > - **AC-2 (커스텀훅 의무화)** — `git grep -nE "from \"@/lib/query|from \"@/hooks/query" -- 'app/' 'components/'` **0 hits**. `git grep -nE "mutation\.(mutate|reset|isPending|isError|data)" -- 'app/page.tsx'` **0 hits**.
  > - **AC-3 (cn 헬퍼 도입)** — `lib/utils/cn.ts` 존재, `package.json` dependencies 에 `clsx ^2.1.1` + `tailwind-merge ^3.6.0`.
  > - **AC-4 (hooks 일원화)** — `test -d lib/query` → `gone`. `hooks/query/` 에 queryKeys + 페칭 훅 2개.
  > - **AC-5 (한 뎁스 도메인 분리)** — `hooks/`, `lib/copy/`, `lib/types/`, `lib/validation/` 직속 파일 **0건**. `lib/api/` 직속은 `client.ts`, `errors.ts` 둘만.
  > - **AC-6 (layout.tsx 컨벤션 문서화, 코드 변경 없음)** — `find app -name layout.tsx | wc -l` = **1**. 룰 추가.
  > - **AC-7 (formatters → utils 흡수)** — `test -d lib/formatters` → `gone`. `lib/utils/{cn,formatMoney,formatPct}.ts` 존재. `lib/copy/workbench/{actionLabels,errorMessages}.ts` 존재.
  > - **AC-8 (컨벤션 문서 확장)** — `docs/rules/frontend.md` 에 §3.6 의 7개 절 모두 추가. 기존 Tailwind 절 유지.
  > - **AC-9 (build / typecheck / lint)** — 3개 모두 0 에러.
  > - **AC-10 (시각·동작 0 회귀)** — 아래 라운드트립 5건 정상 응답.
  > - **AC-11 (AGENTS.md 원칙 무회귀)** — 한글 카피 무회귀, `127.0.0.1` 직접 호출 0건 (route handler 만 경유), 환경변수 단일 진입 유지.
  > - **AC-12 (수동 QA)** — `npm install`/`build` 0 에러, kebab-case 0건, `@/lib/query` 잔재 0건.
  > 
  > ## 최종 hooks/lib 트리
  > 
  > ```
  > hooks/query/queryKeys.ts
  > hooks/query/useMutationAnalyzeWorkbench.ts
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **반응형 (PC 대응 + useBreakpoint) PRD** — 별도 큐잉됨. `cn` 헬퍼 위에서 variant 분기로 자연스럽게 얹힘.
  - **두 번째 화면 추가 시 라우트 그룹 `(group)/layout.tsx` + `components/layout/` 추출 검토** — 본 PRD 의 §3.6 layout 절을 1차 근거.
  - **tailwind-merge 와 커스텀 토큰 충돌 모니터링** — `cn` 호출이 늘면서 `card`/`badge-warn`/`rounded-card` 같은 합성 토큰이 잘못 머지되는지 관찰. 발생 시 `extendTailwindMerge` 어댑터 1개를 `lib/utils/cn.ts` 안에 추가.

### 2026-05-20 — docs(prd+qa): responsive-pc-support PRD + PR #15 누락 QA 리포트 백필 (#16)

- **slug**: `docs/prd-responsive-pc-support` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/16
- **요약**: docs(prd+qa): responsive-pc-support PRD + PR #15 누락 QA 리포트 백필
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #15 (fe-conventions) 머지 직후 — 사용자 결정 "모바일·PC 둘 다 대응 + useBreakpoint 훅" 단독 PRD 로 정리.
  > 
  > ## 변경 요약
  > 
  > ### 추가 1: \`docs/prd/responsive-pc-support.md\` (266 라인, UI: yes)
  > - **§3**: 모바일 (`< md`) 무회귀 + 데스크탑 (`>= lg`) grid 레이아웃 + `useBreakpoint` 훅
  > - **AC 10개** + **§8 영향 분석** + **§9 OPEN QUESTION 11건** (사용자 결정 1건 RESOLVED: 반환형 `{isMobile, isTablet, isDesktop}`)
  > - **DESIGN.md → tailwind.theme.json → tailwind.config.ts** breakpoint 파이프라인 (PR #13 의 `design:sync` 그대로 활용)
  > - **CSS 1차 도구 = Tailwind prefix / JS 1차 도구 = useBreakpoint** 가 \`docs/rules/frontend.md\` 8번째 절로 추가됨
  > - **선후행**: PR #15 머지 후 진입. 후속으로 `chore/sync-agent-conventions` 큐잉됨 (반응형까지 머지 후 마지막 단계)
  > 
  > ### 추가 2: \`docs/qa/fe-conventions.md\` (PR #15 백필)
  > - QA 에이전트가 PR #15 검증 시 작성한 리포트가 untracked 로 남아있던 것 정리 (PR #10/#12/#14 와 동일 패턴)
  > - AC-1~12 모두 PASS, 구조 재편 13행 + import 14건 + 시각 0 회귀 5건 + 에지 케이스 모두 PASS, 결함 0건
  > 
  > ## 검증
  > - docs-only PR. 코드 변경 없음 — typecheck/lint/build 영향 0.
  > 
  > ## 다음 작업
  > - **ux-designer** 가 \`docs/design/workbench-analyze-rebuild.md\` 에 \`breakpoints\` 토큰 + 데스크탑 레이아웃 가이드 추가. \`npx @google/design.md lint\` 0 에러.
  > - **frontend-dev** 가 \`feature/responsive-pc-support\` 브랜치에서 구현. \`useBreakpoint\` 훅 + 컴포넌트 반응형 적용 + \`docs/rules/frontend.md\` 8번째 절 추가.
  > - 본 PRD 머지 후 **마지막**: \`chore/sync-agent-conventions\` — 누적 컨벤션을 \`.claude/agents/*\` + \`AGENTS.md\` 에 흡수.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **ux-designer** 가 \`docs/design/workbench-analyze-rebuild.md\` 에 \`breakpoints\` 토큰 + 데스크탑 레이아웃 가이드 추가. \`npx @google/design.md lint\` 0 에러.
  - **frontend-dev** 가 \`feature/responsive-pc-support\` 브랜치에서 구현. \`useBreakpoint\` 훅 + 컴포넌트 반응형 적용 + \`docs/rules/frontend.md\` 8번째 절 추가.
  - 본 PRD 머지 후 **마지막**: \`chore/sync-agent-conventions\` — 누적 컨벤션을 \`.claude/agents/*\` + \`AGENTS.md\` 에 흡수.

### 2026-05-20 — feat(responsive): PC 지원 — breakpoints 토큰 + useBreakpoint + 데스크탑 grid (#17)

- **slug**: `responsive-pc-support` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/17
- **요약**: feat(responsive): PC 지원 — breakpoints 토큰 + useBreakpoint + 데스크탑 grid
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6~#16 후속 — PRD `responsive-pc-support` 구현. 모바일 무회귀 + 데스크탑 (`>= lg`) 신규 레이아웃.
  > 
  > ## 변경 요약 (커밋 5단위)
  > 1. **docs(design)**: `docs/design/workbench-analyze-rebuild.md` v2 — breakpoints 토큰 + 데스크탑 가이드 (디자이너 산출물, 본 PR 의 input).
  > 2. **feat(tailwind)**: `npm run design:sync` 가 screens 토큰 흡수. `@google/design.md export` 가 breakpoints 를 흘려보내지 않으므로 후처리 스크립트 `scripts/inject-breakpoints.mjs` 가 DESIGN.md `breakpoints:` 절을 파싱해 `tailwind.theme.json.theme.extend.screens` 로 주입. `tailwind.config.ts` 의 어댑터가 `screens` 를 흡수 → 묵시적 채택을 명시적 채택으로 전환.
  > 3. **feat(hooks)**: `hooks/utils/useBreakpoint.ts` 신설. `{ isMobile, isTablet, isDesktop }` boolean 셋 반환. matchMedia 두 미디어쿼리(md/lg) 로 셋 도출. SSR-safe — 초기값 모바일 퍼스트로 hydration mismatch 0건. StrictMode 더블 마운트 대응 (`useEffect` cleanup 에서 listener 제거).
  > 4. **feat(components)**: 데스크탑 레이아웃 적용. Tailwind prefix 우선.
  >    - `app/page.tsx`: `md:max-w-2xl lg:max-w-6xl`, 데스크탑에서 `lg:grid lg:grid-cols-[360px_1fr] lg:gap-2xl`. 좌측 sidebar 는 `lg:sticky lg:top-0 lg:max-h-screen lg:overflow-y-auto`.
  >    - `components/workbench/ResultGroup.tsx`: 데스크탑(`>= lg`)에서 결과 6블록 비대칭 2 컬럼 grid. `action` 전폭 → `feasibility + warnings` (없으면 feasibility 풀폭) → `brief + risk_plan` → `horizons` 전폭. 모바일·데스크탑 DOM 순서가 달라(warnings 위치) `useBreakpoint` 로 JS 분기 — 본 PRD 의 sanity check 활용 1건 (PRD §3.4 / §9 RESOLVED 후보 (c)).
  > 5. **docs(rules)**: `docs/rules/frontend.md` 8번째 절 "반응형" 추가.
  > 
  > ## 디자이너 v2 결정 (DESIGN.md OPEN QUESTION R1~R5)
  > - R1 breakpoints: Tailwind 기본 정합 (sm 640 / md 768 / lg 1024 / xl 1280) — PM 권고 수용.
  > - R2 컨테이너 최대폭: `lg:max-w-6xl` (1152px) — PM 권고(1024~1280) 안에서 카드 폭 정보 밀도 우선 1152px 채택.
  > - R3 결과 grid: 우측 2 컬럼 비대칭.
  > - R4 입력 패널 위치: 좌측 sticky sidebar.
  > - R5 태블릿: 모바일과 동일 한 컬럼 + `md:max-w-2xl` 확장.
  > 
  > ## AC 자가검증
  > 
  > - **AC-1 (DESIGN.md breakpoints)**: front matter `breakpoints` 4 키 추가 (sm/md/lg/xl). 데스크탑 가이드 본문에 추가. `npx @google/design.md lint` errors=0 warnings=0.
  > - **AC-2 (Tailwind theme 정합)**: `npm run design:sync` 0 에러 종료. `tailwind.theme.json.theme.extend.screens` 4 키 존재. `tailwind.config.ts` 의 `adaptDesignTokens` 가 `screens` 흡수.
  > - **AC-3 (useBreakpoint 존재 + SSR-safe + 실사용)**: `hooks/utils/useBreakpoint.ts` 파일 존재. 반환 시그니처 `{ isMobile, isTablet, isDesktop }`. SSR 초기값 모바일 퍼스트로 hydration mismatch 0건 (dev 서버 + 콘솔 무경고 확인). `git grep useBreakpoint` 사용처: `components/workbench/ResultGroup.tsx` 1건.
  > - **AC-4 (모바일 무회귀)**: 모바일(`< lg`)에서 ResultGroup 의 DOM 순서·className 모두 기존 동일 (action → warnings → feasibility → brief → risk_plan → horizons). 메인 컨테이너 `max-w-[480px] px-lg pt-[18px] pb-[28px]` 유지. 라운드트립 5건 무회귀.
  > - **AC-5 (데스크탑 신규 레이아웃)**: `>= 1024px` 에서 결과 6블록 비대칭 2 컬럼. 메인 컨테이너 최대폭 1152px. 입력 패널 좌측 sticky sidebar.
  > - **AC-6 (Tailwind 반응형 prefix 우선)**: max-w·grid-cols·sticky·gap 등 레이아웃 변경은 모두 Tailwind prefix (`md:`/`lg:`). `useBreakpoint` 사용처는 DOM 트리 분기(=조건부 렌더) 1건만 — Tailwind prefix 로 표현 불가능한 케이스.
  > - **AC-7 (build / typecheck / lint)**: 0 에러 (실행 결과 첨부). `tailwind.theme.json` 변경분이 `npm run design:sync` 로 재현 가능.
  > - **AC-8 (AGENTS.md 무회귀)**: 한글 카피 유지. 직접 호출 0건 (route handler fallback 만). env 변경 없음. 키보드 탭 순서 = 시각 순서.
  > - **AC-9 (컨벤션 문서 확장)**: `docs/rules/frontend.md` 에 "반응형" 절 9 줄 추가 (CSS 측 / JS 측 / window.innerWidth 금지 / hooks/utils 위치 / SSR-safe / breakpoint 단일 진실 원천). 기존 7개 절 무회귀.
  > - **AC-10 (수동 QA)**: 아래 수동 라운드트립 절.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `chore/sync-agent-conventions` — 누적 컨벤션(camelCase 네이밍, 커스텀훅 의무화, `cn`, `hooks` 일원화, 도메인 한 뎁스, Tailwind 토큰, BFF, 반응형 prefix · `useBreakpoint`) 을 `.claude/agents/*.md` + `AGENTS.md` + `docs/agents/*.md` 에 흡수. 본 PR 머지 후 마지막 단계.

### 2026-05-20 — chore(agents): 누적 컨벤션을 에이전트 정의에 흡수 + docs/agents 정리 (#18)

- **slug**: `chore/sync-agent-conventions` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/18
- **요약**: chore(agents): 누적 컨벤션을 에이전트 정의에 흡수 + docs/agents 정리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #6~#17 흐름으로 정착된 누적 컨벤션을 에이전트 정의에 흡수해 다음 PRD/구현 사이클에서 자동 적용되게 한다. 사용자 명시 의도 — "앞으로 작업에서도 기억해야할 내용들은 agent쪽에서 안까먹게".
  > 
  > ## 변경 요약 (20 파일, +594/-102)
  > 
  > ### \`AGENTS.md\` 갱신
  > - **제품 구조**: Tailwind v3 / TanStack Query v5 / axios / BFF / DESIGN.md 파이프라인 명시
  > - **작업 원칙**: BFF 패턴, 스타일링 (Tailwind + components.css), 디자인 토큰 동기화, 반응형 (CSS = Tailwind prefix / JS = useBreakpoint), `docs/rules/frontend.md` 1차 근거 참조
  > - **에이전트 역할 표**: 각 역할의 컨벤션 책임 명시
  > - **작업 흐름 절 신설**: 라벨 게이트 (impl-ready → qa-passed → review-approved → 머지) + handoff-append workflow + 자가 PR 처리
  > - **도메인·폴더 표준 절 신설**: app/, components/, hooks/<domain>/, hooks/query/, hooks/utils/, lib/api/, lib/copy/<domain>/, lib/utils/
  > 
  > ### \`.claude/agents/\` 8개 갱신
  > - **frontend-dev**: 컨벤션 8개 절 요지 + 반응형 + BFF + 디자인 토큰 의무
  > - **pm**: PRD 양식 1~7 + §8 영향 분석 + §9 OPEN QUESTION ([RESOLVED] 패턴) + 컨벤션 컨텍스트
  > - **ux-designer**: \`breakpoints\` 토큰 + \`design:sync\` 파이프라인 절 추가
  > - **api-integration-dev**: BFF 안정성 6가지 (try/catch, AbortSignal.timeout(30s), 4xx 통과, Content-Type 폴백, 빈 본문 폴백, cache: no-store) + 환경변수 단일 진입 + 시크릿 정책
  > - **qa**: AC 표 + 라운드트립 (BE LIVE 5건) + DESIGN.md 라이브 동기화 + 두 뷰포트 반응형 검증
  > - **reviewer**: 점검 11 영역 + 자가 PR 처리 (\`--comment\` + 라벨 fallback) + HANDOFF 점검 + nit 은 후속 메모로
  > - **devops**: 라벨 흐름 명시 + \`gh pr merge --merge --delete-branch\` 패턴
  > - **manager**: 필수 read 에 AGENTS.md + docs/rules/frontend.md 추가
  > 
  > ### \`docs/agents/\` 정리
  > - **삭제 2건**: \`deployer.md\` (구 DevOps 명), \`dev-frontend.md\` (구 frontend-dev 명) — \`.claude/agents/\` 와 충돌하는 구버전 잔재
  > - **8개 model 필드**: \`gpt-4\` / \`gpt-5.3\` → \`inherit\` 통일 (engine 레포 잔재 정정, PR #14 의 부분 정정 완결)
  > 
  > ### 동반 정리
  > - \`docs/qa/responsive-pc-support.md\` (PR #17 QA 에이전트 산출물, untracked 백필 — PR #10/#12/#14/#16 와 동일 패턴)
  > 
  > ## 검증
  > - \`npm run typecheck\` / \`npm run lint\` 0 에러 (docs/agents 변경은 코드 영향 0).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 컨벤션 누적 정착이 본 PR 로 마무리. 다음 PRD 진입 시 PM 에이전트가 자동으로 \`docs/rules/frontend.md\` + 본 \`AGENTS.md\` 를 컨벤션 컨텍스트로 사용.
  - 향후 도메인 (\`portfolio\`, \`alerts\` 등) 또는 컴포넌트 (\`components/layout/\`, \`components/ui/\`) 추가 PRD 가 들어올 때 본 컨벤션이 1차 근거로 작동.
  - (선택) \`docs/agents/\` 파일들을 \`.claude/agents/\` 와 완전 동기화할지 — 본 PR 에서는 model 정합·잔재 제거까지만 처리. 깊은 본문 동기화는 별도 chore PRD.

### 2026-05-20 — docs(prd): palette-modernization — DESIGN.md 색 팔레트 모던·시그니처 정제 (#19)

- **slug**: `docs/prd-palette-modernization` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/19
- **요약**: docs(prd): palette-modernization — DESIGN.md 색 팔레트 모던·시그니처 정제
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PR #18 머지 직후 — 사용자 결정 "모던 + 색상 적게 + 시그니처 정도만 + 디자이너 일임" 단독 PRD 로 정리.
  > 
  > ## 변경 요약
  > 
  > ### 추가: \`docs/prd/palette-modernization.md\` (256 라인, UI: yes)
  > - **§3.2 디자이너 가이드** — 모던 톤의 조작적 정의:
  >   - 채도 낮은 그레이스케일 + 포인트 1~2
  >   - 트레이딩 도메인 신뢰감 — 중립 그레이 / 차콜 / 다크 블루 계열
  >   - 상태 색 (warn/critical/info) 시각적 명확성 무회귀
  >   - 다크 모드 친화 semantic 명명 권장 (primary/surface/accent/text-strong/text-muted)
  > - **§3.3 코드 자동 흡수** — Tailwind theme key 동일 시 컴포넌트 0 변경. 키 변경 시 mechanical rename 1회.
  > - **AC 10개** — DESIGN.md v3 (errors=0 warnings=0) / design:sync 파이프라인 / 시그니처 색 prose 명시 / 모던 톤 근거 단락 + 신·구 비교 표 / WCAG AA 대비비 / 합성 토큰 정합 / build·typecheck·lint / 시각 라운드트립 5건 / 반응형 무회귀 / 코드 변경 최소
  > - **§4 비범위** — 다크 모드 (별도 PRD), 레이아웃·간격 변경, 새 토큰 카테고리(typography/spacing 등), shadcn-ui, 차트
  > - **§8 영향 분석** — 신·구 팔레트 비교 위치, mechanical rename 비용 추정, 회귀 위험
  > - **§9 OPEN QUESTION**: 0건 — PM 이 사용자 결정 4가지를 §3 가정·AC 에 모두 분배. 디자이너 결정 영역은 §3.2 의 가이드 안에서 ux-designer 가 R1~Rn 으로 명시 예정.
  > 
  > ## 검증
  > - docs-only PR. 코드 변경 없음 — typecheck/lint/build 영향 0.
  > 
  > ## 다음 작업
  > - **ux-designer** 가 \`docs/design/workbench-analyze-rebuild.md\` v3 작성. 시그니처 색 1~2 결정 + 토큰 수 정제 + semantic 명명 + 신·구 비교 표 + WCAG AA 대비비 표 + lint 0/0.
  > - **frontend-dev** 가 \`feature/palette-modernization\` 브랜치에서 구현. \`npm run design:sync\` + tailwind theme 자동 흡수. 토큰명 변경 있으면 mechanical rename 한 번.
  > - **QA** 가 PR #11 라운드트립 5건 + PR #17 두 뷰포트 + DESIGN.md 토큰 라이브 동기화 검증.
  > - 본 PRD 머지 후 후속: (선택) 다크 모드 PRD, 또는 추가 도메인 (portfolio/alerts) — 사용자 결정 시점에 큐잉.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **ux-designer** 가 \`docs/design/workbench-analyze-rebuild.md\` v3 작성. 시그니처 색 1~2 결정 + 토큰 수 정제 + semantic 명명 + 신·구 비교 표 + WCAG AA 대비비 표 + lint 0/0.
  - **frontend-dev** 가 \`feature/palette-modernization\` 브랜치에서 구현. \`npm run design:sync\` + tailwind theme 자동 흡수. 토큰명 변경 있으면 mechanical rename 한 번.
  - **QA** 가 PR #11 라운드트립 5건 + PR #17 두 뷰포트 + DESIGN.md 토큰 라이브 동기화 검증.
  - 본 PRD 머지 후 후속: (선택) 다크 모드 PRD, 또는 추가 도메인 (portfolio/alerts) — 사용자 결정 시점에 큐잉.

### 2026-05-20 — feat: palette v3 적용 — Signature Slate(#1f3b4d) + 토큰 13개 + semantic 명명 (#20)

- **slug**: `palette-modernization` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/20
- **요약**: feat: palette v3 적용 — Signature Slate(#1f3b4d) + 토큰 13개 + semantic 명명
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > PRD `palette-modernization` 구현. PR #19 (PRD docs) 머지 후 — 새 룰 (한 브랜치 한 PR) 의 첫 적용 사례.
  > 
  > ## 변경 요약 (커밋 분할)
  > 1. `docs(design): palette v3 — Signature Slate(#1f3b4d) + 토큰 16→13 + semantic 명명` (b4a623a, ux-designer 산출물)
  > 2. `chore(workflow): 한 브랜치 한 PR 룰 — PRD/DESIGN.md/QA 별도 docs PR 폐기` (9c77083)
  > 3. `chore(tailwind): design:sync — v3 토큰 흡수` (0fca370)
  > 4. `refactor(css): app/components.css·globals.css 합성 토큰 mechanical rename (v2 → v3)` (0c35918)
  > 5. `refactor(workbench): 컴포넌트 className v3 토큰 적용` (3a4ee6a)
  > 
  > ## 시그니처 색
  > - **Signature Slate** `#1f3b4d` (토큰 키 `primary`)
  > - v2 의 teal `#0f766e` (`tertiary`) → 다크 슬레이트 블루 전환. HSL S 값 ≈ 43% 로 채도 절제.
  > - 한 화면에 두 지점 원칙: `action` 카드(`badge-accent` = accent-soft 배경 위 primary 텍스트) + 분석 CTA(`button-primary` = primary 배경 + surface 텍스트).
  > 
  > ## 토큰 매핑 (v2 16 → v3 13)
  > | v2 | v3 | 변경 |
  > |---|---|---|
  > | `primary` (#17202a 차콜) | `text-strong` (#17202a) | 의미 재배치: text 의미는 `text-strong` 으로 분리 |
  > | `primary` (시그니처 색) | `primary` (#1f3b4d 슬레이트) | 시그니처 색 톤 전환 |
  > | `secondary` | `text-muted` (#5b6878) | semantic 명명 |
  > | `tertiary` | `primary` | 시그니처 흡수 |
  > | `tertiary-soft` | `accent-soft` (#e6ecf2) | semantic 명명 |
  > | `panel` | `surface` (#ffffff) | semantic 명명 |
  > | `neutral` | `surface-muted` (#f5f7fa) | semantic 명명 |
  > | `line` | `border-line` (#dbe2ea) | semantic 명명 |
  > | `field-bg` | `surface-muted` (흡수) | 입력 톤 단일화 |
  > | `white` | `surface` (흡수) | 중복 제거 |
  > | `body-strong` | `text-strong` (흡수) | 본문 색 단일화 |
  > | `warn` #b45309 | `warn` #a04a09 | 미세 톤 다운 |
  > | `critical` #991b1b | `critical` #8a1818 | 미세 톤 다운 |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) **다크 모드 PRD** — v3 의 semantic 명명(`surface` / `surface-muted` / `text-strong` / `text-muted` / `primary` / `accent-soft` / `border-line`) 이 그대로 다크 친화. 별도 PRD 진입 시점 결정.
  - (선택) 로고·아이콘 작업 PRD — 본 PRD 의 시그니처 슬레이트 `#1f3b4d` 가 로고 메인 컬러로 자연스럽게 확장. 본 PRD §4 비범위였으므로 별도 PRD.

### 2026-05-21 — feat(layout): 3-section shell + 6블록 위계 + in-session 히스토리/즐겨찾기 (#21)

- **slug**: `layout-redesign` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/21
- **요약**: feat(layout): 3-section shell + 6블록 위계 + in-session 히스토리/즐겨찾기
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD `layout-redesign` (3분할 PRD 중 #1) 의 PRD / DESIGN.md v4 / 구현을 한 브랜치 안에 누적한 PR.
  > 
  > - **3-section shell 도입** — 상단 navbar + 좌측 사이드바 + 메인 영역. PRD #11 의 단일 페이지 `lg:grid-cols-[360px_1fr]` sticky sidebar 구조 폐기.
  > - **App Router 컨벤션 적용** — RootLayout 은 html/body/Providers 만 책임, 새 route group `(workbench)/layout.tsx` 가 글로벌 shell 호스팅. URL 무변경 ("/" 그대로).
  > - **메인 영역 6블록 위계 갱신** — Action → Brief → (Feasibility + Horizons 2-col) → RiskPlan → Warnings (R3 인지 흐름 우선).
  > - **모바일 drawer 도입** — hamburger 클릭 → slide-in. ESC + scrim + close 세 진입점. focus trap + body scroll lock 자체 구현 (라이브러리 0건). 리사이즈 시 자동 닫기.
  > - **in-session 히스토리·즐겨찾기** — React Context 기반 (Zustand 미도입). 분석 mutation 성공 시 자동 push (LRU 5건), ticker-header + 사이드바 항목 두 진입점에서 별표 토글.
  > - **디자인 토큰 흡수** — `design:sync` source 를 v3 → v4 로 갱신. spacing 4 키 / typography 2 키 / rounded 1 키 / components 16 합성 토큰 추가. 기존 v3 토큰 무회귀.
  > 
  > ## 변경 사항
  > 
  > ### 사전 산출물 (이미 commit 된 것)
  > - `docs/prd/layout-redesign.md` (545 lines) — PRD 본문.
  > - `docs/SESSION_NOTES.md` — 2026-05-21 세션 정리.
  > - `docs/design/layout-redesign.md` (832 lines) — DESIGN.md v4 신설.
  > 
  > ### 본 구현 commit
  > 
  > #### `chore(tokens): design:sync source v4 갱신 + 신규 토큰 흡수`
  > - `package.json` `scripts.design:sync` source → `docs/design/layout-redesign.md`.
  > - `scripts/inject-breakpoints.mjs` 의 `DESIGN_PATH` 도 v4 경로로.
  > - `tailwind.theme.json` 재생성 (결정적) — spacing `navbar-h/sidebar-w/drawer-w/main-max-w`, typography `nav-brand/sidebar-section`, borderRadius `md` 추가.
  > - `tailwind.config.ts` `adaptDesignTokens` — 신규 typography 2 키 + `letterSpacing` 흡수.
  > 
  > #### `feat(layout): 3-section shell + 6블록 위계 + in-session 히스토리/즐겨찾기`
  > - `app/components.css` — v4 신규 합성 토큰 16 추가 (`@layer components`). 기존 21 토큰 무회귀.
  > - `app/layout.tsx` — 무변경 (RootLayout 책임 유지).
  > - `app/(workbench)/layout.tsx` (신규) — Navbar + Sidebar + MobileDrawer 호스팅 + `WorkbenchSessionProvider`.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PRD #2 component-compactness 신설** — input · dropdown · selectbox · checkbox · toggle 등 **개별 컴포넌트의 내부 디자인** (크기 · 폰트 · outside-click · input 내 단위 표기) 리디자인. 본 PRD 가 자리만 잡은 ticker-header / SearchPanel / InputPanel 의 내부 디테일은 #2 가 다룬다.
  - **PRD #3 claude-cli-analysis 신설** — BFF route handler 가 FastAPI 대신 로컬 claude CLI subprocess 호출하도록 데이터 소스 교체. 본 PRD 의 6블록 정보 구조는 응답 shape 에만 의존하므로 BFF 만 갈아끼우면 무회귀.
  - 사용자 결정: #2 → #3 권장 (시각 디테일 먼저, 데이터 소스 교체는 BE/FE 추상화 흡수 후).
  QA 게이트 통과 후 `qa-passed` 라벨 부착 시점에 본 섹션이 `docs/HANDOFF.md` 로 자동 append (handoff-append workflow).

### 2026-05-21 — feat: component-compactness — input·dropdown·button 컴팩트화 + outside-click + nit 흡수 (#22)

- **slug**: `component-compactness` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/22
- **요약**: feat: component-compactness — input·dropdown·button 컴팩트화 + outside-click + nit 흡수
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD #2 `component-compactness` 구현 PR. PR #21 (layout-redesign) 위에서 **컴포넌트 내부 톤** 만 재정의 — colors / spacing 기존 키 / typography 기존 키 / rounded / breakpoints 무수정 계승, components 만 컴팩트화. v5 DESIGN.md (`docs/design/component-compactness.md`) 의 토큰을 `design:sync` 로 결정적 흡수.
  > 
  > 사용자 의도 4 문장 흡수:
  > 1. **컴팩트 톤** — input h 42→36, button-primary h 44→40, sidebar-item h 40→36, search-result-item h(신규) 34.
  > 2. **outside-click** — `useOutsideClick` 자체 구현 (mousedown + touchstart) + Tab(onBlur relatedTarget) + ESC(기존). 신규 라이브러리 0건.
  > 3. **input 내 우측 suffix** — USD / % / 일 모두 input 필드 내부 absolute, `pointer-events:none` + `aria-hidden`. 우측 padding 만 `pr-input-pr-suffix` (44px) 확장.
  > 4. **전문가 톤** — input-label (13/700/1.25), input-suffix (13/400/1.2 tnum), button-secondary / button-icon 신설.
  > 
  > 추가로 PR #21 reviewer nit 3건 흡수.
  > 
  > ## 변경 사항
  > 
  > ### 디자인 파이프라인 (`chore(tokens)` 커밋)
  > - `package.json` design:sync source v4 → v5.
  > - `scripts/inject-breakpoints.mjs` DESIGN_PATH 동일 갱신.
  > - `npm run design:sync` 결정적 재생성 — typography 3 (`button-sm`, `label-sm`, `input-suffix`) + spacing 9 (`input-h`, `input-px`, `input-py`, `input-pr-suffix`, `dropdown-item-h`, `dropdown-item-py`, `button-primary-h`, `button-sm-h`, `hit-area-min`) 흡수.
  > - `tailwind.config.ts` `TYPOGRAPHY_EXTRAS` 에 v5 신규 3 키 lineHeight / fontFeature 흡수.
  > - `app/components.css`:
  >   - 갱신 (size 다운): `input` / `input-error` (h 36px, body-sm), `button-primary` (40px), `search-result-item(-focus)` (34px), `sidebar-item` (36px).
  >   - 신설: `input-label` / `input-helper` / `input-helper-error` / `input-suffix` / `dropdown-panel` / `button-secondary` / `button-icon` (32×32 + before:absolute -inset-1 → hit area 40).
  >   - `favorite-toggle` 도 동일 패턴 (시각 32, hit area 40) 으로 강화.
  > 
  > ### 컴포넌트 (`feat(workbench)` 커밋)
  > - `hooks/utils/useOutsideClick.ts` (신규) — ref 외부 mousedown + touchstart 감지. SSR-safe.
  > - `components/workbench/SearchPanel.tsx` — wrapperRef + useOutsideClick + onBlur(Tab) + dropdown-panel 토큰.
  > - `components/workbench/InputPanel.tsx` — `InputWithSuffix` 내부 컴포넌트로 추출, 4 필드 모두 우측 suffix DOM (USD / % / 일). label-sm / input-helper(-error) 호출. **prop 시그니처 무수정** (AC-18).
  > - `components/layout/Sidebar.tsx` — nit #1: 인라인 `60px` 제거, `top-navbar-h` + `max-h-[calc(100vh-theme(spacing.navbar-h))]`.
  > - `components/layout/Navbar.tsx` — placeholder `h-[40px] w-[40px]` → `h-hit-area-min w-hit-area-min`.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 본 PR 머지 후 **PRD #3 `claude-cli-analysis`** 신설 — 분석 결과의 데이터 소스 교체 (FastAPI BE → BFF route handler 가 로컬 claude CLI subprocess 호출). 본 PRD 의 6블록 shape · 합성 토큰 무회귀.
  - 운영 모니터링: 모바일 (375px) 에서 input 36px hit area 가 라벨·helper 합쳐 60px+ 묶음으로 충분한지 실 디바이스 점검 권장.
  - 후속 후보: button-icon 합성 토큰을 결과 카드 보조 아이콘 (예: tooltip / copy) 에 도입할 자리가 생기면 확장.

### 2026-05-21 — feat(api): claude CLI subprocess 분석 백엔드 + adapter 추상화 (#23)

- **slug**: `claude-cli-analysis` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/23
- **요약**: feat(api): claude CLI subprocess 분석 백엔드 + adapter 추상화
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD `claude-cli-analysis` (#22 후속, 3분할 PRD 의 마지막) 구현. 분석 결과의 **데이터 소스 교체** 만 다루고 UI 는 무수정. 운영자가 `ANALYZE_BACKEND` 환경변수 하나로 FastAPI ↔ 로컬 claude CLI subprocess 사이를 toggle. 후속 PRD `claude-api-analysis` 가 같은 `AnalyzeAdapter` 인터페이스 위에 `claudeApiAdapter` 만 추가하면 되도록 어댑터 추상화를 미리 도입.
  > 
  > ## 변경 사항
  > 
  > - `app/api/workbench/_adapters/types.ts` (신규) — `AnalyzeAdapter` 인터페이스 + `AdapterResult` + `AnalyzeBackend` 정의.
  > - `app/api/workbench/_adapters/fastapi.ts` (신규) — 기존 route handler 의 `fetch(fastapi)` 로직 1:1 이동. `FASTAPI_BASE_URL` 그대로 사용.
  > - `app/api/workbench/_adapters/claudeCli.ts` (신규) — `execFile` + stdin pipe + `AbortController(30s)` subprocess 호출. `claude --print --output-format json --system-prompt ...` argv 분리 (shell 미경유로 injection 차단). envelope.result 안에서 JSON 추출 → 코드펜스 strip + 첫 `{`~마지막 `}` 슬라이스 fallback. 핵심 6블록 누락 시 malformed, 보조 필드 누락 시 기본값 fallback. Vercel 환경 (`VERCEL=1`, `VERCEL_ENV`, `NEXT_PUBLIC_VERCEL_ENV`) 감지 시 호출 거부. ENOENT / timeout / exit code ≠ 0 / parse 실패 모두 한글 폴백 메시지로 흡수.
  > - `app/api/workbench/_adapters/prompt.ts` (신규) — 한글 system + user prompt. JSON 스키마는 `lib/types/workbench/analyze.ts` 와 정합. `CLAUDE_PROMPT_TEMPLATE` 로 user prompt override 가능.
  > - `app/api/workbench/_adapters/index.ts` (신규) — `resolveBackend()` + `createAnalyzeAdapter()` factory.
  > - `app/api/workbench/analyze/route.ts` — adapter dispatcher 로 교체. 진입부 Vercel 가드. `fetch()` 직접 호출 제거 (adapter 위임).
  > - `.env.example` — `ANALYZE_BACKEND` / `CLAUDE_CLI_PATH` / `CLAUDE_CLI_MODEL` / `CLAUDE_PROMPT_TEMPLATE` 4종 한글 주석과 함께 명시.
  > - `lib/copy/workbench/errorMessages.ts` — `CLAUDE_CLI_FALLBACKS` reference 카탈로그 추가 (실제 카피는 BFF adapter 가 직접 흘려보냄).
  > 
  > ## 검증
  > 
  > - `npm run typecheck` — 0 에러.
  > - `npm run lint` — 0 에러.
  > - `npm run build` — 0 에러. `/api/workbench/analyze` route 정상 생성 확인.
  > - `git diff main -- components/ app/(workbench)/ app/components.css app/globals.css docs/design/ lib/types/workbench/analyze.ts lib/api/workbench/ hooks/` → 0 라인 (AC-11 / AC-12 / AC-13 / AC-20 UI 무회귀).
  > - `git grep "fetch(" -- components/ hooks/ lib/api/workbench/` → 0건 (BFF 단일 진입점 유지).
  > - `git grep "child_process\.exec(\|\\bexec('\\|\\bexec(\\\"" -- app/` → 0건 (shell 경유 `exec()` 미사용, `execFile` 만).
  > - claude CLI envelope shape sanity check — `claude --print --output-format json` 출력이 `{ type: "result", subtype: "success", result: "<text>", ... }` 형태임을 확인. adapter 의 envelope.result path 정합.
  > - 신규 의존성 0건 — `node:child_process` 표준 모듈만 사용. `package.json` 변경 없음.
  > 
  > ## 다음 작업
  > 
  > - **QA** 진입. 두 백엔드 모드 × 라운드트립 5건 + CLI 실패 케이스 (timeout / parse / ENOENT / Vercel) 검증. AC-1~AC-20 재현·기대·실측 표로 `docs/qa/claude-cli-analysis.md` 작성.
  > - 머지 후보 후속 PRD: `claude-api-analysis` — Claude API 직접 호출. 본 PR 의 `AnalyzeAdapter` 인터페이스 위에 `claudeApiAdapter` 추가만으로 도입 가능. Vercel serverless 환경에서도 동작 가능 (subprocess 미사용).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **QA** 진입. 두 백엔드 모드 × 라운드트립 5건 + CLI 실패 케이스 (timeout / parse / ENOENT / Vercel) 검증. AC-1~AC-20 재현·기대·실측 표로 `docs/qa/claude-cli-analysis.md` 작성.
  - 머지 후보 후속 PRD: `claude-api-analysis` — Claude API 직접 호출. 본 PR 의 `AnalyzeAdapter` 인터페이스 위에 `claudeApiAdapter` 추가만으로 도입 가능. Vercel serverless 환경에서도 동작 가능 (subprocess 미사용).

### 2026-05-21 — polish-followups: PR #22/#23 reviewer nit 6건 일괄 흡수 (#24)

- **slug**: `polish-followups` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/24
- **요약**: polish-followups: PR #22/#23 reviewer nit 6건 일괄 흡수
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PR #22 (component-compactness) 와 PR #23 (claude-cli-analysis) reviewer 가 후속 권고로 남긴 6건의 polish nit (A1/A2/A3/B1/B2/B3) 을 한 PR 로 묶어 흡수. 신규 기능 0건, 라운드트립 0건 변경, 응답 shape 0건 변경, adapter 인터페이스 0건 변경.
  > 
  > ## 변경 사항
  > 
  > ### 디자인 토큰 파이프라인 (v6)
  > - `package.json` design:sync source → `docs/design/polish-followups.md` (v6).
  > - `scripts/inject-breakpoints.mjs` DESIGN_PATH → v6.
  > - `tailwind.theme.json` 재생성 — 신규 spacing 3 (`input-pr-suffix-sm` 36px / `-md` 44px / `-lg` 56px) 흡수.
  > 
  > ### A1 — SearchPanel dropdown ARIA + 키보드 navigation
  > - ARIA 5속성 풀 셋 — `role="combobox"` + `aria-expanded` + `aria-controls` + `aria-autocomplete="list"` + `aria-activedescendant` (옵션 id 가리킴).
  > - listbox 컨테이너 + 옵션 li 의 `role` / `aria-selected` / 안정 id (`${listId}-option-${ticker}`).
  > - 키보드 ↑/↓ wrap-around — 마지막에서 ↓ → 첫, 첫에서 ↑ → 마지막. 초기 -1 (옵션 focus 없음).
  > - Enter 가드 — `focusIndex < 0` 시 동작 없음 (의도하지 않은 선택 방지).
  > - ESC 시 dropdown 닫음 + focusIndex -1 + input focus 복귀.
  > - 입력값 변경 시 focusIndex -1 로 리셋.
  > 
  > ### A2 — InputPanel suffix 단위별 너비 분기
  > - `suffixPaddingClass(suffix)` 헬퍼 — 단위 문자열 길이로 sm/md/lg 분기.
  > - 1자 (`%`, `일`) → `pr-input-pr-suffix-sm` (36px, v5 대비 8px 축소).
  > - 2~3자 (`USD`, `KRW`) → `pr-input-pr-suffix-md` (44px, v5 무회귀).
  > - 4자+ → `pr-input-pr-suffix-lg` (56px, 향후 단위 사전 대비).
  > - `tailwind.config.ts` / `app/components.css` 주석 v6 갱신.
  > 
  > ### A3 — claudeCli 6블록 누락 한글화
  > - `CLAUDE_CLI_FALLBACKS` 카탈로그에 `missing_action/brief/feasibility/horizons/risk_plan/warnings` 6키 + `malformed_position` 1키 추가.
  > - normalize 반환 타입을 `NormalizeResult` discriminated union 으로 변경 (`{ok, data}` / `{ok:false, reason, error}`).
  > - 누락 우선순위: `action → brief → feasibility → horizons → risk_plan → warnings` 순 early return.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - QA 에이전트 — 라운드트립 5건 양 뷰포트 (1280·1920) 시각 회귀 검증 (특히 A2 의 1자 단위 필드 우측 padding 36px), 키보드 + VoiceOver 시뮬레이션 1건, claude CLI mock 6블록 누락 케이스 6개 + position 잘못된 shape 1개 한글 메시지 매핑 검증.
  - 사용자 검증 후 PRD `claude-api-analysis` 진입 (사용자 명시 의도 — PR #23 PRD 1.2 의 후속).
  - 또는 PRD `analyze-streaming` (단일 → streaming UX 개선) — 사용자 결정.

### 2026-05-23 — chore(tailwind): v4 migration (PR1/9 finsight-redesign) (#26)

- **slug**: `finsight-redesign` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/26
- **요약**: chore(tailwind): v4 migration (PR1/9 finsight-redesign)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > PRD `finsight-redesign` 시리즈 **PR1/9** — Phase 1 Tailwind v4 마이그레이션.
  > 
  > - `tailwindcss` `^3.4.19` → `^4.3.0` (v4 stable).
  > - `@tailwindcss/postcss` ^4.3.0 신규 (devDependency). `autoprefixer` 제거 (v4 의 LightningCSS 가 vendor prefix 흡수).
  > - `postcss.config.mjs` 가 `@tailwindcss/postcss` 단일 플러그인 호출.
  > - `app/globals.css` — v3 `@tailwind base; @tailwind components; @tailwind utilities;` 3 디렉티브 → v4 `@import "tailwindcss";` 단일 + `@config "../tailwind.config.ts";` 디렉티브 (JS 어댑터 다리 강제, PRD §6.2 + §9 q10 옵션 A).
  > - `app/components.css` — `@tailwind components;` 디렉티브 → `@reference "./globals.css";` (Next.js CSS 로더 파일별 처리에서 token scope 공유). v4 `@apply` 제약 (utilities 만 허용) 흡수: `badge-base` 합성 → 각 variant 가 base utility 셋 직접, `theme("colors.accent-soft")` 박혀 있던 box-shadow → `shadow-[0_0_0_3px_theme(colors.accent-soft)]` 임의값 utility.
  > - `eslint.config.mjs` / `tsconfig.json` — `Stock and Coin Analysis App/` 폴더 제외 (Figma export, PRD §9 q8 옵션 B — PR9 후 별도 cleanup PR 로 제거).
  > - DESIGN.md → `tailwind.theme.json` 어댑터 (`adaptDesignTokens` + `adaptFontSize` + `inject-breakpoints.mjs`) 무회귀. v8 토큰 cascade 의 base.
  > 
  > 본 PR1 은 시각 톤 변경 0 — v7 rev2 토큰 셋이 v4 위에서 그대로 cascade. PR2 가 DESIGN.md v8 + Pretendard + 한국식 등락 토큰 등 본격 디자인 변경 진입.
  > 
  > ## Test plan
  > 
  > ### AC-V4-1~8 (PRD §5.1)
  > 
  > - [x] **AC-V4-1**: `npm ls tailwindcss` → `tailwindcss@4.3.0`.
  > - [x] **AC-V4-2**: `npm ls @tailwindcss/postcss` → `@tailwindcss/postcss@4.3.0` (1건).
  > - [x] **AC-V4-3**: `app/globals.css` 첫 디렉티브 `@import "tailwindcss";`. `@tailwind base/components/utilities` 디렉티브 0건. (`grep -nE '^@tailwind ' app/globals.css app/components.css` → 0건)
  > - [x] **AC-V4-4**: `postcss.config.mjs` 가 `@tailwindcss/postcss` 단일 플러그인. `tailwindcss` 직접 호출 0건.
  > - [x] **AC-V4-5**: `tailwind.config.ts` 의 `theme.extend` 패턴 + `tailwind.theme.json` import 무회귀 (본 PR 무수정).
  > - [x] **AC-V4-6**: `@config "../tailwind.config.ts"` 디렉티브가 `app/globals.css` line 18 에 존재.
  > - [x] **AC-V4-7**: `npm run build` 0 에러. `.next/` 산출물 정상 (`/`, `/api/whitelist/search`, `/api/workbench/analyze`).
  > - [x] **AC-V4-8**: 현 `/` 화면 시각 회귀 0 — 컴파일 CSS 의 `bg-surface { background-color: #ffffff }`, `bg-surface-muted { background-color: #f6f8fa }` 등 v7 rev2 토큰 그대로 cascade. theme(spacing.navbar-h) 임의값도 60px 로 해석.
  > 
  > ### AC-COMMON (PRD §5.7)
  > 
  > - [x] **AC-COMMON-1**: `npm run typecheck` 0 에러.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR2** `feat(design): v8 토큰 + finsight 톤 적용` — DESIGN.md v8 source 를 `package.json` `design:sync` + `scripts/inject-breakpoints.mjs` `DESIGN_PATH` 에 연결 + `npm run design:sync` 재생성 + `tailwind.config.ts` 의 `TYPOGRAPHY_EXTRAS` 에 `font-display` 1줄 추가 + Pretendard `next/font/local` self-host (PRD §9 q6 옵션 B) + `app/components.css` 의 신규 합성 토큰 (`badge-signal-up/down`, `badge-asset-stock/coin`, `card-ai`, `ai-heading` 등) cascade.
  - **시안 폴더 cleanup** — PR9 머지 후 별도 `chore: remove figma make export after finsight-redesign` PR (PRD §9 q8 RESOLVED 옵션 B).

### 2026-05-23 — feat(design): v8 토큰 + Pretendard cascade (PR2/9 finsight-redesign) (#27)

- **slug**: `finsight-redesign` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/27
- **요약**: feat(design): v8 토큰 cascade — DESIGN.md v8 source 채택 + Pretendard self-host + 합성 토큰 신설
- **현재 상태**: QA 통과 + 리뷰 승인 (라벨 `review-approved`). handoff-append workflow 가 직전 PR 본문 인용 안의 과거 `(#27)` (2026-05-01 HANDOFF 워크플로우 자체 PR) 부분일치로 false-positive skip — reviewer 가 본 entry 를 직접 백필
- **변경 요약**:
  - `package.json` design:sync source → `docs/design/finsight-redesign.md` (v8)
  - `scripts/inject-breakpoints.mjs` DESIGN_PATH 동기화
  - `tailwind.theme.json` design:sync 재생성 — colors 26 (v7 rev2 13 + signal-up/-soft + signal-down/-soft + asset-stock/-soft + asset-coin/-soft + gradient-ai-from/-to/-soft 13 신규), typography 17, spacing 29 (card-px·card-py·card-px-mobile·card-py-mobile·hero-px·hero-py 6 신규), rounded 5 (lg 16px·xl 24px 2 신규)
  - `tailwind.config.ts` TYPOGRAPHY_EXTRAS 에 `font-display` (lineHeight 1.12 / letterSpacing -0.02em) 1줄
  - `app/components.css` 합성 토큰 클래스 신설 — `.card-info` / `.card-hero` / `.card-ai` / `.gradient-ai-bg` / `.badge-signal-up` / `.badge-signal-down` / `.badge-asset-stock` / `.badge-asset-coin` / `.signal-up-text` / `.signal-down-text` / `.ai-heading`. 기존 카드 셸 `rounded-sm + p-[16px]` → `rounded-lg + p-card-px-mobile lg:p-card-px` cascade. hex/px 직타 0 건 (주석 1 건은 설명용)
  - `app/globals.css` html `font-family` 를 `var(--font-pretendard), -apple-system, BlinkMacSystemFont, Arial, sans-serif` 로 교체
  - `app/layout.tsx` `next/font/local` 정의 — 4 weight (400 / 500 / 700 / 800), display:swap, preload:true, variable `--font-pretendard`, fallback 명시. `<html className={pretendard.variable}>` SSR 안전
  - `public/fonts/pretendard/*.woff2` 4 (Regular / Medium / Bold / ExtraBold subset, 합계 약 1.04 MB) — Pretendard OFL-1.1 (npm `pretendard@1.3.9`) 출처. PRD §9 q6 옵션 B (self-host)
- **AC 결과** (QA 리포트 `docs/qa/finsight-redesign-pr2.md`):
  - §5.2 AC-V8-8~11 4/4 pass, §5.7 AC-COMMON (적용 6건) 전부 pass, §5.8 AC-GATE-1·2 pass / GATE-3 N/A
  - 라운드트립 10/10 (5 케이스 × 375 / 1280 뷰포트), 에지 3/3, Pretendard 5/5
- **다음 작업 후보** (PR 본문 + QA 머지 게이트 부록 기반, 절대적 지시 아님):
  - **PR3** `feat(layout): finsight shell` — Sidebar 6 메뉴 확장 + Header glass (backdrop-blur + bg-surface/80) + 모바일 BottomNav 신설. PR3 안 신설 합성 토큰 후보 `.bottom-nav` / `.bottom-nav-item-active` / `.header-glass`. DESIGN.md v8 의 `bottom-nav*` / `navbar*` 토큰을 `components.css @layer components` 로 흡수
  - **Pretendard 운영 모니터링** — woff2 4 weight self-host 가 Vercel 정적 자산으로 묶임. LCP 영향 + next/font size-adjust fallback 동작 확인
  - **handoff-append workflow 보강** — `grep -q "(#${PR_NUMBER})"` 가 본문 인용 안 `(#27)` 같은 과거 PR 부분일치를 false-positive 매칭. 차후 `^### .*\(#${PR_NUMBER}\)$` 패턴으로 좁히기

### 2026-05-23 — feat(layout): finsight shell (PR3/9 finsight-redesign) (#28)

- **slug**: `finsight-redesign-pr3-layout-shell` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/28
- **요약**: feat(layout): finsight shell (PR3/9 finsight-redesign)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > - finsight-redesign 시리즈 9개 중 **3번째 PR — 글로벌 셸**. base = PR2 (#27) 머지 직후 main (`55a707d`).
  > - 6 메뉴 단일 정의 (`components/layout/navItems.ts`) + glass `Header` + 6 메뉴 `Sidebar` + 모바일 `BottomNav` + `not-found` 도입.
  > - 라우트 그룹 `(workbench)` → `(main)` rename (URL 영향 0건, AC-L-5 RESOLVED).
  > 
  > ## 변경 파일
  > 
  > | 영역 | 파일 | 라인 |
  > |---|---|---|
  > | 의존성 | `package.json` / `package-lock.json` | +11 |
  > | 라우트 그룹 rename | `app/(workbench)/{layout,page}.tsx` → `app/(main)/{layout,page}.tsx` | 0 변경 (rename + layout 본문 갱신 50줄) |
  > | 셸 구현 | `app/(main)/layout.tsx` / `app/components.css` / `app/not-found.tsx` / `app/(main)/not-found.tsx` / `components/layout/{Header,Sidebar,BottomNav,navItems}.{tsx,ts}` / `lib/copy/layout/navCopy.ts` | +415 / -33 |
  > 
  > 총 **~415 신규 + 33 변경 라인** (PRD §8 추정 200~350L 와 정합 — not-found 2개 + 합성 토큰 7개로 약간 상회).
  > 
  > ## AC 자가검증
  > 
  > ### AC-L-1 Sidebar 6 메뉴 + 활성 강조 — PASS
  > - `components/layout/navItems.ts` — `/dashboard`/`/`/`/analyze`/`/market`/`/watchlist`/`/profile` 6 항목.
  > - `isNavItemActive(itemPath, pathname)` — `/` 정확 일치, 나머지 prefix 매칭.
  > - `Sidebar.tsx` → `aria-current=\"page\"` + `sidebar-nav-item-active` (bg-accent-vivid-soft text-accent-vivid).
  > 
  > ### AC-L-2 Header glass + sticky — PASS
  > - `Header.tsx` — `header-glass sticky top-0 z-[50]`.
  > - `.header-glass { backdrop-blur-md bg-surface/80 border-b border-border-line h-navbar-h }`.
  > - FinSight wordmark — Activity 로고 + 텍스트 (text-accent-vivid + text-nav-brand). 데스크탑 `lg:invisible` 로 사이드바 brand 와 시각 중복 회피.
  > 
  > ### AC-L-3 BottomNav 모바일만 + useBreakpoint().isMobile — PASS
  > - `BottomNav.tsx` — `if (!isMobile) return null;` (조기 반환).
  > - `window.innerWidth` / `window.matchMedia` 직접 호출 0건: `git grep -nE \"window\\.innerWidth|window\\.matchMedia\" -- components/ hooks/` → useBreakpoint.ts 외 0건.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR4 (mock 데이터 폴더 + recharts 의존성)** — 본 PR3 후 곧바로 진입. `lib/mock/{dashboard,home,market,watchlist,profile}/*.ts` + `recharts@latest` 추가. PR3 의 navItems path 와 폴더명 매핑 그대로 활용.
  - **워크벤치 history/favorites 잔존 코드 (PR5 정리)** — `components/layout/{Navbar,SidebarContent,MobileDrawer,FavoriteToggle,SidebarItem,workbenchEvents}.tsx` 가 PR3 의 layout 에서 mount 해제됐으나 파일 상태로 남음. PR5 의 `/analyze` 라우트 이전 시 함께 정리.
  - **font 최적화 모니터링 (선택)** — Pretendard 1.07 MB 자체는 `display: swap` 으로 LCP 무영향이지만, 후속 PR9 머지 후 `finsight-redesign-final` 점검 시 lighthouse 실측 1회 권장.

### 2026-05-23 — feat(mock): 5 도메인 mock 데이터 + recharts (PR4/9 finsight-redesign) (#29)

- **slug**: `finsight-redesign-pr4-mock-data` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/29
- **요약**: feat(mock): 5 도메인 mock 데이터 + recharts (PR4/9 finsight-redesign)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - 시안 (`Stock and Coin Analysis App/`) 의 인라인 mock 5 화면 분량을 본 저장소 컨벤션 안에서 `lib/mock/<domain>/<file>.ts` 의미 단위 분할 표준 (PRD §3.4) 으로 이식. 5 도메인 (dashboard / home / market / watchlist / profile) × 의미 단위 18 mock 파일.
  > - 각 mock 은 `lib/types/<domain>/*.ts` 도메인 타입 (총 18 신규 타입 파일) import 해 작성. 사용자 노출 한글 카피 0건 — 모두 `lib/copy/<domain>/*.ts` 9 파일 (라벨 / placeholders / tooltips / buttons) 의 카피 키 (`labelKey` / `bodyKey` / `summaryKey` / `displayKey` / `syncedAtKey`) 로 분리.
  > - `recharts@3.8.1` 추가 (PR3 의 `lucide-react@1.16.0` 정합). 시안의 motion / framer / canvas-confetti / Radix 풀세트 등 비도입 — 의존성 추가 1건.
  > - `docs/rules/frontend.md` 의 도메인 한 뎁스 절에 mock 폴더 위치 + 카피 키 룰 + `lib/copy/<domain>/` 절 갱신 (PR3 인계 흡수 — `lib/copy/layout/` 도메인 정합 명시).
  > 
  > ## 파일 구조 표 (도메인 × 의미 단위)
  > 
  > | 도메인 | mock 파일 | types 파일 | copy 파일 |
  > |---|---|---|---|
  > | dashboard | portfolio / holdings / fearGreed / marketSnapshot (4) | 동일 4 | labels / tooltips (2) |
  > | home | currentAsset / searchOptions / priceChart / aiAnalysis / marketStats / technicalIndicators / news / timeframes (8) | 동일 8 | labels / placeholders / tooltips (3) |
  > | market | themes / indices (2) | 동일 2 | labels (1) |
  > | watchlist | items (1) | 동일 1 | labels (1) |
  > | profile | user / exchanges / menuItems (3) | 동일 3 | labels / buttons (2) |
  > | **합계** | **18** | **18** | **9** |
  > 
  > 총 변경: 5 commit / +1,021 / -3 (의존성 자동 lock 파일 포함 ~1,418L).
  > 
  > ## 의존성
  > 
  > - `recharts@3.8.1` 추가 — peer dep react ^16.8~19 / react-dom ^16~19 정합 (현재 react 19).
  > - `lucide-react@1.16.0` — PR3 에서 이미 도입. 본 PR4 무수정.
  > 
  > ## AC 검증 표
  > 
  > ### AC-M (PRD §5.4)
  > 
  > | AC | 명령 / 실측 | 판정 |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR5** `feat(analyze): workbench 라우트 이전` — 본 PR4 머지 직후 분기. 현 `app/(main)/page.tsx` (워크벤치) → `app/(main)/analyze/page.tsx`. PR3 QA 부록 #7.2 의 layout 잔존 6 파일 (Navbar / SidebarContent / MobileDrawer / FavoriteToggle / SidebarItem / workbenchEvents) 동반 정리. 워크벤치 도메인 폴더명 (`components/workbench/`, `hooks/workbench/`, `lib/api/workbench/`) 은 PRD §9 q5 결정대로 유지.
  - **PR6** `feat(home): 분석 대시보드 (mock)` — 본 PR4 의 `lib/mock/home/*` + `lib/copy/home/*` 활용. recharts `AreaChart` 가 가격 차트 진입점.
  - **운영 모니터링** — recharts 도입에 따른 bundle size 변화는 PR6 (실 import 시점) 에서 First Load JS 재측정. lighthouse 실측은 PR9 머지 후 `finsight-redesign-final` 단계.

### 2026-05-23 — feat(analyze): /analyze 라우트 이전 + layout 잔존 정리 (PR5/9 finsight-redesign) (#30)

- **slug**: `finsight-redesign-pr5-analyze-route` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/30
- **요약**: feat(analyze): /analyze 라우트 이전 + layout 잔존 정리 (PR5/9 finsight-redesign)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - 워크벤치 라우트 `/` → `/analyze` 이전. `app/(main)/page.tsx` 삭제 → PR6 가 Home AnalysisDashboard 로 신설 예정. 현 시점 `/` 는 PR3 의 (main)/not-found 노출.
  > - 워크벤치 도메인 부속 2 파일 `components/workbench/` 로 동반 이전: `FavoriteToggle.tsx`, `workbenchEvents.ts`. 도메인 한 뎁스 룰 정합.
  > - PR3 layout 잔존 4 파일 삭제 (호출처 0 검증): `Navbar.tsx`, `SidebarContent.tsx`, `MobileDrawer.tsx`, `SidebarItem.tsx`.
  > - 워크벤치 도메인 폴더명 `workbench` 유지 (PRD §9 q5 RESOLVED 옵션 A).
  > 
  > 시리즈 9 개 중 5 번째. base = main `97476ff` (PR4 머지 직후).
  > 
  > ## 변경 파일 (7 + 1 보정 commit)
  > 
  > | 변화 | 파일 | 비고 |
  > | --- | --- | --- |
  > | rename (mv) | `app/(main)/page.tsx` → `app/(main)/analyze/page.tsx` | git mv 로 history 보존 + import 경로 2건 갱신 |
  > | rename (mv) | `components/layout/FavoriteToggle.tsx` → `components/workbench/FavoriteToggle.tsx` | 워크벤치 도메인 안으로 |
  > | rename (mv) | `components/layout/workbenchEvents.ts` → `components/workbench/workbenchEvents.ts` | 워크벤치 도메인 안으로 |
  > | delete | `components/layout/Navbar.tsx` (64L) | PR3 에서 `Header.tsx` 로 교체됨, 호출처 0 |
  > | delete | `components/layout/SidebarContent.tsx` (111L) | PR3 에서 `Sidebar.tsx` 로 흡수됨, 호출처 0 |
  > | delete | `components/layout/MobileDrawer.tsx` (149L) | PR3 에서 `BottomNav.tsx` 로 교체됨, 호출처 0 |
  > | delete | `components/layout/SidebarItem.tsx` (61L) | 구 사이드바 아이템, 호출처 0 |
  > 
  > 합계: 신설 1, 삭제 4 (385 라인), 이동 3.
  > 
  > 처리 후 `components/layout/` 잔여 4 파일: `Header.tsx` / `Sidebar.tsx` / `BottomNav.tsx` / `navItems.ts` (모두 PR3 글로벌 셸).
  > 
  > ## Test plan
  > 
  > AC-A-1 `/analyze` 진입 시 워크벤치 화면 그대로 렌더 — pass
  > - 검증: `curl http://localhost:3000/analyze` → HTTP 200, SSR HTML 에 ticker-header / SearchPanel / InputPanel / ResultGroup empty state / footer 면책 문구 모두 정상 마크업.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR6 (Home AnalysisDashboard mock 화면)** — base = 본 PR5 머지 직후 main. `app/(main)/page.tsx` 신설 + `lib/mock/home/*` 8 파일 소비 + recharts 첫 사용 (`<AreaChart>` for `priceChart.ts`). 시안 (Stock and Coin Analysis App) AnalysisDashboard 컴포넌트 톤 정합. 사이드바 / BottomNav 의 "홈" (`/`) 메뉴가 본 화면 활성화.
  - **운영 모니터링** — `/analyze` 라우트 진입 사용자의 기존 즐겨찾기 (`/` 북마크) → 404 not-found 진입 (의도된 임시 상태). PR6 머지 후 자동 해소.
  - **관련 slug** — `finsight-redesign` (시리즈 9개 중 5/9 완료).

### 2026-05-23 — feat(home): AnalysisDashboard mock (PR6/9 finsight-redesign) (#31)

- **slug**: `finsight-redesign-pr6-home-analysis` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/31
- **요약**: feat(home): AnalysisDashboard mock (PR6/9 finsight-redesign)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - `/` 라우트에 시안 정합 AnalysisDashboard mock 화면 신설 — 9 컴포넌트 (`components/home/*`) + `app/(main)/page.tsx`.
  > - recharts 첫 사용자 — `<AreaChart>` 가격 추이 차트. v8 토큰 (signal-up/down, asset-stock/coin, gradient-ai, font-display) 시각 cascade.
  > - 시리즈 9 개 PR 중 6 번째 (PR6/9). PRD: `docs/prd/finsight-redesign.md` §3.3 PR6 + §5.6 AC-PAGE-1~8.
  > 
  > ## 변경 파일
  > 
  > | 파일 | 라인 | 역할 |
  > |---|---|---|
  > | `components/home/SearchToggle.tsx` | 67 | 주식/코인 세그먼트 토글 (asset 토큰 cascade) |
  > | `components/home/SearchBar.tsx` | 49 | 검색 input + 돋보기 아이콘 (placeholder 분기) |
  > | `components/home/AssetHeader.tsx` | 115 | 자산 헤더 (가격·등락·즐겨찾기) — useState 즐겨찾기 |
  > | `components/home/TimeframeChips.tsx` | 53 | 1D~ALL 6 칩 활성 강조 |
  > | `components/home/PriceChart.tsx` | 129 | recharts AreaChart — signal-up stroke + gradient fill |
  > | `components/home/AiAnalysisCard.tsx` | 130 | card-ai + gradient-ai-bg + 3-up 미니카드 |
  > | `components/home/MarketStatsCard.tsx` | 84 | 시장 정보 6-grid + native tooltip |
  > | `components/home/TechnicalIndicatorsCard.tsx` | 116 | RSI 그라데이션 게이지 + MACD + 볼린저 |
  > | `components/home/NewsCard.tsx` | 65 | 뉴스 3건 리스트 + 출처 badge-info |
  > | `components/home/HomeDashboard.tsx` | 130 | client 셸 — 9 컴포넌트 그리드 조합 |
  > | `app/(main)/page.tsx` | 50 | server entry — 7 mock import → HomeDashboard props |
  > 
  > **총 1,039 라인 (PRD §8.1 추정 400~700L 대비 +49% — 컴포넌트 헤더 주석 + 카피 매핑 분리 비중 큼)**.
  > 
  > ## 클라이언트/서버 분리 결정
  > 
  > | 컴포넌트 | 분리 | 사유 |
  > |---|---|---|
  > | `app/(main)/page.tsx` | server | mock import 전용 + props 전달만 |
  > | `HomeDashboard` | client | 검색 토글·검색어·타임프레임 3 useState 호스트 |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR7 (Dashboard 포트폴리오)** — `app/(main)/dashboard/page.tsx` 신설 + `components/dashboard/*` 도메인 폴더 + `lib/mock/dashboard/*` (PR4 정착) 활용. 본 PR6 의 `components/home/` 패턴 + 합성 토큰 (`card-hero`, `badge-signal-*`, `badge-asset-*`) 재활용.
  - **bundle size 모니터링** — PR7~9 누적 시 First Load JS / 라우트 추적. 300 KB 초과 라우트 발생 시 dynamic import 도입 검토.
  - **PriceChart 색 토큰화** — recharts API 가 Tailwind class 미수용. 후속 PRD 에서 `getComputedStyle(document.documentElement).getPropertyValue('--color-signal-up')` 같은 동적 흡수 검토 (현 PR6 무관).

### 2026-05-24 — feat(market): 시장 동향 화면 mock (PR8/9 finsight-redesign) (#35)

- **slug**: `finsight-redesign-pr8-market` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/35
- **요약**: feat(market): 시장 동향 화면 mock (PR8/9 finsight-redesign)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - 시리즈 9개 중 8번째 PR — `/market` 라우트를 채워 catch-all (`[...not_found]`) 을 자연 무력화.
  > - 시안 `Stock and Coin Analysis App/src/app/components/MarketTrends.tsx` 의 정보 아키텍처 (좌: 인기 테마/섹터, 우: 주요 지수) 를 본 저장소 컨벤션 + v8 토큰 cascade 안에서 재구성.
  > - BFF 호출 0건, 차트 0건 (recharts 미사용 — server bundle parity with `/dashboard` 56K).
  > 
  > ## 컴포넌트 표
  > 
  > | 파일 | 라인 수 | 역할 |
  > |---|---|---|
  > | `components/market/ThemesCard.tsx` | 65 | 인기 테마/섹터 4건 — 테마명 + 한국식 등락률 + 대표 종목 ("엔비디아, 마이크로소프트, 루닛 등"), hover → border-accent-vivid |
  > | `components/market/IndicesCard.tsx` | 59 | 주요 지수 6건 2-col grid — 지수명 + 값(tabular-nums) + 변동률 + TrendingUp/Down 아이콘 |
  > | `components/market/MarketPage.tsx` | 56 | 셸 컴포저 — 페이지 타이틀(Compass + "시장 동향") + 2-col 그리드 |
  > | `app/(main)/market/page.tsx` | 36 | 라우트 — server component, mock props 전달 |
  > | **합계** | **216** | |
  > 
  > ## v8 토큰 활용 표
  > 
  > | 위치 | 시안 (Tailwind 기본) | v8 토큰 cascade |
  > |---|---|---|
  > | 카드 셸 | `bg-white border-slate-200 rounded-2xl p-6 shadow-sm` | `.card` 합성 토큰 |
  > | 페이지 타이틀 아이콘 (Compass) | `text-blue-500` | `text-accent-vivid` |
  > | 인기 테마 헤더 아이콘 (Flame) | `text-orange-500` | `text-accent-vivid` |
  > | 주요 지수 헤더 아이콘 (TrendingUp) | `text-emerald-500` | `text-accent-vivid` |
  > | 변동률 상승 | `text-red-500` | `signal-up-text` (한국식 빨강) |
  > | 변동률 하락 | `text-blue-500` | `signal-down-text` (한국식 파랑) |
  > | 테마 항목 셸 hover | `hover:border-blue-200` | `hover:border-accent-vivid` |
  > | 지수 박스 배경 | `bg-slate-50` | `bg-surface-muted` |
  > | 숫자 표기 | (없음) | `tabular-nums` 일관 |
  > | 폰트 | Inter | Pretendard cascade (전역) |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR9 (Watchlist + Profile)** 진입 — 본 PR8 의 `components/market/` 도메인 한 뎁스 패턴 + mock 직접 import 패턴 재활용. `lib/mock/watchlist/items.ts` + `lib/mock/profile/{user, exchanges, menuItems}.ts` (PR4 정착) 활용. Watchlist 는 12-col grid 테이블 (`md:grid-cols-12`), Profile 은 카드 + 거래소 연동 placeholder.
  - PR9 머지 후 시리즈 종료 단계 — PRD 기반 최종 점검 (§3.8 합의 절차).

### 2026-05-24 — chore(meta): favicon + title FinSight + recharts width fix (#34)

- **slug**: `finsight-meta-polish` · **author**: @HY0118 (backfill — qa-passed workflow grep 패턴 false-negative 로 자동 append 누락)
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/34
- **요약**: chore(meta): favicon + title FinSight + recharts width fix
- **현재 상태**: main 머지됨 (`mergedAt 2026-05-24T03:42:56Z`)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > finsight-redesign 시리즈 외부 별도 chore PR. PRD 없이 다음 3건 묶음.
  > 
  > - **A. recharts `width(-1) height(-1)` 경고 해소** — `components/home/PriceChart.tsx` 의 ResponsiveContainer 부모 div 에 `min-w-0` 추가. recharts 경고 메시지가 직접 제안한 권장 해법 (`add a minWidth(0)`). 시각 무회귀.
  > - **B. metadata title 갱신** — `app/layout.tsx` 의 `title` 이 이전 브랜드명 `TradingSignalEngine` 잔존 → `FinSight`. description (`AI 기반 매수·매도 판단 보조 서비스`) 은 도메인 정합 — 유지.
  > - **C. favicon 신설** — `app/icon.tsx` (`next/og` ImageResponse 동적 생성). 사이드바 brand badge 와 정합 (accent-vivid `#1d4ed8` 배경 + 흰 lucide Activity).
  > 
  > ## 변경 파일
  > 
  > | 파일 | 변경 | 라인 |
  > |---|---|---|
  > | `components/home/PriceChart.tsx` | `min-w-0` 추가 | +1 / -1 |
  > | `app/layout.tsx` | title `FinSight` | +1 / -1 |
  > | `app/icon.tsx` | 신설 | +43 |
  > 
  > 총 3 파일 / +45 -2.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR8** `feat(market): 시장 동향` 진입 — `app/market/page.tsx` + 인기 테마/섹터/주요 지수 카드.
  - 본 PR 의 favicon hex `#1d4ed8` 은 토큰 동기화 시 갱신 필요 (주석 명시) — 토큰 변경 시 grep `app/icon.tsx`.
  - SSR 측면 recharts 경고는 별도 작업 후보 (dynamic import ssr:false 리팩터, PriceChart 외 다른 차트 도입 시).

### 2026-05-24 — feat(watchlist, profile): 관심종목 + 마이페이지 (PR9/9 finsight-redesign) (#36)

- **slug**: `finsight-redesign-pr9-watchlist-profile` · **author**: @HY0118 (backfill — qa-passed workflow grep 패턴 false-negative 로 자동 append 누락)
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/36
- **요약**: feat(watchlist, profile): 관심종목 + 마이페이지 (PR9/9 finsight-redesign 시리즈 종료)
- **현재 상태**: main 머지됨 (`mergedAt 2026-05-24T04:31:35Z`), finsight-redesign 시리즈 9 PR 종료
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - 시리즈 9 PR 중 **마지막** (`PR9/9`). `/watchlist` + `/profile` 두 라우트 신설로 6 메뉴 라우트(`/`, `/dashboard`, `/analyze`, `/market`, `/watchlist`, `/profile`) 모두 정착.
  > - PRD `docs/prd/finsight-redesign.md` §3.3 PR9 + §5.6 AC-PAGE-1~8 정합. 시안 `Stock and Coin Analysis App/src/app/components/{Watchlist,Profile}.tsx` 정보 아키텍처를 본 저장소 컨벤션(`docs/rules/frontend.md`) + v8 토큰으로 재구성.
  > - 분량 589L (Watchlist 215L + Profile 374L) — PRD §9 q7 RESOLVED 의 600L 분할 게이트 통과 (단일 PR 유지).
  > 
  > ## 변경 파일
  > 
  > | 파일 | 라인 | 도메인 |
  > | --- | --- | --- |
  > | `components/watchlist/WatchlistPage.tsx` | 54 | Watchlist |
  > | `components/watchlist/WatchlistTable.tsx` | 60 | Watchlist |
  > | `components/watchlist/WatchlistRow.tsx` | 72 | Watchlist |
  > | `app/(main)/watchlist/page.tsx` | 29 | Watchlist |
  > | `components/profile/ProfilePage.tsx` | 57 | Profile |
  > | `components/profile/ProfileCard.tsx` | 87 | Profile |
  > | `components/profile/ConnectedExchangesCard.tsx` | 89 | Profile |
  > | `components/profile/SettingsMenuCard.tsx` | 104 | Profile |
  > | `app/(main)/profile/page.tsx` | 37 | Profile |
  > | **합계** | **589** | |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **`docs/qa/finsight-redesign-final.md` 작성** — QA 가 시리즈 종료 후 PRD 기반 최종 점검 리포트 작성 (AC-PAGE-1~8 × 6 화면 + AC-COMMON-1~9 + AC-GATE-1·2·3 full matrix).
  - **cleanup PR (별도 slug)** — 위 머지 게이트 인계 5건 처리: HANDOFF 백필 + `NOT_FOUND_HOME_CTA`/root `not-found.tsx` 결정 + 시안 폴더 제거 + `[...not_found]` 검토 + `@next/bundle-analyzer` 도입.
  - **Vercel 연동** — 사용자 메모 `project_vercel-deferred.md` 정합, 시리즈 완료 후 별도 chore.

### 2026-05-28 — feat(api,bff): KIS+DART 클라이언트 + 5 BFF 라우트 인프라 (PR-A/3 stock-api-integration) (#38)

- **slug**: `stock-api-integration` (PR-A/3) · **author**: @HY0118 (backfill — qa-passed workflow grep 패턴이 다른 레포 trading-signal-engine PR #38 헤더와 false-positive 매칭으로 자동 append 누락. 후속 chore: PR URL anchor 기반 grep 패턴 추가 강화)
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/38
- **요약**: KIS Developers (모의 50190357) + OpenDART 조회 BFF 인프라 정착. `lib/api/kis/` 10파일 + `lib/api/dart/` 6파일 + `app/api/{stock,disclosure}/` 5라우트 + queryKeys/queryConfig 확장 + 단위 테스트 21건 PASS. PRD §8.2 3분할 (A/B/C) 중 첫 PR.
- **현재 상태**: review-changes-requested → HANDOFF 누락 해소 후 review-approved 진입 예정. PR-B (hooks + Profile 종단) 미진입.
- **PR 본문 발췌**:
  > PRD §9 [RESOLVED] 7건 반영:
  > - q1: FDR 제외, q2: 토큰 메모리 + 토글 인터페이스, q3: 수동 시드 350개, q4: 주문 placeholder + README, q5: TTL 표 그대로, q6: 3분할 A/B/C, q7: substring fuzzy 검색.
  >
  > 회귀 차단 의무:
  > - R2 `bstp_kor_isnm` = 업종명. 종목명은 `hts_kor_isnm` → `prdt_name` → ticker 우선순위 (mappers.ts + AC-10 단위 테스트 4 케이스).
  > - R1 토큰 single-flight (Promise dedupe, AC-6 #4 5건 동시 → 발급 1회).
  > - 모의 도메인 포트 `:29443` 명시.
  > - 주문 라우트 미생성 + `lib/api/kis/index.ts` 주석 + `README.md` 다중 게이트 (비밀번호 재확인 / dry-run / 금액 상한 / audit log).
  >
  > AC 9건 PASS (AC-1/2/3/6/7/10/12/13/14). AC-4/5/8/9/11/15 는 PR-B/PR-C 범위.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR-B (다음 진입)** — `hooks/stock/` + `hooks/disclosure/` 5개 useQuery 훅 + Profile 도메인 4 컴포넌트 mock → 훅 종단 전환 (AC-8 "이게 됐다" 단일 증거).
  - **PR-C (PR-B 머지 후)** — Dashboard / Market / Watchlist 어댑터 + 훅 신설 (화면 mock 유지). 후속 한 도메인씩 화면 전환 PR 들의 base.
  - **chore: handoff-append.yml grep 패턴 추가 강화** — PR URL anchor 기반 추가 패턴 (line 274 `**PR**: https://.../pull/${PR_NUMBER}`) 으로 본 false-positive 회피. reviewer note N (후속).
  - **chore: BFF route 5개 중복 추출** — `withTimeout` + `jsonWithDataSource` + `mapErrorToResponse` ~200L 중복을 `lib/api/utils/bffResponse.ts` 로 추출. reviewer note N-2.
  - **chore: `symbols.json` 350개 풀 시드 확장** — 1차 ~100개 시드 → KOSPI 200 + KOSDAQ 150 풀 시드 (DART CORPCODE.xml 기반 검증).
  - 1~2주 운영 후 §6.1 TTL 수치 재조정 (`X-Data-Source` 헤더 분포 기반).
  - PRD `signal-algorithm` 진입 — 본 PR-A 의 시세 + 공시 데이터를 입력으로 시그널 계산.
  - PRD `stock-order-integration` 진입 시 `lib/api/kis/README.md` 의 다중 게이트 체크리스트 적용.
  - Vercel 연동 — 사용자 메모 `project_vercel-deferred.md` 정합, 시리즈 종료 후 별도 chore.

### 2026-05-29 — feat(profile): /profile/[ticker] 종목 상세 + stock/disclosure 훅 (PR-B/3 stock-api-integration) (#39)

- **slug**: `stock-api-integration` (PR-B/3) · **author**: @HY0118 (backfill — handoff-append.yml grep 패턴이 다른 레포 trading-signal-engine PR #39 헤더 `### 2026-05-05 — docs(qa): handoff-session-notes 리포트 backfill (#39)` 와 또 false-positive 매칭. PR-A 와 동일 패턴 두 번째 발생. 후속 chore `handoff-append.yml grep 패턴 강화 (PR URL anchor)` 우선순위 ↑)
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/39
- **요약**: PR-A 정착 BFF 인프라 위에 도메인 훅 5개 + Profile 도메인 종단 전환 (4 컴포넌트 mock → 훅, AC-8 "이게 됐다" 단일 증거 통과). `/profile/[ticker]` 동적 라우트 신설 + 기존 `/profile` (마이페이지) 자연 공존.
- **현재 상태**: review-changes-requested → HANDOFF 누락 해소 후 review-approved 진입 예정. PR-C (Dashboard/Market/Watchlist 어댑터) 미진입.
- **PR 본문 발췌**:
  > 신설 16 파일:
  > - BFF 클라이언트 5건 (`lib/api/{stock,disclosure}/*.ts`)
  > - 도메인 훅 5건 (`hooks/{stock,disclosure}/useQuery*.ts`) — `queryKeys.{stock,disclosure}.*` factory + `queryConfig.*` TTL 사용
  > - Profile 도메인 화면 5건 + 동적 라우트 (`app/(main)/profile/[ticker]/page.tsx` + `components/profile/{StockProfilePage,StockHeader,StockDailyChart,CompanyOverview,DisclosureList}.tsx`)
  > - 카피 단일 진실 원천 (`lib/copy/profile/stockDetail.ts`)
  > - 단위 테스트 6건 (PR-A 21 + PR-B 6 = 27건 PASS)
  >
  > AC-8 종단 검증:
  > - `/profile/005930` 진입 → 4 BFF (`/api/stock/price`, `/api/stock/daily`, `/api/disclosure/company`, `/api/disclosure/list`) 모두 200 + `X-Data-Source: kis/dart` 실데이터 응답.
  > - 삼성전자 현재가 299,500 + 30 candle 차트 + 기업개황 (DART `삼성전자(주)`) + 공시 5건 렌더.
  >
  > `bstp_kor_isnm` 회귀 차단 자연 확인:
  > - KIS 모의 환경 `hts_kor_isnm` 빈 응답 → mappers.ts `extractStockName` 우선순위 #3 (ticker fallback) 적용 → 화면에는 "005930" 표시 + DART `corpName` 으로 정식명 보완. "전기·전자" (업종명) 절대 미노출.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR-C (다음 진입)** — Dashboard / Market / Watchlist 어댑터 + 훅 신설 (화면 mock 유지). 후속 한 도메인씩 화면 전환 PR 들의 base.
  - **chore: handoff-append.yml grep 패턴 추가 강화 (우선순위 ↑)** — PR-A 후속 권고였으나 PR-B 에서 동일 false-positive 두 번째 발생으로 우선순위 상승. PR URL anchor (`**PR**: https://.../pull/${PR_NUMBER}`) 기반 패턴 추가.
  - **chore: recharts 토큰 중앙화** — reviewer note. PR-B 의 StockDailyChart 가 `lib/charts/*` 추출 가능.
  - **chore: `[ticker]` 동적 라우트 가드** — reviewer note. ticker 6자리 정규식 검증 미들웨어 추가 가능.
  - 1~2주 운영 후 §6.1 TTL 수치 재조정.
  - KIS 모의 (vts) 환경 `hts_kor_isnm` 빈 응답 케이스 — 실전 (prod) 환경에서 실응답 확인 후 mappers 우선순위 재검토 가능성.
  - `/profile/[ticker]` 화면 IA 확장 (검색 / 타임프레임 chip / 사이드 통계 / 뉴스) — 후속 PRD.

### 2026-05-29 — feat(api,hooks): dashboard/market/watchlist 어댑터 + 훅 (PR-C/3 stock-api-integration) (#40)

- **slug**: `stock-api-integration` (PR-C/3, **시리즈 종료**) · **author**: @HY0118 (backfill — handoff-append.yml grep 패턴이 본 저장소의 옛 PR #40 헤더 `### 2026-05-05 — docs(handoff) (#40)` 와 자체 false-positive 매칭. PR-A/B 가 다른 레포 충돌이었던 반면 PR-C 는 같은 레포 옛 entry 와 충돌 — **세 번째 발생, 패턴 다양화**. 후속 chore `handoff-append.yml grep 패턴 강화 (PR URL anchor)` 절대 우선순위)
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/40
- **요약**: PRD §3.5 후반부 — Dashboard / Market / Watchlist 3 도메인 어댑터 (`lib/api/<domain>/holdings|indices|list.ts`) + 훅 (`hooks/<domain>/useQuery*.ts`) 신설. 화면 mock 유지 (시각 변경 0). 후속 한 도메인씩 화면 전환 PR 들의 base. **`stock-api-integration` 3 PR 시리즈 종료**.
- **현재 상태**: review-approved → HANDOFF 백필 후 머지 예정. 시리즈 종료.
- **PR 본문 발췌**:
  > 신설 9 파일 (어댑터 3 + 훅 3 + 테스트 3):
  > - `lib/api/{dashboard,market,watchlist}/{holdings,indices,list}.ts` — PR-A 의 `fetchStockPriceClient` 반복 호출 + `Promise.all` 병렬. 빈 배열 입력 시 즉시 빈 배열 반환.
  > - `hooks/{dashboard,market,watchlist}/useQuery*.ts` — `useQuery` + 어댑터 + `queryKeys.*` factory + `queryConfig.*` TTL.
  > - 단위 테스트 7건 (PR-A 21 + PR-B 6 + PR-C 7 = 34 PASS).
  >
  > 미변경 (의도, PRD AC-11 정합):
  > - `app/(main)/{dashboard,market,watchlist}/page.tsx` mock import 그대로.
  > - `components/{dashboard,market,watchlist}/*` 그대로.
  > - Signals 도메인 어댑터 미신설 (PRD 명시 — 후속 PRD `signal-algorithm` 영역).
  >
  > AC 15/15 PASS (QA), `/signals` 404 는 git log 전체 히스토리에 page 파일 0 hit 으로 의도된 미구현 확정 (회귀 아님).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Dashboard 화면 mock → 실데이터** — `useQueryHoldings` import + 보유 종목 ticker 영구화 결정 (localStorage / BE). 한 도메인 한 PR.
  - **Market 화면 mock → 실데이터** — `useQueryIndices` + 해외 지수 확장 결정. KIS 시장지수 매퍼 정밀화.
  - **Watchlist 화면 mock → 실데이터** — `useQueryWatchlist` + localStorage 영구화. 사용자 ticker IA 정립.
  - **PRD `signal-algorithm`** — Signals 도메인 시그널 알고리즘. 본 시리즈의 시세 + 공시 데이터 입력.
  - **chore: handoff-append.yml grep 패턴 강화 (절대 우선순위)** — 세 번 발생, 패턴 다양화 (다른 레포 PR #38/#39 + 자체 레포 옛 PR #40). PR URL anchor (`**PR**: https://.../pull/${PR_NUMBER}$`) 기반 패턴 추가 chore PR.
  - 1~2주 운영 후 §6.1 TTL 수치 재조정 — Vercel 연동 + `X-Data-Source` 헤더 분포 수집 기반.
  - **PRD `stock-order-integration`** — 사용자 의지 + 실전계좌 (72245021) 다중 게이트 (`lib/api/kis/README.md` 체크리스트 적용).
  - **PRD `realtime-quote-websocket`** — 폴링 → KIS WebSocket 30+ 채널 전환.
  - Vercel 연동 — 사용자 메모 `project_vercel-deferred.md` 정합, 본 시리즈 종료 후 별도 chore.

### 2026-05-28 — chore(workflow): handoff-append grep 패턴을 PR URL anchor 로 강화 (#41)

- **slug**: `chore/handoff-grep-pr-url-anchor` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/41
- **요약**: chore(workflow): handoff-append grep 패턴을 PR URL anchor 로 강화
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > `stock-api-integration` 시리즈 3 PR (#38 / #39 / #40) 모두에서 동일한 false-positive 로 인한 자동 entry 누락 사례 3회 발생. workflow 의 PR 중복 검출 grep 패턴을 **PR URL line anchor** 기반으로 강화.
  > 
  > ## 문제
  > 
  > 기존 grep 패턴:
  > 
  > ```bash
  > grep -qE "^### .*\(#${PR_NUMBER}\)\$" docs/HANDOFF.md
  > ```
  > 
  > - entry 헤더 라인의 PR 번호만 매칭.
  > - 다른 레포 (`trading-signal-engine`) backfill entry 들이 같은 번호 (#38/#39/#40) 헤더 형식으로 본 저장소 `docs/HANDOFF.md` 에 포함되어 있어 신규 entry 추가가 **항상 false-positive skip**.
  > - PR-A/B/C 모두 수동 백필로 reviewer 차단 사유 해소 후 머지 — 매 PR 마다 동일한 백필 부담.
  > 
  > 옛 entry 3건 (line 268 / 310 / 341):
  > 
  > ```
  > ### 2026-05-05 — docs: SESSION_NOTES.md 신설 + 직전·당일 세션 backfill (#38)
  > - **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/38
  > 
  > ### 2026-05-05 — docs(qa): handoff-session-notes 리포트 backfill (#39)
  > - **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/39
  > 
  > ### 2026-05-05 — docs(handoff): SESSION_NOTES.md read 의무화 (manager·status·AGENTS) (#40)
  > - **PR**: https://github.com/deeptrading-lab/trading-signal-engine/pull/40
  > ```
  > 
  > → 모두 다른 레포 backfill, 본 레포 PR 과 충돌.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 본 PR 머지 직후 다음 작업 PR 부터 `qa-passed` 라벨 부착 시 HANDOFF 자동 entry 가 백필 부담 없이 추가됨을 자연 검증.
  - 사용자 메모 `reference_handoff-workflow-grep.md` 업데이트 — 새 패턴 (PR URL anchor) 기록. 본 PR 머지 후 별도 작업.
  - 화면 mock → 실데이터 한 도메인씩 PR (Dashboard / Market / Watchlist) 진행 — PRD §10 권고.
  - `symbols.json` 350 풀 시드 확장 chore PR — DART CORPCODE.xml 기반 검증.
  - 후속 PRD `signal-algorithm` / `stock-order-integration` (실전계좌 다중 게이트 의무) / `realtime-quote-websocket` 자연 진입 가능 상태.

### 2026-05-29 — feat(market): 지수 카드 KIS 실데이터 전환 (market-real-data) (#43)

- **slug**: `market-real-data` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/43
- **요약**: feat(market): 지수 카드 KIS 실데이터 전환 (market-real-data)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > `/market` 화면의 **주요 지수 카드**를 하드코딩 mock → KIS `inquire-index-price`(`FHPUP02100000`) **실데이터**로 전환했다. 데이터 계층(KIS 호출·BFF·어댑터·매퍼·테스트)은 직전 api-integration-dev 가 `a4c38af` 로 완료했고, 본 PR 은 **화면/훅 배선 + 상태 처리**를 담당한다.
  > 
  > PRD: [docs/prd/market-real-data.md](docs/prd/market-real-data.md)
  > 
  > ### 변경
  > - **`IndicesCardContainer`(client) 신설** — `useQueryIndices(국내 3종)` 호출 → 로딩 스켈레톤 / 에러(한글 + 재시도) / 빈 / **부분 성공**(3종 중 일부만 와도 렌더) 분기. 커스텀훅 의무화 준수(`useQuery` 직접 import 0).
  > - **표시 변환** — `MarketIndexQuote`(데이터 모델) → `MarketIndex`(표시 모델): `value`→`formatNumber`(천단위 콤마), `changePercent`→`formatPct({ sign: true })`(부호+%), `direction → isUp`. 기존 셀 3요소(지수명·현재가·등락률) 유지 — 신규 필드 0(q6 디자이너 미합류).
  > - **page/MarketPage 배선** — 지수 mock 직접 import 제거. ThemesCard 는 **mock 유지**(q2). 지수 영역만 client 경계.
  > - **`queryConfig.market.indices` staleTime 10s → 30s**(q7=b, 단일 진실 원천 1줄).
  > - 지수 로딩/에러/빈/재시도 한글 카피 추가(`lib/copy/market/labels.ts`).
  > - 표시 모델 mock(`MARKET_INDICES_MOCK`) 제거 — 데이터 모델 `getMockMarketIndices` 만 BFF fallback 으로 유지.
  > - 기존 v8 토큰(`card`/`card-critical`/`signal-up-text`/`skeleton`/`button-secondary`) 재사용, 신규 토큰 도입 0.
  > 
  > ### 변경 파일
  > - `components/market/IndicesCardContainer.tsx`(신규)
  > - `components/market/MarketPage.tsx` · `app/(main)/market/page.tsx`(배선)
  > - `hooks/market/useQueryIndices.ts`(주석 갱신)
  > - `lib/query/queryConfig.ts`(staleTime 30s)
  > - `lib/copy/market/labels.ts`(상태 카피)
  > - `lib/mock/market/indices.ts`(표시 모델 mock 제거)
  > 
  > ## AC 체크
  > 
  > - [x] **AC-1~2** KIS 지수 모듈 + BFF 라우트 + 헤더 — api-integration-dev `a4c38af` 완료(`X-Data-Source`/`X-KIS-Env` 확인).
  > - [x] **AC-3** KIS 직접 호출 없음 — `git grep -n "inquire-index-price" components hooks` → 0(화면/훅 KIS 직접 호출 0).
  > - [x] **AC-4** queryKeys + 커스텀훅 정합 — `useQuery( in components/market` → 0, `useQueryIndices(` in container → 존재, `queryKeys.market.indices` in hook → 존재.
  > - [x] **AC-5** 매퍼 단위 테스트 — `index-price.mappers.test.ts` 7 tests 통과.
  > - [x] **AC-6** mock fallback — 미설정/비prod 시 `getMockMarketIndices` + `X-Data-Source: mock`(route.test.ts).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **해외 지수/환율/코인 트랙(`market-foreign-data` 가칭)** — 본 트랙에서 제거된 4종(S&P 500/NASDAQ/USDKRW/BTC Dominance), 소스 리서치 진행 중.
  - **테마/섹터 실데이터 트랙(`market-themes-data` 가칭)** — ThemesCard mock → 실데이터(q2 후속).
  - 지수 TTL(현 30s) 운영 데이터(`X-Data-Source` 분포) 기반 재조정 chore + 거래량/상승하락 종목수 셀 추가(디자이너 1회 리뷰).

### 2026-05-29 — feat(watchlist): 관심종목 KIS 실데이터 전환 + localStorage 영구화 (watchlist-real-data) (#44)

- **slug**: `watchlist-real-data` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/44
- **요약**: feat(watchlist): 관심종목 KIS 실데이터 전환 + localStorage 영구화 (watchlist-real-data)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > `/watchlist` 화면을 mock(server component)에서 **KIS 실데이터(client container + 훅)**로 전환하고, 관심종목 ticker 를 **localStorage 로 영구화**한다. 데이터 계층(`search-stock-info` 호출 + 합성 BFF + 어댑터 재배선)은 직전 api-integration-dev 가 같은 브랜치에 완료(09a194a)했고, 본 PR 은 저장소 격리 + 영구화 훅 + 화면 배선 + 추가/삭제 UX + 상태처리를 얹는다.
  > 
  > PRD: [`docs/prd/watchlist-real-data.md`](../blob/feature/watchlist-real-data/docs/prd/watchlist-real-data.md)
  > 
  > ## 변경 요약
  > - **저장소 격리** `lib/api/watchlist/store.ts` — `readTickers`/`writeTickers`/`hasSeeded`/`markSeeded`. **유일한 localStorage 접근점**(engine DB 교체 경계). SSR 안전(window 가드) + 깨진 JSON graceful.
  > - **영구화 훅** `hooks/watchlist/useWatchlistTickers.ts` — `{ tickers, addTicker, removeTicker, hasTicker }`(저장소 중립 시그니처). 최초 진입 시 대표주 3종 시드(`WATCHLIST_SEED_TICKERS = 005930/000660/035420`), 전부 삭제 시 재시드 금지(seeded 플래그), 중복/soft cap 30 가드.
  > - **화면 배선** — `page.tsx` server 유지 + `WatchlistContainer`(client) 신설: `useWatchlistTickers` → `useQueryWatchlist` 로 실데이터. `WatchlistPage`/`Table`/`Row` client 전환.
  > - **행별 삭제** `Trash2` 버튼(양 뷰포트), 행 클릭 시 `/profile/[ticker]`.
  > - **거래정지/관리종목 경고 배지** — `badge-critical`/`badge-warn`(신규 토큰 0).
  > - **검색 모달** `WatchlistAddModal.tsx` — `useQueryStockSearch` 재사용, 이미 담긴 종목 비활성("추가됨"), ESC/오버레이 닫힘.
  > - **상태처리** — 로딩 스켈레톤 / 에러(한글+재시도) / 빈 상태 CTA / 부분성공(받은 것만).
  > - **표시 변환** — `formatNumber`(천단위) + `formatPct`(부호). 한국식 색(상승 빨강/하락 파랑) 유지.
  > - 코인·해외 mock 제거 — `lib/mock/watchlist/items.ts`/`lib/types/watchlist/items.ts`(레거시 표시 모델) 삭제(국내주식만, §9 q4).
  > - copy `lib/copy/watchlist/labels.ts` 확장(모달/상태/배지/삭제).
  > 
  > ## AC 체크
  > - [x] AC-1/2/3 KIS 호출·매퍼·BFF (데이터 계층 커밋 09a194a + route.test.ts 7 통과)
  > - [x] AC-4 KIS 직접 호출 없음 — `grep -rn "search-stock-info|fetchStockInfo|inquire-price" components hooks app/(main)` 0(테스트 제외), `lib/api/watchlist` 에 KIS client 0
  > - [x] AC-5 커스텀훅만 소비 — `grep "useQuery(" components/watchlist` 0, `useQueryWatchlist|useWatchlistTickers` 6
  > - [x] AC-6 저장소 추상화 경계 — `grep "localStorage" hooks/watchlist/useWatchlistTickers.ts` **0**(접근은 store.ts 격리 모듈에만). `WATCHLIST_SEED` 존재. store 단위 테스트 5 통과(라운드트립/시드플래그/SSR 가드)
  > - [x] AC-7 추가/삭제 UX — `WatchlistAddModal.tsx` 1건, `useQueryStockSearch`/`removeTicker` 배선
  > - [x] AC-8 mock fallback + 국내주식만 — 빈 tickers→`X-Data-Source: mock` + `[]`. `grep "crypto|BTC|ETH|엔비디아|테슬라" lib/mock/watchlist` 0(레거시 삭제)
  > - [x] AC-9 실데이터(prod, 아래 스모크)
  > - [x] AC-10 한국식 색 — `badge-signal-up`/`badge-signal-down` 유지
  > - [x] AC-11 typecheck/lint/build/test 0 — 아래
  > - [x] AC-12 화면 회귀 0 — SSR 셸 "관심종목"/"+ 종목 추가" 렌더 확인
  > 
  > ## 검증 결과
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **engine API DB 영구화 마이그레이션**(`watchlist-engine-persistence` 가칭) — `store.ts` 의 read/write 만 engine API 호출로 교체, 훅 시그니처·컴포넌트·BFF 무변경 목표(경계는 본 PR 에서 마련).
  - **`intstock_multprice` 일괄 시세 최적화** — 종목당 단건 N회 → 1회 일괄(응답 필드 수집 선행). 동시 호출 부분실패(NAVER 사례) 완화에도 도움.
  - 코인/해외주식 관심종목은 별도 소스 트랙(§4).

### 2026-05-29 — fix(watchlist): 부분실패 종목 누락 방지 (좌조인 렌더 + 동시성 제한/재시도) (#45)

- **slug**: `fix/watchlist-partial-render` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/45
- **요약**: fix(watchlist): 부분실패 종목 누락 방지 (좌조인 렌더 + 동시성 제한/재시도)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 문제 (확진)
  > - 사용자가 관심목록에 3종(005930 삼성전자 / 000660 SK하이닉스 / 035420 NAVER)을 담았는데 **화면엔 2종만** 표시.
  > - 원인 1 (데이터): `/api/watchlist` 가 종목당 시세+메타 2콜을 무제한 fan-out → prod KIS **초당 거래건수 한도** 초과로 일부 시세 콜이 떨어짐.
  > - 원인 2 (화면): `WatchlistContainer` 가 `const quotes = query.data ?? []` 즉 **BFF 성공 결과 기준**으로만 렌더 → drop 된 종목이 화면에서 사라짐.
  > - **라이브 재현**: 시드 3종 BFF 호출 시 응답 `count 2`, `x-watchlist-failed: 035420` (재호출 시 `000660` 등 timing 에 따라 다른 종목이 drop — rate-limit 성격).
  > 
  > ## 수정
  > ### 데이터 계층 (commit fbc994b, 직전 api-integration-dev)
  > - 동시성 제한: `runWithConcurrency` 풀로 동시 실행 종목 `CONCURRENCY`(2) 제한.
  > - transient 재시도: `withRetry` — rate-limit(`EGW00201`/'초당 거래건수') / network 실패만 200ms backoff 후 1회 재시도. 비즈니스 에러는 비재시도.
  > - 실패 ticker 노출: 성공분만 안정 반환 + 시세 실패 종목을 `X-Watchlist-Failed` 헤더로 전달.
  > - 테스트 4종 추가.
  > 
  > ### 프론트엔드 (commit 1333f3b, 본 단계)
  > - **tickers 좌조인 렌더**: `WatchlistTable` 이 행을 `quotes` 가 아니라 사용자가 담은 **`tickers`** 기준으로 그리고 by-ticker 로 매칭 → 담은 종목은 절대 사라지지 않음.
  > - **디그레이드 행**: `quote` 가 없는 ticker 는 `WatchlistRow` 가 ticker 표시 + 한글 안내("시세를 불러오지 못했어요") + **재시도 버튼**(`query.refetch()`) + 삭제 버튼으로 렌더. 시세 미확정이라 `/profile` 라우팅은 차단. 기존 행 구조/토큰 재사용(**신규 토큰 0**).
  > - **상태 보존**: 초기 로딩 스켈레톤(tickers 수), 전체 실패(보유 0)만 ErrorCard, 부분 누락은 행 단위 디그레이드, 빈 상태(0종) CTA 유지.
  > - 누락 판정은 별도 헤더 surface 없이 **tickers − quotes 차집합**(Map by-ticker)으로 처리 — 과설계 회피.
  > 
  > ## 검증
  > - `typecheck` PASS / `lint` PASS / `build` PASS / `test` 73 passed (15 files).
  > - dev 서버(`:3300`) 라운드트립:
  >   - `/watchlist` 페이지 HTTP 200.
  >   - BFF `?tickers=005930,000660,035420` → 응답 2종 + `x-watchlist-failed` 헤더로 1종 drop 라이브 확인(원인 재현). 재호출 시 drop 대상이 바뀜(rate-limit timing).
  >   - 좌조인 로직상 drop 된 종목은 디그레이드 행으로 렌더되어 **3종 모두 표시**됨(행 = tickers 기준). 재시도 버튼은 `query.refetch()` 호출.
  > 
  > ## UI 개선 적용 항목 (docs/reviews/watchlist-ui-review.md 기반, commit 675c5a5)
  > 
  > 리포트의 13개 개선점(높음 3 / 중간 5 / 낮음 5)을 신규 토큰 0 · 주관적 재디자인 0 원칙으로 일괄 반영.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `intstock_multprice`(관심종목 일괄조회) 단일 콜 도입으로 종목당 2콜 fan-out 자체를 제거 — rate-limit 근본 해소, 별도 PRD/slug.
  - **전체 종목 마스터 연동**(UI 점검 #3 중기): 시드 ~100종목 한정을 KIS 종목 마스터/검색 API 또는 350종목 풀 시드로 확장. 디그레이드 행 name fallback·검색 커버리지 모두 개선. 별도 PRD/slug.
  - 운영 모니터링: prod 에서 `X-Watchlist-Failed` 빈도 관찰. 디그레이드 행이 상시 노출되면 동시성/재시도 파라미터 재조정.

### 2026-05-29 — feat(watchlist): intstock_multprice 일괄조회 전환 + 재시도 UX 개선 (watchlist-batch-quotes) (#46)

- **slug**: `watchlist-batch-quotes` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/46
- **요약**: feat(watchlist): intstock_multprice 일괄조회 전환 + 재시도 UX 개선 (watchlist-batch-quotes)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 문제
  > 
  > - `/watchlist` BFF 가 종목당 시세(`inquire-price`) + 메타(`search-stock-info`) **2N콜**(동시성 2 풀링) 을 합성 → 종목 수가 늘면 **초당 호출제한 `EGW00201`("초당 거래건수 초과")** 로 일부 종목 시세 실패(디그레이드 행).
  > - 디그레이드 행의 per-row "다시 시도" 버튼이 실제로는 `query.refetch()`(**전체 재조회**) 라 한 행만 재시도한 줄 알지만 성공한 행까지 다시 그려져 **깜박인다**.
  > 
  > ## 해결
  > 
  > **데이터 계층(직전 단계 `cfa425a`)**
  > - `lib/api/kis/intstock-multprice.ts` 신설 — `fetchIntstockMultprice(tickers)`, TR_ID `FHKST11300006`, 30종목/콜 청크(⌈N/30⌉), `Promise.allSettled` 부분성공, 입력 ticker 좌조인.
  > - `mapIntstockMultprice` — `inter2_*` → `WatchlistQuote`(WS 호환 정규 모델). `inter_kor_isnm`/`bstp_kor_isnm` 종목명 미사용.
  > - BFF route 일괄 1콜 전환 — `fetchStockPrice` 반복·`search-stock-info` 호출 0, 이중 게이트(`isKisConfigured && prod`), mock fallback, `X-Watchlist-Failed`, 5s 타임아웃, soft cap 30.
  > - `queryConfig.watchlist.list` staleTime 10s → **30s**.
  > 
  > **화면/UX(이번 단계 `4a91031`)**
  > - per-row "다시 시도" 버튼·콜백 prop 제거 → **표 상단 헤더 단일 "새로고침" 1개** (`query.refetch()`, `isFetching` 스핀/비활성, 빈/로딩/전체에러 분기 제외 `canRefresh` 가드).
  > - `useQueryWatchlist` 에 `placeholderData: keepPreviousData` — refetch 중 기존 행 유지(깜박임 완화).
  > - 표시 종목명 **store name → 시드 → quote.name** 우선(정상/디그레이드 행 공통). `WatchlistQuote.name` 은 BFF 폴백일 뿐이라 store name 으로 덮음.
  > - 디그레이드 행은 유지(좌조인)하되 안내 + 삭제만. 거래정지/관리종목 배지는 데이터 소스(`search-stock-info`) 부재로 보류(미표시) + 미사용 배지 라벨·렌더 제거(데드코드 0).
  > 
  > ## 검증
  > 
  > - `npm run typecheck` / `lint` / `test`(86 passed) / `build` — **0 에러/전부 통과**.
  > - **dev 라운드트립(`KIS_ENV=prod`, 실키)**:
  >   - `/watchlist` 페이지 SSR **HTTP 200**.
  >   - `GET /api/watchlist?tickers=005930,000660,035420` → **3종 모두 1콜 정상**(`x-data-source: kis`, `X-Watchlist-Failed` 없음 = `EGW00201` 0건), 응답 225ms.
  >   - 디그레이드: `tickers=005930,999999` → 005930 만 반환 + `X-Watchlist-Failed: 999999`(좌조인 디그레이드 행, store/시드 이름 표시).
  >   - 빈 tickers → `x-data-source: mock`.
  > - AC grep:
  >   - AC-7 `git grep -nE "onRetry|WATCHLIST_ROW_RETRY" components/watchlist/WatchlistRow.tsx` → **0건**.
  >   - AC-8 상단 새로고침 버튼 1개(`WatchlistPage` `onRefresh`→`query.refetch()`), per-row 0개.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `watchlist-realtime-ws` — `H0STCNT0` WS push 실시간 시세(초기 스냅샷/REST 폴백으로 본 트랙 `fetchIntstockMultprice`·`WatchlistQuote` 재사용).
  - 거래정지/관리종목 배지 복원(별도 트랙) — 지연로드(보임 종목만 per-row `search-stock-info`) 또는 일괄응답 동등 필드 검증.
  - `intstock_multprice` 모의(vts) 검증 후 이중 게이트 → 단일 게이트 완화 후속 chore.

### 2026-05-30 — feat(header): 글로벌 마켓 티커 5종 실데이터 전환 (header-market-ticker) (#47)

- **slug**: `header-market-ticker` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/47
- **요약**: feat(header): 글로벌 마켓 티커 5종 실데이터 전환 (header-market-ticker)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경
  > 
  > 헤더 데스크탑 글로벌 마켓 티커를 **mock 3건 → 실데이터 5건**으로 전환한다.
  > 
  > - 소스: KIS 국내지수(코스피·코스닥, 재사용) + KIS 해외지수(S&P500=SPX / NASDAQ 종합=COMP, 신설) + CoinGecko BTC 원화(신설). 고정 순서 `[코스피, 코스닥, S&P500, NASDAQ, BTC]`.
  > - prod 라이브 확정값: SPX **7,580.06** / COMP **26,972.62** / BTC 원화 (`X-Data-Source: kis`).
  > - KIS 4콜 **2개씩 청크 + 청크 간 지연** + 소스별 in-memory TTL(국내 30s / 해외 10분 / BTC 3분)으로 초당 유량 제한(**EGW00201 0건**).
  > - 본 PR(frontend 단계): 헤더 화면 배선 + 상태 처리. 데이터 계층(BFF·어댑터·훅·매퍼·테스트)은 직전 커밋 `a0cf9a5` 에 완료.
  > 
  > ### 파일
  > | 파일 | 성격 |
  > |---|---|
  > | `components/layout/HeaderMarketTicker.tsx` | 신설 — client 컨테이너, `useQueryMarketTicker()` 소비 |
  > | `components/layout/Header.tsx` | 수정 — mock import 제거 → `<HeaderMarketTicker />` |
  > | `lib/copy/layout/navCopy.ts` | 수정 — 티커 aria-label 카피 분리 |
  > 
  > 티커 렌더 마크업/토큰은 기존 `Header.tsx` 에서 **그대로 이전**(비주얼 동일): `hidden lg:flex`(데스크탑 전용)·구분선 `w-px h-3 bg-border-line`·등락 한국식 색 `signal-up`(red)/`signal-down`(blue)·`▲/▼ {x.x}%`·`tabular-nums`. 로딩/빈 상태는 헤더 높이를 유지하는 slim placeholder(레이아웃 시프트 0). 전체 실패는 BFF mock degrade 라 `data` 우선 소비(끊김 0), 에러 배지 없음(보조 정보 — PRD §3.7/q6).
  > 
  > ## AC 체크 (본 단계 관련)
  > 
  > - [x] **AC-5** 커스텀훅만 소비 — `git grep "@tanstack/react-query" components/layout/` → **0건**. 컨테이너가 `useQueryMarketTicker` 만 import.
  > - [x] **AC-6** 헤더 mock 직접 import 제거 — `git grep "HEADER_MARKET_TICKERS" components/layout/Header.tsx` → **0건**.
  > - [x] **AC-4** BFF 경유(직접 호출 0) — `git grep -E "fetchIndexPrice|fetchOverseasIndex|fetchBtcKrw|getKisClient|coingecko/client" components/layout/` → **0건**.
  > - [x] **AC-7/AC-8** 부분/전체 실패 graceful degrade — BFF `mock`/`mock-timeout` 으로 data 우선, 영역 숨김·에러 배지 없음. (route 단위 테스트 통과)
  > - [x] **AC-10** `queryConfig.market.ticker.staleTime === 60s`(`60 * SECOND`).
  > - [x] **AC-11** 표시 변환 — 지수 `isUp = direction==="up"`, BTC `isUp = krw_24h_change >= 0`, `value` 천단위 콤마, `▲/▼ {abs(changePct).toFixed(1)}%`.
  > - [x] **AC-12** typecheck / lint / build 0 에러.
  > - [x] **AC-13** 데스크탑 5건 표시 + 모바일 `hidden lg:flex` 비표시(SSR HTML 확인).
  > - [x] **AC-3/AC-9/AC-14** (데이터 계층) — 합성 route 순서/헤더, 동시성 청크, 매퍼 단위 테스트 통과.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `market-foreign-data` 트랙 — 환율 USD/KRW(KIS 시장코드 X) + BTC Dominance(`/global`) 추가, `/market` 화면 확장.
  - CoinGecko Demo 키(`COINGECKO_API_KEY`) env 추가 여부 — 429 빈도 운영 관찰 후 판단(현재 무키 + 3분 TTL 로 한도 내).
  - `X-Data-Source` 분포 운영 데이터 기반 staleTime/소스별 TTL 재조정.

### 2026-05-30 — feat(auth): 앱 비밀번호 게이트 (app-password-gate) (#48)

- **slug**: `app-password-gate` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/48
- **요약**: feat(auth): 앱 비밀번호 게이트 (app-password-gate)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 목적
  > 
  > 배포된 앱(Vercel 프로덕션 도메인 포함)을 **단일 공유 비밀번호**로 보호한다. Vercel "All Deployments" 보호는 Pro($150/월) 필요 + Standard Protection 은 프로덕션 도메인을 공개 그대로 둔다 → **앱 자체 게이트로 Hobby(무료) 도메인을 보호**. 접근 제어 전용(매매/주문 무관).
  > 
  > PRD: `docs/prd/app-password-gate.md` (§9 OPEN QUESTION 5건 전부 RESOLVED).
  > 
  > ## 동작
  > 
  > - **루트 `middleware.ts`(Edge)** — 모든 요청 가로채기. 유효 세션 쿠키(`app_auth`, HMAC 서명) 없으면:
  >   - 페이지 → `/login?next=<원경로>` **307 리다이렉트**(open-redirect 차단 — same-origin 절대경로만).
  >   - `/api/*`(인증 API 제외) → **401 JSON** `{ "error": "unauthorized" }`(리다이렉트 X, axios 친화).
  >   - 예외(항상 통과): `/login`·`/api/auth/*`·`/_next/static`·`/_next/image`·`/icon`·`/favicon`·`/fonts/*`. **matcher + 코드 가드 이중**.
  >   - **무한 루프 가드**: 이미 `/login` 이거나 예외 경로면 절대 다시 리다이렉트 안 함.
  > - **세션 crypto(`lib/auth/session.ts`)** — Edge 호환 **Web Crypto `crypto.subtle` HMAC-SHA256만**(Node `crypto`/`Buffer` 0). base64url 직접 구현. payload `{v, iat, exp=iat+30일}`. 검증 = 서명 재계산 constant-time 비교 + `exp > now`(만료의 단일 진실은 서명된 `exp`, 쿠키 maxAge 만 신뢰 X).
  > - **로그인 route(`/api/auth/login`)** — body `{password}` constant-time 비교(타이밍 공격 방지). 일치 → `app_auth` 쿠키(`httpOnly`·`secure`(prod)·`sameSite=lax`·`Max-Age=2592000`(30일)·`path=/`). 불일치 → **~500ms 고정 지연** 후 401(비밀번호 값/힌트 노출 0). 카운터/잠금 없음(서버리스 분산 신뢰 불가 + 자기 잠금 회귀 회피).
  > - **로그아웃 route(`/api/auth/logout`)** — 쿠키 `Max-Age=0` 삭제.
  > - **`/login` 화면** — `(main)` 그룹 밖 풀스크린 미니멀 폼. 기존 v8 합성 클래스(`card`/`input`/`button-primary` 등)만, 신규 디자인 토큰 0. 제출은 도메인 훅(`hooks/auth/useLogin`) 경유(컴포넌트는 `useMutation` 직접 import 0). 카피는 `lib/copy/auth/`.
  > - **axios 401 매핑(`lib/api/client.ts`)** — `/api/*` 401 수신 시 `/login?next=<현재경로>` 유도(세션 만료 graceful). 브라우저 가드(`typeof window`)·`/api/auth/*` 제외·이미 `/login` 이면 제외(루프 가드).
  > 
  > ## 자기 잠금(lockout) 방지
  > 
  > - 로컬 `APP_PASSWORD` 미설정 → 게이트 비활성(앱 공개)이라 개발 막힘 0(아래 검증 (b)).
  > - 예외 화이트리스트(`/login`·정적·`/api/auth`)를 matcher + 코드 가드 이중 보장 + 무한 루프 가드 + axios 매핑의 `/api/auth`·`/login` 제외로 다중 방어. 카운터/잠금 코드 자체를 두지 않음(AC-19 grep 0).
  > 
  > ## 검증 (자가 QA)
  > 
  > `typecheck` / `lint` / `build` / `test` **전부 0 에러** (test: 26 파일 149개 통과, 신규 auth 테스트 33개 — session 8 / password 6 / login route 6 / middleware 16 / client 401 매핑 3 + 회귀).
  > 
  > dev 서버 라운드트립 (로컬 http, `APP_PASSWORD`+`APP_AUTH_SECRET` 임시 설정):
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Vercel 환경변수 등록** — `APP_PASSWORD`/`APP_AUTH_SECRET` 를 Vercel Project Settings 에 등록해야 프로덕션 게이트가 실제 활성. 등록 전까지 프로덕션 도메인은 공개 상태(경고 로그로 인지). MEMORY `project_vercel-deferred` 연동 후 적용.
  - **(선택) `middleware.ts` → `proxy.ts` 마이그레이션** — Next.js 16 이 `middleware` 파일 컨벤션 deprecation 경고(빌드는 통과). 본 PRD/AC 는 `middleware.ts` 를 명시(AC-1)하므로 현 PR 은 유지. 별도 chore 후속에서 `proxy` 리네임 검토.
  - **(후속 PRD) 강한 브루트포스 방어** — 외부 저장소(Upstash 등) 기반 분산 rate-limit·CAPTCHA(본 PR 은 ~500ms 고정 지연만, §4 비범위). 다중 사용자/계정은 Supabase 인증 트랙.

### 2026-05-30 — feat(profile): 계좌 위젯 마이페이지 '내 자산' 이전 + /dashboard 리다이렉트 (home-market-redesign PR1) (#49)

- **slug**: `home-market-redesign` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/49
- **요약**: feat(profile): 계좌 위젯 마이페이지 '내 자산' 이전 + /dashboard 리다이렉트 (home-market-redesign PR1)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > home-market-redesign **PR1 (2-PR 중 1/2, PRD §8.2)** — 계좌 위젯을 `/dashboard` 에서 `/profile` "내 자산" 섹션으로 이전한다. 홈 시장종합·nav 재편·공포탐욕·공시는 **PR2 영역으로 본 PR 미포함**.
  > 
  > - `/profile` "내 자산" 섹션 신설: 총자산 히어로(`AssetHero`) + 자산비중 **도넛**(`AssetDonut`, 막대→도넛 재시각화, PRD §3.1) + **보유종목 전체 테이블**(`HoldingsTable`, 종목명·평가액·수익률·비중 4열 정렬 가능 — Top3 요약 아님, AC-2).
  > - 배치 순서(DESIGN.md): ProfileCard(무변경) → "내 자산" → ConnectedExchangesCard/SettingsMenuCard(무변경).
  > - `/dashboard` → `/profile` 영구 리다이렉트(Next `redirect`, §9 q4=b / AC-4). 계좌 컴포넌트(PortfolioHero/HoldingsTop3/DashboardPage) 원위치 제거.
  > - mock·타입·어댑터 `dashboard` → `profile` 도메인 이전. `fearGreed`/`marketSnapshot` mock·`MarketSnapshotCard` 는 **PR2(홈 시장심리) 재활용 위해 보존**.
  > - 거래성 항목(예수금/주문가능/실현손익/입출금) 미노출(조회·분석 전용 스코프, AC-9).
  > 
  > ## 디자인 토큰 주입 방식 (선택 사유)
  > 
  > `package.json` 의 `design:sync` 는 source 가 `docs/design/finsight-redesign.md` 로 고정돼 v9 신규 토큰을 자동 export 하지 못한다. **회귀 없는 (a) 방식** 선택 — `tailwind.theme.json` 에 **PR1 에 필요한 토큰만 직접 병합**(finsight 기존 토큰 hex·사이즈 한 글자도 안 건드림):
  > - spacing: `donut-size`(168px) / `donut-thickness`(22px) / `table-row-h`(48px) / `table-cell-px`(12px)
  > - typography: `table-cell-numeric`(14px/700/tnum) — `tailwind.config.ts` TYPOGRAPHY_EXTRAS 에 lineHeight·tnum 등록
  > - 자산 합성 토큰(`asset-hero`/`holdings-table-*`/도넛)은 **기존 색만 cascade** 하므로 `app/components.css` `@layer components` 흡수(색 신규 0).
  > - 공포·탐욕(`fng-*`)·공시·검색·nav 준비중 토큰은 PR2 영역이라 **본 PR 미주입**.
  > - (b) design:sync 스크립트 보강 대신 (a) 를 택한 이유: 스크립트가 2개 파일 병합 로직을 갖게 되면 전역 회귀 표면이 커지고, PR1 범위(자산 한정) 대비 과함. 신규 토큰이 소수라 직접 병합이 안전.
  > 
  > ## 자가검증 (수동 QA)
  > 
  > 모두 저장소 루트에서 실행. dev 서버 `localhost:3148` 라운드트립.
  > 
  > ### 빌드/품질 게이트 (AC-8)
  > - `npm run typecheck` → exit 0 (clean `.next` 후 에러 0)
  > - `npm run lint` → exit 0
  > - `npm run build` → exit 0 (Turbopack, ✓ Compiled). 라우트: `/profile` = ○(static), `/dashboard` = ○(redirect)
  > - `npm run test` → 21 files / **110 passed** (`profile/holdings.test.ts` 2건 포함)
  > 
  > ### AC-2 계좌 위젯 이전 + 전체 테이블
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR2 — 홈 시장종합 + nav/사이드바 재편**: 홈(`/`) 교체(지수·공포탐욕 게이지·공시·검색), `/market`→`/` 흡수+리다이렉트, AI분석 사이드바 하단 "준비 중", nav 6→4. DESIGN.md 의 `fng-*`/공시/검색/nav-준비중 토큰을 그때 주입(본 PR 은 자산 토큰만 주입). 보존해 둔 `MarketSnapshotCard`·`fearGreed`/`marketSnapshot` mock 재활용.
  - `lib/copy/dashboard/tooltips.ts` 의 계좌 툴팁(TOOLTIP_PORTFOLIO_TOTAL/PROFIT)은 PR1 이전부터 orphan — PR2 에서 시장심리 위젯 정리 시 함께 cleanup 검토(TOOLTIP_FEAR_GREED 는 PR2 게이지 재활용 가능).
  - 실계좌 연동 시 `hooks/profile/useQueryHoldings`(live multi-price 어댑터, 현재 mock 직접 주입으로 미소비)로 mock→실데이터 전환(PRD §8.4).

### 2026-05-30 — perf(market): 홈 국내지수 중복 호출 제거 + indices 라우트 청크/캐시 하드닝 (#51)

- **slug**: `market-indices-consolidation` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/51
- **요약**: perf(market): 홈 국내지수 중복 호출 제거 + indices 라우트 청크/캐시 하드닝
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 문제
  > 
  > 시장 종합 홈(`/`) 랜딩이 국내 지수를 세 경로로 따로 호출한다. 콜드 진입 시 KIS 초당 호출 제한(EGW00201)에 근접하고, 같은 데이터(코스피)를 중복으로 긁는다.
  > 
  > - **클라 dedup 부재** — `IndicesCardContainer`는 `useQueryIndices(['0001','1001','2001'])`, `FearGreedContainer`는 `useQueryIndices(['0001'])`. queryKey 정규화(`sort+join`)가 달라(`"0001,1001,2001"` vs `"0001"`) React Query dedup이 안 일어나 코스피를 **카드용 1콜 + 공포탐욕용 1콜** 두 번 받았다.
  > - **indices 라우트 무보호** — `/api/market/indices`가 `Promise.allSettled(codes.map(...))`로 동시 난사. ticker 라우트가 정착시킨 청크+서버 TTL 캐시 패턴 미적용.
  > - 콜드 진입 시 코스피 ×3(헤더+카드+공포탐욕). prod 단일 실전계좌 토큰으로 EGW00201 1회 발생 시 홈 전체가 mock degrade로 떨어진다(콜드스타트 SPX drop 사례).
  > 
  > ## 해결
  > 
  > 1. **공포·탐욕 ↔ 지수카드 쿼리 공유** — `FearGreedContainer`가 `useQueryIndices(DEFAULT_INDEX_CODES)`(`['0001','1001','2001']`)를 구독 → 지수카드와 동일 queryKey(`["market","indices","0001,1001,2001"]`)로 수렴 → 홈 마운트 시 React Query가 단일 in-flight로 dedup. 코스피 단독 1콜 제거. KOSPI는 `data?.find(q => q.code === '0001')`로 명시 선택(공유 쿼리에서 순서 비의존). breadth 공식·label·snapshot fallback은 무회귀.
  > 2. **indices 라우트 하드닝** (ticker 패턴 이식) — 2개씩 청크 + 청크 간 120ms 지연(EGW00201 회피), 모듈 레벨 in-memory TTL 캐시(국내 30s, `queryConfig.market.indices.staleTime`/ticker 국내분 정합) + `resetIndicesCacheForTest`, `X-Cache: hit/miss` 디버깅 헤더. 이중 게이트·부분 성공·5s 타임아웃·`X-Data-Source`/`X-KIS-Env`·502 `__ALL_FAILED__`·mock-timeout 기존 동작 보존, codes 순서 응답 보장.
  > 
  > ## 검증
  > 
  > - `typecheck` / `lint` / `build` 0에러, `test` 153 passed (26 files). indices route 테스트 8건(기존 4 + 청크·서버캐시·캐시리셋·순서보존 4 신규).
  > - **dedup**: 두 컨테이너 queryKey 동일(`["market","indices","0001,1001,2001"]`) → 홈에서 `/api/market/indices` 1건으로 합쳐짐(코드 리뷰 + queryKey 정규화 확인). 기존 공포탐욕 단독 `["market","indices","0001"]`는 별도 키로 2콜이었음.
  > - **라우트 캐시(live, KIS_ENV=prod)**: 1차 호출 `X-Cache: miss`(`X-Data-Source: kis`), 30s TTL 내 동일 codes 재요청 `X-Cache: hit` — KIS 재호출 0건 확인.
  > - breadth 무회귀: KOSPI(0001) 선택 → advances/declines 동일 산출, 0001 누락 시 기본값(value=50/NEUTRAL/up·down=0) fallback.
  > 
  > ## 후속
  > 
  > - 헤더 티커(`/api/market/ticker`) ↔ indices 라우트 국내지수 통합 — B 트랙(별도 PRD). 응답 shape/용도가 달라 통합 비용 큼.
  > - 소스 레벨 `fetchIndexPrice` 캐시(+single-flight) — KIS 토큰 store(B) 트랙과 함께. serverless 인스턴스 분산 한계가 토큰 store와 동일.
  > 
  > ## 다음 작업
  > 
  > - QA: 홈 `/` 콜드 로드 시 Network 탭에서 `/api/market/indices` 1건 확인, 지수카드 3종·공포탐욕 게이지(코스피 breadth) 정상 출력, 부분 실패/타임아웃 시 화면 무중단.
  > - Reviewer: BFF 패턴(브라우저 직접 호출 0), 서버캐시 staleness 30s 허용 범위, queryKey 단일 위치 정합.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 헤더 티커(`/api/market/ticker`) ↔ indices 라우트 국내지수 통합 — B 트랙(별도 PRD). 응답 shape/용도가 달라 통합 비용 큼.
  - 소스 레벨 `fetchIndexPrice` 캐시(+single-flight) — KIS 토큰 store(B) 트랙과 함께. serverless 인스턴스 분산 한계가 토큰 store와 동일.
  - QA: 홈 `/` 콜드 로드 시 Network 탭에서 `/api/market/indices` 1건 확인, 지수카드 3종·공포탐욕 게이지(코스피 breadth) 정상 출력, 부분 실패/타임아웃 시 화면 무중단.
  - Reviewer: BFF 패턴(브라우저 직접 호출 0), 서버캐시 staleness 30s 허용 범위, queryKey 단일 위치 정합.

### 2026-05-30 — feat(kis): 토큰 인스턴스 간 공유 store(Upstash) + 분산 single-flight (#52)

- **slug**: `kis-token-store` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/52
- **요약**: feat(kis): 토큰 인스턴스 간 공유 store(Upstash) + 분산 single-flight
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 문제
  > 
  > `lib/api/kis/token.ts` 의 access token 캐시는 **인스턴스 메모리 only** 다. Vercel serverless 는 트래픽에 따라 인스턴스가 여러 개 뜨고(콜드 스타트마다 새 메모리), 인스턴스 A·B·C 가 동시에 cache miss 면 각자 `/oauth2/tokenP` 를 호출 → 합산 발급 횟수가 인스턴스 수만큼 늘어난다. KIS 는 동일 appkey 에 토큰 발급 분당 제한(EGW00133 류)이 있어, 다중 사용자/콜드 스타트 다발 시 발급이 막히면 KIS 호출 전체가 mock 으로 떨어진다(콜드스타트 SPX drop 사례). 부수로, 헤더 티커와 indices 라우트가 같은 코스피/코스닥을 라우트별·인스턴스별로 중복 조회한다.
  > 
  > ## 해결
  > 
  > PRD `docs/prd/kis-token-store.md` 그대로.
  > 
  > - **토큰 2단 캐시 + 분산 single-flight (핵심)**
  >   - L1 = 현행 인스턴스 메모리(cache + inflight Promise dedupe) **유지** → memory 모드 무회귀.
  >   - L2 = 공유 store(`getKisStore()`). 키 `kis:token:{env}:{appkeyhash}`(SHA-256 hex 앞 16자, 평문 금지). TTL = 만료 − grace(60s).
  >   - 분산 락 `SET NX PX 10s`(키 `kis:lock:token:{env}:{hash}`) → 잡은 1인스턴스만 발급, 나머지는 50ms 간격 × 최대 ~2s 폴링으로 store 수렴. 락 미획득 + 폴링 만료 시 **직접 발급 fallback**(가용성 우선).
  > - **store 추상화** `lib/api/kis/store.ts` — `KisStore`(get/set/del/acquireLock/releaseLock). `KIS_TOKEN_STORE` 토글: `memory`(기본/로컬/미설정/store에러) | `kv`(Upstash, `SET NX PX` + Lua compare-and-del). `@upstash/redis` 직접 import 는 본 모듈에만(서버 전용 경계). 클라이언트/store 주입 가능(테스트).
  > - **fail-soft (최상위)** — store 미설정/타임아웃(600ms)/에러는 throw 가 아니라 null/false 폴백 신호로 흡수 → 현행 인메모리 경로로 graceful degrade. store 는 최적화이지 SPOF 아님.
  > - **지수 store(부수, 포함)** — `fetchIndexPriceShared`: 국내(`0001`/`1001`)만 L2 공유 store(TTL 30s, 락 없음) 경유 → 헤더 티커·indices 라우트 크로스-라우트/크로스-인스턴스 dedup. L1 라우트 인메모리 + L2 store **병행**(라우트 캐시 제거 0). 해외/BTC 는 현행 라우트 TTL 유지.
  > 
  > ## 지수 store 포함 여부
  > 
  > **본 PR 에 포함**(§3.6 — 같은 store 인프라 위, PR 라인 과대 아님). 국내 0001/1001 우선, L1+L2 병행(q7 ①②③).
  > 
  > ## ⚠️ 프로비저닝 필요 (사용자 작업)
  > 
  > 머지 후 **Vercel Marketplace 에서 Upstash for Redis(무료 티어·Regional Tokyo) 연결 + env 주입**(`KV_REST_API_*` 또는 `UPSTASH_REDIS_REST_*`, 코드가 둘 다 흡수) + Production env 에 `KIS_TOKEN_STORE=kv`. **미설정 상태로 머지돼도 `memory` 폴백으로 정상**(무해). 실제 Upstash 라이브 검증은 프로비저닝 후라 불가 → **fake redis 주입 단위테스트로 커버**(아래).
  > 
  > ## 검증
  > 
  > - `typecheck` / `lint` / `build` / `test`(178 통과, 28 파일) 0에러.
  > - **memory 무회귀**: 기존 `token.test.ts` 7 케이스 green 유지(store 미설정 시 현행과 동일 — beforeEach 에서 fresh MemoryKisStore 주입으로 격리).
  > - **kv 모드 단위테스트(fake 주입)**: store hit, 락 single-flight(발급 1회), 폴링 수렴, 직접발급 fallback, store 에러 fail-soft, TTL(만료−grace) — `token.test.ts` 5건 + `store.test.ts` 14건.
  > - **지수 store**: `index-store.test.ts` 6건(store hit/miss dedup, 비국내 미경유, fail-soft) + 라우트 테스트 mock 정합.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **프로비저닝(사용자)**: Vercel Marketplace Upstash for Redis(무료·Regional Tokyo) 연결 + env 주입(`KV_REST_API_*` 또는 `UPSTASH_REDIS_REST_*`) + Production `KIS_TOKEN_STORE=kv` 설정. 연결 후 실제 주입 변수명 확인.
  - **운영 관찰 후 튜닝**: 락 TTL 10s / 폴링 50ms×~2s 는 KIS 발급 제한 수치 확인 전 보수값. EGW00133/EGW00201 관찰 시 조정.
  - **지수 store 확대(후속)**: 현재 국내 0001/1001 한정. 해외/BTC 확대 + EGW00201 관찰 시 지수 캐시에도 락 추가(q6).
  - **무료 티어 초과 관찰(후속)**: 429/한도 경고 시 유료 검토.

### 2026-05-31 — feat(stock): 종목 분석 페이지 + 다중 기술지표 차트 (캔들/거래량/MACD/RSI) (#53)

- **slug**: `stock-chart-analysis` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/53
- **요약**: feat(stock): 종목 분석 페이지 + 다중 기술지표 차트 (캔들/거래량/MACD/RSI)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## Summary
  > 
  > - `/stock/[ticker]` 라우트 신설 — 기존 `/profile/[ticker]` 대체, 사이드바·바텀바·관심종목 진입점 통일
  > - `StockDailyChart` 전면 재작성: 단순 AreaChart → 라인/캔들 전환 + 거래량·MACD·RSI 서브플롯 4단 구성
  > - `StockPageLayout` 신설: 데스크탑 2-col ↔ 차트 풀너비 확대 전환 (fade 180ms)
  > - `app/api/stock/chart` BFF: `inquire-daily-itemchartprice` (최대 100봉, D/W/M period)
  > - `calcMACD` / `calcRSI` 기술지표 유틸 신설
  > - `StockSearchContainer` 자동완성 + 최근 검색 종목 (localStorage)
  > - `symbols.json` 전종목 갱신 + `update-symbols.py` 스크립트
  > - 해외 지수(S&P500/NASDAQ) indices BFF 추가
  > 
  > ## Bug fixes (code-review 검출)
  > 
  > | 파일 | 수정 |
  > |---|---|
  > | `StockDailyChart` | `isUp` 비교를 `close >= open`으로 통일 — day-over-day 비교로 캔들 색 불일치 |
  > | `StockDailyChart` | MACD 서브플롯 노출 게이트를 `macd !== null`로 변경 — 26-34봉 구간 데이터 숨김 해소 |
  > | `StockDailyChart` | `CandleBar` `high < low` (strict) — 도지 캔들 렌더링 |
  > | `StockDailyChart` | 거래량·MACD Bar에 `isAnimationActive={false}` 추가 — 캔들과 애니메이션 일치 |
  > | `StockDailyChart` | `ResponsiveContainer height` 수치 고정 — Recharts v3 `width(-1)` 경고 제거 |
  > | `StockPageLayout` | `timerRef`로 이전 setTimeout 취소 — 빠른 연속 클릭 race condition 수정 |
  > 
  > ## Test plan
  > 
  > - [x] `/stock/005930` 접속 → 가격 차트·거래량·MACD·RSI 정상 렌더, 콘솔 경고 없음 (Playwright 확인)
  > - [x] 라인 ↔ 캔들 전환, 일봉/주봉/월봉 전환, 기간 범위 전환
  > - [x] 차트 확대 버튼 → 풀너비 확대, 축소 버튼 → 2-col 복귀
  > - [x] 빠른 연속 클릭 race condition 없음
  > - [ ] 종목 검색창 자동완성, 최근 검색 종목 표시
  > - [ ] 관심종목 페이지 종목 클릭 → `/stock/[ticker]` 이동
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - W1: `StockSearchContainer` input `!` 오버라이드 → `.input-search` variant 분리
  - W2: `StockDailyChart` 차트 색상 → `tailwind.theme.json` chart.* 토큰 등록
  - W3: CandleBar wickRange Y 좌표 — 다양한 종목·기간 시각 검증
  - W4: `calcMACD` signal null 구간 0 패딩 정확도 개선
  - 홈 공시 피드 기업별 그룹핑 (`DisclosureFeedContainer`) — 별도 PR

### 2026-05-31 — feat(meta): 소셜 공유 OG 메타데이터 + 동적 og:image + 크롤러 게이트 통과 (#54)

- **slug**: `social-share-metadata` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/54
- **요약**: feat(meta): 소셜 공유 OG 메타데이터 + 동적 og:image + 크롤러 게이트 통과
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇 / 왜
  > 카톡·SNS 링크 공유 시 풍부한 OG 프리뷰(제목·설명·대표 이미지·사이트명)가 뜨도록 OG/Twitter 메타데이터 + 동적 og:image(1200×630) + 크롤러 게이트 통과를 추가.
  > 
  > PRD: `docs/prd/social-share-metadata.md` (§9 OPEN QUESTION 5건 전부 RESOLVED — q1=옵션 B, q2~q5=PM 권고 기본값)
  > 
  > ## 변경 (단일 PR, §8.2 커밋 분할)
  > | 파일 | 내용 |
  > |---|---|
  > | `app/layout.tsx` | `metadataBase`(하드코딩 prod + `VERCEL_PROJECT_PRODUCTION_URL` 폴백, q3=A) · `openGraph`(title/description/url/siteName/locale ko_KR/type website) · `twitter`(card summary_large_image). `description` 한 곳에서만 정의(q5 인라인 유지). OG/twitter images 는 파일 컨벤션이 자동 주입(명시 불필요). |
  > | `app/opengraph-image.tsx` (신규) | `next/og` ImageResponse 1200×630 PNG — 파란 `#1d4ed8` 배경 + 흰 lucide Activity + "FinSight" 라틴 워드마크(q4=라틴만, 폰트 주입 없음). hex 직타는 `app/icon.tsx` 선례 예외 주석. twitter-image 미생성(q2). |
  > | `middleware.ts` | OG 크롤러 UA 화이트리스트(`kakaotalk-scrap`/`facebookexternalhit`/`Facebot`/`Twitterbot`/`Slackbot`/`Discordbot`/`TelegramBot`/`LinkedInBot`/`WhatsApp`/`Googlebot`/`bingbot`, 소문자 부분일치). 미인증 **페이지** 분기에서 크롤러 UA 면 `/login` 대신 통과. **`/api/*` 는 그 분기보다 앞에서 항상 401** — 데이터 보호 불변(q1=옵션 B). `isPublicPath`·`matcher`·루프/open-redirect 가드 무변경, UA 분기만 추가. |
  > 
  > ## 자가검증 (AC)
  > 
  > ### 메타데이터 (G1·G3)
  > - **AC-1** `git grep -nE "openGraph|metadataBase|twitter" app/layout.tsx` → metadataBase + openGraph(title/description/url/siteName/locale/type) + twitter(card summary_large_image) 존재.
  > - **AC-2** 게이트-off `curl -s localhost/ | grep og:|twitter:` →
  >   `og:title` `og:description` `og:image` `og:url` `og:type`(website) `og:site_name`(FinSight) `og:locale`(ko_KR) + `twitter:card`(summary_large_image) `twitter:title` `twitter:description` `twitter:image` 모두 출력. `og:image`/`twitter:image` 는 1200×630 image/png 로 Next 자동 주입.
  > - **AC-3** `og:url` = `https://trading-signal-frontend.vercel.app`(절대). `npm run build` 로그 `metadataBase` 미설정 경고 0건(grep 확인).
  > 
  > ### 동적 og:image (G2)
  > - **AC-4** `app/opengraph-image.tsx` `size={1200,630}`·`contentType="image/png"`. 게이트-off `curl -sI localhost/opengraph-image | grep content-type` → `image/png`. 렌더 파일 `file` → `PNG image data, 1200 x 630`. 시각 확인: 파란 배경 + Activity 아이콘 + FinSight 워드마크 (스크린샷 첨부 예정).
  > - **AC-4b** `git grep -n "1d4ed8" app/icon.tsx app/opengraph-image.tsx` → 두 파일 동일 `#1d4ed8` + 동일 취지 hex 예외 주석.
  > 
  > ### 게이트 정합 (G4, q1=옵션 B) — gate-on(`APP_PASSWORD` 설정) 실측
  > | 요청 | 결과 |
  > |---|---|
  > | 일반 UA `GET /` (쿠키 없음) | `307 → /login?next=%2F` (게이트 intact) |
  > | 크롤러 UA `kakaotalk-scrap` `GET /` | **200** (리다이렉트 아님) |
  > | 크롤러 UA `facebookexternalhit` `GET /opengraph-image` | **200 image/png** |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 운영자 작업: Kakao Developers 캐시 삭제(스크랩 갱신) 1회 + 카톡 대화창 실측(AC-10/G5). 페이스북/슬랙 등은 각 플랫폼 디버거로 갱신.
  - 후속 PRD 후보: 페이지별 동적 OG(종목 분석마다 종목명·가격 박힌 og:image — route-segment `opengraph-image`), 한글 태그라인 추가 시 Pretendard subset 폰트 주입(q4 후속), `robots.txt`/`sitemap.xml`·PWA manifest(별도 트랙).
  - 사전 실패 테스트 5건(market ticker/indices NASDAQ·SPX 순서)은 본 PR 무관이나 별도 정리 필요.

### 2026-05-31 — feat(pwa): 홈 화면 설치(PWA) + 브랜드 로고 3색 그라데이션 리프레시 (#57)

- **slug**: `pwa-home-screen` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/57
- **요약**: feat(pwa): 홈 화면 설치(PWA) + 브랜드 로고 3색 그라데이션 리프레시
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 핸드폰 홈 화면에 "추가"하면 회색 자동 아이콘("F" 글자)으로 떠서 PWA 미설정 문제 발견. 함께 브랜드 로고를 신규 디자인(흰 배지 + 3색 맥박 그라데이션)으로 전 표면 통일.
  > 
  > ## 변경
  > ### 1. PWA — 홈 화면 아이콘 + 전체화면 설치
  > - `app/apple-icon.tsx`(iOS 180) · `app/icon-pwa`(Android 192·512) · `app/manifest.ts`(standalone) · `public/sw.js`(오프라인 캐싱 없는 no-op SW) + `ServiceWorkerRegister`
  > - `app/layout.tsx`: `manifest` + `appleWebApp` + `viewport.themeColor`
  > - `middleware.ts`: `/apple-icon`·`/sw.js` 게이트 공개 예외 추가(+matcher) — 미인증 시 아이콘 깨짐 방지
  > 
  > ### 2. 브랜드 로고 리프레시 (5곳 통일)
  > - 3색 맥박 그라데이션: 상승=빨강 `#ef4444` / 가운데=슬레이트 `#94a3b8` / 하락=파랑 `#3b82f6`
  > - 색·글리프 단일 소스 `lib/brand-mark.tsx` (`pulseGradientDefs` 는 컴포넌트 아닌 함수 호출 — Satori `<defs>` 누락 회피)
  > - 파비콘 / 홈아이콘 / OG / 사이드바 / 헤더 전부 흰 배지 기반
  > - 사이드바·헤더: 배지 36px 원형(`h-9`/`rounded-pill`) · 아이콘 24px(`h-6`) · 텍스트 22px(`text-h1`) · gap 10px
  > 
  > ### 3. OG 이미지
  > - 파란 카드 → 라이트(슬레이트 그라데이션 배경) + 흰 배지 + 다크 워드마크. 흰 채팅 피드에서도 카드 경계 유지.
  > 
  > ## 검증
  > - typecheck · lint · build 통과 (기존 경고 1건 `StockDailyChart.tsx` 무관)
  > - 게이트 운영조건 런타임: 페이지→307 `/login`, 아이콘·매니페스트·`/sw.js`·OG→200, `/api`→401
  > - 5개 마크 실제 렌더 + 컴파일 CSS 치수(배지36·아이콘24·텍스트22·gap10·그라데이션 텍스트 색) 확인
  > 
  > ## 영향 / 주의
  > - 조회·분석 전용 스코프 유지 — 데이터/주문 API 무관
  > - iOS: 기존 홈 바로가기 삭제 후 재추가 필요(아이콘 캐시 갱신 안 됨)
  > - 다크모드 미적용(앱 light 고정)
  > 
  > ## 다음 작업
  > - (QA) `docs/qa/pwa-home-screen.md` 리포트 — qa 에이전트 진행
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - ✅ QA 완료 — `docs/qa/pwa-home-screen.md` (qa 에이전트, 실패 0) · ✅ 코드 리뷰 승인
  - 실기기 수동 검증: iOS Safari "홈 화면에 추가" / Android Chrome "앱 설치"
  - (후속) 모바일 헤더 외 다크모드 대응은 별도 PRD

### 2026-05-31 — fix(pwa): 상단 navbar 글래스 safe-area 확장 — 상태바 경계선 제거 (#60)

- **slug**: `pwa-safe-area-seam` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/60
- **요약**: fix(pwa): 상단 navbar 글래스 safe-area 확장 — 상태바 경계선 제거
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 핸드폰에 설치형 PWA(홈 화면 추가)로 띄우면 상단 navbar **위쪽에 가느다란 가로 경계선**이 보였다. 원인은 테두리가 아니라 **색 경계(seam)** — 순백 상태바(`theme_color #ffffff`)와 반투명 글래스 헤더(`bg-surface/80 backdrop-blur-md`, 뒤의 `surface-muted` 회색이 비쳐 살짝 off-white)가 맞닿아 생기는 선이었다. 데스크탑·일반 브라우저 탭에는 상태바가 없어 안 보이고 설치형 PWA에서만 드러난다.
  > 
  > ## 변경
  > 
  > navbar 글래스 **색/톤은 그대로 두고**, 헤더 글래스를 상태바(safe-area) 영역까지 확장해 상태바가 같은 글래스 면 위에 떠 있게 만들어 맞닿는 경계 자체를 제거했다.
  > 
  > | 파일 | 변경 |
  > |---|---|
  > | `app/layout.tsx` | `viewport.viewportFit: "cover"` 추가 → `env(safe-area-inset-*)` 활성화 |
  > | `app/components.css` `.header-glass` | `h-navbar-h` → `min-h-navbar-h` + `padding-top: env(safe-area-inset-top)` |
  > | `app/components.css` `.bottom-nav` | `padding-bottom: env(safe-area-inset-bottom)` (cover 하단 짝 — 홈 인디케이터 겹침 방지) |
  > | `app/(main)/layout.tsx` | `main` 하단 스페이서에 `+ env(safe-area-inset-bottom)` |
  > 
  > - `viewport-fit=cover`는 상·하 동시에 적용되므로 BottomNav가 홈 인디케이터 밑으로 들어간다 → 하단 safe-area 패딩이 세트로 필요.
  > - 데스크탑·일반 브라우저 탭은 인셋이 0이라 **무회귀**.
  > 
  > ## 검증
  > 
  > - `npm run build` ✓ Compiled successfully
  > - 컴파일된 CSS에 `safe-area-inset-top` / `safe-area-inset-bottom` 포함 확인
  > - ⚠️ 설치형 PWA에서만 드러나는 변경 → **배포 후 실제 폰 검증 필요**:
  >   - 상단 경계선 사라짐(핵심)
  >   - 헤더 로고·프로필 아이콘이 상태바에 안 가리고 60px 행에 정렬
  >   - 하단 BottomNav가 홈 인디케이터에 안 가림
  > 
  > ## 다음 작업
  > 
  > - 배포 후 iOS/Android 설치형 PWA에서 상단 경계선 제거 + 상·하 safe-area 정렬 실측 확인.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 iOS/Android 설치형 PWA에서 상단 경계선 제거 + 상·하 safe-area 정렬 실측 확인.
  - (관찰 시) 가로 모드(landscape)에서 좌우 노치 인셋 영향 점검 — 현재 좌우 인셋 패딩은 미적용.

### 2026-05-31 — fix(pwa): navbar 불투명 흰색 전환 — iOS·Android 상태바 경계선 제거 (#61)

- **slug**: `pwa-navbar-opaque-seam` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/61
- **요약**: fix(pwa): navbar 불투명 흰색 전환 — iOS·Android 상태바 경계선 제거
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 (follow-up of #60)
  > 
  > #60에서 상단 navbar 상태바 경계선(seam)을 `viewport-fit=cover` + `env(safe-area-inset-top)` 글래스 확장으로 잡으려 했으나, **이는 iOS 중심 메커니즘**이라 **Android(갤럭시 S25/One UI 7)에선 무효**였다. Android는 상태바를 별도 시스템 띠로 `theme_color`(#ffffff)로 칠하고 `safe-area-inset-top`이 0이라 글래스 확장이 적용되지 않는다 → 회색 경계선 잔존.
  > 
  > ## 변경 — iOS·Android 공통 해법
  > 
  > navbar를 **반투명 글래스 → 불투명 흰색**으로 전환해 상태바 흰색(`theme_color #ffffff`)과 **100% 동일화**. 반투명(`/80`)으로 인한 미세 off-white + `backdrop-filter` 합성 경계까지 함께 제거된다.
  > 
  > | 파일 | 변경 |
  > |---|---|
  > | `app/components.css` `.header-glass` | `bg-surface/80 backdrop-blur-md` → `bg-surface` (#ffffff 불투명) |
  > 
  > 유지 항목 (#60에서 도입, 회귀 없음):
  > - `padding-top: env(safe-area-inset-top)` + `min-h-navbar-h` — iOS 노치/상태바 영역을 navbar 흰색으로 채움. Android·데스크탑은 인셋 0 → 무회귀.
  > - `viewport-fit=cover`(app/layout.tsx), BottomNav `env(safe-area-inset-bottom)` — 그대로.
  > - **BottomNav 글래스(`bg-surface/80 backdrop-blur`)는 유지** — 콘텐츠 위 스크롤 블러 효과(상태바와 무관).
  > 
  > 정지 상태 navbar 색은 기존 글래스(≈#fdfdfe)와 사실상 동일 → 톤 무변경.
  > 
  > ## 검증
  > 
  > - `npm run build` ✓ Compiled successfully
  > - 컴파일 CSS: `.header-glass { background-color:#fff; min-height:60px; ... }` (backdrop-filter 제거 확인), `safe-area-inset-top/bottom` 유지
  > - ⚠️ **배포 후 실기기 검증 필수 (iOS + Android 둘 다)**:
  >   - 상단 상태바 ↔ navbar 경계선 제거 (핵심, 양 플랫폼)
  >   - 헤더 로고/프로필 정렬, 하단 BottomNav 홈인디케이터 비가림
  > 
  > ## 다음 작업
  > 
  > - 배포 후 iOS/Android 설치형 PWA 둘 다에서 상태바 경계선 제거 실측.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 iOS/Android 설치형 PWA 둘 다에서 상태바 경계선 제거 실측.
  - (잔존 시) 회색 선이 색 차이가 아니라 Android 시스템 status bar elevation 그림자일 가능성 → edge-to-edge(콘텐츠를 상태바 밑까지) 방식 별도 검토.
  - landscape 좌우 노치 인셋(`env(safe-area-inset-left/right)`) 미적용 — KNOWN-GAP 유지.

### 2026-05-31 — feat(pwa): 브랜드 스플래시 — 로고+FinSight (인앱 + iOS 시작화면) (#62)

- **slug**: `pwa-splash-branding` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/62
- **요약**: feat(pwa): 브랜드 스플래시 — 로고+FinSight (인앱 + iOS 시작화면)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 설치형 PWA 콜드 로드 시 **그래프 로고만** 뜨고 브랜드명이 없었다. 로고 아래에 "FinSight" 워드마크(PC 사이드 메뉴 상단과 동일 톤)를 더해 브랜드 로딩 경험을 완성한다.
  > 
  > 플랫폼별 네이티브 스플래시 한계:
  > - **Android**: manifest 로 스플래시를 자동 생성하지만 **아이콘만** 가능(텍스트 불가).
  > - **iOS**: manifest 스플래시 자동생성이 없어 기본 **빈 흰 화면**.
  > 
  > → 둘 다 **흰 배경 + 글리프 + FinSight** 로 이어받아, 사용자에겐 "로고 아래 텍스트가 나타나는" 하나의 연속 화면으로 보이게 한다(중복 2회 방지).
  > 
  > ## 변경
  > 
  > | 파일 | 내용 |
  > |---|---|
  > | `components/pwa/SplashScreen.tsx` (신규) | 인앱 스플래시. SSR 즉시 렌더 → `load` 시 fade-out → 언마운트. **설치형 PWA(display-mode: standalone)에서만** 노출 → 일반 브라우저 탭 번쩍임 방지. JS 지연/실패 대비 2.5s 백스톱 |
  > | `app/splash-ios/route.tsx` (신규) | iOS `apple-touch-startup-image` 동적 생성(`/splash-ios?w=&h=` — 흰 배경+글리프+FinSight). Android 네이티브 스플래시의 iOS 대응 |
  > | `app/layout.tsx` | `<SplashScreen/>` 마운트 + `appleWebApp.startupImage` 11개 기기(iPhone SE2~16 Pro Max, portrait) 미디어쿼리 연결 |
  > | `app/components.css` | `.splash-*` 합성 토큰(사이드바 brand 톤 워드마크, standalone 가드) |
  > | `middleware.ts` | `/splash-ios` 공개 경로(미인증 iOS 수신) |
  > 
  > 색/글리프는 `lib/brand-mark.tsx` 단일 소스 재사용(파비콘·홈아이콘·OG·사이드바와 정합).
  > 
  > ## 검증
  > 
  > - `npm run build` ✓ Compiled successfully, 타입 0에러
  > - `/splash-ios?w=1170&h=2532` → HTTP 200 `image/png` 1170×2532 (흰 배경+3색 글리프+FinSight 렌더 확인)
  > - `/login` HTML: `apple-touch-startup-image` 링크 11개(미디어쿼리 정상) + 인앱 `.splash-screen` SSR 마운트 확인
  > - 컴파일 CSS: `.splash-screen{display:none}` + `@media (display-mode:standalone){.splash-screen{display:flex}}` 가드 확인
  > - ⚠️ **배포 후 실기기(iOS·Android 설치형 PWA) 실측 필요**: 콜드 로드 시 로고+FinSight 연속 표시 / 네이티브→인앱 전환 점프 없는지
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 iOS·Android 설치형 PWA 콜드 로드 실기기 검증(로고+FinSight 연속, 중복 번쩍임 없음).
  - (관찰 시) 인앱 스플래시 최소 표시시간/페이드 타이밍 미세조정.
  - iOS landscape 시작 화면(현재 portrait 한정), iPad 해상도는 KNOWN-GAP.
  - 별도 트랙: Android 상태바 1px 시스템 그림자 edge-to-edge 후속(직전 논의).

### 2026-05-31 — feat(stock-ux): 모바일 종목분석 UX 개선 — 스크롤바·네비·접기카드 (#63)

- **slug**: `mobile-stock-ux-polish` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/63
- **요약**: feat(stock-ux): 모바일 종목분석 UX 개선 — 스크롤바·네비·접기카드
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 모바일 사용 중 발견된 4가지 UX 이슈를 한 묶음으로 개선한다.
  > 
  > ## 변경 사항
  > ### 1. 모바일 스크롤바 숨김
  > - `app/components.css` `@layer utilities`에 `.scrollbar-hide-mobile`(미디어쿼리 `< 768px`) 추가.
  > - 주 스크롤 컨테이너(`.main-area`)와 검색 드롭다운 내부 스크롤에 적용. 데스크탑은 무회귀.
  > 
  > ### 2. 네비 정합성 + 종목분석 버그 + AI분석 말풍선
  > - `hooks/layout/useStockNavClick.ts` 신규 — Sidebar/BottomNav가 byte-for-byte 복제하던 핸들러를 일원화.
  > - **버그 수정**: 최근 본 종목이 없을 때 홈(`/`)으로 튕겨 홈 메뉴가 활성화되던 문제 → `/stock` 검색 랜딩으로 교정.
  >   - 최근 종목 있으면 `/stock/<ticker>?q=<종목명>`으로 이동(검색창 프리필 + 하단 상세).
  > - `/stock`: `redirect('/')` 제거 → `StockSearchLanding` 검색 랜딩 페이지로.
  > - `StockSearchContainer`에 `initialKeyword` prop 추가(상세 진입 시 종목명 프리필, 드롭다운은 닫힌 채).
  > - `ComingSoonNavItem` 신규 — AI분석 "준비 중" 항목을 Sidebar/BottomNav 공유로 통일(BottomNav 하드코딩 "준비 중"·라벨 불일치 해소) + 호버/탭 안내 **말풍선**(2.5s 자동 닫힘·외부 클릭 닫힘).
  > 
  > ### 3 & 4. 종목 페이지 모바일 재구성
  > - `StockPageLayout`에 `useBreakpoint().isMobile` 분기 추가. 모바일 순서: 종목명·현재가 → 차트 → 기업개황 → 최근공시. (제목·검색은 상위 `StockProfilePage` 유지 → 전체: 제목→검색→…)
  > - **차트**: 모바일은 `onExpand` 미전달 → 확대 버튼 미렌더(축소 고정). 데스크탑은 확대/축소 유지.
  > - **접기/펼치기**: `components/ui/CollapsibleCard` 신규(첫 `components/ui/` 원자). 기업개황·최근공시를 모바일에서 기본 접힘 카드로(`collapsible` prop). 우측 chevron이 클릭 시 `transition-transform`으로 180° 회전(아래↔위).
  > 
  > ## 검증
  > - `npm run typecheck` ✅ / `npm run lint` ✅(기존 StockDailyChart 경고 1건 무관) / `npm run build` ✅
  > - 데스크탑 무회귀: Sidebar 동작·차트 확대축소·2단 그리드 항상 펼침·스크롤바 정상.
  > - 모바일: 스크롤바 숨김, 종목분석 폴백 교정, AI분석 말풍선, 순서/접기 카드 동작.
  > - (수동/프리뷰) 모바일 뷰포트에서 종목분석 클릭 플로우·말풍선·접기 애니메이션 시각 확인 권장.
  > 
  > ## 다음 작업
  > - 접기/펼치기 콘텐츠 높이 트랜지션(grid-rows 0fr↔1fr) 폴리시 — 현재는 chevron 회전 + 즉시 토글.
  > - `/stock` 랜딩에 최근 검색·관심 종목 인라인 노출(현재는 검색창 포커스 시 드롭다운).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 접기/펼치기 콘텐츠 높이 트랜지션(grid-rows 0fr↔1fr) 폴리시 — 현재는 chevron 회전 + 즉시 토글.
  - `/stock` 랜딩에 최근 검색·관심 종목 인라인 노출(현재는 검색창 포커스 시 드롭다운).
  - 데스크탑에도 접기/펼치기 옵션 확장 여부 검토(현재 모바일 전용).
  - StockDailyChart 기존 lint 경고(`candleSeries` 미사용 `i`) 정리 — 별도 후속.
### 2026-05-31 — fix(pwa): 스플래시 로고 네이티브 크기 매칭 + 표시시간 연장 (#64)

- **slug**: `pwa-splash-tuning` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/64
- **요약**: fix(pwa): 스플래시 로고 네이티브 크기 매칭 + 표시시간 연장
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 (follow-up of #62)
  > 
  > 설치형 PWA 콜드 로드 시 인앱 스플래시(로고+FinSight)가 실제로 뜨는 건 확인됐으나, 안드로이드(Galaxy S25) 실측에서:
  > 1. 로고가 **네이티브 스플래시보다 작음** — Android 12+ 네이티브 로고는 dp 고정(192dp 원 안 **~158dp**). 우리 인앱 글리프는 96px(h-24)라 확연히 작았음.
  > 2. **너무 짧게 떠서** 잘 안 보임 — 캐시된 PWA에선 `readyState==="complete"` 시 180ms 후 fade.
  > 
  > ## 변경
  > 
  > | 파일 | 내용 |
  > |---|---|
  > | `app/components.css` `.splash-icon` | `h-24`(96px) → **`h-40`(160px)** — 네이티브 ~158dp 매칭. `.splash-screen` gap `gap-lg`→`gap-2xl`(균형) |
  > | `components/pwa/SplashScreen.tsx` | **최소 표시시간 1.2s + load 동시 충족** 후 fade-out(4s 하드 백스톱) — 즉시 사라지던 문제 해결 |
  > | `app/splash-ios/route.tsx` + `app/layout.tsx` | iOS startup-image 로고를 인앱과 **동일 고정 dp(160/36/24 × devicePixelRatio)** 로 렌더 → iOS 시작화면 ↔ 인앱 스플래시 로고 점프 제거 (`&r=` 파라미터 전달) |
  > 
  > 색/글리프 단일 소스(`lib/brand-mark.tsx`) 무변경.
  > 
  > ## 검증
  > 
  > - `npm run build` ✓ Compiled successfully, 타입 0
  > - 컴파일 CSS: `.splash-icon` height=160px, `.splash-screen` gap=24px
  > - `/splash-ios?w=1170&h=2532&r=3` → 200 image/png, 글리프 480px(=160dp×3)로 확대 — 육안 확인(로고 커짐, FinSight 균형 양호). `&r` 없음/비정상값/r=2 모두 200
  > - `/login` HTML: startup-image 11개 모두 `&r=` 포함, 인앱 `.splash-screen` SSR 마운트
  > - ⚠️ **배포 후 실기기**: 콜드 로드 시 로고 네이티브급 크기 + ~1.2초 또렷이 표시, iOS 점프 없음
  > 
  > ## 다음 작업
  > 
  > - 배포 후 iOS·Android 설치형 PWA 콜드 로드 실기기 검증(로고 크기·표시시간).
  > - (관찰 시) MIN_VISIBLE_MS(1.2s) 미세조정.
  > - 별도 트랙: 안드로이드 상태바 1px 선 — 기기 진단(임시 theme-color 변경 + safe-area-inset 확인) 후 fix 결정.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 iOS·Android 설치형 PWA 콜드 로드 실기기 검증(로고 크기·표시시간).
  - (관찰 시) MIN_VISIBLE_MS(1.2s) 미세조정.
  - 별도 트랙: 안드로이드 상태바 1px 선 — 기기 진단(임시 theme-color 변경 + safe-area-inset 확인) 후 fix 결정.

### 2026-06-01 — feat(chart): 캔들 툴팁 등락률 표시 + 차트 포커스 아웃라인 제거 (#70)

- **slug**: `feat/chart-tooltip-changepct` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/70
- **요약**: feat(chart): 캔들 툴팁 등락률 표시 + 차트 포커스 아웃라인 제거
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > 종목 분석 가격 차트 호버/클릭 UX 개선 2건.
  > 
  > ## 1. 차트 클릭/탭 시 포커스 아웃라인 제거 (fix)
  > - **증상**: 차트 내부를 클릭/탭하면 굵은 둥근 테두리가 생김 (PC·모바일 공통).
  > - **원인**: recharts 가 a11y(accessibilityLayer)용으로 SVG 내부 zIndex 레이어 `<g>` 에 `tabindex` 부여 → 클릭 시 그 `<g>` 가 포커스를 받아 브라우저 기본 포커스 아웃라인이 그려짐.
  > - **수정**: `app/globals.css` 에 `.recharts-wrapper :focus { outline: none }`(후손 포함) 추가. surface 가 아니라 내부 `<g>` 가 포커스 대상이고 zIndex 값(`_-100`/`_0`/`_100`…)이 가변이라 후손 선택자 사용. 전역 적용 → 앱 내 모든 recharts 차트 동일.
  > 
  > ## 2. 캔들 호버 툴팁에 등락률 표시 (feat)
  > - 고/시/종/저 아래 **등락** 줄 추가: `등락 +14.25% (+1,710)` — 직전 봉 종가 대비(일봉=전일/주봉=전주/월봉=전월) 변동 퍼센트(부호·2자리) + 절대 변동(원).
  > - 한국식 색: 상승 빨강(`signal-up`) / 하락 파랑 / 보합 기본. OHLC 와 얇은 구분선으로 분리.
  > - 워밍업 데이터 덕에 첫 표시 봉도 직전값 존재 → 빈칸 없음.
  > - 라인 모드 툴팁은 종가 단일 표시 유지(요청 범위 외).
  > 
  > ## 검증
  > - `npm run typecheck` 통과
  > - 사용자 로컬 확인: 포커스 테두리 제거 ✅ / 캔들 등락률 표시 ✅
  > 
  > ## 다음 작업
  > - (선택) 라인 모드 툴팁 등락률 — 이번엔 범위 외. 필요 시 priceSeries 에 prevClose 실어 별도 처리.
  > - 기존 차트 후속 백로그(W2 차트 색 hex→토큰화 등)는 [project_stock-chart-followups] 참조.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) 라인 모드 툴팁 등락률 — 이번엔 범위 외. 필요 시 priceSeries 에 prevClose 실어 별도 처리.
  - 기존 차트 후속 백로그(W2 차트 색 hex→토큰화 등)는 [project_stock-chart-followups] 참조.

### 2026-06-01 — test: 스테일 테스트 6개 현행화 — 그린 복구 (#71)

- **slug**: `fix/stale-market-tests` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/71
- **요약**: test: 스테일 테스트 6개 현행화 — 그린 복구
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 최근 PR로 스테일된 테스트 6개를 현행 동작에 맞게 수정(코드 변경 0). main 의 `npm run test` 가 빨강이던 것을 그린으로 복구. **스택의 베이스 PR.**
  > 
  > ## 변경
  > - **market/ticker(3):** 해외지수 진입점이 `fetchOverseasIndex`→`fetchOverseasIndexShared`(L2 store)로 바뀐 것에 mock 매핑 교정.
  > - **market/indices·lib indices(2):** `DEFAULT_INDEX_CODES` 2001→SPX/COMP 변경 기대값 현행화.
  > - **middleware(1):** #58 이후 `/_next/static·image` 는 matcher 제외(함수 미실행) → 함수 직접호출 케이스 제거 + matcher 설정 단언으로 의도 보존.
  > 
  > ## 검증
  > - vitest **181 passed (28 files)**, typecheck/lint 통과.
  > 
  > ## 다음 작업
  > - 스택 다음: `refactor/watchlist-modal-lazy`(PR 1.1). 본 PR 머지 후 base 자동 재타깃.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 스택 다음: `refactor/watchlist-modal-lazy`(PR 1.1). 본 PR 머지 후 base 자동 재타깃.

### 2026-06-01 — perf(watchlist): 추가 모달 지연 로드 (next/dynamic) (#77)

- **slug**: `refactor/watchlist-modal-lazy` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/77
- **요약**: perf(watchlist): 추가 모달 지연 로드 (next/dynamic)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > `WatchlistAddModal` 을 `next/dynamic` + `modalOpen` 게이트로 전환 — 첫 '+ 종목 추가' 클릭 시에만 로드. 동작 보존(UX 변화 0).
  > 
  > (이전 #72 는 베이스(#71 브랜치) 삭제로 자동 closed → 본 PR 로 대체. main 에 rebase 완료, 단건 커밋.)
  > 
  > ## 검증
  > - 합본 QA PASS + 리뷰 APPROVE: docs/qa/stock-meta-store.md. vitest/typecheck/lint/build 그린.
  > 
  > ## 다음 작업
  > - 스택 다음: pickStockName(#73).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 스택 다음: pickStockName(#73).

### 2026-06-01 — chore(stock): stock-meta 후속 정리 (리뷰 nit + roadmap P0 완료) (#78)

- **slug**: `chore/stock-meta-followups` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/78
- **요약**: chore(stock): stock-meta 후속 정리 (리뷰 nit + roadmap P0 완료)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > #76(zustand) 리뷰의 **비차단 nit** 반영(동작 동일) + roadmap P0 '완료' 표기. 독립 PR(base main).
  > 
  > ## 변경
  > - `app/providers.tsx` — `getState()` 조회를 매칭 분기 안으로 + 라우팅 키 prefix 명명 상수화.
  > - `useQueryStockPrice` — placeholderData 시점-스냅샷 주석.
  > - `api-optimization-roadmap.md` — P0 ✅완료(#76) 표기.
  > 
  > ## 검증
  > - typecheck/lint/test(189)/build 그린.
  > - nit #2(셀렉터 전체구독)는 현 규모 OK·구독 변경 리스크로 제외(리뷰어 의견 일치).
  > - npm audit moderate 2건 = transitive postcss(빌드타임), fix 가 next 파괴적 다운그레이드 → 수용·미적용.
  > 
  > ## 다음 작업
  > - P1: 접힌 카드 쿼리 지연 → symbols 클라이언트화 → prefetch.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - P1: 접힌 카드 쿼리 지연 → symbols 클라이언트화 → prefetch.

### 2026-06-01 — perf(api): 호출 최적화 P2 — whitelist staleTime + 차트 청크 관측 + dead 이벤트버스 제거 (#82)

- **slug**: `api-optimization-p2` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/82
- **요약**: perf(api): 호출 최적화 P2 — whitelist staleTime + 차트 청크 관측 + dead 이벤트버스 제거
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > API 호출 최적화 로드맵([api-optimization-roadmap.md](docs/references/api-optimization-roadmap.md)) **P2 트랙 3건**을 한 번에 정리한다. P0(#76)·P1(#79~#81) 머지 이후 남은 미세 정합 + 관측 + dead code 정리.
  > 
  > | P2 | 변경 | 효과 |
  > |---|---|---|
  > | **P2-1** | 화이트리스트 검색 `staleTime` 30s → 300s(5m) | 정적 seed인데 짧은 캐시였던 정합성 nit. symbols 검색(5m)과 통일, 재검색·재진입 BFF 왕복 제거 |
  > | **P2-2** | 일봉 청크 분할 경로에 관측 로그 (`chunks=N (= KIS calls)`) | days 3000 등 큰 범위에서 rate-limit 한도 근접 조기 감지 (수치 변경 전 관측 단계) |
  > | **P2-3** | 죽은 `WORKBENCH_*_EVENT` 이벤트 버스 제거 | dead code 정리, `/analyze` 페이지 -74줄 단순화 |
  > 
  > ## P2-3 상세 — 왜 변환이 아니라 제거인가
  > 
  > 로드맵의 원안은 "이벤트버스 → `useActiveTickerStore` zustand 변환(결합도↓)"이었으나, 실제 코드 점검 결과 **이벤트 버스의 producer/consumer가 코드베이스에 존재하지 않는 dead code**였다:
  > 
  > - `TICKER_CHANGE` **dispatch** → 듣는 곳 0건
  > - `SELECT_HISTORY`/`SELECT_FAVORITE` **listener** → dispatch 0건
  > - `useWorkbenchSession`의 `history`/`favorites` 배열은 **어디서도 렌더되지 않음** (finsight-redesign에서 사이드바 목록 제거 → 클릭 producer 소멸)
  > 
  > 죽은 코드를 store로 바꿔봤자 죽은 store가 되므로 **제거**가 맞다. 목록 UI가 재도입되면 그때 zustand store로 새로 설계한다.
  > 
  > ## 검증
  > 
  > - `npx tsc --noEmit` → exit 0
  > - `eslint` 변경 3파일 → clean
  > - 순감 **-81줄** (+16 / -97)
  > - 기능 무회귀: 제거된 이벤트 핸들러는 발화 경로가 없어 동작 영향 0
  > 
  > ## 다음 작업
  > 
  > - **Phase 3(대형·관망)**: oversized 컴포넌트 분리(`StockDailyChart` CandleBar/Tooltip/useChartData · `WatchlistAddModal` SearchDropdown · `StockSearchContainer` useTabPanel) · `'use client'`/RSC 경계 재설계 · `StockPageLayout` 레이아웃 컴포지션 팩토리.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Phase 3(대형·관망)**: oversized 컴포넌트 분리(`StockDailyChart` CandleBar/Tooltip/useChartData · `WatchlistAddModal` SearchDropdown · `StockSearchContainer` useTabPanel) · `'use client'`/RSC 경계 재설계 · `StockPageLayout` 레이아웃 컴포지션 팩토리.
  - **관측 활용**: P2-2 청크 로그로 `X-Data-Source` 분포 + KIS 실호출 수 정량화 후 차트 staleTime·청크 정책 재검토.
  - **차트 후속 W1~W5**: 차트 색상 토큰화(W2) 등 디자이너 합류/차트 리팩터 시 일괄.
  - 상세 SSOT: [api-optimization-roadmap.md](docs/references/api-optimization-roadmap.md) §4, deferred-followups.

### 2026-06-01 — refactor(bff): route 공통 유틸 bffUtils 추출 + 죽은 라우트 제거 (Wave 1) (#83)

- **slug**: `bff-utils-cleanup` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/83
- **요약**: refactor(bff): route 공통 유틸 bffUtils 추출 + 죽은 라우트 제거 (Wave 1)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > [Phase 3 리팩터·cleanup 순서 계획](docs/references/api-optimization-roadmap.md)의 **Wave 1**. route handler 계층의 헬퍼 중복을 단일 출처로 추출하고, 죽은 라우트를 제거한다. component 작업과 결합 0인 독립 cleanup이라 가장 먼저 진행.
  > 
  > | 항목 | 내용 |
  > |---|---|
  > | **공통 유틸 추출** | `withTimeout`(8개 route 동일)·`delay`(5개)·`jsonWithDataSource`(7개)가 동일 구현으로 중복 → `lib/server/bffUtils.ts` 단일화. `__BFF_TIMEOUT__` 센티넬도 `BFF_TIMEOUT_SENTINEL` 상수로 공유 |
  > | **죽은 라우트 제거** | `/api/stock/search`(클라 호출 0건 — #80에서 클라 직검색 전환) + 전용 mock `lib/mock/stock/search.ts` |
  > 
  > 순감 **-200줄**(+100 / -300).
  > 
  > ## 의도적 미추출 (과추상 방지)
  > - `FALLBACK_TIMEOUT_MESSAGE` — KIS("KIS 서버…") vs OpenDART("OpenDART 서버…") 도메인별 문구가 달라 각 route 로컬 유지
  > - chart route의 `jsonOk`·`toYyyymmdd`·`addDays` — 단일 위치(공유 아님)
  > - `mapErrorToResponse` — route마다 시그니처(매개변수 3~4)가 달라 통합 시 무리한 제네릭 필요
  > 
  > ## 보류 (이번 범위 아님)
  > - `/api/auth/logout` — `/profile`에 로그아웃 메뉴 항목(mock)이 표시되어 기능이 "예정" 상태 → 제거 보류
  > - `/api/stock/daily` — 클라(`useQueryStockDaily`)에서 실사용 중 → 유지
  > 
  > ## 검증
  > - `npx tsc --noEmit` exit 0 (빌드 후 .next 타입 재생성 기준)
  > - `eslint` 변경 10파일 clean
  > - `npm run build` exit 0
  > - route 테스트 **36 그린** (`watchlist`·`market/indices`·`market/ticker`·`auth/login` 라우트 + `stock/price`·`stock/daily` 클라). 특히 auth/login의 `~500ms 지연 후 401` 테스트가 import된 `delay`로 정상 통과 — 동작 동일 확인
  > 
  > ## 다음 작업
  > - **Wave 2a**: 공유 `<SearchDropdown>` 추출 + `WatchlistAddModal` 채택 (`useOutsideClick` 재사용, `search-result-item` 합성 클래스 유지). 접근성(키보드 네비) 보존이 핵심.
  > - **Wave 2b**: `StockSearchContainer` 정리 — W1 `!` 오버라이드 7개 → `.input-search` variant, `useTabPanel` 추출, SearchDropdown 채택.
  > - **Wave 3a/3b**: `StockDailyChart`(558줄) 구조 분리(behavior-preserving) → 차트 토큰화 W2/W5(ux-designer 위임, visual QA).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Wave 2a**: 공유 `<SearchDropdown>` 추출 + `WatchlistAddModal` 채택 (`useOutsideClick` 재사용, `search-result-item` 합성 클래스 유지). 접근성(키보드 네비) 보존이 핵심.
  - **Wave 2b**: `StockSearchContainer` 정리 — W1 `!` 오버라이드 7개 → `.input-search` variant, `useTabPanel` 추출, SearchDropdown 채택.
  - **Wave 3a/3b**: `StockDailyChart`(558줄) 구조 분리(behavior-preserving) → 차트 토큰화 W2/W5(ux-designer 위임, visual QA).
  - 상세 SSOT: [api-optimization-roadmap.md](docs/references/api-optimization-roadmap.md), 계획 파일 `wise-giggling-sunrise.md`.

### 2026-06-01 — refactor(search): useListboxNav 훅 추출 + W1 input-search variant (Wave 2) (#84)

- **slug**: `search-dropdown-extract` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/84
- **요약**: refactor(search): useListboxNav 훅 추출 + W1 input-search variant (Wave 2)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > Phase 3 순서계획 **Wave 2** — 검색 드롭다운 정리. 단, 코드 정독 후 **계획의 "공유 SearchDropdown 컴포넌트" 전제를 재조정**했다(아래 설계 변경 참조).
  > 
  > | 항목 | 내용 |
  > |---|---|
  > | **useListboxNav 훅 추출** | `SearchPanel`(워크벤치)·`WatchlistAddModal`이 손수 구현하던 ↑/↓ 포커스 인덱스 로직을 `hooks/utils/useListboxNav.ts`로 단일화. wrap-around/clamp 파라미터화 |
  > | **W1 input-search variant** | `StockSearchContainer`의 `input !pl-10 !h-14 !text-base ...` 7개 `!` 강제 오버라이드 → `components.css`의 `.input-search` 합성 variant (`bg-white`→`bg-surface` 토큰화 포함) |
  > 
  > ## 설계 변경 (계획 대비 — 정직한 재조정)
  > 계획은 "두 소비자가 검색결과 리스트를 중복 구현 → 공유 `<SearchDropdown>` 추출"이었으나, **3개 소비자**(SearchPanel·WatchlistAddModal·StockSearchContainer)를 정독한 결과 공유 컴포넌트 전제가 약했다:
  > 
  > | | 옵션 요소 | 키보드 네비 | hover |
  > |---|---|---|---|
  > | SearchPanel | `<div role=option>` | **wrap-around** | setFocusIndex |
  > | WatchlistAddModal | `<button>` (disabled) | **clamp** | 없음 |
  > | StockSearchContainer | `<button>` (prefetch) | **없음** | prefetch |
  > 
  > - 진짜 공유물인 `search-result-item(-focus)` 스타일은 **이미 CSS 합성 클래스로 DRY**.
  > - 요소 타입·키보드 의미·hover가 셋 다 달라 단일 컴포넌트로 묶으면 **과추상**(props로 차이 흡수).
  > - 실질 중복은 **키보드 네비 로직**(SearchPanel·WatchlistAddModal 2곳) → 이것만 훅으로 추출하는 게 정답.
  > - `useTabPanel` 추출·SearchDropdown 어댑션은 가치 대비 위험으로 드롭. (사용자 승인 — "useListboxNav 훅 + W1")
  > 
  > ## 동작 parity (behavior-preserving)
  > - **SearchPanel**: ArrowDown `(i+1)%count` / ArrowUp `i<=0?count-1:i-1` — 훅 `wrap:true`와 **수학적으로 동일**. open-on-arrowdown·Enter open 가드·ESC focus 유지 모두 호출 측 유지.
  > - **WatchlistAddModal**: ArrowDown `min(i+1,count-1)` / ArrowUp `max(i-1,0)` — 훅 `wrap:false`와 **동일**. raw-add Enter 우선·activeIdx>=0 가드 유지. (훅의 count 축소 클램프가 방어적으로 추가 — 종목 추가로 navItems 축소 시 out-of-range 방지, 정상 흐름 무영향)
  > 
  > ## 검증
  > - `npx tsc --noEmit` exit 0
  > - `eslint` 변경 파일 clean
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Wave 3a**: `StockDailyChart`(558줄) 구조 분리 — CandleBar/CandleTooltip/ChartShell/포맷터/useChartData를 책임별 파일로(behavior-preserving). 동작·시각 무변경 → tsc/build + 시각 비교 QA.
  - **Wave 3b**: 차트 토큰화 W2(ux-designer 위임, `chart-*` 토큰 11개 + 기존 5색 매핑) + W5 px 토큰 + W3 캔들 검증. 시각 변경 → 수동 2뷰포트 QA.
  - 상세 SSOT: [api-optimization-roadmap.md](docs/references/api-optimization-roadmap.md), 계획 `wise-giggling-sunrise.md`.

### 2026-06-01 — refactor(chart): StockDailyChart 책임별 구조 분리 (Wave 3a) (#85)

- **slug**: `stock-chart-split` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/85
- **요약**: refactor(chart): StockDailyChart 책임별 구조 분리 (Wave 3a)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > Phase 3 순서계획 **Wave 3a** — `StockDailyChart`(558줄) 책임별 구조 분리. **behavior-preserving**(동작·시각 무변경)이 절대 원칙.
  > 
  > 558줄 → **223줄**. 추출 7개 파일:
  > 
  > | 파일 | 책임 |
  > |---|---|
  > | `hooks/stock/useChartData.ts` | fetch(워밍업)+지표계산(MACD/RSI)+보기구간 슬라이스 |
  > | `components/profile/chart/chartTheme.ts` | `C` 색상·`tooltipStyle`·`labelStyle`·`axisProps`·`SYNC_ID` |
  > | `chart/CandleBar.tsx` | 캔들 커스텀 shape |
  > | `chart/CandleTooltip.tsx` | 캔들 OHLC 툴팁 |
  > | `chart/ChartShell.tsx` | 카드 셸 + 차트타입/봉/기간 컨트롤 |
  > | `chart/SubLabel.tsx` | 보조지표 섹션 헤더 |
  > | `lib/utils/chartFormat.ts` | 축·툴팁 포맷터 6종 |
  > 
  > `StockDailyChart.tsx`는 조각 조립 + 서브플롯 레이아웃만 담당.
  > 
  > ## behavior-preserving 보장
  > - **차트 본문 subplot JSX 99줄**은 verbatim 이동 — 원본과 **byte-identical 확인**(diff 0):
  >   ```
  >   git show HEAD~:...StockDailyChart.tsx | sed -n '/① 가격/,/<\/ChartShell>/p'  vs 현재 → IDENTICAL
  >   ```
  > - 추출 조각(CandleBar 캔들 수학·CandleTooltip·ChartShell 컨트롤·useChartData transform)은 로직 그대로 이동, recharts prop 무변경.
  > - **const C 색상·px(`py-[3px]`) 직타는 이 PR에서 건드리지 않음** — 시각 변경 없는 순수 구조 분리(W2 토큰화/W5 px = Wave 3b로 분리해 QA 귀속 명확화).
  > 
  > ## 검증
  > - `npx tsc --noEmit` exit 0
  > - `eslint` 신규 7 + 변경 1파일 clean
  > - `npm run build` exit 0
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Wave 3b**: 차트 토큰화 W2(ux-designer 정식 위임 — `chart-*` 토큰 11개 신규 + 기존 5색 매핑[stroke/fill=signal-up·axisTick=text-muted·grid=border-line·tooltipText=text-strong], DESIGN.md→`design:sync`→`chartTheme.ts`의 `C` 마이그레이션) + W5 px토큰(`ChartRangeDropdown`·`ChartShell` `py-[3px]`) + W3 캔들 wick 시각 검증. 시각 변경 → 수동 2뷰포트 QA.
  - 분리된 `chartTheme.ts`의 `C`가 W2 토큰화의 단일 대상이 됨(이번 분리의 직접 효과).
  - 상세 SSOT: [api-optimization-roadmap.md](docs/references/api-optimization-roadmap.md), 계획 `wise-giggling-sunrise.md`.

### 2026-06-01 — refactor(chart): 차트 색 토큰화 W2/W5 + DESIGN.md drift 해소 (Wave 3b) (#86)

- **slug**: `chart-color-tokens` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/86
- **요약**: refactor(chart): 차트 색 토큰화 W2/W5 + DESIGN.md drift 해소 (Wave 3b)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > Phase 3 순서계획 **Wave 3b (마지막)** — 차트 색 디자인 토큰화. **값 보존(value-preserving)** — 시각 변경 0, 코드의 hex 직타 제거. 추가로, 토큰화가 `design:sync`로 드러낸 **DESIGN.md↔theme.json drift도 함께 해소**(같은 파이프라인 이슈라 동봉).
  > 
  > | 항목 | 내용 |
  > |---|---|
  > | **W2 색 토큰화** | `chartTheme.ts` hex 16색 → 디자인 토큰 참조. DESIGN.md에 `chart-*` 토큰 11개 등록 |
  > | **down 의미 분리** | 하락색 `C.macdLine` → `C.down`(chart-down), hex 동일 #2563eb (PR #85 리뷰 후속) |
  > | **W5 px 토큰** | `ChartRangeDropdown` `py-[6px]` → `py-sm` |
  > | **drift 해소** | DESIGN.md에 누락됐던 fng/gauge/donut/table 토큰 22개 back-port → `design:sync` lossless 복원 |
  > 
  > ## W2 토큰 매핑 (값 보존)
  > - 기존 토큰 재사용(4): 상승색→`signal-up` · 축눈금→`text-muted` · 그리드→`border-line` · 툴팁텍스트→`text-strong`
  > - 신규 chart-*(11): macd/signal/hist-up/hist-down/rsi/ref-ob/ref-os/ref-mid/vol-up/vol-down/down — 기존 hex 그대로
  > - 제외(1): 툴팁 배경 rgba(투명)는 코드 리터럴 유지
  > - recharts는 색 문자열 필요 → `tailwind.theme.json`(6KB, 이미 layout import) 값 참조
  > 
  > ## DESIGN.md drift 해소 (design:sync lossless 복원)
  > `design:sync`(DESIGN.md→theme.json 전체 재생성)가 **빌드를 깨뜨림**을 발견: 과거 F&G 게이지·대시보드 게이지/도넛·공시테이블 토큰이 DESIGN.md를 거치지 않고 theme.json에 **직접 수동병합**돼 있었고, 재생성이 그것들을 누락(→`px-table-cell-px` unknown utility).
  > 
  > **해결**: 누락 토큰을 DESIGN.md(SSOT)에 back-port(값 보존) → `design:sync` 재생성이 lossless가 됨. theme.json은 이제 수동편집 없이 DESIGN.md 단일출처에서 생성.
  > - colors +11: `fng-*` · spacing +9: `home-grid-gap`·`gauge-*`·`donut-*`·`table-*`·`disclosure-row-py` · typography +2: `gauge-score`·`table-cell-numeric`
  > - prune: dead `fontFamily.table-cell-numeric`(`font-table-cell-numeric` 사용 0건)
  > - **HEAD 대비 토큰 값 변경 0건**(검증 스크립트), 손실은 의도한 dead 토큰 1개뿐. theme.json 재정렬은 재생성 산물.
  > 
  > ## 검증
  > - `design:sync` → `npm run build` exit 0 (unknown utility 에러 0) · `tsc --noEmit` 0 · `eslint` clean · 테스트 **189** · `design.md lint` errors=0
  > - **값 보존 확인**: chart-* 11색 hex가 기존 `C` 리터럴과 전부 일치, drift 토큰 22개 값 일치
  > - ⚠️ 시각 회귀는 사람 눈 확인 권장: `/stock/[ticker]` 차트 색 + 대시보드 F&G 게이지/도넛/공시테이블이 분리 전과 동일한지. W3(캔들 wick 좌표)도 장대봉/상한가로 확인.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (Phase 3 순서계획 Wave 1~3b 완료) 로드맵 보류 항목만 잔존: middleware→proxy(현상유지)·W4 MACD 0패딩(워밍업으로 시각 차단).
  - 차후 디자인 토큰 추가 시 **반드시 DESIGN.md 경유**(직접 theme.json 편집 금지 — 이번에 drift 환원으로 design:sync 신뢰성 복원됨).

### 2026-06-01 — chore(proxy): middleware → proxy 파일 컨벤션 마이그레이션 (Next 16) (#87)

- **slug**: `middleware-to-proxy` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/87
- **요약**: chore(proxy): middleware → proxy 파일 컨벤션 마이그레이션 (Next 16)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > Next 16 deprecation 경고 제거 — `middleware` 파일 컨벤션이 `proxy` 로 리네임됨([공식 안내](https://nextjs.org/docs/messages/middleware-to-proxy)). **순수 리네임**(동작·Edge 런타임·로직 무변경).
  > 
  > 빌드 경고:
  > ```
  > ⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.
  > ```
  > 
  > ## 변경
  > | 변경 | 내용 |
  > |---|---|
  > | `middleware.ts` → `proxy.ts` | `git mv`, export 함수 `middleware` → `proxy` |
  > | `config`(matcher)·import·로직 | **무변경** (Edge 런타임·비밀번호 게이트 로직 그대로) |
  > | `__tests__/middleware.test.ts` → `proxy.test.ts` | import·11개 호출·describe·헤더 갱신 |
  > 
  > 비밀번호 게이트(`app-password-gate`, PR #48)의 모든 분기(게이트 비활성 통과·세션 검증·`/api/*` 401·페이지 `/login` 리다이렉트·OG 크롤러 예외·open-redirect 차단)는 그대로다.
  > 
  > ## 검증
  > - `npm run build` exit 0 — **deprecation warning 사라짐 확인**(`middleware-to-proxy` grep 0), Proxy 라우트 정상 인식(`ƒ Proxy`)
  > - `tsc --noEmit` 0 · `eslint` clean
  > - 테스트 **189 그린** (proxy 게이트 테스트 16건 포함 — import/호출 갱신 후 전부 pass)
  > 
  > ## 참고
  > - 코드모드(`npx @next/codemod middleware-to-proxy .`)도 있으나 변경이 사소해 수동 적용(파일+함수+테스트 리네임).
  > - 실제 파일 import는 테스트 1곳뿐이라 영향 최소. 나머지 `middleware` 언급은 PRD/QA 문서의 역사적 서술이라 보존.
  > 
  > ## 다음 작업
  > - (로드맵 보류 항목 정리) Phase 3 순서계획 Wave 1~3b + 본 마이그레이션으로 cleanup chore 대부분 소진. 잔존: W4 MACD 0패딩(워밍업으로 시각 차단, 지표 정확도 작업 시)·W3 캔들 wick 수동 시각검증.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (로드맵 보류 항목 정리) Phase 3 순서계획 Wave 1~3b + 본 마이그레이션으로 cleanup chore 대부분 소진. 잔존: W4 MACD 0패딩(워밍업으로 시각 차단, 지표 정확도 작업 시)·W3 캔들 wick 수동 시각검증.

### 2026-06-01 — fix(cleanup): logout 버튼 동작 연결 + watchlist 이중재시도 제거 (#88)

- **slug**: `cleanup-logout-retry` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/88
- **요약**: fix(cleanup): logout 버튼 동작 연결 + watchlist 이중재시도 제거
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > cleanup 배치 — 사용자 지목 5건 중 **실제 작업 2건**(나머지 3건은 조사 결과 작업 불필요).
  > 
  > ### 1) logout 버튼 동작 연결
  > `/profile` 설정 메뉴의 로그아웃이 **죽은 버튼**(onClick 0건, 클릭 무동작)이었다. `/api/auth/logout` 라우트(쿠키 삭제)는 이미 있었으나 호출처가 0이었다.
  > - `lib/api/auth/logout.ts` — 클라 어댑터(httpClient → BFF, login.ts 정합)
  > - `hooks/auth/useLogout.ts` — 도메인 훅(쿠키삭제 → `/login` full navigation, `useLogin` 성공이동과 정합; 실패해도 게이트가 재검증하므로 로그인 화면으로)
  > - `components/profile/LogoutMenuButton.tsx` — client 컴포넌트(서버인 SettingsMenuCard가 onClick 못 달아 danger 항목만 분리). 마크업·토큰은 기존 danger MenuButton과 동일(**시각 무변경**), onClick·pending만 추가
  > - `SettingsMenuCard`(서버 유지) danger 항목 → `LogoutMenuButton` 교체
  > 
  > ### 2) watchlist 이중 재시도 제거
  > `useQueryWatchlist` `retry:1` → `0`. BFF(`/api/watchlist`)가 이미 transient(EGW00201/네트워크) **1회 재시도 + mock graceful degrade**를 하므로, RQ가 또 재시도하면 실패 시 KIS 일괄콜이 **최대 4회로 증폭**된다. BFF degrade 결과를 그대로 수용.
  > 
  > ## 조사 결과 — 작업 불필요로 판명된 3건 (정직 보고)
  > - **ASSET_TYPE_* 데드코드**: 코드베이스에 **이미 0건**(과거 제거됨, 메모가 stale). 작업 없음.
  > - **"profile/[ticker] retry 중첩"**: 메모가 **부정확**했음. 종목상세는 disclosure `retry:0`·price/chart엔 BFF withRetry 없음 → 이중재시도 없음. 실제 대상은 **watchlist**였고 위 2)로 처리.
  > - **wasLastCallDegraded per-call화**: `UpstashKisStore`의 공유 인스턴스 필드 → per-call 정밀화는 **store 인터페이스+token.ts+테스트를 건드리는 동시성 리팩터**라 비차단 보류(메모도 "선택/비차단").
  > - **.input-search 토큰**: `h-14`/`pl-10`/`text-base`는 **표준 Tailwind 스케일 클래스**(arbitrary `[56px]` 아님) → 이미 px 직타 룰 준수. 일회용 토큰 신설은 블로트라 유지.
  > 
  > ## 검증
  > - `npx tsc --noEmit` 0 · `eslint` 변경/신규 clean · `npm run build` 0 · 테스트 **189**
  > - ⚠️ logout은 인터랙션이라 자동 테스트 없음(레포에 컴포넌트 테스트 0) → **수동 QA 필요**: `/profile` 로그아웃 클릭 → 쿠키 삭제 → `/login` 이동(게이트 활성 시). watchlist retry는 코드/콜 흐름 정적 검증.
  > 
  > ## 다음 작업
  > - (cleanup 소진) 남은 후속: 기능트랙(수급 페이지·내자산 실데이터 — PRD 필요) · 관측(X-Data-Source 분포 정량화) · 보류(W3/W4 차트 시각·wasLastCallDegraded 동시성).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (cleanup 소진) 남은 후속: 기능트랙(수급 페이지·내자산 실데이터 — PRD 필요) · 관측(X-Data-Source 분포 정량화) · 보류(W3/W4 차트 시각·wasLastCallDegraded 동시성).

### 2026-06-01 — feat(flow): 수급 — 홈 외국인/기관 Top10 + 종목상세 수급 (2표면) (#89)

- **slug**: `investor-flow` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/89
- **요약**: feat(flow): 수급 — 홈 외국인/기관 Top10 + 종목상세 수급 (2표면)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 수급 기능 — **2표면 통합** 신규(독립 페이지·nav 없음). 외국인/기관 수급을 두 곳에서 보여준다.
  > 
  > | 표면 | 내용 | KIS API |
  > |---|---|---|
  > | **A. 홈 Top10 카드** | 외국인·기관 **당일 순매수 거래대금 상위 10**(시장 합산). 2열 병치(모바일 Top5+더보기), 금액(억원)+수량 병기, 등락률 부호색, 행 클릭→`/stock` prefetch, 기준시각 | `foreign_institution_total` (FHPTJ04400000) |
  > | **B. 종목상세 수급 섹션** | per-stock **개인/외국인/기관 최근 15일** 순매수(합계 3칸+일자별 표, 순매수 빨강/순매도 파랑), collapsible | `inquire_investor` (FHKST01010900, 실전·모의 둘 다) |
  > 
  > ## 데이터·게이트
  > - BFF 단일진입(`/api/flow/top10`·`/api/stock/investors`), KIS 호출은 `lib/api/kis/investor-flow.ts`+route handler에만 격리. 클라 직접 `fetch(` 0.
  > - **mock-first**: 표면 A = prod 이중게이트(`isKisConfigured()&&resolveKisEnv()==="prod"` 아니면 `X-Data-Source: mock`). 표면 B = inquire_investor가 실전·모의 둘 다라 느슨 게이트.
  > - `lib/server/bffUtils.ts`(withTimeout·jsonWithDataSource·delay) 재사용. queryKeys/queryConfig 단일위치 추가.
  > 
  > ## 라이브 검증 (QA, dev에 KIS prod 키)
  > - 표면 A `/api/flow/top10` → `x-data-source: kis`, **외국인·기관 각 10행, 거래대금 내림차순 정렬 확인**(FHPTJ04400000 0000 합산 라이브 동작 = q1 해소).
  > - 표면 B `/api/stock/investors?ticker=005930` → `x-data-source: kis`, 15일 절단, 음수(순매도) 부호 보존.
  > - 게이트 분기(demo→A mock/B kis), 단위환산(백만원/100=억원), design:sync 멱등, 189 테스트, 빌드 0.
  > 
  > ## 범위·결정
  > - **7일 누적 = 비목표**(본 TR들로 직접 불가 → 후속 트랙). 표면 A="당일", B="최근 N일" 라벨로 오인 방지.
  > - 신규 디자인 토큰 0(기존 재사용, 24px=`w-6`·520px=`min-w-[520px]` one-off로 design:sync drift 회피).
  > - 조회·분석 전용 스코프 정합(주문 무관).
  > 
  > ## 검증
  > - `tsc --noEmit` 0 · `eslint` clean · `npm run build` 0(두 라우트 등록) · `vitest` 189 · `design:sync` 멱등 · 라이브 KIS 라운드트립 OK
  > - 반응형 2뷰포트(A 2열↔모바일 세로/Top5, B 표 가로스크롤), collapsible 접힘 시 쿼리 미실행, 종목 행 키보드 접근
  > - 비차단 nit 2: 표면 A `0.0억원` 미세표기, mock 수량 환산(사용자영향 0)
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Phase 4 (라이브 prod 검증)**: dev에선 라이브 동작 확인됨. Vercel prod 배포 후 장중 가집계 시각(외국인 09:30~/기관 10:00~)·주말·휴장 빈상태 실측. `FID_INPUT_ISCD=0000` 합산이 KOSPI+KOSDAQ 전체인지 종목 구성 확인.
  - **7일 누적 수급**(후속 트랙): per-stock 풀 합산 or 당일 스냅샷 캐시 적립.
  - nit: 표면 A `0.0억원`→`0억원` 표기, 표면 B 미니차트(현재 표).

### 2026-06-01 — fix(flow): 홈 Top10 외국인/기관 한쪽 빈 컬럼 — EGW00201 재시도 (hotfix) (#90)

- **slug**: `hotfix/flow-foreign-empty` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/90
- **요약**: fix(flow): 홈 Top10 외국인/기관 한쪽 빈 컬럼 — EGW00201 재시도 (hotfix)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약 (hotfix)
  > 
  > 홈 "외국인·기관 순매수 Top10" 카드에서 **한쪽 컬럼(외국인 또는 기관)만 비어 공백으로 뜨는** 문제 수정.
  > 
  > ## 원인 (라이브 재현·확정)
  > - BFF `/api/flow/top10`는 주체 2콜(`fetchForeignInstitutionTotal("frgn")`+`("orgn")`)을 순차 호출. `safeFetch`가 transient 실패를 **빈 배열로 degrade**(부분 성공 허용).
  > - **홈 진입 시** 지수·티커 등 다른 KIS 위젯과 동시 호출이 겹치면, 주체 콜 하나가 KIS **초당 한도(EGW00201)** 에 걸려 실패 → 빈 컬럼.
  > - **단독 호출은 항상 정상**(외국인 10/기관 10). 동시 부하에서만 간헐 발생 — 타이밍에 따라 외국인(스샷) 또는 기관(재현 round2: 기관 0)이 빔.
  > 
  > ## 수정
  > 1. **transient 1회 재시도**: `safeFetch`가 EGW00201/네트워크 실패 시 250ms backoff 후 1회 재시도 (`watchlist` route `withRetry` 패턴 정합). BFF 타임아웃 sentinel만 상위 전파.
  > 2. **빈 컬럼 UX**: 한 주체만 비면 공백 대신 안내 문구(`FLOW_TOP10_COLUMN_EMPTY`) + **'다시 시도' 버튼**(카드 refetch) — 진짜 집계 전(장전)이거나 재시도 후에도 실패 시 사용자 복구.
  > 
  > ## 검증 (라이브 동시부하 재현)
  > - 수정 전: 동시부하 시 빈 컬럼 발생(재현됨).
  > - 수정 후: **동시부하 8회 → 0/8 빈 컬럼**(외국인/기관 각 10행 정상).
  > - `tsc --noEmit` 0 · `eslint` clean · `npm run build` 0 · 테스트 189.
  > - 신규 디자인 토큰 0. 데이터/스키마 변경 0(BFF 재시도 + UI 분기만).
  > 
  > ## 다음 작업
  > - (해소) 동일 패턴 다른 멀티콜 라우트는 이미 retry 보유(watchlist). 신규 멀티콜 KIS 라우트 추가 시 transient 재시도 의무화 — 컨벤션 메모.
  > - 기존 후속(7일 누적·mock 수량 스케일·표면B 미니차트)은 별도 트랙 유지.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (해소) 동일 패턴 다른 멀티콜 라우트는 이미 retry 보유(watchlist). 신규 멀티콜 KIS 라우트 추가 시 transient 재시도 의무화 — 컨벤션 메모.
  - 기존 후속(7일 누적·mock 수량 스케일·표면B 미니차트)은 별도 트랙 유지.

### 2026-06-01 — fix(watchlist): 새로고침을 아이콘 버튼으로 (크기 착시 해소) (#91)

- **slug**: `fix/watchlist-button-size` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/91
- **요약**: fix(watchlist): 새로고침을 아이콘 버튼으로 (크기 착시 해소)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 관심종목 페이지 "새로고침" 버튼을 **텍스트 없는 아이콘 버튼**(`button-icon`, RefreshCw만)으로 교체.
  > 
  > ## 배경
  > 새로고침(아웃라인 텍스트 버튼)이 "+ 종목 추가"(채움 버튼) 옆에서 **크기가 달라 보이는 착시**(아웃라인 vs 채움). 높이·폰트를 맞춰도 스타일 차이로 남는 시각 불일치를, 새로고침을 아이콘 버튼으로 바꿔 **매칭 고민 자체를 제거**(토스 패턴).
  > 
  > ## 변경
  > - `components/watchlist/WatchlistPage.tsx`: 새로고침 `button-secondary`(텍스트+아이콘) → `button-icon`(아이콘만). `aria-label`로 접근성 유지(텍스트 없어도 스크린리더는 "새로고침"/"새로고침 중"). 스핀 애니메이션·`disabled` 유지. 반응형 분기 없어 PC·모바일 공통.
  > 
  > ## 검증
  > - `tsc --noEmit` 0 · `eslint` clean · `npm run build` 0 · 신규 토큰 0(기존 `button-icon`)
  > 
  > ## 다음 작업
  > - 시각 마이너 폴리시 — 후속 없음.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 시각 마이너 폴리시 — 후속 없음.

### 2026-06-01 — feat(stock): 기업개황 업종에 큰 업종·상세 업종 병기 (#92)

- **slug**: `company-industry-name` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/92
- **요약**: feat(stock): 기업개황 업종에 큰 업종·상세 업종 병기
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 종목 분석 기업개황의 **업종** 행에 "무엇을 하는 회사인지" 맥락을 강화한다. 큰 업종(KRX 섹터) · 상세 업종(표준산업분류)을 병기한다.
  > 
  > | 종목 | 업종 행 표시 |
  > |---|---|
  > | 삼성전자 | 전기·전자 · 통신 및 방송 장비 제조업 |
  > | SK하이닉스 | 전기·전자 · 반도체 제조업 |
  > | 카카오 | IT 서비스 · 자료처리, 호스팅, 포털… |
  > | 현대차 | 운송장비·부품 · 자동차용 엔진 및 자동차 제조업 |
  > | 셀트리온 | 제약 · 기초 의약물질 및 생물학적 제제 제조업 |
  > 
  > ## 변경
  > - **큰 업종(섹터)**: KIS `bstp_kor_isnm`(inquire-price)을 `StockPrice.sector`로 노출. `mapStockPrice` 매핑.
  > - **상세 업종**: KIS `std_idst_clsf_cd_name`(search-stock-info) override — 기존 동작 유지.
  > - `CompanyOverview`가 `composeIndustry(price.sector, company.industry)`로 ` · ` 병기. 동일값/누락 graceful.
  > - 단위 테스트 보강(sector·industryName 추출·공백→undefined).
  > 
  > ## 설계 판단
  > 1. **broad 소스 = `bstp_kor_isnm`** — search-stock-info `idx_bztp_mcls`는 일부 종목에서 지수 멤버십(`KOGI지배구조지수`·`증권`)을 반환해 불안정. 라이브 프로브로 확인 후 폐기.
  > 2. **추가 KIS 콜 0** — 섹터는 StockHeader가 이미 패칭한 price 쿼리 캐시 재사용(클라이언트 병기). 서버 중복 inquire-price 회피(#90 EGW00201 스로틀 정합).
  > 
  > ## 검증
  > - tsc 0 · eslint 0 · vitest 193/193 · `npm run build` 성공
  > - 라이브(prod 키): 위 표 5종목 실응답 확인(`X-Data-Source: kis`)
  > 
  > ## 다음 작업
  > - 자유 텍스트 기업 설명(DART 사업보고서 파싱)은 별도 트랙(중량 작업)으로 분리.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 자유 텍스트 기업 설명(DART 사업보고서 파싱)은 별도 트랙(중량 작업)으로 분리.

### 2026-06-02 — feat(theme): 다크모드 PR1 — 토큰 CSS 변수화(--fs-*) + 3-state 토글 인프라 (#93)

- **slug**: `dark-mode` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/93
- **요약**: feat(theme): 다크모드 PR1 — 토큰 CSS 변수화(--fs-*) + 3-state 토글 인프라
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇
  > 
  > 다크모드 도입 시리즈 **PR1 — 토큰 CSS 변수화 + 토글 인프라**. light/dark/system 3-state 다크모드의 기반을 깐다.
  > 
  > > **핵심 불변식: 이 PR 머지 후 화면 100% 동일 (dark=light 동일값, 시각 무변경).** 실제 다크 팔레트는 PR2.
  > 
  > PRD: `docs/prd/dark-mode.md` · 계획: 5-PR 분할(인프라→팔레트→차트→메타/이미지→검증).
  > 
  > ## 어떻게
  > 
  > - **토큰 CSS 변수 indirection**: `tailwind.config.ts`의 `adaptDesignTokens()`가 색 48키를 hex가 아닌 `var(--fs-<key>)` 참조로 매핑. 실제 hex는 `app/theme-vars.css`(`:root` light / `html.dark` dark)가 선언. → 기존 컴포넌트 240여 곳·합성토큰 106개 **수정 0**으로 자동 전환 준비.
  >   - 프리픽스 `--fs-` (Tailwind v4가 예약하는 `--color-*`와 충돌 회피).
  >   - `darkMode: "class"`.
  > - **생성 파이프라인**: `scripts/inject-color-themes.mjs`(`inject-breakpoints.mjs` 선례 복제)가 theme.json의 light hex + DESIGN.md `colors-dark:`(아직 없음→PR1은 dark=light 폴백)를 읽어 `app/theme-vars.css` 생성 + 키셋 1:1 검증. `package.json` `design:sync`에 체이닝.
  > - **테마 상태(자체 구현, next-themes 미도입)**: `lib/store/theme/store.ts`(localStorage 격리, `finsight:theme`) + `lib/store/themeStore.ts`(Zustand 3-state + resolvedTheme) + `components/theme/ThemeProvider.tsx`(하이드레이션 + matchMedia + cross-tab storage 구독).
  > - **FOUC 방지**: `app/layout.tsx` `<head>` raw 인라인 스크립트(hydration 전 동기 dark 클래스 적용).
  > - **토글 UI**: `components/theme/ThemeMenuButton.tsx`(SettingsMenuCard THEME 항목 client 분리, light/dark/system 세그먼트).
  > 
  > ## 검증 (게이트)
  > 
  > - `typecheck` / `lint` / `build` 통과.
  > - 빌드 CSS 인라인 확인: 포커스링 `theme(colors.accent-soft)`→`var(--fs-accent-soft)`, 알파 수정자 `bg-surface/80`→`color-mix`, `--color-*` 충돌 0.
  > - 신규 직타 hex 0. theme-vars.css 48키 light=dark 완전 동일(시각 무변경 불변식).
  > 
  > ## 다음 작업
  > 
  > - **PR2 (다크 팔레트)**: `docs/design/finsight-redesign.md`에 `colors-dark:` + `surface-elevated` 신규 토큰(49→50키, 깊은 청회슬레이트 톤, WCAG AA 4.5:1) 정의 → `design:sync`가 키셋 1:1 검증 후 theme-vars.css의 `html.dark` 블록을 실제 다크값으로 재생성. 이 시점 처음으로 다크 시각 분기(차트 제외). PR1의 dark=light 폴백 자동 해제.
  > - **PR3 (차트 런타임)**: recharts는 CSS 변수 자동전환 불가 → `hooks/utils/useChartTheme.ts`로 `getComputedStyle` 런타임 read. `chartTheme.ts` 소비처 전수 전환.
  > - **PR4 (메타/이미지)**: `viewport.themeColor` media 배열 + 명시선택 런타임 `<meta theme-color>` 교체 + in-app 스플래시 다크. 파비콘/OG는 light 고정.
  > - **PR5 (검증/마감)**: 직타 hex 전수조사 + WCAG 대비 검사 + 전 표면 QA 체크리스트.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR2 (다크 팔레트)**: `docs/design/finsight-redesign.md`에 `colors-dark:` + `surface-elevated` 신규 토큰(49→50키, 깊은 청회슬레이트 톤, WCAG AA 4.5:1) 정의 → `design:sync`가 키셋 1:1 검증 후 theme-vars.css의 `html.dark` 블록을 실제 다크값으로 재생성. 이 시점 처음으로 다크 시각 분기(차트 제외). PR1의 dark=light 폴백 자동 해제.
  - **PR3 (차트 런타임)**: recharts는 CSS 변수 자동전환 불가 → `hooks/utils/useChartTheme.ts`로 `getComputedStyle` 런타임 read. `chartTheme.ts` 소비처 전수 전환.
  - **PR4 (메타/이미지)**: `viewport.themeColor` media 배열 + 명시선택 런타임 `<meta theme-color>` 교체 + in-app 스플래시 다크. 파비콘/OG는 light 고정.
  - **PR5 (검증/마감)**: 직타 hex 전수조사 + WCAG 대비 검사 + 전 표면 QA 체크리스트.

### 2026-06-02 — feat(theme): 다크모드 PR2 — 다크 팔레트 49값 + surface-elevated (깊은 청회슬레이트) (#94)

- **slug**: `dark-mode-palette` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/94
- **요약**: feat(theme): 다크모드 PR2 — 다크 팔레트 49값 + surface-elevated (깊은 청회슬레이트)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇
  > 
  > 다크모드 시리즈 **PR2 — 다크 팔레트 49값 + surface-elevated**. PR1(토큰 CSS 변수화 인프라) 위에서, 다크모드의 실제 "룩"이 처음 적용된다. 기본값 system이므로 **머지 후 다크 OS 사용자에게 즉시 다크 UI 노출**.
  > 
  > PRD: `docs/prd/dark-mode.md`.
  > 
  > ## 어떻게
  > 
  > - **`docs/design/finsight-redesign.md`(SSOT)**: light `colors`에 `surface-elevated`(=#ffffff, surface 동일→light 무회귀) 추가 + **`colors-dark:` 49키 블록**(깊은 청회슬레이트 베이스) 신설 + 본문 다크 팔레트 섹션.
  >   - 면 명도 위계: `surface-muted #0e141b` < `surface #161d26` < `surface-elevated #1d2630` < `border-line #2a333e` — 다크에서 그림자 대신 명도로 부상.
  >   - 순백/순흑 회피: `text-strong #e6edf3` / `text-muted #9aa6b2`.
  >   - 한국식 등락: `signal-up #c81e1e→#f47171`(빨강) / `signal-down #1d4ed8→#5b9bff`(파랑), soft는 짙은 저명도 틴트.
  > - **`app/theme-vars.css` / `tailwind.theme.json`**: `design:sync` 산출물 자동 재생성(49키 light/dark, 키셋 1:1 검증 통과).
  > - **surface-elevated 와이어링**: `app/components.css`의 `.dropdown-panel`/`.drawer` + `WatchlistAddModal`(유일 dialog)을 `bg-surface-elevated`로. 떠있는 면만, 일반 카드는 surface 유지. light 무회귀.
  > 
  > ## 검증
  > 
  > - **QA qa-passed** (`docs/qa/dark-mode.md` PR2 라운드): 7라우트 × light/dark × 데스크톱/모바일 = 28컷 + 자동 WCAG 대비 스캔. **전 텍스트 요소 sub-threshold 0건, 육안 시인성 깨짐 0.** 등락색 명확 구분, elevation 명도 위계 라이브 확인, 테마 토글 3-state a11y 정상.
  > - **Review approved**: SSOT 규율(DESIGN.md 경유, theme-vars 바이트동일 재생성), 키셋 1:1, elevated 와이어링 적절성, WCAG 표 정확성.
  > - WCAG AA: 본문 31페어 4.5:1+, UI 9페어 3:1+ (0 FAIL).
  > - typecheck/lint/build 0 에러.
  > 
  > ## 다음 작업
  > 
  > - **PR3 (차트 런타임 테마)**: recharts는 색 문자열 prop이라 CSS 변수 자동전환 불가 → `hooks/utils/useChartTheme.ts`로 `getComputedStyle` 런타임 read. `chartTheme.ts`(tooltipBg rgba 등) 소비처 전수 전환. CandleTooltip elevated 정합.
  > - **PR4 (메타/이미지)**: `viewport.themeColor` media 배열 + 명시선택 런타임 `<meta theme-color>` 교체 + in-app 스플래시(`.splash-screen`) 다크. 파비콘/OG는 light 고정.
  > - **PR5 (검증/마감)**: 직타 hex 전수조사 + INFO-PR2-1(search-result-item 톤) 폴리시 + 주석 49키 정합 + 전 표면 최종 QA.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR3 (차트 런타임 테마)**: recharts는 색 문자열 prop이라 CSS 변수 자동전환 불가 → `hooks/utils/useChartTheme.ts`로 `getComputedStyle` 런타임 read. `chartTheme.ts`(tooltipBg rgba 등) 소비처 전수 전환. CandleTooltip elevated 정합.
  - **PR4 (메타/이미지)**: `viewport.themeColor` media 배열 + 명시선택 런타임 `<meta theme-color>` 교체 + in-app 스플래시(`.splash-screen`) 다크. 파비콘/OG는 light 고정.
  - **PR5 (검증/마감)**: 직타 hex 전수조사 + INFO-PR2-1(search-result-item 톤) 폴리시 + 주석 49키 정합 + 전 표면 최종 QA.

### 2026-06-02 — feat(theme): 다크모드 PR3 — 차트 런타임 테마 (useChartTheme) (#95)

- **slug**: `dark-mode-chart` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/95
- **요약**: feat(theme): 다크모드 PR3 — 차트 런타임 테마 (useChartTheme)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇
  > 
  > 다크모드 시리즈 **PR3 — 차트 런타임 테마**. recharts 차트(StockDailyChart: 캔들/거래량/MACD/RSI)가 다크에서 색이 안 바뀌던 문제 해결. recharts는 색을 문자열 prop으로 받아 CSS 변수 자동전환이 안 통하므로, 런타임에 `--fs-*`를 읽어 테마별 색을 주입한다.
  > 
  > PRD: `docs/prd/dark-mode.md`.
  > 
  > ## 어떻게
  > 
  > - **`hooks/utils/useChartTheme.ts`(신규)**: `useThemeStore`의 `resolvedTheme` 구독 + `getComputedStyle(documentElement)`로 `--fs-*` 런타임 read → `C`/`tooltipStyle`/`labelStyle`/`axisProps` 재생성. SSR/첫 렌더는 themeJson light 폴백, 마운트 후 swap. 테마 전환 시 새 객체 → recharts 리렌더.
  > - **`components/profile/chart/ChartThemeContext.tsx`(신규)**: recharts가 `shape`/`content`로 clone하는 `CandleBar`/`CandleTooltip`엔 props 주입이 어려워, StockDailyChart가 훅 1회 호출 → Provider로 차트 서브트리에 전달(getComputedStyle 중복 호출 회피).
  > - 툴팁 rgba(알파라 토큰화 불가)는 `resolvedTheme` 분기 — dark는 어두운 반투명 `rgba(29,38,48,0.85)`(surface-elevated 톤) + 밝은 보더.
  > - `chartTheme.ts` 삭제(훅으로 흡수), 소비처 전수 전환.
  > 
  > ## 검증
  > 
  > - **QA qa-passed** (`docs/qa/dark-mode.md` PR3 라운드): 차트 4종 다크 SVG 색이 `--fs-chart-*`/`--fs-signal-*`와 1:1 일치(런타임 read 성공). 캔들 상승 #f47171(6.56:1)/하락 #5b9bff(6.68:1), MACD/RSI/툴팁 가독. light 무회귀, 라이브 토글 reload 없이 즉시 swap.
  > - **Review approved**: hook 규칙 준수·SSR 가드·Context 적절성·무회귀(15토큰 1:1)·rgba 분기·chartTheme.ts 삭제 안전.
  > - typecheck/lint/build 0 에러.
  > 
  > ## 다음 작업
  > 
  > - **PR4 (메타/이미지)**: `app/layout.tsx` `viewport.themeColor` media 배열(light #ffffff / dark #0e141b) + ThemeProvider effect로 명시선택 시 `<meta name="theme-color">` 런타임 교체 + in-app 스플래시(`SplashScreen.tsx`·`splash-ios/route.tsx`) 다크. 파비콘/OG는 light 고정.
  > - **PR5 (검증/마감)**: 직타 hex 전수조사 + INFO-PR2-1(search-result-item 톤)·INFO-PR3-2(거래량 봉 저대비) 폴리시 검토 + 전 표면 최종 QA.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR4 (메타/이미지)**: `app/layout.tsx` `viewport.themeColor` media 배열(light #ffffff / dark #0e141b) + ThemeProvider effect로 명시선택 시 `<meta name="theme-color">` 런타임 교체 + in-app 스플래시(`SplashScreen.tsx`·`splash-ios/route.tsx`) 다크. 파비콘/OG는 light 고정.
  - **PR5 (검증/마감)**: 직타 hex 전수조사 + INFO-PR2-1(search-result-item 톤)·INFO-PR3-2(거래량 봉 저대비) 폴리시 검토 + 전 표면 최종 QA.

### 2026-06-02 — feat(theme): 다크모드 PR4 — themeColor 런타임 교체 + 스플래시 다크 (#96)

- **slug**: `dark-mode-meta` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/96
- **요약**: feat(theme): 다크모드 PR4 — themeColor 런타임 교체 + 스플래시 다크
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇
  > 
  > 다크모드 시리즈 **PR4 — 메타/이미지(themeColor + 스플래시)**. 자동 전환이 안 되는 메타/이미지 영역의 다크 대응. 사용자 확정 범위: in-app 스플래시까지 다크, 파비콘·OG는 light 고정.
  > 
  > PRD: `docs/prd/dark-mode.md`.
  > 
  > ## 어떻게
  > 
  > - **themeColor(상태바)**: `app/layout.tsx` `viewport.themeColor`를 light/dark media 배열(`#ffffff`/`#0e141b`)로 → system 자동 전환. 명시 선택(OS와 다를 때)은 `lib/store/themeStore.ts` `applyThemeMetaColor()`가 **별도 media 없는 `<meta name=theme-color>`를 런타임 교체**(문서 순서상 마지막+항상매칭이라 OS media를 덮음). FOUC 스크립트도 첫 페인트에 동일 처리.
  > - **in-app 스플래시**: `.splash-screen` `bg-surface dark:bg-surface-muted` — **light #ffffff(네이티브 스플래시·manifest 정합, 무회귀)** / dark #0e141b(앱 베이스 정합).
  > - **iOS startup image**: `app/splash-ios/route.tsx`에 `theme=dark` 분기(배경 #0e141b + 워드마크 #e6edf3), `APPLE_STARTUP_IMAGES`가 기기별 light/dark media 변형(dark는 `&theme=dark`).
  > - **light 고정**: 파비콘·OG·manifest·statusBarStyle(default 유지, 상태바 글자색은 iOS 적응형).
  > 
  > ## 검증
  > 
  > - **QA qa-passed** (`docs/qa/dark-mode.md` PR4 라운드): themeColor 정적 2태그 + 런타임 non-media 교체(media 2태그 보존, 충돌 0), FOUC 첫 페인트 적용, in-app 스플래시 dark #0e141b, iOS startup dark PNG(#0e141b/#e6edf3) 22변형, light 무회귀.
  > - **Review**: meta 우선순위 전략(`:not([media])` 덮어쓰기) 안전·SSR 이중가드·dark hex 토큰 정합·startup 페어링 정확. 지적된 B1(스플래시 light 회귀)은 `bg-surface dark:bg-surface-muted`로 수정 완료(light #ffffff 복원).
  > - typecheck/lint/build 0 에러.
  > 
  > ## 다음 작업
  > 
  > - **PR5 (검증/마감)**: 직타 hex 전수조사(brand-mark/splash-ios 의도 예외 목록화) + INFO-PR2-1(search-result-item 톤)·INFO-PR3-2(거래량 봉 저대비) 폴리시 검토 + 전 표면 최종 QA(라이트/다크/시스템 × 라우트) + 실기기 iOS standalone 상태바 확인. PRD §9 q2 런타임 교체는 applyThemeClass 단일 경유로 구현(effect 대신, 더 일관적).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR5 (검증/마감)**: 직타 hex 전수조사(brand-mark/splash-ios 의도 예외 목록화) + INFO-PR2-1(search-result-item 톤)·INFO-PR3-2(거래량 봉 저대비) 폴리시 검토 + 전 표면 최종 QA(라이트/다크/시스템 × 라우트) + 실기기 iOS standalone 상태바 확인. PRD §9 q2 런타임 교체는 applyThemeClass 단일 경유로 구현(effect 대신, 더 일관적).

### 2026-06-02 — feat(theme): 다크모드 PR5 — 전 표면 검증 + 폴리시(시리즈 마감) (#97)

- **slug**: `dark-mode-polish` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/97
- **요약**: feat(theme): 다크모드 PR5 — 전 표면 검증 + 폴리시(시리즈 마감)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇
  > 
  > 다크모드 시리즈 **PR5 — 전 표면 검증 + 마감(폴리시)**. 시리즈를 닫는 최종 검증 + 잔여 폴리시.
  > 
  > PRD: `docs/prd/dark-mode.md`.
  > 
  > ## 어떻게
  > 
  > - **search-result-item 다크 폴리시(INFO-PR2-1)**: 검색 드롭다운 결과 항목 `bg-surface`→`bg-surface-elevated`. 다크에서 항목(#161d26)이 패널(elevated #1d2630)보다 어두워 "박힌" 느낌을 패널과 같은 색으로 맞춰 해소. light는 elevated=surface=#ffffff라 무변경. DESIGN.md 스펙도 동기.
  > - **stale 주석 정정**: `inject-color-themes.mjs` 48→49키(surface-elevated 포함).
  > 
  > ## 검증 (시리즈 클로즈)
  > 
  > - **QA qa-passed** (`docs/qa/dark-mode.md` PR5 라운드 + 종합 클로즈):
  >   - **직타 hex 전수조사(AC-6)**: 실제 코드 hex 10건 전부 의도 예외(brand-mark·icon/OG light고정·viewport/FOUC·themeStore META·splash-ios ImageResponse), **신규 회귀 0**. themeColor/splash hex가 다크 토큰값과 1:1 동기.
  >   - **전 표면 스윕**: 7라우트 × light/dark × 데스크톱/모바일 = 28페이지 자동 대비 스캔 **sub-threshold 0**. 모달/드롭다운/드로어/토스트/스켈레톤/빈상태/에러/배지/포커스링/차트 툴팁 전부 가독.
  >   - **DESIGN.md 토큰 라이브 동기화**: surface-elevated 임시변경→sync→번들 반영→복원 검증.
  >   - **라이브 토글**: light↔dark↔system 차트 포함 즉시 반영.
  >   - **G1~G9 수용기준 전건 충족 매트릭스.**
  > - **Review approved**: components.css↔DESIGN.md 1:1, light 무회귀, focus 강조 보존, 주석 정확.
  > - typecheck/lint/build 0 에러, design:sync 49키 1:1·drift 0.
  > 
  > ## 다음 작업
  > 
  > - 다크모드 시리즈(PR1~5) 완료 — light/dark/system 3-state, 전 표면 시인성 무누락(WCAG AA), 차트 런타임 테마, 상태바/스플래시 다크.
  > - **잔여(후속 선택, 비차단)**: INFO-PR3-2(거래량 봉 다크 저대비 #7a3f3f/#35527a — 식별 가능, 디자이너 기호 시 명도 상향 여지). iOS standalone 실기기 상태바 글자색(adaptive) 최종 확인. 향후 toast 컴포넌트 신설 시 `bg-surface-elevated` 적용.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 다크모드 시리즈(PR1~5) 완료 — light/dark/system 3-state, 전 표면 시인성 무누락(WCAG AA), 차트 런타임 테마, 상태바/스플래시 다크.
  - **잔여(후속 선택, 비차단)**: INFO-PR3-2(거래량 봉 다크 저대비 #7a3f3f/#35527a — 식별 가능, 디자이너 기호 시 명도 상향 여지). iOS standalone 실기기 상태바 글자색(adaptive) 최종 확인. 향후 toast 컴포넌트 신설 시 `bg-surface-elevated` 적용.

### 2026-06-02 — feat(watchlist): 인라인 종목 검색 + 별 추가/제거 토글 (#100)

- **slug**: `watchlist-inline-search` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/100
- **요약**: feat(watchlist): 인라인 종목 검색 + 별 추가/제거 토글
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇
  > 
  > 관심종목 페이지의 "+ 종목 추가" 버튼·모달을 제거하고, **홈/종목분석처럼 상단 인라인 검색 + 종목별 별(추가/제거) 토글**로 교체.
  > 
  > ## 어떻게
  > 
  > - **`WatchlistSearch`(신규)**: 입력 → 하위 드롭다운 결과(홈과 동일한 `useQueryStockSearch` 재사용 + 6자리 코드 직접 추가). 각 행 = 좌 종목명·메타(정보, 비클릭) / 우 별 버튼.
  > - **`WatchlistStarButton`(신규)**: 빈 별(outline) ↔ 채운 별(filled, 앰버/골드) + 추가 시 **파티클 축하 애니메이션**(uiverse 참고). `checked=hasTicker`로 제어 → **이미 추가된 종목은 채운 별로 렌더**(자동 발화 없음), **추가 클릭에서만** 파티클 발화. 채운 별 클릭 → 제거(토글).
  > - **다중 추가 UX**: 별을 눌러도 드롭다운이 **안 닫힘**(별/행은 검색 컨테이너 내부) — **바깥 클릭(mousedown) 시에만** 닫힘.
  > - 행(별 제외)은 비클릭(정보 표시 전용). 마이페이지 3-state처럼 추가/제거 모두 검색에서 처리.
  > - 색·애니메이션은 `app/components.css`의 `.wl-star*`(토큰 `chart-signal`, hex 직타 0). `WatchlistAddModal` 삭제.
  > 
  > ## 검증
  > 
  > - typecheck / lint / build 0 에러.
  > - SSR: 검색 입력 렌더 + "+ 종목 추가" 버튼 제거 확인. CSS/keyframes 토큰 참조 생성 확인.
  > - 인터랙션(별 토글·파티클·다중 추가·바깥 클릭 닫힘)은 프리뷰에서 확인 필요.
  > 
  > ## 다음 작업
  > - 없음(독립 기능). 종목 상세 페이지에도 동일 별 토글 추가 검토 여지.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 없음(독립 기능). 종목 상세 페이지에도 동일 별 토글 추가 검토 여지.

### 2026-06-03 — feat(stock): 종목 상세 헤더에 관심종목 별 토글 추가 (#112)

- **slug**: `stock-detail-star-toggle` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/112
- **요약**: feat(stock): 종목 상세 헤더에 관심종목 별 토글 추가
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇
  > 
  > 종목 상세 페이지(\`/stock/[ticker]\`) 헤더의 **종목명·종목번호 옆에 관심종목 별(★) 토글**을 추가했다. 지금까진 상세를 보다가 관심종목에 담으려면 관심종목 페이지로 가서 다시 검색해야 했는데, 이제 상세에서 바로 담기/빼기가 가능하다.
  > 
  > #100 에서 만든 검색 결과 별과 **동일 UX**(빈 별 ↔ 채운 별, 추가 시 파티클 축하).
  > 
  > ## 어떻게
  > 
  > - **\`WatchlistStarButton\` 그대로 재사용** — \`added\`/\`onToggle\` 로 제어되는 기존 컴포넌트라 신규 컴포넌트·CSS **0건**.
  > - \`StockHeader\` 가 이미 쓰던 \`useWatchlistTickers\`(이름 표시용 \`getName\`)에서 \`hasTicker\`/\`addTicker\`/\`removeTicker\` 를 추가로 받아 토글 제어.
  > - 추가 시 **해결된 종목명을 함께 영구화**(디그레이드 행 식별용). 단 이름이 ticker 폴백이면 \`undefined\` 전달 → store 에 ticker 를 이름으로 저장하지 않음.
  > - 별은 종목명 + 종목번호 배지와 한 줄에 배치(\`inline-flex items-center gap-sm\`).
  > 
  > ## 안전성
  > 
  > - \`StockPageLayout\` 의 모바일/확대/기본 **3분기는 상호배타 렌더** → \`StockHeader\` 인스턴스가 한 번에 하나만 마운트. 레이아웃 전환 remount 시 \`useWatchlistTickers\` 가 localStorage(SSOT) 를 재동기화하므로 **desync 없음**. 페이지 내 다른 watchlist 소비처 0건 확인.
  > - 별 색·애니메이션은 전부 \`.wl-star*\`(토큰 \`chart-signal\`), hex 직타 0.
  > 
  > ## 검증
  > 
  > - typecheck / lint / build **0 에러**.
  > - 별 토글 인터랙션(파티클·추가/제거·관심종목 페이지와 상태 일치)은 프리뷰 확인 권장.
  > 
  > ## 다음 작업
  > 
  > - 없음(독립 UX 개선). 관심종목 페이지(#100)와 store 를 공유하므로 양쪽 상태 자동 일치.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 없음(독립 UX 개선). 관심종목 페이지(#100)와 store 를 공유하므로 양쪽 상태 자동 일치.

### 2026-06-06 — feat(signal): 매매 시그널 규칙 엔진 + 백테스트 검증 루프 (lib/signal/) (#113)

- **slug**: `signal-rule-engine` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/113
- **요약**: feat(signal): 매매 시그널 규칙 엔진 + 백테스트 검증 루프 (lib/signal/)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 로드맵 §4-3(숫자 판단 결정론적 분리) · §5.1(백테스팅) · §5.5(확률적 표현)의 토대 구현.
  > 
  > **3단계 보정 사이클을 완전히 완주한 PR**:
  > - 규칙 엔진 구현 → 12종목 아웃오브샘플 검증 → 진단(과다 진입) → 구조 재설계 → 비용 차감 후 흑자 확인
  > 
  > ### 핵심 구성
  > 
  > | 모듈 | 내용 |
  > |---|---|
  > | `lib/signal/` | 추세·모멘텀·거래량·변동성 4축 규칙 엔진 (`evaluateSignal`) |
  > | `lib/signal/backtest/` | Triple Barrier 라벨링 · 워크포워드 · attribution · metrics |
  > | `lib/signal/levels/` | 매물대(Volume Profile) · 스윙 고저 · 시장 구조 기반 TP/SL |
  > | `lib/utils/technicalIndicators.ts` | calcSMA · calcBollinger · calcADX · calcVolumeMA · crossover (추가) |
  > 
  > ### 백테스트 누적 개선 (12종목 OOS, net@0.3%)
  > 
  > ```
  > 매봉 진입 (baseline)         PF 0.92  avg -0.32%   (손실)
  > + 트리거 선별 + 쿨다운        PF 0.98  avg -0.05%   (손익분기)
  > + 비대칭 배리어 TP3×/SL1.5×  PF 1.15  avg +0.47%   (비용 전 흑자)
  > + 거래비용 0.3% 차감          PF 1.05  avg +0.17%   (비용 후 흑자)  ✅
  > ```
  > 
  > ### 주요 발견 (attribution 기반)
  > 
  > - ❌ **평균회귀 매수(볼린저 하단터치·RSI 과매도)**: 3종목 전부 역예측 — "떨어지는 칼날"
  > - ✅ **추세추종 컨플루언스(MACD 교차·골든크로스·거래량 급증)**: 일관 우수 (66~89% 적중)
  > - **시장 구조 TP/SL**: ATR 비대칭과 성능 동등 → UI 정보 표시·LLM 컨텍스트 주입 용도로 유효
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 종목 상세 '시그널 카드' UI 연결 (`useChartData` → `evaluateSignal` → 축별 게이지)
  - `workbench/analyze` 프롬프트에 `SignalResult` + 구조 레벨 주입 (§4-3 LLM 환각 제거)
  - 기간 확대 워크포워드 (2018~2020 등 하락 레짐 포함)

### 2026-06-06 — feat(stock): 종목 상세 기술적 시그널 카드 (#113 UI 연결) (#114)

- **slug**: `signal-card-ui` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/114
- **요약**: feat(stock): 종목 상세 기술적 시그널 카드 (#113 UI 연결)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PR #113(signal-rule-engine)에서 구현한 `evaluateSignal` 엔진을 종목 상세 화면에 라이브 연결.
  > 
  > ### 구성
  > 
  > - **`hooks/stock/useSignalResult`** — `useQueryStockChart("D", 200봉)` → `evaluateSignal` → `SignalResult`. 차트 데이터 캐시 공유, BFF 추가 호출 0건.
  > - **`components/profile/SignalCard`** — 액션 배지(BUY/HOLD/SELL) · 종합점수 · 동의도 · 레짐 · 4축 게이지 · 발화된 규칙 태그 · 면책 문구
  > - **`StockPageLayout`** 세 위치 삽입:
  >   - 모바일: 차트 바로 아래
  >   - 데스크탑 기본: 우측 컬럼 차트 아래
  >   - 데스크탑 확대: 기업정보 그리드 아래
  > 
  > ### 검증
  > 
  > - `npm run typecheck` ✅
  > - `npm run build` ✅
  > - `npm run lint` ✅
  > - dev 서버 `/stock/005930` 렌더 200 OK, 서버 에러 없음
  > 
  > ## 다음 작업
  > 
  > - `workbench/analyze` 프롬프트에 `SignalResult` 주입 (§4-3 LLM 환각 제거)
  > - 시그널 카드 디자인 리파인 (토큰 검토, 모바일 UX)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `workbench/analyze` 프롬프트에 `SignalResult` 주입 (§4-3 LLM 환각 제거)
  - 시그널 카드 디자인 리파인 (토큰 검토, 모바일 UX)

### 2026-06-08 — feat(stock): AI 최종 판단 — 시그널 데이터 + Claude CLI 웹 리서치 (#115)

- **slug**: `ai-signal-judgment` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/115
- **요약**: feat(stock): AI 최종 판단 — 시그널 데이터 + Claude CLI 웹 리서치
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 종목 상세 시그널 카드에 **"AI로 최종 판단"** 버튼 추가. 클릭 시 규칙 엔진이 계산한 4축 점수·레짐·동의도를 프롬프트에 직접 주입하고, Claude CLI가 웹 리서치로 최신 뉴스·공시·실적을 검색해 종합 판단을 반환한다.
  > 
  > ### 흐름
  > 
  > ```
  > 시그널 카드 "AI로 최종 판단" 버튼
  >   ↓ POST /api/stock/ai-signal
  > BFF: fetchStockDailyChart(200봉) → evaluateSignal → SignalResult
  >   ↓ 4축 점수·레짐·동의도를 user prompt에 주입
  > claude --print (60s, 웹 리서치 포함)
  >   ↓ AISignalResponse { verdict, reasoning, key_catalysts, risk_factors, ... }
  > SignalCard 인라인 결과 표시
  > ```
  > 
  > ### §4-3 LLM 환각 제거
  > 
  > - **숫자(점수·레짐·규칙)**: 결정론적 규칙 엔진이 계산, 프롬프트에 주입
  > - **설명 + 최신 맥락**: Claude가 웹 리서치 후 담당 → 가격 추정 환각 0
  > 
  > ### 구성 파일
  > 
  > | 파일 | 역할 |
  > |---|---|
  > | `app/api/stock/ai-signal/route.ts` | BFF — 서버사이드 신호 계산 + claude subprocess |
  > | `lib/types/stock/aiSignal.ts` | AISignalRequest / AISignalResponse 타입 |
  > | `lib/api/stock/aiSignal.ts` | axios 클라이언트 함수 |
  > | `hooks/stock/useMutationAISignal.ts` | TanStack Query mutation |
  > | `components/profile/SignalCard.tsx` | 버튼 + 4상태(로딩/에러/성공/재시도) |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 실제 로컬에서 claude CLI로 응답 확인 (웹 리서치 품질)
  - 응답 시간이 길면 타임아웃 조정 또는 스트리밍 적용
  - workbench analyze 프롬프트에도 SignalResult 주입 (§4-3 완전 적용)

---

### 2026-06-12 — [WIP] AI 멀티에이전트 분석 패널 전면 재설계 (main 직접 커밋)

- **slug**: `ai-analysis-panel`
- **author**: @HY0118
- **PR**: (main 직접 커밋 — PR 없음)
- **요약**: 8-에이전트 파이프라인(기술·뉴스·펀더멘탈 → 강세/약세 2라운드 토론 → 리서치·리스크·포트폴리오 매니저 → 최종 결정) + 풀스크린 패널 UI
- **현재 상태**: main 머지됨 (QA passed, reviewer approved)
- **주요 변경 파일**:
  - `app/api/stock/ai-analysis/route.ts` — SSE 스트리밍 BFF, 2라운드 토론 루프
  - `hooks/stock/useAIAnalysis.ts` — 패널 상태 훅 (open/resume/stop/minimize/reanalysis prompt)
  - `components/stock/AIAnalysisPanel.tsx` — 3열 카드 / VS 토론 / 최종결론 레이아웃
  - `lib/types/stock/aiAnalysis.ts` — DEBATE_ROUNDS=2, DebateMessage.round
- **다음 작업 후보**:
  - 진행 바 에이전트 pill에 `role="button"` + `tabIndex={0}` 추가 (키보드 접근성)
  - AI 패널 카피를 `lib/copy/stock/` 으로 분리 (i18n 대비)
  - `style={{ minHeight: 180 }}` 인라인 px → `min-h-[180px]` Tailwind 토큰으로 교체

### 2026-06-12 — feat(stock): AI 분석 개선 — 토큰 스트리밍·병렬화·UI 개선 (#116)

- **slug**: `ai-analysis-improvement` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/116
- **요약**: feat(stock): AI 분석 개선 — 토큰 스트리밍·병렬화·UI 개선
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > AI 멀티에이전트 분석 시스템의 성능·UX 개선 및 버그 수정.
  > 
  > ## 변경 내용
  > 
  > - **Phase 1**: `isBullThisRound` 버그 수정 — R1 스트리밍 중 R2 플레이스홀더 중복 노출 제거
  > - **Phase 2**: `DEBATE_R2` 타임아웃 180s → 300s 상향 + `market/news/fundamentals` 병렬화 (`Promise.allSettled`)
  > - **Phase 3**: `execFile` → `spawn + stream-json` 전환으로 실제 토큰 스트리밍 구현
  > - **UI 개선**: PM 카드 Row3 제거 → 하단 최종 결론으로 통합
  > - **UI 개선**: `UNDERWEIGHT` 재진입 구간(파란색, 음수%) 표시
  > - **UI 개선**: 최종 결론 도착 시 자동 하단 스크롤
  > - **UI 개선**: 헤더 ticker → 종목명 표시 (`useQueryStockPrice`)
  > - **UI 개선**: 분석 카드 진행 메시지 2.4초 순환
  > 
  > ## 다음 작업
  > 
  > - PRD AC-3: `DEBATE_ROUNDS` JSDoc에 "bull+bear 교대 1쌍 = 1라운드" 정의 명시 (현재 미반영)
  > - PRD AC-5: `buildBullR2Prompt`/`buildBearR2Prompt` 전문 삽입 → 요약/핵심 발췌 전달 방식으로 개선 (PRD §3-3 — 현재 미반영)
  > - `_open` 미사용 변수 lint 경고 제거 (`AIAnalysisPanel.tsx` L572)
  > - 실측 완주 검증 (AC-7): 로컬 환경에서 전체 파이프라인 실행 후 `✗` 로그 0건 확인
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PRD AC-3: `DEBATE_ROUNDS` JSDoc에 "bull+bear 교대 1쌍 = 1라운드" 정의 명시 (현재 미반영)
  - PRD AC-5: `buildBullR2Prompt`/`buildBearR2Prompt` 전문 삽입 → 요약/핵심 발췌 전달 방식으로 개선 (PRD §3-3 — 현재 미반영)
  - `_open` 미사용 변수 lint 경고 제거 (`AIAnalysisPanel.tsx` L572)
  - 실측 완주 검증 (AC-7): 로컬 환경에서 전체 파이프라인 실행 후 `✗` 로그 0건 확인

### 2026-06-12 — refactor(stock): AI 분석 패널 코드 모듈화 — 컴포넌트 분리·서버 추출·훅 정리 (#118)

- **slug**: `ai-panel-refactor` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/118
- **요약**: refactor(stock): AI 분석 패널 코드 모듈화 — 컴포넌트 분리·서버 추출·훅 정리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경 요약
  > 
  > 순수 리팩토링 PR — 동작 변경 없음.
  > 
  > - **Phase 1 — 컴포넌트 분리**: `AIAnalysisPanel.tsx` 1,059줄 → 461줄. 7개 인라인 컴포넌트를 `components/stock/ai-analysis/` 하위로 분리. `AnalystCard`에 `React.memo()`, `DebateSection`에 `useMemo(debate.filter)` 적용.
  > - **Phase 2 — 서버 모듈화**: `route.ts` 1,115줄 → 411줄. `invokeClaudeAgentStream` → `lib/server/claudeAgent.ts`, `AGENT_PROMPTS`/`AnalysisState`/디베이트 유틸 → `lib/prompts/stock/aiAnalysis.ts` 추출.
  > - **Phase 3 — 훅 정리**: `handleEvent`·`stop()` 중복 resumeKey 매핑을 `getResumeKey()` 순수 함수로 단일화(`lib/types/stock/aiAnalysis.ts`).
  > 
  > ## 파일 변경 요약
  > 
  > | 파일 | 전 | 후 |
  > |------|---|---|
  > | `components/stock/AIAnalysisPanel.tsx` | 1,059줄 | 461줄 (−57%) |
  > | `app/api/stock/ai-analysis/route.ts` | 1,115줄 | 411줄 (−63%) |
  > | `hooks/stock/useAIAnalysis.ts` | 333줄 | 324줄 |
  > | `components/stock/ai-analysis/` (7개 신규) | — | 597줄 |
  > | `lib/server/claudeAgent.ts` (신규) | — | 163줄 |
  > | `lib/prompts/stock/aiAnalysis.ts` (신규) | — | 544줄 |
  > 
  > `npx tsc --noEmit` 에러 0 확인.
  > 
  > ## 다음 작업
  > 
  > - 차트 후속: W3 캔들바 wickRange Y좌표 육안 QA (장대봉/상한가)
  > - MACD/RSI 워밍업 fetch 구현 (`WARMUP_DAYS` 앞당겨 지표 항상 표시)
  > - investor flow `0억` 표시 버그 수정
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 차트 후속: W3 캔들바 wickRange Y좌표 육안 QA (장대봉/상한가)
  - MACD/RSI 워밍업 fetch 구현 (`WARMUP_DAYS` 앞당겨 지표 항상 표시)
  - investor flow `0억` 표시 버그 수정

### 2026-06-12 — fix(flow): 수급 순매수 0억 표시 버그 수정 (#119)

- **slug**: `fix-investor-flow-zero-amount` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/119
- **요약**: fix(flow): 수급 순매수 0억 표시 버그 수정
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경 요약
  > 
  > 홈 수급 Top10 위젯에서 외국인/기관 순매수 금액이 `0억`(실제 `0.0억`)으로 표시되는 버그 수정.
  > 
  > ## 원인
  > 
  > KIS API `frgn_ntby_tr_pbmn` / `orgn_ntby_tr_pbmn` 필드가 빈 문자열로 반환되면
  > `toNumber("")` → `0` → `formatNetBuyAmount(0)` → `"0.0억"` 출력.
  > `0`은 실제 순매수 0이 아닌 미확인 데이터 폴백값이므로 `-`로 표시해야 함.
  > 
  > ## 변경 내용
  > 
  > `lib/utils/formatNetBuy.ts` — `formatNetBuyAmount(0)` 시 `"-"` 반환 조건 추가 (1줄).
  > 
  > 표면 A (홈 Top10) / 표면 B (종목 수급 추이) 공용 포맷터이므로 양쪽 모두 수정됨.
  > 
  > ## 다음 작업
  > 
  > - MACD/RSI 워밍업 fetch 구현
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - MACD/RSI 워밍업 fetch 구현

### 2026-06-12 — feat(stock): AI 패널 리서치 매니저·트레이더 2-col 한 줄 배치 (#120)

- **slug**: `ai-panel-rm-trader-inline` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/120
- **요약**: feat(stock): AI 패널 리서치 매니저·트레이더 2-col 한 줄 배치
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경 요약
  > 
  > AI 분석 패널에서 리서치 매니저(Row 3)·트레이더(Row 4)가 각각 full-width로 세로 나열되던 것을 2-col 그리드 한 줄로 병치.
  > 
  > - 모바일(`< md`): 기존대로 세로 스택
  > - 데스크탑(`md+`): 리서치 매니저 | 트레이더 나란히
  > - 트레이더 "🧠 심층 추론" 배지 위치 유지
  > - 한쪽이 아직 pending이면 dashed 플레이스홀더로 자리 확보
  > 
  > ## 다음 작업
  > 
  > 없음
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  없음

### 2026-06-12 — feat(stock): AI 패널 토론 구분선 강화 + PM 핵심 정보 볼드 (#121)

- **slug**: `ai-panel-debate-bold-ui` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/121
- **요약**: feat(stock): AI 패널 토론 구분선 강화 + PM 핵심 정보 볼드
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경 요약
  > 
  > **토론 UI**
  > - R1/R2 라벨: `text-[9px] text-slate-300` → `text-[10px] text-slate-500` (더 진하게)
  > - 세로 구분선: `w-px bg-slate-200` → `w-0.5 bg-slate-400` (굵고 진하게)
  > - 그리드 행: `items-start` → `items-stretch` → 선이 카드 높이 전체만큼 연장
  > 
  > **PM 결과 볼드**
  > - `FinalVerdictCard`에 `InlineBold` 헬퍼 추가 — `**text**` → `<strong>` 인라인 렌더링
  > - `reasoning`, `entry_strategy`, `short_term_outlook`, `mid_term_outlook` 4개 필드에 적용
  > - PM 시스템 프롬프트에 핵심 정보(매수/매도 판단·목표가·손절) `**굵게**` 표기 지시 추가
  > 
  > ## 다음 작업
  > 
  > 없음
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  없음

### 2026-06-15 — feat(stock): Claude·Codex AI 분석 선택 기능

- **slug**: `codex-ai-analysis`
- **반영 브랜치**: `main`
- **요약**:
  - 종목 헤더와 AI 분석 패널에서 Claude/Codex 공급자를 명시적으로 선택할 수 있도록 UI 분리
  - 최신 12에이전트 병렬·순차 혼합 파이프라인, 토론, 결정 이력, 중지·재개 기능에 provider 전달
  - Codex CLI를 읽기 전용·비대화형·임시 세션으로 실행하는 서버 전용 어댑터 추가
  - 뉴스·공시·펀더멘털·SNS 분석처럼 웹 조사가 필요한 에이전트에만 Codex 검색 활성화
  - PRD·DESIGN·QA 문서와 로컬 실행 환경변수 예시 추가
- **검증**:
  - 테스트 251개 통과, 1개 환경 의존 테스트 스킵
  - 타입 검사, 린트, Next.js 프로덕션 빌드 통과
  - `/stock/005930`에서 Claude/Codex 버튼 렌더링 및 브라우저 콘솔 오류 없음 확인
  - Codex 실제 호출로 리서치 매니저 완료 및 리스크 단계 진입까지 확인
- **운영 주의사항**:
  - 각 개발자는 로컬에서 `codex login`을 별도로 수행해야 한다.
  - `.codex/`와 Codex 인증 정보는 개인 로컬 설정이므로 Git에 포함하지 않는다.
  - 전체 12에이전트 실행은 10분 이상 걸릴 수 있고 모델 토큰 사용량이 크다.
  - Codex CLI는 완료 결과를 한 번에 전달하며 Claude와 동일한 토큰 단위 스트리밍은 제공하지 않는다.
  - CLI subprocess 기반이므로 Vercel에서는 기존 정책대로 503을 반환하고 로컬 환경에서만 실행한다.
- **관련 문서**:
  - `docs/prd/codex-ai-analysis.md`
  - `docs/design/codex-ai-analysis.md`
  - `docs/qa/codex-ai-analysis.md`

### 2026-06-15 — feat(stock): AI 분석 진입 공급자 선택(chooser) + 로컬 CLI 감지 (#122)

- **slug**: `ai-provider-chooser` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/122
- **요약**: feat(stock): AI 분석 진입 공급자 선택(chooser) + 로컬 CLI 감지
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 종목 상세(`/stock/[ticker]`)의 AI 종합분석 진입 UX를 개편한다. 기존 `[AI 분석 | Claude | Codex]` 세그먼트 컨트롤(3개가 다 버튼처럼 보이고, 누르면 즉시 실행)을 **단일 "AI 종합분석" 버튼 → 패널 내 공급자 선택(chooser)** 흐름으로 바꾸고, 로컬에 설치된 CLI만 선택지로 제시한다.
  > 
  > ## 변경 내용
  > 
  > **진입 흐름**
  > - 헤더: 세그먼트 → 단일 "AI 종합분석" 버튼(#114 원본 톤 복원). 클릭 시 패널만 열고 자동 실행 X.
  > - `ProviderChooser`: 로딩 / 조회실패(재시도) / Vercel·미설치(안내) / 1개(확인) / 2개(카드) 분기. PC 가로형·모바일 세로 2열 반응형.
  > - 공급자 선택은 chooser로 일원화 → 패널 헤더 토글 제거.
  > 
  > **서버**
  > - `lib/server/ai/detectCli`: PATH/경로 기반 fs 감지(프로세스 spawn 없음, 30s TTL, 실제 호출 경로와 동일 env 기본값). 응답은 boolean/키만 노출(경로 미노출).
  > - `GET /api/stock/ai-analysis/providers`: `{vercel, providers, available}`, `no-store`. Vercel은 항상 0개.
  > - `isVercelEnv` 4곳 중복 → `lib/server/env`로 공용화(503 가드 동작 무회귀).
  > 
  > **패널 폴리시**
  > - 접기/펼치기 제거(X만), 헤더 바 높이 축소, "AI 종합분석" 서브타이틀 제거.
  > - 실행 중 공급자 배지(amber/emerald) + 현재 진행 에이전트 기준 상태 메시지.
  > - 패널/스크림이 상단 navbar(지수·테마토글)를 안 가리게 위치 조정(미세 4px 겹침).
  > - 종목 간 이동 시 진행 스트림 abort + 상태 초기화(잘못된 종목에 결정 저장 방지).
  > 
  > ## 점검
  > - 역할별 순차 점검(UX·FE·QA·Reviewer) 반영, QA 리포트: `docs/qa/ai-provider-chooser.md`(경량 트랙).
  > - `tsc` / `lint` / `build` 통과. `GET /providers` 실호출 계약 확인. 단일/2개 분기 dev 시각 확인(codex env 임시 주입).
  > 
  > ## 다음 작업
  > - codex CLI 실제 설치 환경에서 2개 분기 end-to-end(실분석) 검증 — 현재 로컬엔 claude만 설치.
  > - 공급자 3개 이상 확장 시 chooser `grid-cols-2` 및 `PROVIDER_STYLE` 재검토.
  > - chooser 로딩/안내 상태 `aria-live` 보강(스크린리더 전이 안내) — 우선순위 낮음.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - codex CLI 실제 설치 환경에서 2개 분기 end-to-end(실분석) 검증 — 현재 로컬엔 claude만 설치.
  - 공급자 3개 이상 확장 시 chooser `grid-cols-2` 및 `PROVIDER_STYLE` 재검토.
  - chooser 로딩/안내 상태 `aria-live` 보강(스크린리더 전이 안내) — 우선순위 낮음.

### 2026-06-15 — feat(ai-analysis): 구조화 감성(SNS 정형 감성 + PM confidence 정량 반영) (#124)

- **slug**: `ai-sentiment-structured` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/124
- **요약**: feat(ai-analysis): 구조화 감성(SNS 정형 감성 + PM confidence 정량 반영)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 레퍼런스 `TauricResearch/TradingAgents`의 `SentimentReport` 패턴을 우리 멀티에이전트 AI 분석에 이식한다. SNS 분석가(`social`)가 자유서술 리포트 끝에 **파싱 가능한 정형 감성 블록**(7단계 밴드 · 0~10 점수 · 신뢰도 · 한줄요약)을 동봉하고, 서버가 정규식으로 파싱해 새 `sentiment` SSE 이벤트로 발행한다. 별도 LLM 호출·외부 API 추가 0(토큰·레이턴시 증가 0), 블록 누락 시 graceful 폴백.
  > 
  > PRD: `docs/prd/ai-sentiment-structured.md` · DESIGN: `docs/design/ai-sentiment-structured.md`
  > 
  > ## 변경 내용
  > 
  > - **구조화 감성 풀 파이프라인**
  >   - social 프롬프트: 정형 감성 블록(`<!-- SENTIMENT ... -->`) 출력 지시 + 내러티브 품질 가이드
  >   - route.ts: `parseSentimentBlock`/`stripSentimentBlock`(한글 라벨 화이트리스트→코드, score 0~10 clamp) → `sentiment` 이벤트 발행, 마커 strip 후 clean report 발행, 재개 시 재파싱 복원
  >   - 타입: `SentimentBand`(7단계)·`SentimentConfidence`·`SentimentReport` + `AIAnalysisEvent` variant
  >   - PM 프롬프트: 정형 감성 한 줄 주입 + confidence 산출에 "감성↔verdict 정합" 반영 (**verdict 가중 X — confidence에만**)
  >   - UI: `SentimentBadge`(밴드 라벨 1차 + 점수/10 보조 + 신뢰도 병기, 과신 방지·신뢰도 low 약화), social 카드에만 연결
  >   - 카피: `COPY.sentiment` (7단계 한글 라벨·신뢰도·과신 방지 문구), 인라인 한글 0
  >   - 회고: `aiDecisionStore`에 `sentiment_score`/`sentiment_band` 동반 저장
  > - **시세 신선도 가드** (부가): 최신 일봉이 `STALE_MAX_DAYS=10` 초과 노후면 분석 조기 중단(콜드스타트·휴장 시 옛 가격 분석 방지)
  > - **bull/bear 프롬프트 버그 수정** (부가): 깨진 템플릿 `${"{target}"}` 리터럴 노출 제거
  > 
  > ## 결정 사항 (PRD §9 RESOLVED)
  > 
  > - q1 밴드 단계 = **7단계** (색은 5톤으로 묶고 라벨로 세분, 한국 관례 긍정=빨강/부정=파랑)
  > - q2 표기 = **점수+신뢰도 병기** (과신 방지)
  > - q3 PM 연결 = **confidence에만** (감성=역지표 가능 보조신호, over-weighting 방지)
  > - q4 회고 저장 = **MVP 포함** (저장만)
  > 
  > ## 품질 게이트
  > 
  > - `typecheck` ✅ · `lint` ✅ · `build` ✅ · `test` 202통과 (실패 1건은 사전존재 `app/api/market/indices` 라이브 네트워크 테스트, 본 변경 무관)
  > - **미검증**: 실제 LLM 라운드트립(블록 형식 준수·배지 렌더)은 로컬 `next dev` + AI CLI 환경 필요 → QA 단계 라이브 확인 권장
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - QA: 로컬 `next dev` + claude/codex CLI로 감성 블록 라이브 발행률·배지 렌더(두 뷰포트)·PM confidence 정합·신선도 가드 회귀 스폿체크 (AC-3/8/12)
  - 후속: 감성 추이 차트화(회고 데이터 누적 후 별도 PRD), 외부 감성 데이터 소스 연동, 다른 분석가(news/fundamentals) 정형화 트랙
  - 신선도 가드 임계값(`STALE_MAX_DAYS=10`) 실운영 모니터링 — 연휴 직후 오탐 시 영업일 기준으로 조정

### 2026-06-16 — feat(ai-analysis): 종목별 PM 최종 결론 공유 upsert (진행 중)

- **slug**: `ai-decision-upsert` · **branch**: `feature/ai-decision-upsert`
- **요약**: AI 종합분석의 포트폴리오 매니저 최종 결론을 Supabase `ai_analysis_decisions`에 ticker 기준 upsert하고, 저장된 이전 결론이 있으면 패널 첫 화면에서 먼저 보여준다.
- **현재 상태**: 조건부 통과 — Supabase env/테이블 연결 확인 완료, 실제 PM final 저장 라운드트립은 분석 완료 후 확인 필요.
- **주요 변경**
  - 클라이언트 로컬 결정 저장소 제거, 공유 저장은 서버 BFF/Supabase REST로 이동.
  - `GET /api/stock/ai-analysis/decision` 추가.
  - 분석 POST route가 이전 결론을 서버에서 재조회해 PM system prompt에만 주입.
  - PM final 이후 ticker 기준 upsert. Supabase 미설정/저장 실패는 분석 실패로 전파하지 않음.
  - 패널 UI에 이전 결론 카드 + "이전 결론 참고해 오늘 다시 분석" / "다른 AI 선택" 액션 추가.
- **검증**
  - 단위 테스트: `lib/api/stock/__tests__/aiAnalysis.test.ts`, `lib/server/ai/__tests__/decisionStore.test.ts`, `lib/server/ai/__tests__/agentCli.test.ts` 통과.
  - 전체 테스트: `npm test` 40 files passed, 257 tests passed, 1 skipped.
  - `npm run typecheck`, `npm run lint`, `npm run build` 통과.
  - `npm run dev` + `/stock/005930` 브라우저 확인: 이전 결론 없음 상태에서 기존 공급자 선택 UI 노출.
  - `GET /api/stock/ai-analysis/decision?ticker=005930`: `200 OK`, `{"configured":true,"decision":null}`.
  - Supabase REST `ai_analysis_decisions` 조회: `HTTP 200`, 빈 배열.
  - 브라우저 패널: 저장된 이전 분석 조회 로딩 후 이전 결론 없음 상태에서 Codex 공급자 선택 UI 노출.
- **다음 작업**
  - 실제 AI 분석 완료 후 PM final upsert 및 저장 결론 있음 분기 라운드트립 확인.

### 2026-06-17 — feat(ai-analysis): 심리 한 줄 요약 노출 + 헤더 티커 구분선 fix (#125)

- **slug**: `ai-sentiment-summary-surface` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/125
- **요약**: feat(ai-analysis): 심리 한 줄 요약 노출 + 헤더 티커 구분선 fix
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 머지된 #124(구조화 감성)의 후속 UX 폴리시 + 헤더 버그 1건.
  > 
  > ## 변경 내용
  > 
  > ### feat — SNS 분석가 심리 한 줄 요약(summary) 노출
  > - 그동안 파싱·저장만 되고 화면 어디에도 안 쓰이던 `SentimentReport.summary`(심리 한 줄 결론)를 UI에 연결 (#124 리뷰어 후속 메모 #1 해소)
  > - **미리보기**: SNS 분석가 카드가 리포트 서두 인사말("이제 …작성하겠습니다") 대신 summary 한 줄을 결론 톤으로 표시 (summary 없으면 기존 동작 유지 — 폴백)
  > - **전체보기**: 오버레이 상단에 "심리 한 줄 요약" 하이라이트 콜아웃 추가 후 원문 마크다운
  > - 변경: AnalystCard / CardDetailOverlay(highlight prop) / AIAnalysisPanel(배선) / lib/copy
  > 
  > ### fix — 헤더 마켓 티커 S&P 500 그룹 구분선
  > - `t.code` 실제값은 `"S&P 500"`(MarketTicker 레이어)인데 `"SPX"`(원시 지수 코드)로 비교해, 국내↔해외 그룹 구분선이 렌더되지 않던 버그 수정
  > 
  > ## 품질 게이트
  > - `typecheck` ✅ · `lint` ✅ · `build` ✅
  > 
  > ## 다음 작업
  > - 라이브 확인: 종목 분석 시 SNS 카드 미리보기에 summary 노출 + 전체보기 콜아웃 렌더(두 뷰포트)
  > - 후속(미해소): 신선도 가드 영업일 기준 전환 검토(#124 리뷰어 메모 #2), 타 분석가 카드 서두 필러 개선(범위 외)
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 라이브 확인: 종목 분석 시 SNS 카드 미리보기에 summary 노출 + 전체보기 콜아웃 렌더(두 뷰포트)
  - 후속(미해소): 신선도 가드 영업일 기준 전환 검토(#124 리뷰어 메모 #2), 타 분석가 카드 서두 필러 개선(범위 외)

### 2026-06-17 — feat(ai-analysis): 신선도 가드 영업일 기준 전환 (연휴 오탐 제거) (#127)

- **slug**: `freshness-guard-business-days` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/127
- **요약**: feat(ai-analysis): 신선도 가드 영업일 기준 전환 (연휴 오탐 제거)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > #124 리뷰어 후속 메모 #2 해소. AI 분석의 시세 신선도 가드를 **달력일 → 영업일(평일) 기준**으로 전환해, 긴 연휴 직후 정상 데이터를 오탐하던 위험을 제거한다.
  > 
  > ## 배경
  > 
  > - #124에서 넣은 신선도 가드는 최신 일봉이 오늘로부터 `STALE_MAX_DAYS=10` **달력일** 초과 노후면 분석을 조기 중단(콜드스타트·휴장 시 옛 가격 분석 방지).
  > - 한국 긴 연휴(설·추석 + 주말)는 휴장이 최장 ~9일까지 늘어나, 10달력일 임계에 근접 → 연휴 직후 정상 데이터(최신봉=연휴 전 마지막 거래일)를 막을 오탐 위험.
  > 
  > ## 변경
  > 
  > - `lib/utils/businessDays.ts` 신규 — `businessDaysBetween(from, to)`: 주말(토·일) 제외 평일 카운트. **공휴일 캘린더는 두지 않음**(매년 유지보수 비용) — 이 프로젝트의 `flowSnapshotStore`("12달력일=7영업일+여유, 마진으로 공휴일 흡수") 패턴과 정합.
  > - `route.ts`: 가드를 `STALE_MAX_BUSINESS_DAYS=7` 영업일 기준으로 교체. 주말 자동 제외 + 연휴 소수 공휴일(~3평일)은 마진이 흡수 → 오탐 없음. 콜드스타트(수 주 노후)는 다수 영업일로 정상 차단.
  > - `lib/utils/__tests__/businessDays.test.ts` 신규 — 단위테스트 7건(같은날·미래·금→월·주말만·콜드스타트 등, 요일 전제 실측 확인).
  > 
  > ## 품질 게이트
  > 
  > - typecheck · lint · build ✅ · test 264 passed / 0 failed (+7)
  > 
  > ## 다음 작업
  > 
  > - 운영 모니터링: 실제 연휴 직후 가드 오탐/누락 로그 확인. 만약 비정상 거래정지 종목 등에서 과탐이 보이면 임계(7) 조정.
  > - 신선도 가드는 이제 영업일 기준 — 추가 공휴일 정밀화(캘린더)는 오탐 관측 시에만 검토.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 운영 모니터링: 실제 연휴 직후 가드 오탐/누락 로그 확인. 만약 비정상 거래정지 종목 등에서 과탐이 보이면 임계(7) 조정.
  - 신선도 가드는 이제 영업일 기준 — 추가 공휴일 정밀화(캘린더)는 오탐 관측 시에만 검토.

### 2026-06-17 — feat(ai-analysis): 토큰 사용량 대시보드 + 분석 패널 백그라운드 유지 (#129)

- **slug**: `ai-usage-dashboard` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/129
- **요약**: feat(ai-analysis): 토큰 사용량 대시보드 + 분석 패널 백그라운드 유지
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > > **이 PR은 두 작업을 묶는다** (같은 AI 분석 도메인): ① 토큰 사용량 대시보드, ② AI 분석 패널 백그라운드 유지.
  > 
  > ---
  > 
  > ## ① AI 분석 분석가별 토큰 사용량 측정·대시보드
  > 
  > ### 요약
  > AI 종합 분석의 **분석가(agent)별 토큰 사용량을 측정·누적**하고 `/analyze` 대시보드에서 본다. 목적은 **토큰을 줄일 최적화 포인트 찾기**(모니터링은 수반).
  > 
  > claude CLI는 `result` 이벤트에 `usage`+`total_cost_usd`를 실어 보내는데 지금까지 버려지고 있었다 → 이걸 캡처해 기존 Supabase 연결로 누적한다.
  > 
  > ### 변경 사항
  > - **캡처**: `claudeAgent.ts` result 이벤트에서 usage·비용·모델 추출(반환 `{text, usage}`), `agentCli.ts`로 전파. codex는 `measured:false`(텍스트 경로 보존).
  > - **배선**: `route.ts`에 `runId`(분석 1회 묶음)·단계(A/B/C) 태깅, `runDebateLoop` bull/bear 라운드별 기록. 모두 fail-soft append(분석 스트림 차단 안 함).
  > - **저장**: `agentUsageStore.ts`(decisionStore 패턴) + `docs/sql/ai-agent-usage.sql` 신규 이력 테이블.
  > - **조회/화면**: BFF 집계 `GET /api/stock/ai-analysis/usage`(provider/agent별 평균·입력분해·캐시히트율) → `/analyze` 재활용. ★단계별 입력 추세(후단 누적 가시화) + 분석가별 막대 + 정렬 테이블 + provider 탭.
  > - **메뉴**: "AI 분석" 사이드 메뉴를 `/analyze` 활성 링크로 승격, "준비 중"(ComingSoonNavItem) 폐기.
  > - **문서**: `docs/ai-usage-dashboard.md` 인수 문서.
  > 
  > 대시보드는 Supabase 읽기 전용이라 **prod(Vercel)에서도 동작**. 분석 실행 자체는 기존대로 로컬 전용.
  > 
  > ### 수동 셋업 (머지 후/로컬)
  > - Supabase SQL Editor에서 `docs/sql/ai-agent-usage.sql` 1회 실행(테이블 생성). env는 기존 `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` 재사용.
  > 
  > ### 알려진 제약
  > - **codex 토큰 미측정** — codex CLI가 작업 머신에 없어 JSON usage 스키마 실측 불가. codex 실행분은 "측정 안 됨" 라벨(claude 평균에 안 섞임).
  > - "분석 1회 평균 비용" 카드는 근사치(bull/bear 라운드 중복분). 분석가별 표/차트는 정확.
  > 
  > ---
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Codex 토큰 캡처**: codex 설치 환경에서 `exec --json` usage 이벤트 파싱 추가 → `agentCli.ts` codex 분기 `measured:true`. 절차는 `docs/ai-usage-dashboard.md` §3 참고. claude 경로·텍스트 추출은 건드리지 말 것.
  - **Supabase 테이블 생성**: `docs/sql/ai-agent-usage.sql` 실행(미실행 시 토큰 저장만 skip, 분석은 정상).
  - (선택) per-run 정확 비용: BFF에 `sum(cost)/runCount` 추가해 "분석 1회 평균 비용" 근사치 보정.
  - (선택) 백그라운드 분석 진행 중 **다른 종목 패널을 연 상태**에서도 "다른 종목 분석 중" 인디케이터 노출(현재는 재열기 탭이 닫힘 상태에서만 진행 표시).

### 2026-06-17 — feat(analyze): 분석 결과 카드 탭 추가 (최신순 종목·상세 모달·카드별 토큰·검색) (#130)

- **slug**: `analyze-decision-cards` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/130
- **요약**: feat(analyze): 분석 결과 카드 탭 추가 (최신순 종목·상세 모달·카드별 토큰·검색)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 사이드 "AI 분석"(`/analyze`)의 역할을 넓혀, 기존 토큰 대시보드를 상위 탭 2개로 분리했습니다.
  > - **분석 결과**(기본): 지금까지 분석한 종목을 최신순 카드로. 클릭 시 결론 상세 모달 + 카드별 토큰/비용.
  > - **토큰 사용량**: 기존 분석가별 토큰 대시보드 그대로.
  > 
  > ## 변경
  > - **BFF** `GET /api/stock/ai-analysis/decisions` — `ai_analysis_decisions`(종목당 최신 1건 upsert) + `ai_agent_usage`(종목별 최신 run 토큰 합산). **DB 스키마 변경 없음.**
  > - **카드** — 방향 아이콘(강세 빨강/약세 파랑/중립 회색)·판정·확신도/유효기간/토큰 chip, 호버 시 `backdrop-blur` 오버레이 "전체 보기". 종목명은 `useQueryStockNames`(`stock.price` 쿼리키 공유로 중복호출 0)로 일괄 해석.
  > - **상세** — 모달(모바일 풀스크린/PC 와이드), `FinalVerdictCard` + `SentimentBadge`(헤더 pin) 재사용. 추가 페치 없음(목록 응답에 결론 전체 포함).
  > - **검색** — 공용 `@/components/ui/SearchInput` 재사용, 종목명·코드 클라이언트 필터. 탭 줄 우측 툴바(종목 수·새로고침)는 portal, 모바일 새로고침은 아이콘만.
  > - 전부 Supabase 읽기 전용 → prod(Vercel) 동작(분석 실행만 로컬 전용).
  > 
  > ## 검증
  > - `tsc --noEmit` · `eslint` · `next build` · `vitest`(264 passed) 통과.
  > - 로컬 end-to-end(실제 분석 실행→저장→카드/상세)는 로컬 CLI+Supabase 필요 — QA에서 별도 확인 필요.
  > 
  > ## 다음 작업
  > - end-to-end QA: 로컬에서 한두 종목 AI 분석 실행 → `/analyze` "분석 결과" 탭 카드(종목명·판정·토큰) → 상세 모달 → "토큰 사용량" 탭 회귀 확인. 카드 토큰 합이 `ai_agent_usage` 해당 종목 최신 run 합과 일치하는지 교차검증.
  > - (선택) 카드 토큰을 그 결론의 실행과 정확히 묶으려면 `ai_analysis_decisions.run_id` 추가(ALTER 먼저 → upsert/route 수정). 현재는 "종목별 최신 run" 휴리스틱.
  > - 종목명 검색의 cold-start 갭(이름 로드 전 코드 검색만 매칭) 개선 여지.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - end-to-end QA: 로컬에서 한두 종목 AI 분석 실행 → `/analyze` "분석 결과" 탭 카드(종목명·판정·토큰) → 상세 모달 → "토큰 사용량" 탭 회귀 확인. 카드 토큰 합이 `ai_agent_usage` 해당 종목 최신 run 합과 일치하는지 교차검증.
  - (선택) 카드 토큰을 그 결론의 실행과 정확히 묶으려면 `ai_analysis_decisions.run_id` 추가(ALTER 먼저 → upsert/route 수정). 현재는 "종목별 최신 run" 휴리스틱.
  - 종목명 검색의 cold-start 갭(이름 로드 전 코드 검색만 매칭) 개선 여지.

### 2026-06-17 — feat(ai-analysis): Codex 토큰 사용량 캡처 (#136)

- **slug**: `codex-token-usage` · **author**: @devbob0701
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/136
- **요약**: feat(ai-analysis): Codex 토큰 사용량 캡처
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PR #129 후속으로 Codex CLI의 실제 JSONL 이벤트를 파싱해 분석가별 토큰 사용량을 측정합니다.
  > 
  > ## 변경 사항
  > 
  > - `codex exec --json` 출력에서 최종 `agent_message` 본문 추출
  > - `turn.completed.usage`의 전체 입력·캐시 입력·출력 토큰 분리 저장
  > - 스키마 변경이나 usage 누락 시 본문 보존 + `measured:false` fail-soft 폴백
  > - 실측 스키마 기반 단위 테스트 및 QA 문서 추가
  > - Supabase `ai_agent_usage` DDL에 RLS 활성화 추가
  > - 실제 Supabase 프로젝트에 테이블·인덱스 생성 및 RLS 적용 완료
  > 
  > ## 검증
  > 
  > - Codex CLI `0.140.0-alpha.19` JSONL 실측
  > - `vitest run`: 267 passed / 1 skipped
  > - `tsc --noEmit`: 통과
  > - `eslint .`: 통과
  > - `next build`: 통과
  > - Supabase service-role REST 조회: HTTP 200
  > - anon 요청: RLS로 행 미노출
  > 
  > ## 영향
  > 
  > Codex provider 분석도 `/analyze` 대시보드의 입력·캐시·출력 토큰 집계에 포함됩니다. Codex CLI가 비용을 제공하지 않아 `cost_usd`는 null로 유지됩니다.
  > 
  > ## 다음 작업
  > 
  > - Codex provider로 실제 종합 분석 1회를 실행해 `provider='codex'`, `measured=true` 적재와 `/analyze` 렌더링을 확인합니다.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - Codex provider로 실제 종합 분석 1회를 실행해 `provider='codex'`, `measured=true` 적재와 `/analyze` 렌더링을 확인합니다.
  - 필요하면 Codex CLI가 비용 메타데이터를 제공하는 시점에 `cost_usd` 캡처를 추가합니다.

### 2026-06-18 — feat(stock): 경량 종목 스냅샷 엔드포인트 신설 (value-picks-validated PR-1) (#137)

- **slug**: `value-picks-validated` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/137
- **요약**: feat(stock): 경량 종목 스냅샷 엔드포인트 신설 (value-picks-validated PR-1)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇 / 왜
  > 
  > PRD `value-picks-validated` §3-A (PR-1, frontend 선행). value_picks 봇이 후보 종목별로 1회 호출해 **밸류트랩 룰**(유동성·수급추세·추세레짐)을 돌릴 결정적·저비용 read 스냅샷 엔드포인트 `GET /api/stock/snapshot?ticker=<6자리>` 신설. 기존 read 엔드포인트(`/price`·`/chart`·`/investors`)의 KIS 호출·매핑을 재사용·조합해 한 번에 반환한다.
  > 
  > PRD: `dev-manager-bot` 레포 `docs/prd/value-picks-validated.md` (§3-A, §5 AC-1~3).
  > 
  > ## AC-1~3 구현 위치
  > 
  > - **AC-1 (계약 충족)** — 최상위 필드(`ticker`/`name`/`market`/`asOf`/`price`/`valuation52w`/`marketCapKRW`/`foreignRatioPct`/`technical`/`investorTrend`) 전부 포함, 산출불가는 필드 생략이 아니라 `null`.
  >   - `lib/server/stock/snapshot.ts` `assembleSnapshot` — group 결과를 `StockSnapshot`(`lib/types/stock/snapshot.ts`)으로 합성. null 규약 보장.
  >   - 테스트: `lib/server/stock/__tests__/snapshot.test.ts` (`[AC-1]`), `app/api/stock/snapshot/__tests__/route.test.ts` (`[AC-1]`).
  > - **AC-2 (유동성·수급 핵심필드)** — `price.tradeAmountKRW = current*volume` 파생, `investorTrend.orgNetBuyAmountKRW`·`orgConsecutiveSellDays` 가 `fetchInvestorTrend` 집계로 채워짐.
  >   - `assembleSnapshot`(tradeAmountKRW·marketCapKRW), `aggregateInvestorTrend`(백만원→원 환산·연속 순매도 카운트).
  >   - 테스트: snapshot.test.ts `[AC-2]`, route.test.ts `[AC-2]`(기관 5일 연속 순매도 → `orgConsecutiveSellDays=5`).
  > - **AC-3 (컨벤션·폴백)** — 미설정 시 mock + `X-Data-Source: mock`, `ticker` 미지정 400, 부분 실패 시 200 + 산출 가능 필드만 + `X-Data-Source: kis-partial`.
  >   - `app/api/stock/snapshot/route.ts` — `isKisConfigured()` 게이트, ticker 정규식 400, `Promise.allSettled` 그룹별 부분 실패 흡수, 가격 그룹 전체 실패만 502, 타임아웃 시 `mock-timeout`.
  >   - 테스트: route.test.ts `[AC-3]` 7건(400 2종·mock·일봉/수급 부분실패·vts 시장 null·가격 그룹 전체 실패 502).
  > 
  > ## 라우트 전체 타임아웃 확정값
  > 
  > **8초** (`BFF_TIMEOUT_MS = 8_000`, `app/api/stock/snapshot/route.ts`). PRD §3-A-3 권장(8초 이내) + §3-B-2 봇 측 후보당 호출 타임아웃(8초)과 **정합**. 내부 KIS 호출은 `Promise.allSettled` 병렬, 타임아웃 시 mock degrade(`X-Data-Source: mock-timeout`).
  > 
  > ## 스냅샷이 묶는 KIS TR 수 (레이트리밋 고려)
  > 
  > 후보당 **최대 4 TR**:
  > 1. `inquire-price`(FHKST01010100) — 현재가·거래량·외국인지분·상장주수(시총·foreignRatio).
  > 2. `inquire-daily-itemchartprice`(FHKST03010100) — 일봉 ~400캘린더일(52주+이평/ADX 워밍업). 청크 분할 → 실제 **~3 콜**.
  > 3. `inquire-investor`(FHKST01010900) — 종목별 N일 수급. 실전·모의 둘 다 동작.
  > 4. `search-stock-info`(CTPF1002R) — 시장 구분(KOSPI/KOSDAQ). **prod 전용** → vts/미설정은 호출 생략·`market: null`.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR-2 (봇, 후행)**: 본 PR 머지 후 `dev-manager-bot` `feature/value-picks-validated` 에서 value_picks 검증·재탐색 루프 구현(§3-B, AC-4~9). 본 엔드포인트를 후보당 1회 호출(타임아웃 8초 정합) — 밸류트랩 임계값(§6)은 봇 코드 상수로 분리.
  - **2차 후속 PRD(비범위)**: 재무비율(PER/PBR/ROE/배당/이익성장) 실데이터 소스 추가(§7-2). 본 스키마는 최상위 객체 확장이 쉬운 평면 구조 — 2차에서 `fundamentals` 블록 추가 가능.
  - 운영 모니터링: prod 에서 후보당 ~6 KIS 콜 × 라운드 후보 수의 EGW00201(초당 한도) 빈도 관찰 — 잦으면 chart 청크/동시성 조정.

### 2026-06-19 — feat(scorecard): AI 판정 채점·적중률 집계 backbone (signal-scorecard PRD+구현) (#140)

- **slug**: `signal-scorecard` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/140
- **요약**: feat(scorecard): AI 판정 채점·적중률 집계 backbone (signal-scorecard PRD+구현)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > AI 멀티에이전트 최종 판정(FinalDecision)이 실제로 적중했는지 채점·집계하는 **측정 backbone(phase-1)** 을 추가한다. 분석은 만들고 버려지던 루프를, 결정시점 가격 캡처 → 영업일 경과 후 채점 cron → 차원별 적중률 집계 → 운영자 표로 닫는다.
  > 
  > - PRD(단일 진실원): `docs/prd/signal-scorecard.md` (본 PR 에 포함)
  > - 기존 `ai_analysis_decisions`(ticker PK upsert) 는 **비파괴 보존**, 채점은 신규 append 테이블 `signal_scorecard` 로 완전 분리.
  > 
  > ## 적중 판정 로직 (핵심)
  > 
  > 결정시점 대비 horizon 수익률 `r% = (horizon종가 − entry_close)/entry_close × 100` 와 임계 `T=2%` 로 **hit/miss/flat 3분류**(`lib/server/scorecard/scoring.ts`, 순수 함수):
  > 
  > | verdict 군 | hit | miss | 그 사이 |
  > |---|---|---|---|
  > | BUY · OVERWEIGHT | r ≥ +T | r ≤ −T | flat |
  > | SELL · REDUCE | r ≤ −T | r ≥ +T | flat |
  > | HOLD | \|r\| ≤ T | \|r\| > T | (flat 없음) |
  > | UNDERWEIGHT | r ≤ 0 | r > +T | flat |
  > 
  > - `entry_close` = `signal.asOf` 봉의 종가(D2 — horizon 종가와 동일 KIS 일봉 출처라 재현·정합).
  > - `hitRate = hit/(hit+miss)` — **flat 은 분모 제외**(방향은 맞췄으나 폭이 작은 케이스가 적중률을 왜곡하지 않게, D3).
  > - horizon 평가일이 휴장이면 직후 가장 가까운 영업봉 종가 사용. 봉 부재(상폐·장기 휴장)면 `skipped`. 평가 미도래면 `pending` 유지(다음 cron 재시도).
  > 
  > ## 확정 결정 반영 (D1~D7)
  > 
  > - **D1** 별도 append 테이블 `signal_scorecard`(uuid PK) — 동일 ticker 재분석은 새 행. `ai_analysis_decisions` 무회귀.
  > - **D2** entry = `signal.asOf` 봉 종가. 라이브가(`live_price`)는 보조 저장만(채점 미사용).
  > - **D3** 3분류 hit/miss/flat, hitRate flat 제외.
  > - **D4** **단일 디스패처** — `flow-snapshot` cron 슬롯 안에서 flow 스냅샷 후 scoring 순차 호출(`vercel.json` cron 1개 유지). 각 단계 독립 try/catch. 채점 로직은 `/api/cron/score-decisions` 독립 라우트로도 노출(공통 `runScoring`).
  > - **D5** 단일 prod Supabase 전제.
  > - **D6** 경량 내부 운영자 표 — `docs/rules/frontend.md` 컨벤션 준수(한글 카피·BFF·`cn`·디자인 토큰, 색/px 직타 0).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **QA(라이브)**: SQL 선적용 후 로컬 분석 1회 → `signal_scorecard` 행 확인(AC-1/2), `/dashboard/scorecard` 두 뷰포트 표·필터·빈/미설정 상태(AC-8), prod cron 1회 채점(AC-3~6) 라이브 검증.
  - **운영 모니터링**: `scorecard:cron:meta`(KV) 헬스 마커로 디스패처 ②채점 단계 정상 동작 확인. flow-snapshot 무회귀 주시.
  - **인접 slug**: phase-2 `proactive-briefing`(채점 결과 → 능동 브리핑·푸시 채널 결정)는 본 backbone 머지 후 별도 착수.

### 2026-06-22 — feat(signal): 90~130봉 graceful degradation — 불확실성 경고 + confidence 캡 (#143)

- **slug**: `signal-degraded-warmup` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/143
- **요약**: feat(signal): 90~130봉 graceful degradation — 불확실성 경고 + confidence 캡
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > 가격 데이터가 130봉 미만이어도 **90봉 이상이면 분석을 차단하지 않고** "데이터 부족·불확실" 경고와 함께 진행하고, confidence 를 낮춘다. 90봉 미만은 기존처럼 하드 에러. 신규 상장주(예: 케이뱅크)가 거래일 130일(~6개월)까지 분석을 전혀 못 받던 사각지대를 해소한다.
  > 
  > - PRD: `docs/prd/signal-degraded-warmup.md` (dev-manager-bot 레포)
  > - 경계 규칙(동결): `n < 90` 에러 / `90 ≤ n < 130` limitedData 분석 / `130 ≤ n` 풀 품질
  > 
  > ## 변경 요약 (5곳 + 테스트, 모두 trading-signal-frontend)
  > 
  > | 파일 | 변경 |
  > |---|---|
  > | `lib/signal/weights.ts` | `SOFT_MIN_BARS = 90` 추가. `MIN_BARS = 130` 의미를 "분석 차단 경계"→"풀 품질 경계"로 주석 갱신 |
  > | `lib/signal/engine.ts` | 하드 폴백 경계 `n < SOFT_MIN_BARS(90)`. `90 ≤ n < 130` 은 정상 평가 + `limitedData:true`. `n ≥ 130` 은 `limitedData:false`(기존 동일). limitedData 시 numeric confidence 에 상한 `Math.min(conf, 0.6)` 적용. **순수 함수 유지** |
  > | `lib/types/signal/index.ts` | `SignalResult` 에 `limitedData: boolean`, `bars: number` 추가. 하드 폴백 리턴 포함 모든 리턴 지점이 두 필드를 채움 |
  > | `app/api/stock/ai-analysis/route.ts` | `!warmupOk` 에러 문구 "데이터가 부족해 분석할 수 없어요. (최소 90봉 필요)" 로 갱신. `limitedData` 시 `signalSummary` 머리에 데이터 제한 경고 주입 + PM 에 `dataWarning` 직접 전달 |
  > | `lib/prompts/stock/aiAnalysis.ts` | PM 시스템 프롬프트 confidence 기준에 "데이터 제한 시 HIGH 금지(≤MEDIUM) + reasoning 에 불확실성 명시" 규칙 추가. `buildDataWarningContext` 로 PM user 프롬프트에 경고 블록 주입. 방향(BUY/HOLD/SELL)은 강제하지 않음 |
  > 
  > ### 두 confidence 구분 (PRD §1.3)
  > - **엔진 numeric confidence(0~1)**: engine.ts 의 `Math.min(conf, 0.6)` 캡 — 결정적 보조 수단. `signalSummary` 의 "동의도 N%" 를 눌러 LLM 에 데이터 제한을 간접 전달.
  > - **verdict confidence 라벨(HIGH/MEDIUM/LOW)**: 프롬프트가 1차 제어 — limitedData 마커 시 HIGH 금지.
  > - 둘은 상보적(중복 아님).
  > 
  > ## 테스트 결과
  > 
  > - 엔진 단위 테스트 18건 통과 (`lib/signal/__tests__/engine.test.ts`):
  >   - 경계값: `n=89`(하드 에러), `n=90/119/129`(limitedData:true·warmupOk:true·verdict 산출), `n=130/160/230`(limitedData:false)
  >   - confidence 캡: limitedData 시 `≤ 0.6`, 그리고 `= min(raw composite, 0.6)` 직접 대조(캡 의미 가드)
  >   - n≥130 회귀: confidence 무캡(= raw composite), 순수성(동일 입력 동일 출력)
  >   - 상수 가드: `SOFT_MIN_BARS=90`, `MIN_BARS=130` (off-by-one 방지)
  > - 전체 스위트: **356 passed / 1 skipped(라이브 백테스트)**
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - QA: 라이브 검증 1건 — 케이뱅크 등 90~130봉 종목 실분석 → reasoning 불확실성 문구 + verdict confidence ≤ MEDIUM 육안 확인. QA 리포트는 dev-manager-bot `docs/qa/signal-degraded-warmup.md`.
  - 인접 분기(별도 PRD, 본 건과 독립): (a) 신규 상장/데이터 제한 종목 분석 카드 배지 노출 UX(디자이너 합류 필요), (b) LLM 이 confidence 캡 지시를 반복 무시할 경우 서버에서 limitedData 시 verdict confidence ≤ MEDIUM 강제 clamp 후처리.

### 2026-06-22 — fix(analyze): PM 본문 영문 등급 용어 노출 차단 — 한글 라벨 강제 (#145)

- **slug**: `pm-korean-verdict-labels` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/145
- **요약**: fix(analyze): PM 본문 영문 등급 용어 노출 차단 — 한글 라벨 강제
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 재분석 결과 PM(포트폴리오 매니저) 카드 본문에 영문 등급 용어(`UNDERWEIGHT`/`OVERWEIGHT`/`Overweight` 등)가 한글 문장 안에 그대로 노출되던 문제를 수정한다. (예: "4일 전 UNDERWEIGHT에서 OVERWEIGHT로 상향", "분할 매수(Overweight)가 정석이다")
  > 
  > ## 원인
  > 큰 제목 등급 라벨은 `verdict` enum → `VERDICT_LABEL` 매핑으로 이미 한글화되어 있으나, 영문 용어는 PM이 자유서술 텍스트 필드(`reasoning`·`new_entry_strategy`·`holder_strategy`·`short_term_outlook`·`mid_term_outlook`)에 직접 써넣은 본문이었다. PM 시스템 프롬프트가 영문 등급 용어로 모델을 학습시켜 본문에 그대로 옮겨 쓰던 것.
  > 
  > ## 변경
  > - `lib/prompts/stock/aiAnalysis.ts` PM 시스템 프롬프트에 **한글 표기 원칙** 규칙 추가 — 위 텍스트 필드에서 영문 등급 enum(BUY·OVERWEIGHT·HOLD·UNDERWEIGHT·REDUCE·SELL) 및 괄호 영문 병기 금지, 한글 라벨(적극 매수·분할 매수·중립·신규 진입 주의·분할 매도·매도/회피)만 사용.
  > - `verdict` JSON 필드 값은 영문 enum 유지 → 프론트 `VERDICT_LABEL` 매핑 그대로 동작.
  > - 굵게 표기 예시 `**BUY 판단**` → `**적극 매수 판단**` 한글화(영문 강화 차단).
  > 
  > ## 영향
  > - 신규/재분석 결과부터 적용. 빌드·타입 영향 없는 프롬프트 문자열 변경.
  > - 이미 저장된 분석 카드는 재분석 시 반영(소급 변경 없음).
  > 
  > ## 다음 작업
  > - (선택) 이미 저장된 분석 카드의 영문 잔여 용어를 렌더 시점에 한글로 치환하는 정규화 유틸 검토 — `(Overweight)` 괄호 병기 제거 처리가 까다로워 이번 PR에서는 보류.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) 이미 저장된 분석 카드의 영문 잔여 용어를 렌더 시점에 한글로 치환하는 정규화 유틸 검토 — `(Overweight)` 괄호 병기 제거 처리가 까다로워 이번 PR에서는 보류.

### 2026-06-22 — feat(scorecard): 채점 결과 자가교정 — 신뢰도 캘리브레이션 표시 + PM 프롬프트 성적 주입(플래그 기본 OFF) (#147)

- **slug**: `scorecard-feedback` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/147
- **요약**: feat(scorecard): 채점 결과 자가교정 — 신뢰도 캘리브레이션 표시 + PM 프롬프트 성적 주입(플래그 기본 OFF)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > phase-1 `signal-scorecard`(PR #140) 가 쌓는 채점 적중률을 **판정으로 되먹여 자가교정 루프를 닫는다.** 확정 스코프: **(가) 신뢰도 캘리브레이션 [표시]** + **(나) PM 프롬프트 성적 주입 [플래그 뒤, 기본 OFF]**. 둘 다 min-n 게이트 + 데이터 게이팅(표본 부족 시 graceful no-op).
  > 
  > - PRD: [`docs/prd/scorecard-feedback.md`](docs/prd/scorecard-feedback.md)
  > - 상위: `signal-scorecard`(phase-1, 머지됨) 후속 phase-1.5.
  > 
  > ## 확정 스코프 / 핵심 결정
  > | 항목 | 값 |
  > |---|---|
  > | 캘리브레이션 표시 위치/문구 | `FinalVerdictCard` 모델 confidence 칩 아래 보정 칩 — `실측 적중률 N% (n=M)` / 부족 시 `실측 표본 부족` / 보정값 없으면 미노출 |
  > | 적중률 산식 | 전 horizon hit/miss 합산, hitRate=hit/(hit+miss)(flat 분모 제외, phase-1 D3 정합) |
  > | 플래그 이름/기본값 | env `SCORECARD_FEEDBACK_PROMPT`, **기본 OFF**("1"·"true"·"on" 만 ON, 서버 전용) |
  > | MIN_SAMPLE_N | **20** (상수 모듈 단일 조정점) |
  > | 데이터 경로 | 신규 read-only BFF `/api/scorecard/calibration` + 도메인 훅 |
  > 
  > **표시 전용 원칙(C3)**: 캘리브레이션은 모델 confidence·verdict 를 후처리로 바꾸지 않는다(별도 칩으로만 표시).
  > **무회귀**: 플래그 OFF(기본)면 PM 프롬프트 한 글자도 안 바뀌고 DB 조회조차 skip. 표본 0/부족이면 칩 미노출 + 주입 skip.
  > 
  > ## AC 체크리스트
  > - [x] AC-1 캘리브레이션 산출 정확성(전 horizon 합산·flat 분모 제외) — 단위 테스트
  > - [x] AC-2 min-n 게이트 경계(`sample==N`→true, `N-1`→false, 표본 0→null/false) — 단위 테스트
  > - [x] AC-3 BFF `/api/scorecard/calibration`(미설정/0건 200+빈 배열) — 빌드 라우트 등록 확인, QA 라이브 검증 예정
  > - [x] AC-4 판정 카드 보정 칩(3 사용처·3 상태) — 구현 완료, QA 라이브(두 뷰포트) 예정
  > - [x] AC-5 요약 빌더 n>=min-n 만 포함 — 단위 테스트
  > - [x] AC-6 빈 데이터 시 빈 문자열=주입 skip — 단위 테스트
  > - [x] AC-7 플래그 기본 OFF·무회귀 — 단위 테스트(`feedbackFlag`)
  > - [x] AC-8 lint·tsc·test·build 통과
  > 
  > ## 검증 결과 (실측)
  > - `npm run lint` — 통과(출력 없음, 오류 0)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - QA: 라이브 두 뷰포트로 보정 칩 3 사용처(라이브 최종/이전 결론/저장 결론 모달) × 3 상태(충분/부족/미노출) 검증, BFF 미설정·0건 graceful 확인. 플래그 OFF 분석 무회귀 확인.
  - 운영: 채점 표본이 MIN_SAMPLE_N(20) 이상 쌓인 뒤 운영자가 `SCORECARD_FEEDBACK_PROMPT` ON 전환 → 전환 후 confidence 캘리브레이션 개선 여부 모니터링.
  - 후속 slug `proactive-briefing`(phase-2): 이번 캘리브레이션·성적 데이터를 능동 푸시/브리핑 콘텐츠 소스로 연결.

### 2026-06-22 — fix(analyze): PM 본문 일반 영문 투자 용어도 한글로 — thesis·binary event 등 (#148)

- **slug**: `pm-korean-jargon` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/148
- **요약**: fix(analyze): PM 본문 일반 영문 투자 용어도 한글로 — thesis·binary event 등
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > PM(포트폴리오 매니저) 분석 카드 본문에 `thesis`·`binary event`·`catalyst` 같은 **일반 영문 투자 용어**가 한글 문장 안에 섞여 노출되던 문제를 수정한다. (예: "장기 thesis가 훼손된 단계", "2분기 실적이라는 이진(binary) 이벤트를 2~3주 앞둔")
  > 
  > ## 배경
  > 직전 PR #145 의 "한글 표기 원칙"은 verdict 등급 enum(OVERWEIGHT·UNDERWEIGHT 등)만 차단했고, 본문 서술에 쓰이는 일반 영문 jargon은 그대로 새어나왔다. 용어 자체는 맞지만 라틴 문자 영어가 한글에 안 풀린 채 노출돼 가독성이 떨어졌다.
  > 
  > ## 변경
  > - `lib/prompts/stock/aiAnalysis.ts` PM 시스템 프롬프트 "한글 표기 원칙"에 규칙 한 줄 확장:
  >   - 본문 서술은 모두 한국어 문장으로 작성, 라틴 문자 영어 투자 용어를 그대로 섞지 말고 한국어로 풀어 쓰기 (예: thesis → 투자 논거, binary event → 결과가 한쪽으로 크게 갈리는 이벤트, catalyst → 촉매·주가 동인, conviction → 확신, overhang → 매물 부담, re-rating → 밸류에이션 재평가, downside/upside → 하방/상방).
  >   - **예외**: 표준 기술 지표·재무 약어(RSI·MACD·ATR·PBR·PER·EV/EBITDA·ROE·ETF 등)와 ticker·고유명사는 그대로 사용 허용 — 이들은 한국 투자 문서에서 표준이고 무리하게 풀면 오히려 가독성 저하.
  > 
  > ## 영향
  > - 신규/재분석 결과부터 적용. 빌드·타입 영향 없는 프롬프트 문자열 변경(tsc exit 0).
  > - 이미 저장된 분석 카드는 재분석 시 반영(소급 변경 없음).
  > 
  > ## 다음 작업
  > - (선택) 리서치 매니저·트레이더 등 PM 외 프롬프트의 본문 영문 병기도 같은 원칙으로 확장 검토 — 현재는 사용자 노출 경로(PM JSON)에 한정해 PM만 처리.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) 리서치 매니저·트레이더 등 PM 외 프롬프트의 본문 영문 병기도 같은 원칙으로 확장 검토 — 현재는 사용자 노출 경로(PM JSON)에 한정해 PM만 처리.

### 2026-06-23 — feat(scorecard): 시장/베타 보정 채점 v2 — 초과수익(excess) 기준 알파 측정 (PRD+구현+테스트) (#149)

- **slug**: `scorecard-relative-scoring` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/149
- **요약**: feat(scorecard): 시장/베타 보정 채점 v2 — 초과수익(excess) 기준 알파 측정 (PRD+구현+테스트)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > phase-1 절대 수익률 채점은 시장 전체가 빠지는 날 약세 판정(UNDERWEIGHT/SELL)이 **시장 베타에 올라타 자동 hit** 되는 함정이 있었다(알파 vs 베타 미분리). 이 PR 은 **같은 horizon 의 벤치마크 지수(KOSPI/KOSDAQ) 수익률을 빼서 초과수익(excess)·베타보정 잔차(alpha)로 채점**하는 v2 로, 시장 베타를 제거하고 종목 선택력(알파)만 측정한다.
  > 
  > PRD: `docs/prd/scorecard-relative-scoring.md`
  > 
  > ## 핵심 설계 결정
  > 
  > - **신규 지수 TR**: `FHKUP03500100`(`inquire-daily-indexchartprice`), `FID_COND_MRKT_DIV_CODE=U`, code `0001`(KOSPI)/`1001`(KOSDAQ), 종가 `bstp_nmix_clpr`. **prod 전용**(기존 `fetchIndexPrice` 정책 계승). 100봉 한도라 130일 청크 분할.
  > - **벤치마크 매핑**: 오프라인 `symbols.json` `market` 필드 역참조(`getMarketByTicker`) → KOSPI `0001`/KOSDAQ `1001`, 미수록 폴백 `0001`. **추가 API 호출 0**(rate-limit·비용 절감). 결정시점에도 원장 `bench_key` 보존.
  > - **기본 채점 모드**: `excess`(초과수익 = abs − bench). 상수 `SCORING_METRIC_MODE`(`absolute|excess|beta_adjusted`). status 는 선택 지표 vs ±T 로 산출하되 **phase-1 `scoreOutcome` 방향 규칙을 그대로 재사용**(입력만 상대 지표로 교체).
  > - **regime 임계**: 벤치 수익률 ±1.5% → up/down, 사이 flat.
  > - **β 추정 윈도우**: entry **직전** 60영업일 종목·지수 일간수익률 회귀(look-ahead 없음·결정론), 최소 30페어. 추정 불가(표본 부족·지수 무변동) 시 **beta_adjusted 는 excess 로 견고 폴백**(반쯤 만든 상태 금지).
  > - **backfill 방식**: `getRowsNeedingRelativeScoring` 가 pending **또는** "채점됐으나 bench null(미보정)" horizon 을 조회 → cron 패스에서 상대값 멱등 재계산 + status 주 지표 기준 갱신. skipped 는 제외. 과거 entry 종가가 원장에 보존돼 있어 복원 가능(phase-1 의 "가격 미보존 백필 불가" 와 다름).
  > 
  > ## AC (요약)
  > 
  > - AC-1 지수 일봉 fetch / AC-2 벤치마크 매핑 / AC-3 excess 시장베타 차단 / AC-4 β·모드선택·폴백 / AC-5 regime·±T 경계 / AC-6 backfill 멱등 / AC-7 fail-soft(지수 측정불가→pending 보류) / AC-8 집계·자가교정 excess / AC-9 무회귀. 상세는 PRD §5.
  > 
  > ## fail-soft
  > 
  > 지수/종목 fetch 실패는 `fetchWithTransientRetryOrThrow` 로 transient 1회 재시도 후 throw 전파 → ticker 단위 catch 가 pending 유지(영구 skip 오확정 금지). 지수 성공 빈 배열(entry 지수 부재)도 excess 측정 불가 → pending 보류.
  > 
  > ## ⚠️ 마이그레이션 주의
  > 
  > `docs/sql/signal-scorecard.sql` 의 신규 멱등 컬럼(`bench_key` + horizon별 `*_bench_return_pct`/`*_excess_return_pct`/`*_beta`/`*_alpha_residual_pct`/`*_regime`) + backfill 부분 인덱스를 **코드 머지/배포 전 prod Supabase 에 수동 선적용**해야 한다. 기존 컬럼 비파괴.
  > 
  > ## 검증 (실측)
  > 
  > - `npm run lint` — 0 errors/0 warnings
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - prod Supabase 에 `signal-scorecard.sql` 신규 컬럼 선적용 후 cron 1회 돌려 backfill 멱등·excess status 갱신 모니터링(헬스 마커 `scorecard:cron:meta` 의 backfilled 카운트 확인).
  - QA·리뷰는 후속 별도(이 슬러그는 PM+dev 묶음). 라이브 지수 TR(`FHKUP03500100`) 실응답 필드(`bstp_nmix_clpr`) prod 단건 검증 권장.
  - 후속 슬러그 후보: `scorecard-sector-relative`(섹터 상대), beta_adjusted 기본 모드 전환 검토.

### 2026-06-26 — feat(scorecard): 결정 원장 → 채점 원장 멱등 backfill (asOf 봉 종가 entry 복원 + cron 통합) (#152)

- **slug**: `scorecard-backfill-decisions` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/152
- **요약**: feat(scorecard): 결정 원장 → 채점 원장 멱등 backfill (asOf 봉 종가 entry 복원 + cron 통합)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 채점 원장(`signal_scorecard`) append 코드(`signal-scorecard`, #140)가 **~6/19 배포**되어, 그 이전 분석들은 결정 원장(`ai_analysis_decisions`)에만 있고 채점 원장엔 없어 **채점 불가**였다. 이번 PR은 **결정시점 봉 날짜(`signal.asOf`)가 있는 결정**을 그 봉 종가로 entry 복원해 채점 원장에 **멱등 backfill** 하고, 디스패처 cron 에 통합해 자동 실행한다.
  > 
  > PRD: `docs/prd/scorecard-backfill-decisions.md`
  > 
  > ## 대상 (현재)
  > 
  > - **6/19 분석 5건**(017670·042700·329180·194370·010120) — append(#140) 이전이지만 asOf 보유 → 첫 backfill 대상.
  > - 6/22 이후 분석은 이미 채점 원장에 있어 **멱등 skip**.
  > 
  > ## 핵심 결정
  > 
  > - **backfill 트리거 = cron 통합**: `flow-snapshot` 디스패처에 단계 추가. 순서 **flow → backfill → 채점**. backfill 을 채점 앞에 둬 새로 append 된 행이 같은 패스 채점에서 잡히게. 수동 트리거 불요. (`score-decisions` 수동 라우트도 동일 단계 공유.)
  > - **멱등키 = (ticker, entry_date=asOf)**: 채점 원장에 이미 그 키 행이 있으면 skip. 같은 패스 내 중복 후보도 1회만 insert. 재실행해도 중복 insert 0.
  > - **entry 복원 방식**: `fetchDailyChunked(ticker, asOf-10일, asOf)` → `date===asOf` 봉 종가. **못 구하면(부재/fetch 실패/0·음수) insert 안 함** → 다음 패스 재시도(추측·null insert 금지, 채점 오염 차단).
  > - **대상 필터**: `signal.asOf` 있는 결정만(legacy asOf null 은 entry 복원 불가 → 자연 제외, 추측 금지).
  > - **fail-soft 다층**: 단계(독립 try/catch)·결정(per-decision catch)·fetch(transient 재시도)·insert(미설정/실패=카운트). 어느 층 실패도 cron 200·다른 단계 무영향.
  > 
  > ## SQL 변경
  > 
  > **불필요** — 기존 채점 원장 컬럼(verdict/decision_confidence/signal_score/signal_action/target_pct/stop_loss_pct/entry_close/entry_date/live_price/decided_at/run_id/bench_key + horizon pending)만 사용. 신규 컬럼/인덱스/마이그레이션 0.
  > 
  > ## 신규/수정 파일
  > 
  > - 신규 `lib/server/scorecard/backfillDecisions.ts` — 주입형 backfill 핵심 로직 + `existsKey` 멱등키.
  > - 신규 `lib/server/scorecard/runBackfillDecisions.ts` — 실 deps 주입 배선(throw 안 함).
  > - 신규 `lib/server/scorecard/__tests__/backfillDecisions.test.ts` — 단위테스트 10건.
  > - 수정 `lib/server/scorecard/scorecardStore.ts` — `getScorecardKeys` 멱등키 조회 추가.
  > - 수정 `app/api/cron/flow-snapshot/route.ts` — backfill 단계(채점 앞) 통합.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 라이브 검증: prod cron 1회 실행 후 `/api/flow/cron-status` 로그(`[flow-snapshot] backfill inserted=...`)로 6/19 5건 inserted 확인 → 후속 패스에서 채점(hit/miss/flat) 합류 확인.
  - FOLLOWUP: 결정 원장 ticker PK upsert 한계 — 같은 종목 과거(6/19) 결정이 최신(6/22)으로 덮인 경우 복원 불가. history 보존은 별도 slug(`decisions-history`) 검토.
  - 관련 slug: `scorecard-relative-scoring`(#149, backfill 행이 합류하는 v2 채점) · `scorecard-feedback`(표본 누적 후 프롬프트 주입 플래그 ON 검토).

### 2026-06-26 — fix(analyze): PM 한글 표기 예외 약어 보강 — KOSPI·EPS·CAGR·YoY 등 (#156)

- **slug**: `pm-korean-jargon-abbrevs` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/156
- **요약**: fix(analyze): PM 한글 표기 예외 약어 보강 — KOSPI·EPS·CAGR·YoY 등
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > PM "한글 표기 원칙"의 영문 약어 예외 목록을 보강한다. 직전 PR #148 의 reviewer 비차단 후속으로, 본문에 흔히 쓰이는 표준 약어를 모델이 무리하게 한글로 풀어 쓰는 과소-한글화 여지를 줄인다.
  > 
  > ## 배경
  > #148 은 일반 영문 jargon(thesis·binary event 등)을 한글로 풀게 했고, 표준 기술/재무 약어(RSI·PBR·EV/EBITDA 등)·ticker는 예외로 뒀다. reviewer가 본문 빈출 약어(KOSPI·52주·CAGR·EPS 등)를 예외에 더 보강하면 과소-한글화를 줄일 수 있다고 비차단 권고했다.
  > 
  > ## 변경
  > - `lib/prompts/stock/aiAnalysis.ts` "한글 표기 원칙" 예외 목록 확장(한 줄):
  >   - 재무 약어에 `EPS·CAGR·YoY·QoQ` 추가
  >   - `지수명(KOSPI·KOSDAQ)`, `52주 신고가/신저가` 같은 표준 표현을 예외에 명시
  > 
  > ## 영향
  > - 신규/재분석 결과부터 적용. 빌드·타입 영향 없는 프롬프트 문자열 변경(tsc exit 0).
  > - 영문 jargon 한글화 방향은 그대로 유지하고, 표준 약어만 예외 폭을 넓힌 것이라 회귀 위험 낮음.
  > 
  > ## 다음 작업
  > - (선택) 리서치 매니저·트레이더 등 PM 외 프롬프트의 본문 영문 병기도 같은 원칙으로 확장 검토 — 현재는 사용자 노출 경로(PM JSON)에 한정.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) 리서치 매니저·트레이더 등 PM 외 프롬프트의 본문 영문 병기도 같은 원칙으로 확장 검토 — 현재는 사용자 노출 경로(PM JSON)에 한정.

### 2026-06-26 — feat(ai-analysis): PM 결정 카드 컴팩트 리디자인 + 목표·손절 절대가격 표기 (#160)

- **slug**: `verdict-card-redesign` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/160
- **요약**: feat(ai-analysis): PM 결정 카드 컴팩트 리디자인 + 목표·손절 절대가격 표기
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > PM 최종 결정 카드(`FinalVerdictCard`)를 세로로 길던 레이아웃에서 컴팩트하게 재디자인하고, 핵심 정보 가시성을 높였다. 추가로 목표·손절·재진입을 **절대가격(±%)** 으로 표기하기 위해 분석 시점 현재가를 저장한다. 슬라이드 스위치 정렬·너비, PM 프롬프트 문체도 보정.
  > 
  > ## 변경 내용
  > - **헤더**: 신호 강도/확신도를 우측 강조 박스로 분리, 중복 근거 설명문 제거(툴팁으로 이동), "최종 결정" 배지와 겹치던 간격 확보.
  > - **매매 가이드**: 섹션·서브 타이틀 강조(`text-sm`/`text-[13px]`), 여백 축소, 통계 박스(재진입·손절·손익비)를 `라벨 좌 · 값 우` 한 줄 + PC 3열/모바일 1열.
  > - **절대가격 표기**: `FinalDecision.base_price`(분석 시점 현재가, JSONB라 마이그레이션 불필요) 저장 → 카드에서 `72,000(-11%)` 로 표기. base_price 없는 legacy 행은 기존처럼 `%` 만 폴백.
  > - **강점/리스크**: 단기·중기 전망과 동일하게 PC 2열·모바일 세로(`divide-y sm:divide-x`), 긴 내용 자동 줄바꿈.
  > - **슬라이드 스위치**: Claude 라벨을 우측 끝→가운데 정렬, 데스크탑 최소 너비 추가.
  > - **PM 프롬프트**: 텍스트 필드 **개조식·명사 종결 문체** 규칙 추가(명령형 "~하라/~하세요" 금지, 명사형 종결).
  > 
  > ## 영향 / 주의
  > - `base_price`·문체 변경은 **새로 분석한 결과부터** 적용된다. 기존 저장 카드는 재분석 시 갱신.
  > - 데이터 모델: `FinalDecision.base_price?: number | null` (optional → 기존 직렬화/테스트 무영향). DB 스키마 변경 없음.
  > - `proxy.ts`(SSE 미들웨어 제외)·`next-env.d.ts` 사전 변경은 이번 PR과 무관해 제외.
  > 
  > ## 테스트
  > - `tsc --noEmit` 통과.
  > - TODO(리뷰어/QA): 라이브 패널·`/analyze` 상세 시트에서 재분석 후 절대가격 표기, 강점/리스크 2열, 슬라이드 스위치 정렬을 PC·모바일 두 뷰포트에서 확인.
  > 
  > ## 다음 작업
  > - 가격 호가단위(틱) 반올림 적용 여부 검토 (현재 `Math.round` 원 단위).
  > - `base_price` legacy 백필 또는 안내 문구 검토 (기존 카드 % 폴백 UX).
  > - 재분석 후 PM 출력이 실제로 명사 종결 문체로 나오는지 샘플 검증.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 가격 호가단위(틱) 반올림 적용 여부 검토 (현재 `Math.round` 원 단위).
  - `base_price` legacy 백필 또는 안내 문구 검토 (기존 카드 % 폴백 UX).
  - 재분석 후 PM 출력이 실제로 명사 종결 문체로 나오는지 샘플 검증.

### 2026-06-27 — feat(ai-analysis): 결정 카드 절대가격 KRX 호가단위 반올림 (#162)

- **slug**: `krx-tick-rounding` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/162
- **요약**: feat(ai-analysis): 결정 카드 절대가격 KRX 호가단위 반올림
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > PM 결정 카드의 목표·손절·재진입 절대가격을 1원 단위 반올림(`Math.round`)에서 **KRX 호가단위(tick)** 반올림으로 바꿔, 실제로 주문 가능한 가격으로 표시한다. (PR #160 후속 — `## 다음 작업` 1번)
  > 
  > ## 배경
  > `renderPctStat` 가 `현재가 × (1 ± %)` 를 1원 단위로 반올림해 "76,161원"처럼 해당 가격대(100원 틱)에서 낼 수 없는 가격이 나왔다.
  > 
  > ## 변경 내용
  > - **`lib/utils/krxTick.ts`** (신규): `krxTickSize(price)` 가격대별 호가단위 + `roundToKrxTick(price)` nearest 스냅. 기준 = KRX 유가증권시장 2023-01 호가가격단위 개편.
  > - **`FinalVerdictCard`**: `Math.round(...)` → `roundToKrxTick(...)`. 예) 76,161 → **76,200**.
  > - **테스트**: `krxTick.test.ts` 7케이스(가격대 경계 + 반올림 + 비유한 입력).
  > 
  > ## 영향 / 주의
  > - 표시 가격이 ½ 틱 이내로 스냅되므로 옆의 `%` 와 미세하게 어긋날 수 있음(참고용 가이드 가격이라 허용). 헤드라인은 `%`.
  > - 코스닥 고가 구간 호가단위 차이는 무시(컴포넌트가 시장 구분 모름, 근사 허용) — 코드 주석 명시.
  > - base_price 없는 legacy 카드는 영향 없음(여전히 `%` 폴백).
  > 
  > ## 테스트
  > - `tsc --noEmit` 통과, `vitest krxTick` 7 passed.
  > 
  > ## 다음 작업
  > - (없음) legacy % 폴백 UX 는 현행 유지 결정(PR #160 후속 2번 — a안).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (없음) legacy % 폴백 UX 는 현행 유지 결정(PR #160 후속 2번 — a안).

### 2026-06-27 — feat(analyze): 토큰 대시보드 지연·모델·소요시간 계측 노출 + opus effort max (#164)

- **slug**: `ai-usage-observability` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/164
- **요약**: feat(analyze): 토큰 대시보드 지연·모델·소요시간 계측 노출 + opus effort max
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > `/analyze` 토큰 대시보드의 **측정 공백**을 메우는 관측성 PR. 표면 지표(캐시 적중률 99.1%)는 좋아 보이지만 실제 비용/지연 동인이 가려져 있어, 이후 속도/비용 최적화의 ROI를 실측할 기반을 먼저 만든다. 더불어 사용자 지시로 opus 결정 에이전트(트레이더·PM) `effort`를 `high→max`로 올려, 그 비용·지연 증가가 같은 대시보드에서 바로 보이게 묶었다.
  > 
  > > 26개 개선안을 적대적 검증(통과 22/드롭 4)한 로드맵의 1단계(PR-1+PR-2). "측정 먼저 → 데이터로 결정" 기조.
  > 
  > ## 변경 내용
  > 
  > ### 계측 노출 (PR-1)
  > - `duration_ms`를 조회 SELECT/타입(`AgentUsageRecord`·`AgentUsageRow`)/집계에 편입 — 그동안 **DB에 기록만 되고 한 번도 읽히지 않던** 값.
  > - **run wall-clock = `max(종료) − min(시작)` per run** (시작 = `created_at − duration_ms`). 에이전트 소요의 단순 합이 아니라 구간 span이라 Phase A·리스크3 **병렬 구간을 중복 합산하지 않는다**.
  > - 에이전트별 **모델**·**평균 소요** 테이블 컬럼 + **분석 1회 평균 소요** 카드 추가.
  > - 소요시간은 `measured` 무관 전체 행으로 집계(codex도 시간은 측정됨).
  > 
  > ### 비용 착시 교정 (PR-2)
  > - 단계별 추세 차트: 신규/캐시 입력 **2계열 분리** + 힌트 교정 — 기존 "뒤 단계일수록 누적" 서술은 실데이터(웹분석가 피크 후 급락)와 **정반대**였음. 봉우리=웹분석가 tool-loop 캐시읽기임을 명시.
  > - 캐시 적중률 힌트: 캐시 읽기(≈0.1x)가 아니라 **캐시 생성(≈1.25x)이 진짜 비용**임을 설명.
  > - codex 안내문 정정: "토큰 미제공" → **"비용만 미제공"**(토큰·소요시간은 측정됨).
  > - 대시보드 기본 탭을 **가장 최근 실행 provider**로 정합(실행 기본=codex와 불일치 해소).
  > 
  > ### 결정 품질 투자
  > - 트레이더·PM `effort: "high" → "max"` ([aiAnalysis.ts](lib/prompts/stock/aiAnalysis.ts)). 타입에 `"max"` 이미 존재 → `--effort max` 전달.
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` (전체 프로젝트) ✅
  > - `eslint` (변경 파일) ✅
  > - `next build --webpack` → **Compiled successfully** ✅ (내 코드 번들 정상)
  > - ⚠️ 기본 `next build`(Turbopack)는 **워크트리의 node_modules 심볼릭**을 거부해 실패 — 코드가 아닌 환경 이슈. webpack 빌드의 후속 타입에러(`resetIndicesCacheForTest`)는 `app/api/market/indices/route.ts`의 **기존 main 이슈**(이 diff 무관).
  > - ⬜ 대시보드 육안 확인(소요/모델/캐시생성 값 렌더)은 dev 서버 필요 → 워크트리 Turbopack 제약으로 머지 후 본 체크아웃에서 권장.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR-3 (관측성)**: 캐시 생성·모델별 비용 분해 가시화. 단, 모델별 단가표(`PRICE_PER_MTOK[model]`) + model 노출 전제로만(단일 단가 추정 금지=새 착시). raw 토큰/`cost_usd` 실측부터.
  - **PR-4 (관측성)**: run 단위 분포/시계열(p50). 표본 N<20까지 분위수 숨김. 지연 시계열은 병렬구간 max 처리.
  - **PR-5 (지연, 게이트)**: 토론 R1 병렬화(R2 직렬 유지). ⚠️ `aiAnalysisProvider.tsx` debate 핸들러를 speaker+round 매칭으로 reconcile 재작성 필수.
  - **PR-6/7/8 (게이트)**: 웹툴 안정화 / 빠른 모드(rounds=1 옵션) / trader effort A/B — 모두 sentiment·verdict 회귀 게이트 통과 후.
  - **드롭**: PM 강등, 토론 R2 병렬화, 웹 fetch 하드캡, codex 추정비용 단가표(위험>이득).

### 2026-06-27 — feat(ai-analysis): AI 종목분석 동시 3건 지원 — 종목별 슬롯 + 탭 전환 (#163)

- **slug**: `ai-analysis-concurrency` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/163
- **요약**: feat(ai-analysis): AI 종목분석 동시 3건 지원 — 종목별 슬롯 + 탭 전환
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > Slack 봇처럼 웹사이트(로컬 dev)에서도 **AI 종목분석을 최대 3건 동시** 실행할 수 있게 했습니다. 기존엔 새 분석을 시작하면 진행 중이던 스트림을 abort 하는 "동시 1건" 구조였습니다.
  > 
  > ## 무엇을
  > - **전역 상태(provider)**: 단일 슬롯 → **종목별 슬롯 맵 + `useReducer`**. 종목마다 자체 `AbortController`. dispatch 안정성 덕에 stale-closure ref 7개 제거.
  > - **동시성 게이트**: "대상 종목 제외 running ≥ 3"이면 차단 + 인라인 안내. running 슬롯 재분석(자기 제외)은 통과, 완료/에러 슬롯 재실행·새 종목은 정확히 3에서 차단.
  > - **탭 UI**: 패널 헤더 탭 스트립(2건+), 우측 재열기 탭을 종목별 스택으로(진행수·스피너·닫기 ×).
  > - **analyze 카드**: `isTickerRunning(ticker)`로 per-종목 "분석 중" 배지.
  > - 서버 route handler·SSE·CLI **무수정**(요청별 독립).
  > 
  > ## 변경 파일
  > - `hooks/stock/aiAnalysisProvider.tsx` (핵심 리팩터)
  > - `components/stock/GlobalAIAnalysis.tsx`, `components/stock/AIAnalysisPanel.tsx`
  > - `components/analyze/AIDecisionCardMenu.tsx`, `components/analyze/ReanalyzeButton.tsx`
  > - `lib/copy/stock/aiAnalysis.ts`
  > 
  > ## 검증
  > - `npm run typecheck` 클린, `npm run lint`(변경 파일) 클린, dev HMR 재컴파일 에러 0건.
  > - ⚠️ 실제 3건 동시 구동은 로컬 claude/codex CLI + KIS 설정 필요 — 아래 시나리오로 수동 검증 권장.
  > 
  > ### 수동 검증 시나리오
  > 1. 종목 A·B·C 순서로 분석 시작 → 우측 재열기 탭 3개 스택, 헤더 탭 전환으로 각자 독립 진행 확인
  > 2. 종목 D 시도 → "최대 3개" 차단 배너
  > 3. 한 종목 stop → 그 종목만 멈추고 나머지 계속
  > 4. 완료 시 해당 탭만 스피너 해제 + `/analyze` 카드 자동 갱신
  > 
  > ## 주의/한계
  > - **로컬 dev 전용**(Vercel route 503). 동시 3건 = CLI 프로세스 동시 다수 + claude/codex 구독 rate limit·KIS 호출 ×3 부하 — 봇과 동일 상한(3)으로 제한.
  > - 슬롯 누적 상한 6(running 3 + 완료 잔여), 초과 시 가장 오래된 완료 슬롯 evict.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 실제 로컬에서 3건 동시 구동 QA(스트림 독립성·탭 전환·차단·stop·완료 캐시 무효화).
  - (후속) 탭 라벨: 종목코드 → 종목명 캐시 강화(현재 analyze 진입만 name 전달, 상세 진입은 ticker 폴백).
  - (후속) 4번째 요청 대기 큐 옵션(현재는 차단). 필요 시 슬롯 free 시 자동 승격.
  - (후속) 재분석 시 직전 aborted 스트림의 late-event race — 관측되면 슬롯 runId 태깅으로 보강.

### 2026-06-27 — feat(ai-analysis): 토큰 최적화 A/B 하니스 (config 파라미터화 + 비교/낭비진단 + 러너) (#165)

- **slug**: `ab-harness-config` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/165
- **요약**: feat(ai-analysis): 토큰 최적화 A/B 하니스 (config 파라미터화 + 비교/낭비진단 + 러너)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > **토큰 최적화 A/B 하니스** — PR #164(관측성)로 측정 공백을 메운 뒤, 이제 **데이터로 객관적 토큰 낭비를 찾고 무회귀로 절감**하는 단계의 도구. 같은 종목을 config A/B 로 N회 돌려 **토큰/비용/지연 Δ + 결정 품질 회귀를 자동 판정**하고, **어디가 품질 기여 없이 토큰을 먹는지** 진단한다.
  > 
  > > 목표(사용자): "품질을 깎아 토큰을 버는" 게 아니라 **객관적 낭비·구조적 절감**을 찾는 것. 1순위 가설 = 프롬프트 프리픽스 불안정으로 인한 캐시 생성 폭증(휘발값 후방 이동 = 품질 0 손실 절감).
  > 
  > ## 구성 (PR-A 기반 + PR-B 하니스)
  > 
  > **PR-A — config 파라미터화 (무회귀 생명선)**
  > - `lib/server/ai/analysisConfig.ts`: `resolveAnalysisConfig()` + `DEFAULT_ANALYSIS_CONFIG`(현 하드코딩값과 **바이트 동일**). override 없으면 일반 분석 무변경.
  > - `aiAnalysis.ts`: 하드코딩 `.slice(0,N)`·`DEBATE_ROUNDS` → `config` 에서 읽기(`AnalysisState.config?` 옵셔널).
  > - `route.ts`: body `runId`/`config` 수용(하니스 전용, 재개 시 runId 무시) + 에이전트별 effort/model 오버라이드.
  > 
  > **PR-B — 하니스**
  > - **태깅**: `ab_run_config` 테이블/store(fail-soft) + route-side 기록(session 동봉 시 run_id↔config 1행). 기존 스키마 무변경.
  > - **재사용 리팩터**: usage 집계를 `usageAggregate.ts` 로 추출 → 대시보드(usage/route)와 compare/waste 공유.
  > - **비교**: `compare.ts` — config 별 토큰/비용/지연 Δ + 품질 프록시(verdict 일치율·confidence 분포·target/stop/signal drift) + **자동 PASS/REVIEW/INSUFFICIENT**(`abHarness/constants.ts` 임계).
  > - **낭비 진단**: `waste.ts` — 입력:출력 수율·캐시생성 비중·단계별 분포(yield 오름차순 = 최악 먼저).
  > - **API**: `GET /api/ab-harness/report?session=<id>` (읽기 BFF).
  > - **러너**: `scripts/ab-harness/run-golden-set.mjs` (순수 Node, ticker 내 순차·간 동시 3, SSE 소비, claude 고정).
  > 
  > ## 검증
  > 
  > - `tsc` 0 · `eslint` 0 · `vitest` **518 passed**(무회귀 11 + 낭비진단 5 + 기존)
  > - **무회귀**: `config undefined == DEFAULT` 프롬프트 바이트 동일(테스트), usage 리팩터 전후 동일(라이브 스모크: runCount 30·모델·wall-clock 그대로)
  > - **API 스모크**(dev webpack): report 빈-세션 200 + 정상 shape, usage 200 무회귀
  > - ⬜ 전체 A/B 런(30 runs ≈ 1.5h + 실비용)은 미실행 — 실험 시점에 러너로 구동(로컬 전용)
  > 
  > ## 실행 방법 (머지 후)
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **첫 실험**: baseline vs 캐시-프리픽스 안정화(휘발값 후방 이동) — `waste.ts` 의 캐시생성 비중 상위 에이전트부터. PASS 면 품질 0 손실 절감 확정.
  - 출력 캡·웹fetch 가이드 파라미터화(config 확장), 사후 horizon hit-rate 자동 A/B(채점 cron 후), 대시보드 A/B 뷰(components/analyze 확장).

### 2026-06-28 — feat(analyze): 토큰 대시보드 모델별 비용 분해 카드 (#166)

- **slug**: `usage-model-cost` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/166
- **요약**: feat(analyze): 토큰 대시보드 모델별 비용 분해 카드
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > `/analyze` → 토큰 사용량 탭에 **"모델별 비용 (분석 1회 기준)"** 카드를 추가한다. 분석 1회 비용을 모델 패밀리(opus/sonnet/haiku)별로 묶어 비용·토큰·비중을 보여줘, 관리자가 "분석 1회 $N 중 어느 모델이 돈을 먹나"를 한눈에 본다.
  > 
  > PR-3(관측성 로드맵). 토큰 절감의 "공짜 점심"은 없다는 결론에 따라, 대시보드를 **의사결정·감시 도구**로 강화하는 방향.
  > 
  > ## 왜
  > 기존 대시보드는 비용을 총합(분석 1회 평균 비용)으로만 보여줘 "어디에 돈이 가나"를 알 수 없었다. 모델별 분해로:
  > - opus(트레이더·PM)를 sonnet으로 강등 시 절감 상한이 얼마인지 즉시 파악
  > - 실제 비용 드라이버(웹분석가 sonnet 입력)를 정량 확인
  > 
  > 실데이터(30회): **sonnet 10명 $2.40(78.6%)** vs **opus 2명 $0.65(21.4%)** → 합 $3.05 = 평균 비용 카드와 일치.
  > 
  > ## 변경
  > - 신규 `components/analyze/modelBreakdown.ts` — 순수 파생(groupByModel/modelFamily/MODEL_RATES)
  > - 신규 `components/analyze/ModelCostBreakdown.tsx` — 막대(비중) + 표 카드
  > - 신규 단위테스트 6 (`__tests__/modelBreakdown.test.ts`)
  > - `AgentUsageContainer.tsx` 카드 1개 배선 + `lib/copy/analyze/labels.ts` 카피
  > - 신규 `docs/qa/usage-model-cost.md`
  > 
  > ## 설계 결정
  > - **비용 = CLI 청구값(avgCostUsd) 합산** → "분석 1회 평균 비용" 카드와 합 일치(드리프트 없음)
  > - **토큰×단가 재계산 안 함** — 한 호출이 내부적으로 멀티모델을 써 청구값과 어긋남(왜곡 회피). 공개 단가표는 툴팁 컨텍스트로만.
  > - **route/스키마/스토어 무변경** — 기존 `AgentUsageRow[]`에서 클라이언트 파생만
  > 
  > ## 검증
  > - tsc 0 error · eslint 0 warning · vitest 6/6
  > - 로컬 실데이터 합 일치 확인 + 육안 확인(스크린샷)
  > 
  > ## 다음 작업
  > - **PR-4 — run 단위 시계열/분포**: 시간 축 비용·지연 추세 + 이상치로 **회귀 자동 감지**("어제 대비 토큰 30%↑"). 현재는 평균 한 장면만 보여 추세를 못 본다.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR-4 — run 단위 시계열/분포**: 시간 축 비용·지연 추세 + 이상치로 **회귀 자동 감지**("어제 대비 토큰 30%↑"). 현재는 평균 한 장면만 보여 추세를 못 본다.
  - (선택) 모델별 비용 분해에 캐시생성 비중 컬럼 추가 — 캐시 무효(프리픽스 깸) vs 실입력 증가 구분.

### 2026-06-28 — feat(analyze): 토큰 대시보드 분석별 추세 + 회귀 감지 차트 (#167)

- **slug**: `usage-run-trend` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/167
- **요약**: feat(analyze): 토큰 대시보드 분석별 추세 + 회귀 감지 차트
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > `/analyze` → 토큰 사용량 탭에 **"분석별 추세 (회귀 감지)"** 선차트를 추가한다. run(분석 1회) 단위 시계열을 시간순으로 그리고, 중앙값(점선) 대비 임계(×1.3) 초과 run 을 빨간 점으로 표시해 **"프롬프트·모델 변경 후 비용/소요/토큰이 갑자기 늘었나"**(회귀)를 잡는다.
  > 
  > PR-4(관측성 로드맵). 평균 한 장면만 보여주던 대시보드에 시간축 추세·회귀 감지를 더해, 대시보드를 **모니터링 도구**로 완성.
  > 
  > ## 왜
  > 기존 카드는 30회 평균만 보여줘 "최근 분석이 비정상인가"를 알 수 없었다. 실데이터 검증: 30회 중 **3회가 중앙값($3.12) 대비 ×1.3 초과**(최대 $4.99, wall-clock 880~980초) → 자동으로 빨간 점 + "기준 초과" 카운트로 표면화.
  > 
  > ## 변경
  > - 서버: `usageAggregate.ts` `runSeries()`(run별 비용·토큰·wall-clock 합, 종료시각 asc) → `AgentUsageSummary.runSeriesByProvider` + `RunSeriesPoint` 타입 + route 배선/빈 폴백
  > - 클라: `components/analyze/runTrend.ts`(순수: 중앙값 baseline + 임계 초과 이상치 + 최신 delta + defaultMetric) + `RunTrendChart.tsx`(지표 토글 비용/소요/토큰, 중앙값 ReferenceLine, 이상치 dot)
  > - 배선 `AgentUsageContainer.tsx`(모델별 비용 아래) + 카피 `labels.ts`
  > - 단위테스트 12 (runSeries 4 + runTrend 8), QA `docs/qa/usage-run-trend.md`
  > 
  > ## 설계 결정
  > - **중앙값 baseline**(평균 아님) — 이상치에 강건. 임계 = 중앙값×1.3("30%↑", 사용자 표현 정합)
  > - **한쪽(증가)만 회귀** — 비용·소요·토큰은 늘어나는 게 나쁜 방향
  > - **codex(비용 미측정)는 소요 지표로 자동 폴백**(defaultMetric)
  > - route/스키마 **비파괴 확장**(필드 추가만), 스토어 무변경 — 기존 ai_agent_usage 재집계
  > 
  > ## 검증
  > - tsc 0 · eslint 0 · vitest 12/12
  > - 로컬 실데이터(30 run) 추세·이상치 확인 + 육안 확인(스크린샷)
  > 
  > ## 다음 작업
  > - **AI 분석 탭 URL 반영**: `/analyze?tab=usage` 쿼리 파라미터로 상위 탭을 딥링크·새로고침·공유·뒤로가기 가능하게(별도 PR, 사용자 요청).
  > - (선택) 추세 X축: 같은 날 run 다수면 날짜 라벨 중복 → 시:분 표기 폴리시.
  > - (선택) 분포(히스토그램) 뷰, 사후 horizon hit-rate 추세(채점 cron 후).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **AI 분석 탭 URL 반영**: `/analyze?tab=usage` 쿼리 파라미터로 상위 탭을 딥링크·새로고침·공유·뒤로가기 가능하게(별도 PR, 사용자 요청).
  - (선택) 추세 X축: 같은 날 run 다수면 날짜 라벨 중복 → 시:분 표기 폴리시.
  - (선택) 분포(히스토그램) 뷰, 사후 horizon hit-rate 추세(채점 cron 후).

### 2026-06-28 — feat(analyze): 상위 탭 URL 쿼리 동기화 (?tab=usage) (#168)

- **slug**: `analyze-tab-url` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/168
- **요약**: feat(analyze): 상위 탭 URL 쿼리 동기화 (?tab=usage)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > `/analyze` 상위 탭(분석 결과 / 토큰 사용량) 상태를 **URL 쿼리(`?tab=usage`)** 로 단일화한다. 딥링크·새로고침·공유·뒤로가기가 일관 동작. 기본(분석 결과)은 깨끗한 `/analyze`, 토큰 사용량만 `?tab=usage`.
  > 
  > ## 왜
  > 기존 탭은 `useState` 라 새로고침·공유·뒤로가기 시 항상 "분석 결과"로 리셋됐다. 토큰 대시보드(특정 탭)를 공유·북마크·딥링크할 수 없었다.
  > 
  > ## 변경
  > - 신규 `components/analyze/analyzeTab.ts` — 순수 매핑(`analyzeTabFromParam`/`analyzeTabHref`, 기본 results=쿼리 없는 경로, usage만 `?tab=usage`)
  > - `AnalyzeTabsContainer.tsx` — `useState` → `useSearchParams` 단일 출처, `router.replace(href,{scroll:false})`
  > - `app/(main)/analyze/page.tsx` — `useSearchParams` 경계용 `<Suspense fallback={null}>` 래핑 (login 패턴)
  > - 단위테스트 4 (`__tests__/analyzeTab.test.ts`), QA `docs/qa/analyze-tab-url.md`
  > 
  > ## 설계 결정
  > - **쿼리 파라미터** 채택(경로 분리 아님) — 라우트 1개 유지, 결과 탭 툴바 portal 슬롯·레이아웃 그대로, 최소 변경
  > - **범위 = 상위 탭만** — provider(Claude/Codex) 서브탭은 제외(합의)
  > - 기본 탭은 깨끗한 경로(토스톤), 잘못된 파라미터는 결과로 폴백
  > 
  > ## 검증
  > - tsc 0 · eslint 0 · vitest 4/4
  > - 빌드 로그: `/analyze`·`/analyze?tab=usage` 200, useSearchParams Suspense bailout 경고 0
  > - 육안 확인(딥링크·새로고침·뒤로가기) + 다관점 적대 리뷰 워크플로(12 에이전트, 4관점×검증) → 실재 결함 0·블로커 0
  > 
  > ## 다음 작업
  > - (선택) provider(Claude/Codex) 서브탭·추세 지표도 URL 동기화로 확장.
  > - (선택) Suspense fallback 을 null → 탭바 스켈레톤으로(첫 페인트 CLS 완화). 현재는 login 패턴(null) 준수.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) provider(Claude/Codex) 서브탭·추세 지표도 URL 동기화로 확장.
  - (선택) Suspense fallback 을 null → 탭바 스켈레톤으로(첫 페인트 CLS 완화). 현재는 login 패턴(null) 준수.

### 2026-06-28 — docs(diagrams): AI 종목분석 12에이전트 의존성 도식 (#169)

- **slug**: `ai-analysis-deps-diagram` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/169
- **요약**: docs(diagrams): AI 종목분석 12에이전트 의존성 도식
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > `docs/diagrams/ai-analysis-deps.html` — AI 종목분석 12개 에이전트의 **정확한 의존 그래프**(인터랙티브, 자체완결 HTML). 각 에이전트의 user 프롬프트가 `state`의 어떤 필드를 읽는지 코드에서 추출.
  > 
  > ## 왜
  > "직전 단계만 참조"라는 직관이 틀림을 시각화해 파이프라인 이해·향후 최적화 판단 근거로 보존:
  > - 트레이더 ← 기술분석가(Phase A) 직접 재참조
  > - 리스크 3팀 ← 원시 signalSummary 직접
  > - 리서치매니저 ← 토론(bull/bear)만 (4분석가 직접 안 봄)
  > - PM ← 11개 에이전트 + 4입력 전부 (최대 fan-in)
  > 
  > ## 사용
  > 브라우저로 파일 열기(외부 의존 0). 노드 클릭 → 읽는 것(파랑)/이 결과를 읽는 에이전트(주황) 강조 + 우측 패널 필드 단위 상세. 상단 토글로 공통 입력 점선 on/off.
  > 
  > ## 변경
  > - 신규 `docs/diagrams/ai-analysis-deps.html` (정적 문서, 앱 import 아님 → 빌드/타입/린트 무영향)
  > 
  > ## 검증
  > - 정적 HTML, 코드 경로 무관(Next 처리 대상 아님). 의존 내용은 `lib/prompts/stock/aiAnalysis.ts`·`app/api/stock/ai-analysis/route.ts` 코드와 1:1 대조.
  > 
  > ## 다음 작업
  > - (선택) 도식을 README/위키에서 링크, 파이프라인 변경 시 동기 업데이트.
  > - 첫 A/B 실험 실행(#165 러너), PR-6/7/8 게이트.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) 도식을 README/위키에서 링크, 파이프라인 변경 시 동기 업데이트.
  - 첫 A/B 실험 실행(#165 러너), PR-6/7/8 게이트.

### 2026-06-28 — refactor(ai-analysis): 에이전트 실패 로그 케이스별 표준화 (reason= 분류) (#171)

- **slug**: `agent-fail-logging` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/171
- **요약**: refactor(ai-analysis): 에이전트 실패 로그 케이스별 표준화 (reason= 분류)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > AI 종목분석 파이프라인의 **에이전트 실패 로그를 케이스별 `reason=` 분류로 통일**한다. 모니터링 시 `grep "✗ 실패"`로 전체 실패를, `grep "reason=timeout"` 등으로 케이스별로 잡을 수 있다. **동작 무변경(로깅 리팩터)**.
  > 
  > ## 왜
  > A/B 하니스 실행 중 `000660` PM이 verdict=null로 실패했는데, 콘솔만으로는 원인이 **타임아웃인지 JSON 파싱 실패인지 verdict 무효인지** 즉시 구분이 안 됐다(실제로는 PM 300초 타임아웃). 케이스마다 prefix·레벨이 제각각이라 grep 모니터링이 어려웠다.
  > 
  > ## 변경
  > - `route.ts`: `failAgent(agentKey, reason, detail?, err?)` 헬퍼 신설. 4케이스 통일 — `timeout` · `cli-error` · `json-parse` · `verdict-invalid`. 예상 밖 `cli-error`만 `error` 레벨(스택 포함), 나머지는 `warn`.
  > - `aiAnalysis.ts`: 토론 bull/bear catch도 `logDebateFail`로 `timeout`/`cli-error` 구분.
  > - 포맷: `✗ 실패 agent=<k> reason=<사유> <detail>`.
  > - 사용자 중지(AbortError)는 실패가 아니라 info "중지"로 유지.
  > 
  > ## 동작 무변경 보장
  > 각 실패 site는 기존과 동일하게 `send({progress, status:error})` + (PM은 report) + `return "error"`. 바뀐 건 **로그 문자열·레벨 일관화**뿐.
  > 
  > ## 검증
  > - tsc 0 · eslint 0 · vitest 32/32 (lib/server/ai·lib/prompts)
  > 
  > ## 다음 작업
  > - (제안) SSE `progress` 이벤트에 `reason` 필드 추가 → 재시도 카드에 "타임아웃/결론 파싱 실패" 표시(클라까지 관측성).
  > - (제안) 실패 사유를 DB 기록 → 토큰 대시보드에 "PM 타임아웃률" 등 패널(현재는 로그에만 존재).
  > - (별건) **T.PM=300초가 opus+effort:max PM엔 빠듯**(성공분 139~224초, 000660은 초과로 abort) → 타임아웃 상향 검토.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (제안) SSE `progress` 이벤트에 `reason` 필드 추가 → 재시도 카드에 "타임아웃/결론 파싱 실패" 표시(클라까지 관측성).
  - (제안) 실패 사유를 DB 기록 → 토큰 대시보드에 "PM 타임아웃률" 등 패널(현재는 로그에만 존재).
  - (별건) **T.PM=300초가 opus+effort:max PM엔 빠듯**(성공분 139~224초, 000660은 초과로 abort) → 타임아웃 상향 검토.

### 2026-06-28 — feat(ai-analysis): 실패 사유 UI 노출 + PM 타임아웃 상향 (#172)

- **slug**: `agent-failure-ux` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/172
- **요약**: feat(ai-analysis): 실패 사유 UI 노출 + PM 타임아웃 상향
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > A/B 하니스 실행 중 드러난 두 가지를 고친다 — **#1 실패 사유를 화면(재시도 카드)까지 노출**, **#3 PM 타임아웃 300→480초 상향**.
  > 
  > ## 왜
  > 000660 PM이 **300초 타임아웃**으로 실패했는데 ① 화면엔 "분석 중 오류가 발생했어요"만 떠 원인 불명 ② 타임아웃 자체가 opus·effort:max PM에서 ~1/6 빈도(실측 성공 139~224초)라 신뢰성 이슈. 로그 표준화(#171)는 서버 로그만, 화면/사용자는 여전히 깜깜.
  > 
  > ## 변경
  > ### #1 실패 사유 노출 (event → state → card)
  > - `AgentFailReason` 타입을 `lib/types`로 승격(공용). `progress` 이벤트 `reason?` + `AgentState` `failReason?`.
  > - `route.ts failAgent` / `aiAnalysis.ts logDebateFail` 이 reason 을 **로그+SSE 동일 값**으로 동봉.
  > - `aiAnalysisProvider` 가 error 시 failReason 보존(성공 재시도 시 해제) → `AnalystCard` 한글 라벨 표시(응답 시간 초과 / 실행 오류 / 결론 형식 오류 / 결론 판정 오류). 4개 렌더 사이트 배선.
  > 
  > ### #3 PM 타임아웃
  > - `T.PM` 300_000 → 480_000ms.
  > 
  > ## 검증
  > - tsc 0 · eslint 0 · vitest 32/32
  > - ⚠️ 실제 타임아웃 카드 육안은 실패 강제 트리거 필요해 미수행 — 타입 end-to-end + reason 분류 일치로 갈음.
  > 
  > ## 다음 작업
  > - (보류) 실패 사유 DB 기록 → 대시보드 "PM 타임아웃률" 패널: 무인/스케줄 분석 운영 시 가치. 현재 로컬 수동 단계엔 보류.
  > - (검증된 별건) **DEBATE_ROUNDS 2→1**: A/B 하니스로 품질 PASS(verdict 일치 100%·drift 허용내) + 비용 −18%·캐시생성 −36% 입증(공통 4종목, 단 전부 UNDERWEIGHT 동질 표본). 더 다양한 골든셋 재검증 후 기본화 검토.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (보류) 실패 사유 DB 기록 → 대시보드 "PM 타임아웃률" 패널: 무인/스케줄 분석 운영 시 가치. 현재 로컬 수동 단계엔 보류.
  - (검증된 별건) **DEBATE_ROUNDS 2→1**: A/B 하니스로 품질 PASS(verdict 일치 100%·drift 허용내) + 비용 −18%·캐시생성 −36% 입증(공통 4종목, 단 전부 UNDERWEIGHT 동질 표본). 더 다양한 골든셋 재검증 후 기본화 검토.

### 2026-06-28 — feat(intraday): 장중 단타 판단(참고) decision-support + 봇 연동 + 시황 스케줄러 (#170)

- **slug**: `intraday-scalping-agent` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/170
- **요약**: 검증 게이트 AUTO-EDGE NO-GO(균형 12종목×15일 net 음수) → 자동 스캘퍼 폐기, 사람 집행 decision-support로 피벗. 분봉 데이터레이어·시그널 프로파일·검증 게이트 + 표면 3종(A 종목상세 카드 / B `/intraday` 워치 / C Slack) + 봇용 read 엔드포인트(`/api/cron/intraday-read`, 게이트 예외 JSON) + 시황 자동 갱신 in-process 스케줄러(`instrumentation.ts`, crontab 대체).
- **현재 상태**: QA 통과(547 테스트·build green) · review-approved(자가 PR `--comment` fallback) · 머지
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 평일 장중 라이브 검증: 단타 read E2E(판단가 재시도) + 시황 스케줄러 발화 로그 + Supabase 적립
  - 봇 단타 워치 라이브 테스트 (dev-manager-bot #60 연동, 동반 머지)
  - "AI 매매" 메뉴 네이밍 — 자동매매 신뢰 검증 후 재논의 (현재 "단타 워치" 유지)
  - 시황 스케줄러 단일 오너 강제 — 로그인 도입 시 (현재 수동 env 플래그 `MARKET_REFRESH_SELF_SCHEDULE`)
  - 봇 단타 워치 영속화(인메모리 → KV/파일) — 필요 시

### 2026-06-28 — feat(ai-analysis): 리서치매니저 객관 근거 주입 + 편향 방지 (#173)

- **slug**: `rm-judge-grounding` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/173
- **요약**: feat(ai-analysis): 리서치매니저 객관 근거 주입 + 편향 방지
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 토론 판정 단계(리서치매니저)의 **순서/마지막-발언 편향을 완화**하고 **판정 근거를 객관화**한다(중립 시그널 + 원시 리포트). 트레이더에도 편향 방지 1줄.
  > 
  > ## 왜 (구조적 문제 2건)
  > 1. **약세-라스트 쏠림**: 토론은 `강세R1→약세R1→강세R2→약세R2`라 약세가 항상 마지막 발언이고, **RM·트레이더·PM 프롬프트가 모두 강세→약세 순**이라 약세가 컨텍스트 마지막 = LLM recency로 약세 쏠림 가능. (PM엔 편향방지 문구가 있으나 RM·트레이더엔 없었음.) A/B 4종목 전부 UNDERWEIGHT 정황과 결이 맞음.
  > 2. **RM이 수사를 판정**: RM은 `priceContext`+양측 논거만 받음 → 원자료(ground truth)·중립 시그널 없이 "누가 설득력 있나"를 평가. 토론자 왜곡/누락을 대조할 데이터가 없음.
  > 
  > ## 변경 (lib/prompts/stock/aiAnalysis.ts)
  > - **RM system** 편향 방지 원칙: 동등 가중 · 순서/마지막발언 무관 · [객관 검증 근거]와 대조해 데이터 타당성으로 판정 · 과장/누락/왜곡 시 가중치↓.
  > - **RM user**: 양측 논거 **뒤**에 `[객관 검증 근거]` = `signalSummary`(결정론 중립 점수) + 기술/뉴스/펀더멘털/심리 **원시 리포트 4종**. → RM이 마지막으로 읽는 게 약세 주장이 아니라 **중립 원자료**(구조적 recency 완화) + ground truth 확보.
  > - **트레이더 system** 편향 방지 1줄.
  > 
  > ## 비용/무회귀
  > - RM=sonnet, 리포트는 기재생성 텍스트 재투입이라 캐시생성 ~$0.01/run(풀로 넣어 요약표 보존). 무회귀 불변식(config undefined==default) 유지 — analysisConfig.test 11 통과. tsc/eslint/vitest 32 통과.
  > 
  > ## 다음 작업
  > - **편향 진단(별건)**: 방향 섞일 다양 종목(성장/낙폭/안정 6~8개)으로 verdict 분포 확인 → 여전히 약세 쏠리면 순서-스왑 A/B로 정량화. 이 PR은 구조·근거를 바로잡고 효과는 진단으로 측정.
  > - 필요시 RM 원시 리포트 슬라이스 config 파라미터화(토큰 튜닝).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **편향 진단(별건)**: 방향 섞일 다양 종목(성장/낙폭/안정 6~8개)으로 verdict 분포 확인 → 여전히 약세 쏠리면 순서-스왑 A/B로 정량화. 이 PR은 구조·근거를 바로잡고 효과는 진단으로 측정.
  - 필요시 RM 원시 리포트 슬라이스 config 파라미터화(토큰 튜닝).

### 2026-06-28 — feat(ai-analysis): 토론 제시순서 A/B 레버(debateOrder) + 순서 편향 진단 (#174)

- **slug**: `debate-order-lever` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/174
- **요약**: feat(ai-analysis): 토론 제시순서 A/B 레버(debateOrder) + 순서 편향 진단
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 종합 단계(RM·트레이더·PM) 프롬프트의 **강세/약세 논거 제시 순서**를 config로 토글하는 진단 레버 `debateOrder` 추가. 기본 `bull-first`=현행 **바이트 동일**(무회귀). 순서/recency 편향을 A/B로 격리하기 위한 하니스 레버.
  > 
  > ## 왜
  > 토론이 약세-라스트 구조 + 종합 프롬프트가 강세→약세 순이라 "마지막/순서 주장에 verdict가 쏠리나?" 우려. 순서만 뒤집어(bear-first) 같은 종목을 돌려 verdict 이동을 측정하기 위함.
  > 
  > ## 변경
  > - `analysisConfig.ts`: `debateOrder` 필드 + DEFAULT(`bull-first`) + override + resolve 병합.
  > - `aiAnalysis.ts`: `orderedDebate(s, bullBlock, bearBlock)` 헬퍼 — RM·트레이더·PM의 강세/약세 블록을 config 순서로. 기본 bull-first는 기존 출력과 바이트 동일.
  > - 테스트 3: 순서 스왑 검증(RM/trader/PM).
  > 
  > ## 실측 A/B 결과 (이 레버로, 2026-06-28)
  > 같은 6종목 bull-first vs bear-first(공통 5쌍, 042700 bear-first는 undici idle-timeout 실패):
  > - **4/5 verdict 완전 동일**, 유일 변화(카카오) 약세 내 1칸(UNDER→REDUCE), 강세(한화에어로 OVERWEIGHT) **유지**.
  > - → **제시 순서는 verdict에 유의미한 영향 없음(order-robust)**. UNDERWEIGHT 쏠림은 순서 편향이 아니라 regime/콘텐츠. RM 객관근거 주입(#173)과 함께, 판정이 순서에 robust함을 확인.
  > 
  > ## 무회귀/검증
  > - 기본 bull-first 바이트 동일(analysisConfig.test 무회귀 11 통과). tsc 0·eslint 0·vitest 14.
  > 
  > ## 다음 작업
  > - 평일/다른 국면에서 동일 6종목 재실행 → UNDERWEIGHT 쏠림이 regime 따라 움직이는지 확인(편향 vs regime 최종 분리).
  > - (선택) DEBATE_ROUNDS=1 기본화 재검증을 방향-다양 골든셋으로.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 평일/다른 국면에서 동일 6종목 재실행 → UNDERWEIGHT 쏠림이 regime 따라 움직이는지 확인(편향 vs regime 최종 분리).
  - (선택) DEBATE_ROUNDS=1 기본화 재검증을 방향-다양 골든셋으로.

### 2026-06-29 — feat(queue): prod 분석 요청 큐 — enqueue→로컬 워커 드레인 + 전역 세마포어 (#175)

- **slug**: `analysis-request-queue` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/175
- **요약**: feat(queue): prod 분석 요청 큐 — enqueue→로컬 워커 드레인 + 전역 세마포어
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > prod 배포 주소에서도 AI 종합분석을 **요청**할 수 있게 한다. AI 분석은 로컬 CLI 셸 호출이라 prod(Vercel)에선 503으로 막혀, 배포 주소를 공유받은 사람은 새 분석을 못 했다. 이를 **Supabase를 큐 중계소로** 끼워 해결한다 — prod는 요청만 적재(INSERT), 실행·저장은 기존 로컬 경로 그대로(신규 분석 로직 0).
  > 
  > ```
  > prod 클릭 → enqueue BFF(무가드, INSERT) → ai_analysis_queue(pending)
  >               ↓ (큐 내구성 — 로컬 꺼져 있어도 적재 유지)
  > 로컬 워커 폴링 → claim → 기존 분석 핸들러(SSE) done까지 소비 → upsertAIDecision 자동 저장 → done
  >               ↓
  > 요청자 재방문 → /analyze · 종목 카드에서 결과 확인
  > ```
  > 
  > 부수 효과로 **전역 동시성 세마포어(N=3)** 를 추가해, 그동안 클라이언트에만 있던 캡(브라우저·봇 합산 6+ 가능)을 실행 핸들러 프로세스에서 출처 무관 합산 캡으로 닫았다.
  > 
  > ## 변경 (Scope A)
  > 
  > - **SQL** `docs/sql/ai-analysis-queue.sql` — `ai_analysis_queue` 테이블(상태머신 pending→processing→done/failed, 인덱스, RLS, `requested_by` nullable). ⚠️ Supabase SQL Editor 수동 1회 실행(완료됨).
  > - **큐 store** `lib/server/ai/queueStore.ts` — `decisionStore` 패턴 fail-soft. enqueue(중복가드)·claim·markDone/Failed·recoverStuck(1회 재투입 후 failed)·getQueueDepth.
  > - **세마포어** `lib/server/ai/concurrencyGate.ts` + `route.ts` 배선 — globalThis 단일 카운터(N=3, **순수 카운터·요청데이터 0**), 503 가드 다음 tryAcquire→429, 모든 종료경로(조기리턴·스트림 finally) release.
  > - **BFF** `enqueue/route.ts`(무가드 POST, AC-1)·`worker-status/route.ts`(GET) + `workerHeartbeat.ts`(KV TTL=freshness, cross-process).
  > - **워커** `scripts/analysisWorker.ts`(tsx) — 폴링·claim·SSE done까지 소비·provider 자동선택(claude→codex)·429 백오프·하트비트 타이머·graceful shutdown. `npm run all`(dev+워커)·`analyze:worker`.
  > - **prod UX** `ProdAnalysisQueueCard`·`ProdQueueBanner`·`ProdRequestCta` + `AIAnalysisPanel` IS_PROD 분기 + 도메인훅/뮤테이션/axios + `prodQueue.*` 카피. 상태 S1~S6 + enqueue 실패(신규 빌드 토큰 0, 기존 합성 클래스 재사용).
  > 
  > ## 검증
  > 
  > - `typecheck`/`lint`/`test`(610 pass, 3 skip)/`build`(56/56, 신규 라우트 등록) **전부 0 에러**.
  > - **AC-1~12 PASS**(QA 리포트 `docs/qa/analysis-request-queue.md`) — 큐 happy path(queued/already/workerOffline) 라이브 실측, 세마포어 over-cap·격리·stuck 복구 단위테스트, 로컬 라이브 경로 무회귀(IS_PROD 분기만 추가).
  > - 세마포어 release 누수 버그(스트림 정상완료/cancel 경로 미반납 → 3건 후 영구 429) 발견·수정.
  > 
  > ## 운영 선행
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **풀 분석 E2E(수동)**: 워커가 실제 종목을 claim→수 분짜리 CLI 분석→decision 저장→prod 카드 결과 표시까지 1건을 `npm run all` 기동 후 prod에서 육안 확인(실제 CLI 비용이라 QA 미실행). 기존 핸들러 재사용이라 회귀 위험 낮음.
  - **S9 decision-based failed**: `AIAnalysisDecisionSnapshot`에 failed 상태 필드 추가 후 "지난 분석이 실패했어요" 카드 노출(v1은 enqueue 자체 실패만 critical 처리).
  - **S7 처리 중 폴링 뱃지**: worker-status를 폴링해 "분석 중" 뱃지 노출(엔드포인트는 이미 존재, 클라이언트 훅만). R3대로 v1 생략.
  - **인증(별도 PRD)**: Google 로그인 + 승인제 → `ai_analysis_queue.requested_by` 채움 + per-user pending 상한 + "내 분석만 보기". 배포 주소 본격 공유 직전 착수.
  - **Scope B(별도 PRD)**: 통합 `ai_analysis_jobs` 테이블로 prod·로컬·봇 일관 status 뱃지 + 로컬 3건 초과분 큐잉 + 봇 오버플로 큐(크로스 레포).
  - **완료 알림**: 워커 done 시 Slack 핑(봇 레포 연동, Scope B와 묶음).
  - **글로벌 큐 깊이 안전밸브**: 적체 관찰 시 도입(현재 ticker 중복가드로 충분, 인증 per-user 상한으로 흡수 예정).

### 2026-06-29 — feat(ai-analysis): prod 분석 큐 처리중 뱃지(S7) — 워커 상태 폴링 표시 (#176)

- **slug**: `queue-worker-status-badge` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/176
- **요약**: feat(ai-analysis): prod 분석 큐 처리중 뱃지(S7) — 워커 상태 폴링 표시
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > 
  > PR#175 로 prod에서 AI 분석을 **요청→큐 적재→로컬 워커 드레인** 하는 비동기 모델이 들어갔지만, 요청자는 "접수됐어요"(S4) 배너 이후 **자기 요청이 실제 처리되는지** 알 길이 없었다(워커 켜짐? 지금 다른 분석 중? 대기 몇 건?). 이미 있던 `worker-status` 엔드포인트를 클라이언트가 폴링해, prod 큐 카드 상단에 **워커 활동 뱃지**를 띄운다. (HANDOFF #175 후속 S7)
  > 
  > ## 뱃지 상태 (poll ~15s, prod 카드 마운트 동안만)
  > 
  > | worker-status | 뱃지 |
  > |---|---|
  > | online · busy | 🔵 `분석 중` (+ `· 대기 N건`) + 스피너 |
  > | online · idle · 대기>0 | 🔵 `대기 N건` (전이 구간) |
  > | offline | ⚪ `분석 서버 꺼짐` (muted, 선제 안내) |
  > | online · idle · 빈 큐 / 로딩 / 에러 | 숨김(null, fail-soft) |
  > 
  > ## 변경
  > 
  > - `useQueryWorkerStatus`(폴링) → `useWorkerActivity`(도메인 훅, 순수 `deriveWorkerActivity` 파생) → `WorkerActivityBadge`
  > - `ProdAnalysisQueueCard` 상단 마운트(prod 분기 한정) · enqueue 성공 시 `workerStatus` invalidate(즉시 반영)
  > - `AnalysisWorkerStatus` 공유 타입 SSOT 정렬 · 카피 키 `queuedCount`/`workerOfflineBadge`
  > 
  > ## 원칙
  > 
  > - BFF 경유(직접 fetch 0) · 신규 디자인 토큰 0(기존 합성 클래스 재사용) · 도메인 훅 의무 · query key 단일 위치
  > - **로컬 라이브 경로 무회귀**(뱃지는 prod 분기에서만 마운트) · fail-soft(상태 미수신 시 카드 흐름 무영향)
  > - `cn` 색-드롭 회귀 없음 확인(`text-caption`+색 토큰 공존)
  > 
  > ## 검증
  > 
  > - `typecheck` ✓ · `lint` ✓ · `test` ✓ (617 passed, 기존 610 + 신규 7) · `build` ✓
  > - `deriveWorkerActivity` 7케이스(busy/busy+queue/idle+queue/idle+empty/offline/undefined/음수클램프)
  > - 수동(prod 가시화): `NEXT_PUBLIC_VERCEL_ENV=preview npm run dev` 또는 Vercel 프리뷰 — 워커 끔→`분석 서버 꺼짐`, 다른 종목 분석 중 진입→`분석 중`
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **전역 큐 카드(/analyze)**: slack/로컬/prod 모든 분석 요청을 Supabase 큐에 적재하고, /analyze 분석 페이지에서 종목별로 `분석 중`/`대기 중` 카드를 결과 카드와 함께 표시(인플라이트 가시화). 현재는 prod만 enqueue하고 로컬·봇은 큐 우회 직접 실행 → 통합(Scope B) 필요. 별도 PRD.
  - S9 decision-failed 필드 + "지난 분석 실패" 카드 / 인증(requested_by·per-user 상한) / 완료 Slack 알림 / 글로벌 큐 깊이 안전밸브 / FONT_SIZE_TOKENS↔theme 동기화 단위테스트

### 2026-06-29 — feat(analyze): 모든 소스 분석 작업 인플라이트 카드 (/analyze) + queue 전 소스 트래커 (unified-analysis-jobs) (#177)

- **slug**: `unified-analysis-jobs` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/177
- **요약**: feat(analyze): 모든 소스 분석 작업 인플라이트 카드 (/analyze) + queue 전 소스 트래커 (unified-analysis-jobs)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > 
  > `/analyze` 는 지금 **끝난 분석 결론만** 카드로 보여준다 — prod·로컬·봇 어디서 분석을 시작해도 완료 전까지 화면이 깜깜하다. 이 PR 은 **모든 소스의 진행중 작업을 `/analyze` 에 인플라이트 카드(분석 중 / 대기 중)로** 표시하고, 끝나면 같은 자리에 결과가 채워지게 한다. (PRD `docs/prd/unified-analysis-jobs.md`, PR#175/#176 후속)
  > 
  > **테이블 결정(사용자)**: 두 테이블 **유지**. `ai_analysis_decisions`(완료 결과)는 **손대지 않고**, `ai_analysis_queue` 를 **모든 소스 작업 트래커**로 확장. `/analyze` BFF 가 둘을 읽어 합성. (병합 대비 — 라이브 결과 테이블 마이그레이션 0, 기존 reader 무회귀.)
  > 
  > ## 설계
  > 
  > - **queue 확장**: `source`(prod/local/bot) 컬럼(멱등 alter) + `startProcessing(jobId?)` — prod 워커가 jobId 넘기면 행 **재사용**(owned=false, 워커 종결) / 로컬·봇 직접 실행은 핸들러가 행 insert·종결(owned=true). **중복 행·이중 종결 방지.**
  > - **핸들러**(`route.ts`): `tryAcquire` 성공 직후 `startProcessing` → finally 에서 owned 면 `markDone`/`markFailed`(실제 에러=failed, 성공·중지=done). 로컬 라이브 SSE 경로·세마포어·격리 **무변경**.
  > - **합성 BFF**: decisions(완료) + queue active 를 `mergeActiveJobs`(순수 함수)로 합성 — 재분석중은 `item.reanalysis`, 결과없는 진행중은 `inflight[]` 플레이스홀더.
  > - **/analyze UI**: 진행중 배지(#176 톤 재사용)·첫 분석 플레이스홀더 카드·인플라이트 있을 때만 ~15s 폴링. 신규 디자인 토큰 0.
  > 
  > ## ⚠️ 운영 — SQL 1회 실행 필요
  > 
  > 확장된 `docs/sql/ai-analysis-queue.sql` 의 **`source` 컬럼 alter 를 Supabase SQL Editor 에서 1회 실행**해야 인플라이트가 동작한다(PR#175 선례). 미실행 시 `getActiveJobs` fail-soft → 인플라이트만 graceful 미표시, 기존 결과 카드·분석은 정상. 로컬 워커 상시 가동(`npm run all`) 전제도 그대로.
  > 
  > ## 검증
  > 
  > - `typecheck` ✓ · `lint` ✓ · `test` ✓ (623 passed = 기존 617 + 신규 6 `mergeActiveJobs`) · `build` ✓
  > - **라이브 스모크**(dev :3000): decisions BFF HTTP 200, `items:31`(무회귀), `inflight:[]` 필드 존재, `reanalysis:null` — 마이그레이션 전 fail-soft 확인.
  > - 핸들러 dup-prevention/owned 종결·worker jobId 전달은 코드+추론 검증, 라이브 E2E 는 SQL 적용 후(아래 다음 작업).
  > 
  > ## 다음 작업
  > 
  > - **SQL 적용 후 라이브 E2E**: prod/로컬/봇 각각 분석 시작 → `/analyze` 인플라이트 카드 → 완료 시 결과 카드 전환 확인(AC-2/3/4/6).
  > - **봇 경유 여부 확정**(q1): 봇이 프론트 핸들러 경유면 `source:'bot'` 자동, 비경유면 봇 레포 후속 티켓.
  > - retention(전 소스 누적, q5) · 인증(`requested_by` per-user, q7) · 완료 Slack 알림 — 별도 후속.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **SQL 적용 후 라이브 E2E**: prod/로컬/봇 각각 분석 시작 → `/analyze` 인플라이트 카드 → 완료 시 결과 카드 전환 확인(AC-2/3/4/6).
  - **봇 경유 여부 확정**(q1): 봇이 프론트 핸들러 경유면 `source:'bot'` 자동, 비경유면 봇 레포 후속 티켓.
  - retention(전 소스 누적, q5) · 인증(`requested_by` per-user, q7) · 완료 Slack 알림 — 별도 후속.

### 2026-06-29 — fix(analyze): prod 패널 — 진행중 종목엔 요청 CTA 대신 '분석 중' 선제 표시 (#178)

- **slug**: `prod-panel-inflight-state` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/178
- **요약**: fix(analyze): prod 패널 — 진행중 종목엔 요청 CTA 대신 '분석 중' 선제 표시
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > 
  > #177 후속 폴리시. prod에서 분석 요청 후 사이드 패널을 다시 열면, **이 종목이 이미 분석 중인데도 "이 종목 분석 요청" CTA가 그대로** 떠서 혼란스러웠다(`/analyze`는 "분석 중"으로 잘 뜨는데 패널은 모름). 패널이 **이 종목의 진행 상태**를 알게 해, 진행 중이면 "분석 중/대기 중"을 선제 표시하고 요청 CTA를 숨긴다.
  > 
  > > 데이터 무결성 이슈는 없었음 — 다시 눌러도 enqueue 가드(`findActiveByTicker`)가 `already`로 막아 중복 적재 X. 순수 UX 갭이었다.
  > 
  > ## 변경
  > 
  > - **`/api/stock/ai-analysis/decision`**: `findActiveByTicker` 로 이 종목 active 여부를 응답에 동봉 — `active: { status:'pending'|'processing' } | null` (큐 미설정/오류 시 null, fail-soft).
  > - **`useQueryAIDecision`**: `active` 면 ~12s 폴링 → 완료 시 **같은 응답으로 결과(decision)+active 종료**를 함께 받아 "분석 중" → 결과 카드 자동 전환. active 없으면 폴링 안 함.
  > - **`ProdAnalysisQueueCard`**: active 면 `이 종목은 분석 중이에요`/`분석 대기 중이에요` 배너(ProdQueueBanner duplicate 톤 재사용) + 요청 CTA 숨김. 이 종목 active 일 땐 전역 워커 뱃지(#176) 숨겨 "분석 중" 중복 제거(요청 전 오프라인 경고용으론 유지).
  > 
  > ## 검증
  > 
  > - typecheck ✓ · lint ✓ · test ✓ (623, 무회귀) · build ✓
  > - 라이브(:3000): `decision?ticker=018260` → `active` 필드 정상 반환(완료 종목은 active:null + 결과). 스키마 변경 없음(마이그레이션 불요).
  > - 로컬 라이브 SSE 경로 무영향(분석 중 isRunning=true → 이 쿼리 disabled).
  > 
  > ## 다음 작업
  > 
  > - pending vs processing 문구는 분리했고, 완료 알림/봇 경유 확정(q1)/retention 은 unified-analysis-jobs 후속 그대로.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - pending vs processing 문구는 분리했고, 완료 알림/봇 경유 확정(q1)/retention 은 unified-analysis-jobs 후속 그대로.

### 2026-06-29 — fix(analyze): prod 상태 배너에 워커 '분석 중' 뱃지를 제목 왼쪽 inline 으로 (#179)

- **slug**: `prod-banner-worker-badge` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/179
- **요약**: fix(analyze): prod 상태 배너에 워커 '분석 중' 뱃지를 제목 왼쪽 inline 으로
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > 
  > prod 패널에서 "분석 중" 워커 뱃지가 상태 배너 **위에 따로** 떠 분리돼 보였다(사용자 제안). 상태 배너(접수/오프라인/중복/실패)가 있으면 그 **배너 안 제목 왼쪽**에 뱃지를 넣어 한 묶음으로.
  > 
  > - `ProdQueueBanner`: `leading` 슬롯 추가(제목 왼쪽 인라인, flex)
  > - `ProdAnalysisQueueCard`: 상태 배너면 워커 뱃지를 `leading` 으로, 배너 없으면 단독(요청 전 오프라인 경고용), 진행중(active) 배너는 자체로 "분석 중"이라 뱃지 생략(중복 방지)
  > 
  > ## 검증
  > typecheck·lint·test(623)·build ✓. 신규 토큰 0(기존 뱃지/배너 재사용). 로직 무변경(레이아웃만).
  > 
  > ## 다음 작업
  > - (눈으로 확인) 배너 안 뱃지 색 대비 — accent-vivid-soft 뱃지가 info-soft 배너 위에서 묻히면 border/톤 미세조정.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (눈으로 확인) 배너 안 뱃지 색 대비 — accent-vivid-soft 뱃지가 info-soft 배너 위에서 묻히면 border/톤 미세조정.

### 2026-06-29 — fix(analyze): 진행중(재분석) 종목 목록 상단 노출 + 새 분석 자동 반영(베이스라인 폴링) (#180)

- **slug**: `analyze-surface-inflight` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/180
- **요약**: fix(analyze): 진행중(재분석) 종목 목록 상단 노출 + 새 분석 자동 반영(베이스라인 폴링)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > 
  > 진행 중인 종목이 /analyze 에 안 뜨는 것처럼 보이던 문제. 원인 2가지:
  > 1. **재분석 중인 종목이 묻힘** — 이미 분석된 종목을 재분석하면 기존 카드에 `reanalysis` 배지가 붙는데(정상), 그 카드는 `updated_at`(예: 12일 전) 순서라 목록 한참 아래에 있어 '분석 중'이 안 보였다.
  > 2. **진행중 없을 때 폴링 꺼짐(AC-9)** — idle 상태에서 새로 시작된 분석이 수동 새로고침 전까지 자동으로 안 떴다.
  > 
  > ## 변경
  > - `AIDecisionListContainer`: `filtered` 를 **reanalysis 우선 정렬**(Array.sort 안정 → 나머지는 최신순 유지). 플레이스홀더(첫 분석)+재분석중 카드가 상단에 모인다.
  > - `useQueryAIDecisions`: **idle 30s 베이스라인 폴링 + refetchOnWindowFocus** 추가(진행중이면 15s). 다른 곳에서 시작된 분석도 ~30s 안에 카드로 뜬다. (개인 도구라 가벼운 idle 부하 수용.)
  > 
  > ## 검증
  > typecheck·lint·test(623)·build ✓. BFF 데이터로 원인 확정(090430: 큐 processing + 12일 전 decision → reanalysis 배지가 하단에 묻힘). 정렬은 클라 표시 레이어, 로직 무변경.
  > 
  > ## 다음 작업
  > - (선택) 진행중 카드를 별도 '진행 중' 섹션으로 시각 그룹핑하면 더 명확.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (선택) 진행중 카드를 별도 '진행 중' 섹션으로 시각 그룹핑하면 더 명확.

### 2026-06-29 — fix(ai-analysis): 중립 verdict 아이콘 카드와 통일 (상세 ↗ → —) (#181)

- **slug**: `fix/verdict-neutral-icon` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/181
- **요약**: fix(ai-analysis): 중립 verdict 아이콘 카드와 통일 (상세 ↗ → —)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > 같은 '중립' verdict인데 /analyze 카드는 `Minus`(—), 상세(FinalVerdictCard)는 `TrendingUp`(↗)으로 아이콘이 달랐다(중립인데 상승 화살표 = 오해 소지). 상세의 중립 아이콘을 `Minus`로 통일.
  > 
  > ## 변경
  > `FinalVerdictCard`: 중립(`!bullish && !bearish`) 아이콘 `TrendingUp` → `Minus`(카드와 동일). 강세(TrendingUp)/약세(TrendingDown)는 무변경.
  > 
  > ## 검증
  > typecheck·lint·test·build ✓. 아이콘 1개 변경(로직·색·토큰 무관).
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-07-01 — feat(worker): 큐 동시 N(기본3) 병렬 드레인 — prod 여러 요청 동시 처리 (#190)

- **slug**: `worker-concurrent-drain` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/190
- **요약**: feat(worker): 큐 동시 N(기본3) 병렬 드레인 — prod 여러 요청 동시 처리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > prod에서 3개 분석 요청 → **1개만 돌고 2개 대기**했다. 원인: 로컬 워커가 큐를 **1건씩 순차** 처리(claim→끝까지→다음). N=3 세마포어는 '전체 동시 상한(천장)'이라 워커가 1슬롯만 쓰던 것.
  > 
  > → 워커가 **여유 슬롯만큼(WORKER_CONCURRENCY, 기본 3) 큐를 FIFO로 집어 병렬 드레인**하도록 변경. prod 3개가 동시에 처리된다.
  > 
  > ## 변경 (scripts/analysisWorker.ts)
  > - `inFlight` Set 로 동시 처리 프라미스 관리 → `while(inFlight.size < N) claim` 로 슬롯 채우고, 꽉 차면 `Promise.race(inFlight)`로 하나 끝날 때까지 대기 후 재claim.
  > - `processClaimedJob`(절대 throw X, 항상 markDone/markFailed) + busy 하트비트는 inFlight.size 로 판정.
  > - **전역 세마포어(concurrencyGate, =3)가 여전히 하드 캡** — WORKER_CONCURRENCY 가 커도 실제 동시 실행 ≤3. 로컬/봇과 슬롯 나누려면 env 로 낮춤.
  > 
  > ## 검증
  > typecheck·lint·test(633)·build ✓. 잔여 참조(busy/processOne) 정리 확인. 로컬 라이브 SSE·prod 격리 무변경.
  > 
  > ## 다음 작업
  > - 봇(dev-manager-bot): 3슬롯 꽉 차면 '대기 중' 답 후 슬롯 나면 네이티브 스트리밍(별도 봇레포 작업, 조사 중).
  > - (선택) recoverStuck 20분 타임아웃은 분석>20분 시 재큐 가능성 — 현행 유지.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 봇(dev-manager-bot): 3슬롯 꽉 차면 '대기 중' 답 후 슬롯 나면 네이티브 스트리밍(별도 봇레포 작업, 조사 중).
  - (선택) recoverStuck 20분 타임아웃은 분석>20분 시 재큐 가능성 — 현행 유지.

### 2026-07-01 — fix(analyze): 분석 중/대기 중 인플라이트 배지 색 구분 (파랑 vs 앰버) (#192)

- **slug**: `fix/inflight-badge-colors` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/192
- **요약**: fix(analyze): 분석 중/대기 중 인플라이트 배지 색 구분 (파랑 vs 앰버)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > /analyze 인플라이트 배지가 '분석 중'·'대기 중' 둘 다 파랑에 **펄스 유무만** 차이라 눈에 잘 안 띄었다(사용자 피드백). 색으로 뚜렷이 구분:
  > - **분석 중**: 파랑(accent-vivid-soft + primary) + **펄스** 점(실행 중)
  > - **대기 중**: 앰버(amber, 대기/보류 관례) + **정적** 점
  > 
  > 점 색은 `bg-current` 라 글자색 따라 파랑/앰버로 자동 구분.
  > 
  > ## 검증
  > typecheck·lint·test·build ✓. cn 색-드롭 없음(text-caption + text-primary/text-amber 공존 경험적 확인). 신규 디자인 토큰 0(기존 amber 유틸=WarnChip 선례).
- **다음 작업 후보**: _PR 본문에 별도 섹션 없음. 본문 참고하여 판단._

### 2026-07-01 — feat(ai-analysis): 봇 capacity/request 엔드포인트 — 지금 시작 vs 대기 순번 안내 (프론트 계약) (#191)

- **slug**: `bot-capacity-request` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/191
- **요약**: feat(ai-analysis): 봇 capacity/request 엔드포인트 — 지금 시작 vs 대기 순번 안내 (프론트 계약)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을 / 왜
  > 봇이 분석 요청 시 '지금 바로 될지 / 대기해야 할지'를 먼저 판정하려면 프론트 계약이 필요. 봇은 이 응답으로 **빈 슬롯이면 네이티브 스트리밍 실행, 꽉 차면 '대기 N번째 · 약 M분 후' 안내**한다.
  > 
  > ## 변경 (프론트만 — 봇 레포 연동은 후속)
  > - **POST /api/stock/ai-analysis/request**: freeSlots>0 → `{mode:'start-now'}` / 꽉 참 → enqueue(source='bot') + `{mode:'queued', position, etaMinutes}`.
  > - `enqueueAnalysis(source?)` 추가(봇 요청은 source='bot' 태깅) — name 과 동일 조건부 insert.
  > - 빈 슬롯 = `MAX_CONCURRENT(3) − currentCount()`(전 소스 합산), 순번 = getQueueDepth(pending 수), ETA = 순번×10분(러프).
  > 
  > ## 검증
  > typecheck·lint·test·build ✓.
  > 
  > ## 다음 작업 (봇 레포 dev-manager-bot)
  > - analyze 핸들러: 네이티브 스트림 만들기 **전에** /request 호출 → start-now면 기존 흐름, queued면 스트림 안 만들고 '대기 N번째·약 M분' 메시지. (race: 네이티브 POST 429 시 폴백)
  > - 워커가 봇 대기분 드레인(완료 시 Slack 알림은 별도 후속).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - analyze 핸들러: 네이티브 스트림 만들기 **전에** /request 호출 → start-now면 기존 흐름, queued면 스트림 안 만들고 '대기 N번째·약 M분' 메시지. (race: 네이티브 POST 429 시 폴백)
  - 워커가 봇 대기분 드레인(완료 시 Slack 알림은 별도 후속).

### 2026-07-01 — feat(stock): 메인 차트 볼린저밴드 오버레이 + 오버레이 옵션 드롭다운 (#193)

- **slug**: `stock-bollinger-bands` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/193
- **요약**: feat(stock): 메인 차트 볼린저밴드 오버레이 + 오버레이 옵션 드롭다운
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 종목 상세 메인 가격 차트에 **볼린저밴드(20/2) 오버레이**를 추가하고, 늘어나는 오버레이 토글을 **"옵션 ▾" 드롭다운 체크박스**로 통합했습니다. 설정값은 localStorage로 지속됩니다.
  > 
  > ## 변경 내용
  > - **볼린저밴드 렌더** (`StockDailyChart`): 음영 밴드(recharts 범위 `Area`, `type=monotone`, fillOpacity 0.1) + 상/하단 실선 + 중심선(SMA20) 점선. 캔들·라인 차트 타입 양쪽. 기존 `calcBollinger()`(20/2) 재사용, 워밍업으로 첫 표시봉부터 유효, 데이터 부족 시 미표시.
  > - **매물대와 색 구분**: teal 신규 토큰 `chart-bb`(light `#0d9488` / dark `#2dd4bf`)를 DESIGN.md SSOT에 추가 → `design:sync`로 `tailwind.theme.json`·`app/theme-vars.css` 재생성 → `useChartTheme` 매핑. 매물대(회색/보라)와 동시에 켜도 판독 가능.
  > - **옵션 드롭다운**(`ChartOptionsDropdown` 신규): 기존 단독 "매물대" 버튼을 흡수, 매물대·볼린저밴드 체크박스로 통합(모바일 툴바 절약). 공용 `useOutsideClick`·`.dropdown-panel` 재사용, `role=menu`/`menuitemcheckbox`/`aria-checked`.
  > - **localStorage 지속**(`lib/store/chart/chartOptions.ts` + `useChartOptions` 신규): 기존 theme store `hasWindow()` 가드 패턴, SSR-safe 마운트 후 swap. 기본값 둘 다 off.
  > 
  > ## 검증
  > - 게이트: `tsc` 0 · `eslint` 0 · `build` 성공 · `vitest` 633/633(calcBollinger 포함) · `design:sync` 멱등(light/dark 1:1 정합)
  > - 브라우저 플로우(실 KIS 데이터, CDP 계측): 캔들·라인·다크·라이트·월봉 렌더, 매물대 공존, 드롭다운 aria/다중토글/외부클릭, localStorage 지속, 워밍업, 모바일 375 툴바, 콘솔 error/hydration 0
  > - QA: `docs/qa/stock-bollinger-bands.md` PASS(이슈 0) / 리뷰: approved(minor 1건 = 음영 밴드 보간 통일, 본 PR에서 수정 완료)
  > 
  > ## 다음 작업
  > - [ ] 차트 오버레이 드롭다운 키보드 접근성 개선(Escape 닫기·화살표 네비) — 형제 `ChartRangeDropdown`과 일괄 적용
  > - [ ] 매물대(Volume Profile) 시각 리디자인 — 문서화된 스펙 없음, 별도 PRD/작업으로 분리
  > - [ ] (선택) 볼린저 파라미터(20/2) 라벨/툴팁 노출 여부 검토
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 차트 오버레이 드롭다운 키보드 접근성 개선(Escape 닫기·화살표 네비) — 형제 `ChartRangeDropdown`과 일괄 적용
  - [ ] 매물대(Volume Profile) 시각 리디자인 — 문서화된 스펙 없음, 별도 PRD/작업으로 분리
  - [ ] (선택) 볼린저 파라미터(20/2) 라벨/툴팁 노출 여부 검토

### 2026-07-01 — fix(stock): 차트 옵션 배지 제거 + 캔들/라인 단일 토글 (#194)

- **slug**: `chart-toggle-polish` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/194
- **요약**: fix(stock): 차트 옵션 배지 제거 + 캔들/라인 단일 토글
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 종목 차트 UI 소소 폴리시 2건 ([#193](https://github.com/deeptrading-lab/trading-signal-frontend/pull/193) 볼린저밴드 후속).
  > 
  > ## 변경 내용
  > - **ChartOptionsDropdown**: "옵션" 버튼 옆 활성 개수(`· N`) 배지 제거 — 불필요. 활성 시 강조 스타일은 유지.
  > - **ChartShell**: 캔들/라인 2버튼 세그먼트 → **단일 토글 버튼**. 현재 종류를 아이콘(`ChartCandlestick`/`ChartLine`)+라벨로 표시하고, 탭하면 다른 종류로 전환. 툴바 공간 절약.
  > 
  > ## 검증
  > - `tsc` 0 · `eslint` 0
  > - 실앱(삼성전자, 헤드리스 CDP): 옵션 둘 다 켜도 배지 미표시(`optionHasDigit:false`), 캔들↔라인 단일 토글 전환 + 아이콘/라벨 갱신 확인(다크·라이트). 콘솔 error 0.
  > - 트리비얼 cosmetic 범위라 QA/리뷰 서브에이전트 대신 인라인 자체 검증.
  > 
  > ## 다음 작업
  > - [ ] 차트 오버레이 드롭다운 키보드 접근성(Escape·화살표 네비) — 형제 `ChartRangeDropdown`과 일괄 적용
  > - [ ] 매물대(Volume Profile) 시각 리디자인 — 별도 작업
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 차트 오버레이 드롭다운 키보드 접근성(Escape·화살표 네비) — 형제 `ChartRangeDropdown`과 일괄 적용
  - [ ] 매물대(Volume Profile) 시각 리디자인 — 별도 작업

### 2026-07-01 — feat(ai-analysis): 봇 대기 요청을 SSE 통로로 흡수 — 대기 후 네이티브 스트림 이어받기 (#195)

- **slug**: `bot-analysis-sse-tunnel` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/195
- **요약**: feat(ai-analysis): 봇 대기 요청을 SSE 통로로 흡수 — 대기 후 네이티브 스트림 이어받기
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 봇 대기 요청을 **봇이 이미 여는 SSE 연결 하나**로 흡수한다. 프론트가 큐를 100% 소유하고(enqueue·순번·상태·/analyze 카드), 봇은 이벤트를 Slack에 중계만 한다. `/request` 사전 capacity 판정(#191)을 폐기하고, 꽉 찼을 때의 대기·시작을 같은 스트림 위에서 처리한다.
  > 
  > ## 배경
  > PR#175/#190/#191 로 prod·봇 요청을 큐+워커로 비동기 처리했으나, **대기(queued)했던 봇 요청은 워커가 헤드리스로 드레인**해 Slack 에 아무 출력도 없었다(네이티브 스트림·결과 카드 X — /analyze 에만 표시). "대기 후 분석 시작되면 네이티브 스트림" 요구의 뒤 절반이 빠져 있던 것. 원인: `/request` 가 순번만 리턴하고 닫혀, 나중에 생성되는 응답을 봇에 전달할 통로가 없었음.
  > 
  > ## 변경
  > - **핸들러(route.ts)**: `source:'bot'` 요청은 꽉 차도 429 로 끊지 않고 — pending 적재(/analyze 대기중 카드) + `{type:'queued',position,etaMinutes}` 이벤트(15s 갱신=keepalive) + 슬롯 폴링(2s) 대기 → 확보 시 processing 전이 후 같은 연결로 라이브 스트림. **비봇(브라우저·워커)은 기존 429 완전 무변경**(가드 `isBotWait`, `releaseSlot` 은 `acquired` 일 때만 반납해 조기반납 방지).
  > - `AIAnalysisEvent` 에 `queued` 이벤트 추가(클라 reducer 는 `default` 로 안전 무시 — 브라우저는 애초에 안 받음).
  > - `claimNextPending`: `source=neq.bot` — 봇 행은 봇 연결이 드레인(워커 이중실행 방지). `recoverStuck`: 봇 처리행 stuck 시 재투입 대신 failed 종결(연결 유실).
  > - **`/api/stock/ai-analysis/request`(#191) 삭제** — SSE 통로로 흡수(봇 사전 capacity 판정 폐기).
  > 
  > ## 검증
  > - typecheck / lint / test(633) / build 그린.
  > - 비봇 경로 무변경(브라우저 로컬 라이브 SSE·워커 429 재시도 무영향).
  > - ⚠️ 라이브 E2E(봇 꽉참→대기→스트림)는 `npm run all`+봇 재기동 환경 필요 — 별도 확인.
  > 
  > ## 다음 작업
  > - 라이브 E2E: 봇에서 연달아 4종목 요청 → 3개 스트리밍 + 4번째 "대기 N번째" 안내 후 슬롯 나면 네이티브 스트림 시작 확인(동시에 /analyze 대기중 카드).
  > - (선택) 대기 진입 시 프론트 prep 를 슬롯 확보 후로 미뤄 "데이터 수집 중" 1~2초 깜빡 제거.
  > - (선택) 대기 순번 라이브 카운트다운(chat_update).
  > - 짝 PR(dev-manager-bot `feature/bot-sse-queued-relay`): 봇 `_check_capacity` 제거 + queued 이벤트 처리.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 라이브 E2E: 봇에서 연달아 4종목 요청 → 3개 스트리밍 + 4번째 "대기 N번째" 안내 후 슬롯 나면 네이티브 스트림 시작 확인(동시에 /analyze 대기중 카드).
  - (선택) 대기 진입 시 프론트 prep 를 슬롯 확보 후로 미뤄 "데이터 수집 중" 1~2초 깜빡 제거.
  - (선택) 대기 순번 라이브 카운트다운(chat_update).
  - 짝 PR(dev-manager-bot `feature/bot-sse-queued-relay`): 봇 `_check_capacity` 제거 + queued 이벤트 처리.

### 2026-07-01 — fix(stock): 모바일 기간 드롭다운 사이즈를 툴바와 통일 (#196)

- **slug**: `chart-range-size` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/196
- **요약**: fix(stock): 모바일 기간 드롭다운 사이즈를 툴바와 통일
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 모바일 차트 툴바의 **기간 선택 드롭다운(`3개월 ▾`)** 이 옆 버튼(캔들·봉·옵션)보다 유독 커 보이던 것을 동일 사이즈로 통일.
  > 
  > ## 변경 내용
  > - `ChartRangeDropdown`(모바일 전용) 트리거 버튼: `px-md py-sm text-body-sm-strong` → `px-sm py-[3px] text-caption font-medium`, 셰브론 `h-4 w-4` → `h-3.5 w-3.5`.
  > - `bg-surface-muted`+border(현재 범위 값 표시)는 유지, 사이즈만 이웃과 일치.
  > 
  > ## 검증
  > - `tsc` 0 · `eslint` 0
  > - 실앱(모바일 390 뷰포트, CDP 실측): 기간 드롭다운 높이 24.8px·폰트 12px·패딩 3px = 캔들·옵션과 동일. 스크린샷 육안 확인.
  > - 데스크톱은 인라인 버튼 목록이라 영향 없음.
  > 
  > ## 다음 작업
  > - [ ] 차트 오버레이 드롭다운 키보드 접근성(Escape·화살표 네비) — `ChartRangeDropdown`/`ChartOptionsDropdown` 일괄
  > - [ ] 매물대(Volume Profile) 시각 리디자인 — 별도 작업
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 차트 오버레이 드롭다운 키보드 접근성(Escape·화살표 네비) — `ChartRangeDropdown`/`ChartOptionsDropdown` 일괄
  - [ ] 매물대(Volume Profile) 시각 리디자인 — 별도 작업

### 2026-07-02 — feat(marketdata): 토스증권 시세·캔들·종목정보 어댑터 (MARKET_DATA_SOURCE 토글, KIS 하이브리드) (#199)

- **slug**: `toss-market-data-adapter` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/199
- **요약**: feat(marketdata): 토스증권 시세·캔들·종목정보 어댑터 (MARKET_DATA_SOURCE 토글, KIS 하이브리드)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > 토스증권 Open API 를 시세 레이어 대체 소스로 도입한다 — `MARKET_DATA_SOURCE=toss` 옵트인 토글 + 키 없으면 무조건 KIS(동료 로컬 무영향) + 호출 실패 시 KIS 폴백. 지수·수급·관심종목 일괄시세는 KIS 유지(하이브리드). PRD: `docs/prd/toss-market-data-adapter.md`
  > 
  > ## 구현
  > 
  > - `lib/api/toss/` — client(429 Retry-After·401 단일활성토큰 재시도·{result} 언래핑) / token(2단 캐시+분산락, KIS store 재사용) / candles(1d 커서 페이징 + W/M 리샘플) / minute(1m 페이징 + 정규장 필터 + 15:31 종가 동시호가 리라벨) / price(/prices+일봉 컨텍스트 등락 합성) / stock-master(24h 캐시)
  > - `lib/api/marketdata/source.ts` — 토글 판정 + `withTossFallback` 단일 지점
  > - 기존 KIS 함수 8개는 시그니처 유지, 본문 최상단 위임만 추가 → 시그널 엔진·스코어카드·BFF·프론트 수정 0
  > - 스모크 테스트 `npm run toss:smoke` (문서 미기재 5개 미지수 실측 스크립트)
  > 
  > ## 검증
  > 
  > - 단위: kst 변환·W/M 리샘플·토글 게이트 20케이스 + 기존 656 테스트 무수정 통과, typecheck/lint 클린
  > - E2E(로컬 dev 4개 env 조합 부팅): `docs/qa/toss-market-data-adapter.md` — 분봉 78봉 KIS 동수·폴백 발화·키없음 무영향 확인
  > - ★실측 발견: **토스 일봉 = KRX+NXT 통합 시세**(확정봉 OHLC 상이·거래량 +70%) — 버그 아닌 정의 차이, PRD §9 q1 RESOLVED. prod 채점 cron 은 토글 미설정(kis)이라 영향 0
  > 
  > ## 다음 작업
  > 
  > - 장중 실측 1회: kis/toss 현재가 나란히 대조(AC-3 비고 2) + 장전 당일봉 없음 경로 확인
  > - 관심종목(fetchIntstockMultprice) 토스 전환 — 전일종가 일단위 KV 캐시 워밍 설계 (PRD §9 q2)
  > - prod 반영 결정 시: Vercel env(TOSS_*, MARKET_DATA_SOURCE) + 스코어카드 채점 캔들 소스 일관성 처리(§9 q1 후속)
  > - WTS 에서 dev/prod client 분리 발급 가능 여부 확인 (§9 q3)
  > - NXT 애프터마켓 분봉 활용 여부 검토 (§9 q4)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 장중 실측 1회: kis/toss 현재가 나란히 대조(AC-3 비고 2) + 장전 당일봉 없음 경로 확인
  - 관심종목(fetchIntstockMultprice) 토스 전환 — 전일종가 일단위 KV 캐시 워밍 설계 (PRD §9 q2)
  - prod 반영 결정 시: Vercel env(TOSS_*, MARKET_DATA_SOURCE) + 스코어카드 채점 캔들 소스 일관성 처리(§9 q1 후속)
  - WTS 에서 dev/prod client 분리 발급 가능 여부 확인 (§9 q3)
  - NXT 애프터마켓 분봉 활용 여부 검토 (§9 q4)

### 2026-07-02 — feat(marketdata): X-Data-Source 실서빙 소스 노출 + 소스 판정 로그 (관측성) (#200)

- **slug**: `marketdata-observability` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/200
- **요약**: feat(marketdata): X-Data-Source 실서빙 소스 노출 + 소스 판정 로그 (관측성)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > PR #199 후속(경량 플로우, PRD 없음) — 토스 모드에서 데이터 출처를 값 지문 없이 확인할 수 있게 한다.
  > 
  > - `X-Data-Source` 헤더가 **실제 서빙 소스**를 표기: `toss` / `kis`(토글 off 또는 폴백) / `toss,kis`(다콜 일부 폴백). AsyncLocalStorage 요청 단위 추적이라 동시 요청·폴백에도 정확.
  > - 최초 시세 호출 시 `[marketdata] 시세 소스: …` 1회 로그. `MARKET_DATA_SOURCE=toss`인데 키가 없으면 게이트 사유 warn(동료 로컬 디버깅).
  > - 적용: 종목 4개 라우트(price·daily·chart·chart-minute). mock 분기·에러 매핑 무수정.
  > 
  > ## 검증
  > 
  > - 단위 +7케이스(혼합 표기·추적 밖 호출·1회 로그), 전체 666 passed·typecheck·lint 클린
  > - 라이브(:3000, 토글 on): 4/4 라우트 `X-Data-Source: toss` 실측 — `docs/qa/marketdata-observability.md`
  > 
  > ## 다음 작업
  > 
  > - snapshot·ai-analysis 등 다중 소스 합성 라우트에 동일 추적 확장(필요 시)
  > - 폴백 데드라인 전파·관심종목 토스 전환 등 #199 잔여 후속 유지
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - snapshot·ai-analysis 등 다중 소스 합성 라우트에 동일 추적 확장(필요 시)
  - 폴백 데드라인 전파·관심종목 토스 전환 등 #199 잔여 후속 유지

### 2026-07-02 — feat(toss): KIS 메타 하이브리드 보강 — 토스 모드 업종·외인비율·관리종목 채움 (#201)

- **slug**: `toss-kis-meta-enrich` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/201
- **요약**: feat(toss): KIS 메타 하이브리드 보강 — 토스 모드 업종·외인비율·관리종목 채움
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > 토스 모드에서 비었던 KIS 전용 메타를 best-effort 로 보강한다 — PR#199 에서 문서화한 디그레이드 중 3건(종목 수급 카드 외인 보유율 "-", 기업개요 업종 라벨 소실, AI 분석 프롬프트 업종/외인 메타 누락) 해소. 주 시세는 여전히 토스, KIS 는 보조 메타만.
  > 
  > ## 설계 (경량 플로우)
  > 
  > - `lib/api/kis/tossEnrich.ts` — 제네릭 로더: 티커 캐시 + single-flight + **예산 캡 1.2s**(KIS 행이 라우트 5s 예산을 갉지 않게, 초과 시 이번 응답 미보강+백그라운드 로드 지속) + **실패 캐시 60s**(장애 중 재시도 폭주 방지). 절대 throw 안 함.
  > - 현재가: sector·foreignRatio (inquire-price, 10분 TTL) / 종목정보: industryName·isAdminItem·isKospi200 (search-stock-info, 1h TTL, vts 자동 스킵)
  > - X-Data-Source 는 "toss" 유지(주 데이터 출처 기준 — 의도된 동작)
  > 
  > ## 검증
  > 
  > - 단위 +8케이스(병합 규칙·best-effort·예산캡·실패캐시·가드·single-flight), 전체 674 passed
  > - 라이브: KIS 야간 점검 500 실창에서 fail-soft 확인(무지연·무손상). 성공 병합은 배선 테스트로 고정 — `docs/qa/toss-kis-meta-enrich.md`
  > 
  > ## 다음 작업
  > 
  > - 주간 장중 토스 모드 종목 화면에서 외인 보유율·업종 라벨 실표기 1회 확인 (QA 비고 1)
  > - AI 종합분석 모델 sonnet-4-6 → claude-sonnet-5 업데이트 (별도 브랜치 진행 중)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 주간 장중 토스 모드 종목 화면에서 외인 보유율·업종 라벨 실표기 1회 확인 (QA 비고 1)
  - AI 종합분석 모델 sonnet-4-6 → claude-sonnet-5 업데이트 (별도 브랜치 진행 중)

### 2026-07-02 — chore(ai): AI 종합분석 모델 claude-sonnet-5 업데이트 (env 템플릿) (#202)

- **slug**: `chore/ai-model-sonnet5` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/202
- **요약**: chore(ai): AI 종합분석 모델 claude-sonnet-5 업데이트 (env 템플릿)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > AI 종합분석 분석가 그룹 모델을 Sonnet 4.6 → **claude-sonnet-5** 로 업데이트. 실 값은 `.env.local`(미커밋)에서 교체했고, 이 PR 은 템플릿 권장값·주석 갱신분.
  > 
  > ## 확인 사항
  > 
  > - `claude --model claude-sonnet-5` CLI 스모크 정상 응답 (분석 파이프라인 동일 경로)
  > - effort 게이트: `intradayEffort` 의 sonnet-4-5 가드에 sonnet-5 미매칭 → effort 자동 적용 (기존 테스트가 sonnet-4-6=low 케이스로 고정)
  > - 비용 대시보드: sonnet 패밀리 매핑(`m.includes("sonnet")`)·단가 $3/$15 스티커 동일 → 무수정. 단 2026-08-31까지 인트로 단가($2/$10) 기간엔 대시보드 추정이 실청구 대비 최대 33% 과대 (스티커 기준 유지 — 카피에 '공개 단가' 명시돼 있음)
  > - 코드 하드 참조 없음(테스트 픽스처의 불투명 문자열만 — 유지), TRADER/PM=opus-4-8·INTRADAY=haiku 불변
  > 
  > ## 다음 작업
  > 
  > - 다음 종목 분석 1회 실행 시 /analyze 토큰 대시보드에서 분석가 모델이 sonnet-5 로 캡처되는지 확인
  > - (선택) 인트로 단가 기간 비용 과대계상이 거슬리면 modelBreakdown 단가 한시 조정
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 다음 종목 분석 1회 실행 시 /analyze 토큰 대시보드에서 분석가 모델이 sonnet-5 로 캡처되는지 확인
  - (선택) 인트로 단가 기간 비용 과대계상이 거슬리면 modelBreakdown 단가 한시 조정

### 2026-07-02 — feat(intraday): 단타워치 ↔ AI 모의투자 통합 — 세션·자동틱·비용/분할·영속화·표 UI (#203)

- **slug**: `intraday-paper-watch` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/203
- **요약**: feat(intraday): 단타워치 ↔ AI 모의투자 통합 — 세션·자동틱·비용/분할·영속화·표 UI
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 자동매매 전 단계로 **AI 단타 판단 품질을 가상 수익률로 테스트**하는 통합. 단타워치(`/intraday`)에서 종목을 고르고 모의 투자금·판단 주기를 정하면, 장중 화면이 열려 있는 동안 주기마다 AI(2-에이전트 + 룰 게이트)가 판단하고 가상 체결한다. 판단·체결·비용·실현손익·판단 메모가 전부 Supabase 에 영구 축적돼 사후 분석의 원장이 된다.
  > 
  > 모의투자 엔진(세션/틱/가상체결)은 기존 ai-paper-trading 기능을 재사용하고, `runTick` 의 `cli-agent` seam 에 장중 단타 판단을 연결했다.
  > 
  > ## 주요 변경
  > 
  > **서버**
  > - 세션 생성 API `cli-agent` 개방(+같은 종목 running 세션 멱등 가드), 검증 `validateCreateSession` 모듈 추출
  > - 판단 주기 세션별 선택(1·2·3·5·10·15분) — 분봉 단위는 주기에서 자동 파생(`INTRADAY_TIMEFRAME_BY_INTERVAL`, 주기마다 최소 1봉 마감), env 는 실험용 오버라이드로 강등
  > - 거래 비용 모델(수수료 1.5bp/편도·매도 제세금 15bp·슬리피지 5bp/편도) — cli-agent 만 적용, mock 무회귀. 매도 주문에 실현손익 기록
  > - AI 분할 매수·매도: 판단가 JSON `entryPositionPct`/`sellRatioPct` → BUY=목표 비중(캡·역전 방지), SELL<100%=REDUCE, **HOLD=무주문**("빈 targetAllocations=리밸런싱 금지" 계약)
  > - 캔들 미시구조 피처(`lib/signal/intradayFeatures`): 마감봉 꼬리·스윙 구조(저점 붕괴/전고 돌파)·피보나치 되돌림·단기 박스·당일 컨텍스트(갭·전일 레벨)·VWAP·오프닝 레인지·RSI 다이버전스 → 프롬프트 주입. 판단 원칙(개미털기 vs 진짜 매도세, 물타기 금지 조건, 돌파 vs 눌림목, 주기 인지 horizon) 확장
  > - Supabase 영구 저장(`paper_trading_sessions/ticks`, payload jsonb): write-through + 부팅 hydrate(4s 타임아웃·오류 시 재시도·페이지네이션), `docs/sql/paper-trading.sql`
  > - 세션 단위 틱 직렬화(동시 호출 레이스 차단), 벽시계 창 고정(드리프트 제거)
  > - 거래량 순위 체인: KIS `volume-rank`(실전 전용) → `/api/market/volume-rank`(이중 게이트·mock 폴백·ETF/ETN 필터)
  > 
  > **UI**
  > - 단타워치: 최상단 공용 종목 검색(`components/ui/StockSearchPicker` 신설, 모의투자 생성 폼과 공용) → 추천 후보(수급·거래량) → **워치 표**(토스식: 현재가·등락률 | 모의 수익률·평가·포지션·최근 판단 | 투자금 콤보 input(프리셋)·주기 드랍다운·AI 진단/모의 매매/관리 컬럼)
  > - 행 펼침 = 진단 결과 카드 + 최근 체결 미니 로그, 🕘 = 체결 내역 시트(포털), ↗ = 세션 상세
  > - 세션 상세(전체 화면) 재디자인: 체결 내역 표(비용·실현손익·판단 메모)·실현손익 합/비용 누계 지표·자산 곡선 리디자인(차트 테마 SSOT·원화 축약·시각 X축·시작금 기준선)·타임라인 최신순(진단·룰 조정), 뒤로가기 `/intraday`
  > - 장중 자동 틱 훅(60초 체크·서버 창 dedup·마감 유예 15:40) — 워치에 올린 종목만
  > 
  > ## 검증
  > 
  > - tsc·eslint 클린, vitest 711 통과(비용 검산·분할 매핑·피처 추출·윈도/직렬화/멱등 등 신규 다수)
  > - 멀티에이전트 코드리뷰(high): 32후보 → 확정 10건 전부 수정 완료(HOLD 매도 누수·동시 틱 레이스·hydrate 절단·hydration 블로킹 등)
  > - 실데이터 검증: 7/2 삼성전자 실분봉 3컷에서 피처 불변식 전부 통과·장세 정합, Supabase 저장·복원 라이브 실증
  > - ⚠️ 장중 라이브 E2E(실 LLM 판단·분할 체결·15:20 청산)는 금일 장에서 확인 예정
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 장중 라이브 E2E 확인(2분 주기 실판단 → 체결·손익·메모 축적 → 15:20 자동 청산) 후 머지
  - 레거시 정리: `/dashboard/paper-trading` 목록 페이지·마이페이지 "AI 모의투자" 메뉴를 `/intraday` 로 통합 여부 결정
  - 거래량 순위 장중 실측(야간 등락률 이상값 확인) 및 체결강도·호가잔량 후보 확장 검토
  - 여러 날 누적 성적 대시보드(Supabase 원장 기반 판단 품질 분석 — miss 사후분석 학습루프와 연결)

### 2026-07-03 — feat(stock): 매수 유의사항(시장경보·VI) — AI 분석 그라운딩 주입 + 종목 헤더 경고 칩 (#204)

- **slug**: `stock-warnings` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/204
- **요약**: feat(stock): 매수 유의사항(시장경보·VI) — AI 분석 그라운딩 주입 + 종목 헤더 경고 칩
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 토스 `GET /stocks/{symbol}/warnings`(매수 유의사항)를 도입해 두 지면에 배선한다 — PRD `docs/prd/stock-warnings.md`.
  > 
  > - **공용 로더** `lib/api/toss/warnings.ts` — never-throw(키 없음·404·5xx 전부 빈 배열), 60s 캐시 + 실패 캐시 + single-flight, unknown warningType 허용(스펙 의무). **첫 "토스 전용" 데이터(KIS 폴백 없음)** — `MARKET_DATA_SOURCE` 토글과 무관하게 `isTossConfigured()` 만 게이트.
  > - **① AI 종합분석**: 그라운딩(`priceContext`)에 `⚠️ 매수 유의(거래소 시장경보): 투자경고 — 현재 지정/발동 중` 1줄. 활성 항목 없으면 무주입(프롬프트 무변경 = 무회귀).
  > - **② 종목 상세 헤더**: 종목명 옆 경고 칩 — 정리매매·투자위험 `badge-critical` / 투자경고·단기과열 `badge-warn` / VI `badge-info`. 장중 60s 자동 갱신(VI 추적), 실패·빈 배열·키 없음 = 미표시.
  > - 실측 함정 반영: 지정 중에도 `startDate/endDate` 가 null 로 옴(111710 실측) → 기간 필드 의존 금지, "지정 중" 상태만 표시.
  > 
  > ## 검증 (docs/qa/stock-warnings.md)
  > 
  > - AC 8건 전부 ✅ — 장중 실샘플: 거래량 상위 프로브로 **금호전기(001210)·금호건설(002990) 투자경고 검출**, BFF 실응답·400·X-Data-Source 확인.
  > - vitest 726 passed(신규 15 포함) · tsc · eslint · next build 클린.
  > - 토스 키 없는 동료 로컬 = AC-1(유닛)로 보장: 토스 무호출 + 빈 배열 + 화면 무변화.
  > 
  > ## 다음 작업
  > 
  > - 단타워치/모의투자 후속 PR: 틱 판단 컨텍스트(`formatIntradayContext`)에 경보 1줄 주입 + volume-rank 후보표 경고 칩 — 본 PR 의 `fetchActiveWarnings`·`toWarningChips` 재사용.
  > - 밸류트랩 스냅샷(`/api/stock/snapshot`) warnings 포함, 시그널 룰 엔진 게이트(정리매매·투자위험 하드 제외), 관심종목 행 배지(보류 주석 해제), 스코어카드 지정 이벤트 스탬프.
  > - prod 활성화는 Vercel 에 TOSS 키 등록만으로 가능(시세 소스 전환과 독립) — 단일 활성 토큰은 기존 KV 공유로 해결됨.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 단타워치/모의투자 후속 PR: 틱 판단 컨텍스트(`formatIntradayContext`)에 경보 1줄 주입 + volume-rank 후보표 경고 칩 — 본 PR 의 `fetchActiveWarnings`·`toWarningChips` 재사용.
  - 밸류트랩 스냅샷(`/api/stock/snapshot`) warnings 포함, 시그널 룰 엔진 게이트(정리매매·투자위험 하드 제외), 관심종목 행 배지(보류 주석 해제), 스코어카드 지정 이벤트 스탬프.
  - prod 활성화는 Vercel 에 TOSS 키 등록만으로 가능(시세 소스 전환과 독립) — 단일 활성 토큰은 기존 KV 공유로 해결됨.

### 2026-07-03 — feat(intraday): 단타 지면에 매수 유의(경보·VI) 배선 — 틱 판단 주입 + 워치/후보 칩 (#205)

- **slug**: `intraday-warnings` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/205
- **요약**: feat(intraday): 단타 지면에 매수 유의(경보·VI) 배선 — 틱 판단 주입 + 워치/후보 칩
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > #204 로 만든 토스 매수 유의사항(`fetchActiveWarnings`·`toWarningChips`)을 단타 지면에 배선한다 — PRD `docs/prd/intraday-warnings.md`. #203 자동틱 루프가 생기면서 단타는 VI(이 API의 유일한 실시간 계열)를 소비할 수 있는 유일한 자동 루프가 됐다.
  > 
  > - **배치 인프라**: `fetchActiveWarningsBatch`(동시성 제한·60s 캐시 재사용·never-throw) + `/api/stock/warnings/batch`(캡 50, X-Data-Source) + `useQueryStockWarningsBatch`.
  > - **⑥a 틱 판단 주입**: `IntradayContext.warnings` → `formatIntradayContext` 에 `[매수 유의]` 1줄. **사전 게이트 통과(LLM 실제 호출) 시에만** fail-soft 페치 — 변화없음 스킵 틱은 미조회(낭비 방지). 틱 루프와 on-demand 판단 카드 양쪽 자동 적용.
  > - **⑥b 워치/후보 칩**: 단타 워치 표 행 + 추천 후보 칩에 경고 배지(`StockWarningBadges` 공유 컴포넌트, 헤더도 이걸로 리팩터). 키 없음·실패·빈 배열 = 미표시.
  > 
  > ## 검증 (docs/qa/intraday-warnings.md)
  > 
  > - AC 7건 ✅ — 배치 실응답: 거래량 상위 **금호전기(001210)·금호건설(002990) 투자경고 검출**, 111710 단기과열, 005930 무경보.
  > - vitest 742 passed(신규 9) · tsc · eslint · next build 클린. paperTrading 69 무회귀.
  > - 토스 키 없는 동료 로컬: 배치 무호출·주입 없음·칩 없음·틱 판단 무회귀(AC-1 유닛).
  > 
  > ## 적대 리뷰
  > 
  > reviewer 적대 리뷰 **블로킹 정확성 버그 0건**. 비블로킹 3건 반영: 배치 캡 30→50(가시 union 커버, 거래량 후보 tail 유실 방지), 틱 페치 abort 가드, 주석 정확화. useMemo→refetch 우려는 queryKey value-hash 로 무해 확인.
  > 
  > ## 다음 작업
  > 
  > - ④ 시그널 룰 엔진 게이트(정리매매·투자위험 하드 제외), ⑦ 스코어카드 지정 이벤트 스탬프, ③ 밸류트랩 스냅샷, ⑤ 관심종목 행 배지.
  > - (미발현) 배치 fn 소문자 티커 키 정규화 — 미국 소문자 티커 지면 재사용 시.
  > - prod 활성화는 Vercel TOSS 키 등록만으로(시세 소스 전환과 독립). 단타 루프는 로컬 CLI 전용이라 prod 서버리스에선 no-op.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - ④ 시그널 룰 엔진 게이트(정리매매·투자위험 하드 제외), ⑦ 스코어카드 지정 이벤트 스탬프, ③ 밸류트랩 스냅샷, ⑤ 관심종목 행 배지.
  - (미발현) 배치 fn 소문자 티커 키 정규화 — 미국 소문자 티커 지면 재사용 시.
  - prod 활성화는 Vercel TOSS 키 등록만으로(시세 소스 전환과 독립). 단타 루프는 로컬 CLI 전용이라 prod 서버리스에선 no-op.

### 2026-07-03 — feat(intraday): 멈춘 세션 종목 워치에서 제거 가능 (#206)

- **slug**: `intraday-paused-remove` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/206
- **요약**: feat(intraday): 멈춘 세션 종목 워치에서 제거 가능
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 일시정지(멈춘) 상태의 모의 단타 세션 종목을 워치 표에서 ✕ 로 제거할 수 있게 한다. 기존에는 활성(running·paused) 세션 종목이 전부 자동 상주라 제거 버튼이 아예 없었고, 지워도 다시 나타났다.
  > 
  > ## 변경
  > 
  > - `hooks/intraday/useIntradayPaperWatch.ts` — 표 자동 상주(`activeStocks`)를 **running 세션만**으로 좁힘. 일시정지·완료 세션은 상주 대상에서 제외.
  > - `components/intraday/IntradayWatchTable.tsx` — ✕ 버튼 노출 조건을 `세션 없음 || status !== "running"`으로 확장 → 일시정지·완료·실패 행에서 제거 가능. 진행중 행은 기존대로 일시정지/재개로만 관리.
  > 
  > ## 동작
  > 
  > - 일시정지 행: [내역] [재개] 버튼과 함께 ✕ 노출. ✕ 는 **로컬 워치 목록에서만 제거** — 세션 데이터는 지우지 않는다.
  > - 같은 종목을 검색으로 다시 추가하면 보존된 세션이 재연결돼 재개 버튼으로 이어진다.
  > - 트레이드오프: 일시정지 세션은 이제 로컬 워치(localStorage)에만 얹혀 보이므로, 다른 브라우저/localStorage 초기화 상태에서는 표에 안 뜰 수 있다. 세션 자체는 /dashboard/paper-trading 목록과 재추가로 언제든 접근 가능.
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` / eslint 클린, vitest 734 passed.
  > 
  > ## 다음 작업
  > 
  > - 호가 피처(토스 getOrderBook — 체결강도·잔량 불균형) 틱 컨텍스트 주입
  > - 누적 성적 대시보드(Supabase 원장 기반 모델 A/B 판단 품질 비교)
  > - 레거시 /dashboard/paper-trading 목록·마이페이지 메뉴 정리 여부 결정
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 호가 피처(토스 getOrderBook — 체결강도·잔량 불균형) 틱 컨텍스트 주입
  - 누적 성적 대시보드(Supabase 원장 기반 모델 A/B 판단 품질 비교)
  - 레거시 /dashboard/paper-trading 목록·마이페이지 메뉴 정리 여부 결정

### 2026-07-03 — feat(intraday): 정리매매·투자위험 신규 진입 결정론 차단 — 자동 체결 안전핀 (#207)

- **slug**: `intraday-warning-gate` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/207
- **요약**: feat(intraday): 정리매매·투자위험 신규 진입 결정론 차단 — 자동 체결 안전핀
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > #205 는 매수 유의를 단타 LLM 프롬프트에 **참고 주입**한다(소프트). 자동 틱 단타는 가상이지만 스스로 체결하므로, LLM 이 정리매매(상폐 절차)·투자위험 종목에 BUY 를 내면 자동 루프가 실제 진입할 수 있다. 이 PR 은 결정론 안전핀을 추가한다 — PRD `docs/prd/intraday-warning-gate.md`.
  > 
  > - `isEntryBlockingWarning`(critical 심각도 = 정리매매·투자위험) 재사용 — UI 빨간 배지 = 진입 차단이 구조적으로 일치.
  > - **두 경로 차단**: `applyPostGate`(LLM 판단) + `deriveFromSignal`(LLM 실패 폴백) — 폴백이 게이트를 우회해 BUY 가 새던 갭 방지.
  > - 단기과열·투자경고·VI(warn/info)는 차단 안 함(진입 금지까지 갈 신호 아님 — #205 참고 주입 유지).
  > - **순수 시그널 엔진엔 넣지 않음** — 경보는 이력이 없어 백테스트 불가, 엔진은 캔들만 받는 순수 함수. 라이브 결정 계층에만.
  > 
  > ## 검증 (docs/qa/intraday-warning-gate.md)
  > 
  > - AC 6건 + copy ✅ — 정리매매·투자위험 BUY→HOLD(양 경로), warn/info 유지, SELL 무영향.
  > - 프로젝트 스위트 709 passed / 0 failed(신규 8) · tsc · eslint · build 클린.
  > - (환경 노트) 무스코프 vitest 가 병렬 세션 워크트리의 3rd-party node_modules 테스트를 글로빙 — 본 변경 무관, 워크트리 미조작.
  > 
  > ## 다음 작업
  > 
  > - (test 위생) vitest.config `exclude` 를 `node_modules/**` → `**/node_modules/**` 로(중첩 워크트리 node_modules 제외) — 별도 chore.
  > - ⑦ 스코어카드 지정 이벤트 스탬프, ③ 밸류트랩 스냅샷, ⑤ 관심종목 행 배지.
  > - 보유분 강제 청산(경보 발효 시)은 비범위 — 신규 진입만 차단, 청산은 기존 손절/익절 트리거 유지.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (test 위생) vitest.config `exclude` 를 `node_modules/**` → `**/node_modules/**` 로(중첩 워크트리 node_modules 제외) — 별도 chore.
  - ⑦ 스코어카드 지정 이벤트 스탬프, ③ 밸류트랩 스냅샷, ⑤ 관심종목 행 배지.
  - 보유분 강제 청산(경보 발효 시)은 비범위 — 신규 진입만 차단, 청산은 기존 손절/익절 트리거 유지.

### 2026-07-03 — feat(watchlist): 관심종목 행 매수 유의 경고 칩 + vitest 워크트리 제외 (#208)

- **slug**: `watchlist-warning-badge` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/208
- **요약**: feat(watchlist): 관심종목 행 매수 유의 경고 칩 + vitest 워크트리 제외
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 매수 유의사항 트랙(§4) 후속 ⑤ — `WatchlistRow.tsx` 의 "거래정지/관리종목 배지 미표시(보류)" 주석을 닫는다. #205 의 배치 훅·공유 배지를 재사용.
  > 
  > - **관심종목 행 경고 칩**: `WatchlistContainer` 가 담은 티커 전체를 `useQueryStockWarningsBatch` 로 1회 조회 → 표 → 행에 by-ticker 전달. 정상·디그레이드 행 모두 종목명 옆 `StockWarningBadges`(최상위 심각도 1개·sm). 키 없음·무경보·실패 = 미표시.
  > - **테스트 위생**: `vitest.config` exclude 에 `**/node_modules/**`(중첩 3rd-party) + `.claude/**`(병렬 세션 워크트리 복제) 추가 — 무스코프 `vitest run` 이 워크트리 테스트를 글로빙해 오탐/중복되던 것 소거(184→92 파일).
  > 
  > ## 검증 (docs/qa/watchlist-warning-badge.md)
  > 
  > - AC 5건 ✅ — 배치 실응답 001210 투자경고 검출, `/watchlist` 200, 무스코프 vitest 750 passed / 0 failed(이전 12 오탐 소거).
  > - tsc · eslint · build 클린.
  > 
  > ## 다음 작업
  > 
  > - (사용자 확인) 001210 등 지정 종목을 관심종목에 담아 "투자경고" 칩 시각 확인.
  > - 남은 매수유의 후속: ③ 밸류트랩 스냅샷(소비자=봇 레포), ⑦ 스코어카드 지정 이벤트 스탬프(경보 이력 없어 결정시점 스탬프 필요). 둘 다 소비자 준비 시.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (사용자 확인) 001210 등 지정 종목을 관심종목에 담아 "투자경고" 칩 시각 확인.
  - 남은 매수유의 후속: ③ 밸류트랩 스냅샷(소비자=봇 레포), ⑦ 스코어카드 지정 이벤트 스탬프(경보 이력 없어 결정시점 스탬프 필요). 둘 다 소비자 준비 시.

### 2026-07-03 — feat(design): 리디자인 파운데이션 — elevation/motion/link 토큰 + 공용 원자 + 포터블 차트 (#211)

- **slug**: `design-elevation-foundation` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/211
- **요약**: feat(design): 리디자인 파운데이션 — elevation/motion/link 토큰 + 공용 원자 + 포터블 차트
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 개요
  > 
  > UX/UI 전면 고도화(토스급) 이니셔티브의 **Phase 1 파운데이션**. 전부 **무회귀(시각 무변경)** 로 설계 — 토큰은 정의만(미소비), 원자는 additive 래퍼, MiniStockChart는 additive. 실제 시각 변경은 후속 리스킨 페이즈(노스스타 확정 후).
  > 
  > ## 변경
  > 
  > ### 1. 디자인 토큰 — `design:sync` 파이프라인 확장
  > - **`link` 토큰**(colors/colors-dark, `info` 폴백값) — v8에서 미정의로 남겨둔 TODO 해소
  > - **그림자(elevation) 스케일** `shadows`/`shadows-dark`(card·elevated·overlay·tooltip) — 현재 인라인 리터럴 값으로 시드(무회귀)
  > - **모션 토큰** `motion`(duration 3·ease 2)
  > - 신규 `scripts/inject-shadows.mjs`·`inject-motion.mjs` — 기존 `inject-color-themes` 패턴 계승, light/dark parity 강제
  > - `tailwind.config.ts` 어댑터: `boxShadow`·`transitionDuration`·`transitionTimingFunction` 흡수
  > - 산출물: `app/shadow-vars.css`(`--fs-shadow-*` 라이트/다크), `lib/motion/tokens.ts`(motion/react용 JS 값)
  > 
  > ### 2. 공용 컴포넌트 원자 (`components/ui/`)
  > - **래핑 원자**(서버 호환, 합성 클래스와 시각 동일): `Button`·`Card`·`Badge`·`Skeleton`
  > - **플랫 프리미티브**(T2 탈-카드): `Section`·`Divider`·`ListRow`
  > 
  > ### 3. 포터블 차트
  > - `components/stock/MiniStockChart.tsx` — 어디서든 소환 가능한 일봉 미니 차트. `StockDailyChart`와 데이터/아톰 공유(쿼리키 동일 → 상세 진입 시 캐시 히트). Phase 2 peek 인에이블러.
  > 
  > ## 검증
  > - `design:sync` **멱등**(2회 실행 무diff) · `tsc` · `next build` · `eslint` · `vitest`(750 passed) 전부 통과
  > - 토큰 미소비 + 원자 additive → **라이트·다크 시각 무변경**
  > 
  > ## 다음 작업
  > - **Phase 2 — 글로벌 Peek 차트**: `MiniStockChart`를 종목 행에서 소환(데스크탑 hover 팝오버 / 모바일 롱프레스 시트). `usePrefetchStockDetail` 인텐트 시드 재사용, KIS 초당 한도 대비 동시성 캡.
  > - **Phase 3~7 — 화면 리스킨**: 셸 → 홈(토스 IA·**카드리스·화이트포워드**·컴팩트) → 종목상세(정보 티어링) → AI 패널 → 관심종목 등. **노스스타 시안(Artifact)에서 룩 확정 후** 진행.
  > - **확정 대기(노스스타)**: 브랜드 색(블루 전면 기본) / 실시간 랭킹 범위(거래대금·급상승/급하락 KIS 순위 TR 신설) / peek 인터랙션 방식 / 컴팩트 밀도.
  > - **그림자·모션 토큰 소비**(현 인라인 리터럴 → `shadow-*` 유틸 치환)는 밀도/브랜드 비주얼 패스와 함께(다크 그림자값 개선 포함).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **Phase 2 — 글로벌 Peek 차트**: `MiniStockChart`를 종목 행에서 소환(데스크탑 hover 팝오버 / 모바일 롱프레스 시트). `usePrefetchStockDetail` 인텐트 시드 재사용, KIS 초당 한도 대비 동시성 캡.
  - **Phase 3~7 — 화면 리스킨**: 셸 → 홈(토스 IA·**카드리스·화이트포워드**·컴팩트) → 종목상세(정보 티어링) → AI 패널 → 관심종목 등. **노스스타 시안(Artifact)에서 룩 확정 후** 진행.
  - **확정 대기(노스스타)**: 브랜드 색(블루 전면 기본) / 실시간 랭킹 범위(거래대금·급상승/급하락 KIS 순위 TR 신설) / peek 인터랙션 방식 / 컴팩트 밀도.
  - **그림자·모션 토큰 소비**(현 인라인 리터럴 → `shadow-*` 유틸 치환)는 밀도/브랜드 비주얼 패스와 함께(다크 그림자값 개선 포함).
### 2026-07-03 — feat(intraday): 틱 판단 정량 스냅샷 영속 — 미스 분석·모델 A/B 근거 (#209)

- **slug**: `intraday-tick-snapshot` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/209
- **요약**: feat(intraday): 틱 판단 정량 스냅샷 영속 — 미스 분석·모델 A/B 근거
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 단타 cli-agent 틱 판단에 **정량 스냅샷**(시그널·구조 레벨·기준가)을 실어 Supabase payload(jsonb)에 함께 영속한다. 진입 게이트 캘리브레이션(후속 A/B/C)의 before/after를 **숫자로** 측정하기 위한 계측 인프라.
  > 
  > ## 배경
  > 
  > 오늘 장중 `무포지션 지속` 원인을 분석하려 했더니, 저장된 틱엔 근거 텍스트(rationale)만 남고 손익비·"저항까지 여유%"·레짐 같은 숫자가 빠져 있었다 → 7세션 586틱을 근거 텍스트 **키워드 grep** 으로만 분류해야 했다. 스냅샷을 남기면 미스 원인 정량 집계와 모델(Haiku vs Sonnet) 판단 품질 A/B가 가능해진다.
  > 
  > ## 변경 (4파일, 순수 계측 — 거래 동작 무변경)
  > 
  > - `lib/types/intraday/intradayDecision.ts` — `IntradaySnapshot` 타입: `basePrice`·`signal`(4축 score·action·regime·confidence)·`levels`(박스 상·하단·구조 TP/SL·손익비·목표 거리%)·`structureEvent`.
  > - `lib/types/paperTrading/paperTrading.ts` — `PaperTradingDecision.intradaySnapshot?`(옵셔널, inline import). mock/existing-ai 미설정.
  > - `lib/server/paperTrading/decisionProviders/intradayCli.ts` — `finalize()` choke point 에서 스냅샷 생성 → `toPaperTradingDecision`(옵셔널 3번째 인자)로 전달. **LLM·결정론 폴백 모든 틱**에 기록.
  > - 테스트 2건 추가(전달 시 보존 / 미전달 시 undefined).
  > 
  > ## 지속성
  > 
  > `persistence.ts` 가 tick 을 `payload: tick` 통째 jsonb 로 저장·하이드레이트 → **마이그레이션·지속성 코드 변경 없이** 자동 round-trip. 세션 상세 API도 tick 을 wholesale 반환하므로 스냅샷이 그대로 노출된다.
  > 
  > ## 검증
  > 
  > - `tsc --noEmit`·eslint 클린, vitest **752 통과**(신규 2).
  > - 라이브 확인(머지 후 dev 재시작 필요 — 스케줄러 부팅 고정): 새 틱의 `decision.intradaySnapshot` 에 signal·levels·rrr 채워지는지 API로 확인.
  > 
  > ## 다음 작업
  > 
  > - **A. 돌파 시 목표를 측정된 폭/다음 상위 구조로** — 신고가 추세에서 저항 천장이 가격을 추격해 손익비가 영원히 안 나오는 문제(이번 분석의 #1 원인, 218/586). 거래 동작 변경이라 별도 PRD 권장. 이 스냅샷으로 진입율·가상손익 before/after 측정.
  > - B. 거래량 동의 baseline 재캘리브(20봉 평균이 완만한 추세를 과소평가, #2 원인 181/586).
  > - C. 확정 상승 레짐에선 RSI 과매수를 진입 veto 에서 제외.
  > - (선택) 세션 상세 타임라인에 스냅샷 숫자 컬럼(손익비·저항 여유%·regime) 노출.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **A. 돌파 시 목표를 측정된 폭/다음 상위 구조로** — 신고가 추세에서 저항 천장이 가격을 추격해 손익비가 영원히 안 나오는 문제(이번 분석의 #1 원인, 218/586). 거래 동작 변경이라 별도 PRD 권장. 이 스냅샷으로 진입율·가상손익 before/after 측정.
  - B. 거래량 동의 baseline 재캘리브(20봉 평균이 완만한 추세를 과소평가, #2 원인 181/586).
  - C. 확정 상승 레짐에선 RSI 과매수를 진입 veto 에서 제외.
  - (선택) 세션 상세 타임라인에 스냅샷 숫자 컬럼(손익비·저항 여유%·regime) 노출.

### 2026-07-03 — feat(intraday): 장 마감(15:40) 후 running 단타 세션 자동 완료 (#210)

- **slug**: `intraday-auto-close-session` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/210
- **요약**: feat(intraday): 장 마감(15:40) 후 running 단타 세션 자동 완료
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 장 마감(평일 15:40) 후 실행 중인 단타 cli-agent 세션을 **완료로 자동 종료**한다. 단타 = 하루 1세션 모델을 강제해, 세션이 밤새 running 으로 남아 다음 거래일 다시 틱되거나(크로스데이 누적) 워치 표에 계속 자동 상주하던 문제를 없앤다.
  > 
  > ## 배경
  > 
  > 지금까지 스케줄러는 15:40 이후 틱 발화만 멈출 뿐 세션 상태는 계속 `running` 이었다. 그래서:
  > - 다음 거래일 09:00 에 어제 세션을 다시 틱 → 하루짜리 단타 세션에 다음 날 판단이 누적
  > - `running` 이라 워치 표에 어제 세션이 계속 자동 상주(#206 이후 running 만 자동 상주)
  > 
  > ## 변경 (5파일, 동작 추가 — 기존 틱/체결 로직 무변경)
  > 
  > - `lib/utils/kstMarketHours.ts` — `isKstAfterMarketClose(now)`: 평일 15:40 **초과**(15:41+). 마감 유예 게이트(`≤15:40`, 틱 허용)와 상호 배타라 마지막 틱과 종료가 겹치지 않음. 프리마켓(09:00 이전)·주말 제외 → 개장 전 미리 만든 세션을 완료시키지 않음.
  > - `lib/server/paperTrading/tickScheduler.ts` — `closeOutRunningSessionsAtClose()`: running cli-agent 세션을 `patchPaperTradingSessionStatus(id, "completed")` 로 전환. 15:20 전량 청산이 지나 열린 포지션 없음. 완료 후 사이클은 대상 0 → no-op(로그·부하 없음). 스케줄러 인터벌이 매 사이클 **틱 + 종료 스윕**을 함께 호출(시간대 배타). Vercel no-op(스케줄러 dev 전용).
  > - `lib/copy/stock/intradayRead.ts` — 안내 문구에 `15:40 세션 자동 완료(다음 날 새로 시작)` 추가.
  > - 테스트: `lib/utils/__tests__/kstMarketHours.test.ts`(신설, 경계·프리마켓·주말) + tickScheduler 종료 게이트 케이스.
  > 
  > ## 동작 요약
  > 
  > | 시각(평일) | 틱 | 종료 스윕 |
  > |---|---|---|
  > | 09:00–15:40 | O | — (-1) |
  > | 15:41+ (야간 포함) | — (-1) | running→completed |
  > | 프리마켓(~09:00)·주말 | — | — (-1, 개장 전 세션 보호) |
  > 
  > ## 검증
  > 
  > - `tsc --noEmit`·eslint 클린, vitest **769 통과**(신규 18).
  > - 라이브 확인(머지 + dev 재시작 필요 — 스케줄러 부팅 고정): 15:41 KST 에 running 세션이 자동 완료로 바뀌고 워치 표에서 내려가는지.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - A. 돌파 시 목표를 측정된 폭/다음 상위 구조로(진입 캘리브레이션 #1 원인) — PRD 권장, #209 스냅샷으로 before/after 측정.
  - B. 거래량 동의 baseline 재캘리브. C. 확정 상승 레짐 RSI 과매수 veto 제외.
  - (엣지) dev 서버가 마감 시점에 꺼져 있어 종료를 놓친 세션은 다음 거래일 장중 재틱 후 그날 15:40 에 완료됨 — 필요 시 startedAt 이 과거일이면 첫 틱 전 완료하는 가드 추가 검토.

### 2026-07-04 — feat(stock): 토스 호가창 OrderbookPanel + BFF 프록시 (/stock·/intraday 배선) (#243)

- **slug**: `toss-orderbook` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/243
- **요약**: feat(stock): 토스 호가창 OrderbookPanel + BFF 프록시 (/stock·/intraday 배선)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 토스 `GET /api/v1/orderbook`(매도 10 · 매수 10 단계) 를 BFF 프록시로 붙이고, 공용 `OrderbookPanel` 을 `/stock/[ticker]`(full)·`/intraday`(compact) 두 지면에 배선한다. warnings 선례 답습 — 토스 전용(KIS 폴백 없음)·never-throw·`isTossConfigured` 게이트. 조회·표시 + 데이터 계층까지 (호가 기반 단타 컨텍스트 주입은 후속).
  > 
  > 커밋 분할(PRD §8): (1) 데이터 계층 → (2) UI + 토큰 → (3) 배선.
  > 
  > ## AC 대응 / 자가검증
  > 
  > 라이브 라운드트립(로컬 dev, TOSS 키 설정됨):
  > 
  > | AC | 결과 |
  > |---|---|
  > | AC-0 스키마 실측 | `TossOrderbook`={timestamp,currency,asks/bids[{price,volume}](문자열)}. `?symbol=` 단수. 확정 반영 |
  > | AC-1 키 없음 | `isTossConfigured` false → 200 `{orderbook:empty}` + `X-Data-Source: none`, 토스 무호출(유닛 테스트) |
  > | AC-2 정상 호가 | `005930` → `x-data-source: toss`, asks 10 + bids 10, 가격·잔량·바 |
  > | AC-3 잔량 바 | 매수·매도 통합 max 정규화(inline width%), 잔량 0 단계 = 바 없음 |
  > | AC-4 스프레드/총잔량 | bestAsk 315000 − bestBid 314500 = spread **500** (0.159%), totalAsk 313048 / totalBid 319595 |
  > | AC-5 빈 호가 | `asks:[],bids:[]` → `isEmpty:true`, 크래시·NaN 없음, empty-state 카드 |
  > | AC-6 미존재 종목 | `000000` → 200 + isEmpty:true fail-soft (`x-data-source: toss`) |
  > | AC-7 양 지면 | `git grep OrderbookPanel` = `StockPageLayout.tsx`(full) + `IntradayWatchWorkspace.tsx`(compact) |
  > | AC-8 폴링 | compact 3s / full 10s(`REFETCH_MS`), 장중만 갱신(`isKstMarketHoursWithCloseGrace`), 백그라운드 정지(기본 false) |
  > | AC-9 캐시/single-flight | 성공 3s·실패 10s, 동시 요청 1콜(유닛 테스트) |
  > | AC-10 반응형 | `md:`/`lg:` + `useBreakpoint`(모바일 잔량 만/억 축약). 행높이 토큰으로 10단계 노스크롤 |
  > | AC-11 컨벤션 | OrderbookPanel hex/px 직타 0, 카피 `lib/copy/stock/orderbook.ts`, queryKey `queryKeys.ts` 단일, 클라 `fetch(` 0 |
  > 
  > 게이트: `npx tsc --noEmit` 0 · `npm run lint` 0 · `npm run build` 0(신규 `/api/stock/orderbook` route 등록 확인) · `npx vitest run lib/api/toss` **38 passed**(orderbook 8 신규 포함) · `design:sync` diff = orderbook-row-h 2키만.
  > 
  > 디자인 토큰: 색 신규 0(매도=`signal-up`/매수=`signal-down` soft 재매핑). spacing 신규 2(`orderbook-row-h` 30 / `-compact` 24) → `finsight-redesign.md` SSOT 병합 후 `design:sync`.
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **호가 기반 단타 컨텍스트 주입**(후속 PRD) — `fetchOrderbook`/`normalizeOrderbook` 를 순수하게 두었으니 매수벽/매도벽·스프레드를 LLM 프롬프트·결정론 게이트 입력으로 얹는 PR 이 바로 재사용 가능.
  - **prod 활성화 검증** — prod 는 TOSS env 미설정 dormant. 키 등록 후 장중 `/stock`·`/intraday` 라이브 호가·폴링(3s/10s)·레이트 관찰.
  - **후속 확장(비범위)** — KIS 호가 폴백, 웹소켓 스트리밍, 관심종목 행 미니 호가, 단타 다종목 동시(배치·간헐 폴링).

### 2026-07-04 — feat(market): 토스 장 캘린더 → 장 상태 배지 + 장시계 유틸 (토스 배선 ②) (#244)

- **slug**: `toss-market-calendar` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/244
- **요약**: feat(market): 토스 장 캘린더 → 장 상태 배지 + 장시계 유틸 (토스 배선 ②)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 토스 국내 장 캘린더(`GET /api/v1/market-calendar/KR`)를 진실원천으로 심어, **공휴일까지 인지하는 장 상태 배지**와 재사용 가능한 장시계 유틸을 제공한다. 기존 시각 휴리스틱(`kstMarketHours.ts`·`estimateSession()`)은 병존(치환은 후속). PRD `toss-market-calendar` §3 전 범위 + DESIGN 핸드오프 매트릭스 구현.
  > 
  > - **데이터 계층**: 토스 어댑터(never-throw·15분/30s 캐시·single-flight) → 앱 표준 `MarketStatus`(phase 5종) → 순수 파생 `deriveMarketStatus` → BFF `/api/market/calendar`(서버 시각 주입·fail-soft) → `useQueryMarketCalendar` + `useMarketStatus`(세션 경계 setTimeout 재평가, 네트워크 콜 0).
  > - **UI**: 자족 컴포넌트 `MarketStatusBadge`(점+라벨 이중 인코딩, 장중 라이브 펄스, 반응형 축약, unknown 자기 은닉). 헤더 지수 스트립 자리에 배선(모바일에도 렌더).
  > - **토큰**: 신규 색 2개(`market-open`·`market-open-soft`)만 `finsight-redesign.md` colors+colors-dark 병합 후 `design:sync`. 나머지 전부 기존 토큰 재사용.
  > 
  > ## AC 대응 (self-verified)
  > 
  > | AC | 검증 | 결과 |
  > |---|---|---|
  > | AC-0 스키마 | `git grep TossMarketCalendar` | §3-2 확정 스키마대로(integrated nullable·세션 3종·동시호가 옵셔널). 실측 응답과 1:1 |
  > | AC-1 키 없음 fail-soft | 라우트 `isTossConfigured` false → `phase="unknown"`+`X-Data-Source: none`, 로더 유닛 무호출 | ✅ 유닛 통과 |
  > | AC-2~6 phase | `npx vitest run lib/market` (deriveMarketStatus) | ✅ regular/pre/after/closed(개장전·마감후)/휴장 13 tests |
  > | AC-7 경계값 | 09:00·15:30·20:00·08:00 정각 결정 고정 | ✅ |
  > | AC-8 캐시/single-flight | `npx vitest run lib/api/toss` (marketCalendar) | ✅ TTL 히트·동시요청 1콜·실패 캐시 5 tests |
  > | AC-11 컨벤션 | 아래 grep | ✅ hex/px 0·fetch 0·var(--) 0·카피 단일·queryKey 단일 |
  > | AC-12 isRegularOpen | `git grep useMarketStatus` | ✅ 훅이 fail-open `isRegularOpen` 노출 |
  > 
  > ### 게이트 결과
  > - `npm run design:sync` — colors-dark 59키 1:1 검증 통과, theme-vars light 59 / dark 59
  > - `npx tsc --noEmit` — 0 에러
  > - `npm run lint` — 0
  > - `npm run build` — ✓ Compiled successfully, `/api/market/calendar` 라우트 등록
  > - `npx vitest run lib/api/toss lib/market` — 12 files / 99 tests 전부 통과(신규 marketClock 13 + marketCalendar 5)
  > 
  > ### 컨벤션 grep
  > ```
  > hex/px 직타(MarketStatusBadge·copy·market css): 0
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 호가/시세 폴링 게이트 스왑 후속 PR: `useQueryStockOrderbook` 등 `isKstMarketHoursWithCloseGrace()` → `useMarketStatus().isRegularOpen`(fail-open) 2줄 교체 + "캘린더 실패→장중 폴링 오정지" fail-open QA 케이스 1줄.
  - `MarketPhase` ↔ `estimateSession()` `MarketSession`(pre/open/post/closed) 통합 + 스케줄러(`tickScheduler.ts`) 휴장가드(`todayIsBusinessDay`) 실적용 — 회귀면적 커서 별도 PR.
  - 토스 조기마감/반차(연말 15:30 조기 등) 실측 스팟 확인(§9 q4 백로그) — 해당일 도래 시.

### 2026-07-04 — feat(stock): 토스 체결강도(틱룰 파생) + 체결 테이프 — /stock·/intraday 배선 (#245)

- **slug**: `toss-trades` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/245
- **요약**: feat(stock): 토스 체결강도(틱룰 파생) + 체결 테이프 — /stock·/intraday 배선
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 토스 `GET /api/v1/trades` 를 배선한 **체결강도(틱룰 파생) + 체결 테이프** 기능. 시리즈 ③ (① `toss-orderbook` #243 의 쌍둥이 패턴). `OrderbookPanel` 과 같은 지면에 나란히 놓이는 공용 `TradeStrengthPanel` 을 `/stock/[ticker]`(full)·`/intraday`(compact) 두 지면에 배선.
  > 
  > **★ 결정적 한계**: 토스 체결 응답에 매수/매도 방향(side) 필드가 없어(§6 AC-0 실측), 체결강도는 **틱룰(Lee-Ready 간이)로 파생한 추정치**다. 타입(`method:"tick-rule"`·`isApproximation:true`)·UI("추정치" 칩+툴팁)·카피 전반에 정직하게 표기.
  > 
  > ### 커밋 분할 (PRD §8)
  > 1. `a2fa274` 데이터 계층 — 어댑터·순수 틱룰 파생·BFF·타입·클라·훅·유닛 17건
  > 2. `97fac3b` UI + 토큰 — `TradeStrengthPanel`·카피·`strength-gauge-h`(10px) SSOT 병합
  > 3. `c20a029` 배선 — 두 지면
  > 
  > ## AC 대응 / 자가검증
  > 
  > 라이브 라운드트립 (dev :3099, TOSS 키 present):
  > 
  > | AC | 검증 | 결과 |
  > |---|---|---|
  > | AC-0 스키마/한계 | `TossTrade`(price/volume/timestamp/currency, **side 부재**), `strength.method:"tick-rule"`·`isApproximation:true` | 확정 |
  > | AC-2 정상 체결 | `curl /api/stock/trades?ticker=005930` | `X-Data-Source: toss`, 50건, `strength 0.2645`(buyVol 114/sellVol 317), side 부착, NaN 없음 |
  > | AC-3/4/5 틱룰 유닛 | `npx vitest run lib/api/toss` | 60 passed (신규 17: 상승/하락/동일틱 상속·혼합·빈배열·단일·전부동일가·방어정렬) |
  > | AC-7 빈 체결 | 주말 스냅샷(동일 timestamp 다수) | 크래시·NaN 없음, 강도 파생 정상 |
  > | AC-8 미존재/부정 | `ticker=999999`→200 `isEmpty:true` · `ticker=`→400 · `ticker=@@`→400 | fail-soft/검증 정상 |
  > | AC-9 양 지면 | `git grep TradeStrengthPanel` | StockPageLayout·IntradayWatchWorkspace 두 지면 import |
  > | AC-11 캐시/single-flight | 유닛(3s 내 동시요청 1콜) + `count=5` slice | 통과 |
  > | AC-14 컨벤션 | hex/px 직타 0 · `var(--)` 0 · 컴포넌트 `useQuery` 직접 import 0 · 클라 `fetch(` 0 · queryKey 단일 · 파생 순수함수 유닛 | 전부 0/존재 |
  > 
  > 게이트: `npm run design:sync`·`npx tsc --noEmit`·`npm run lint`·`npm run build` 모두 0 에러. `npx vitest run lib/api/toss` 60 passed.
  > 
  > 색 매핑(DESIGN R1): 매수/상승틱=`signal-up`(빨강)·매도/하락틱=`signal-down`(파랑) — OrderbookPanel 과 의도적 반대(테이프 상승틱=매수=빨강 일치). 색 단독 의존 금지(readout·라벨 병기).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **호가 대조(방식 B) 정밀 분류**: 체결가를 최우선 호가와 대조해 side 정밀 판정 — 틱룰 근사의 정밀버전(비범위, §4).
  - **체결강도 단타 LLM 판단 컨텍스트 주입**: `deriveTradeStrength` 순수함수를 단타 틱 프롬프트/게이트에 주입(호가 주입 PR 과 함께, §9 q4).
  - **폴링 게이팅 캘린더 통합**: `kstMarketHours` 휴리스틱 → `useMarketStatus().isRegularOpen`(#244 캘린더) 로 호가·체결 동시 스왑(§9 q3).

### 2026-07-05 — 가용성 인지형 마켓 홈: KIS 점검 우아한 대체 + 관리자 재시도 (시각 게이팅 폐기) (#247)

- **slug**: `market-status-aware-home` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/247
- **요약**: 가용성 인지형 마켓 홈: KIS 점검 우아한 대체 + 관리자 재시도 (시각 게이팅 폐기)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약 (개정 — 가용성 기반)
  > 
  > `market-status-aware-home` 를 **시각 게이팅 폐기 → 데이터 가용성 기반**으로 재작업했다. 초판(#247 초기 커밋 `5e3b509`)의 전제(에러 원인=장 마감)가 틀렸다 — 실제 원인은 KIS 야간점검이고 주말·장외에도 랭킹은 정상 제공된다. 축을 **"장이 열렸나"가 아니라 "데이터를 받을 수 있나(가용성)"** 로 전환했다.
  > 
  > - **X-Data-Source 표면화**: 클라 어댑터(volume-rank·fluctuation·flow)가 버리던 `X-Data-Source` 헤더를 `{data, dataSource}` envelope 로 표면화. 라우트 무변경.
  > - **가용성 판정**(`resolveAvailability`, §6): `kis/mock`=available(dev mock 정상 표시 — 영구 점검중 회귀 방지), `mock-timeout/mock-empty/mock-error`+502=unavailable. never-throw(fluctuation) vs 502(volume-rank·flow) 구조 차이를 HTTP 상태+헤더 둘 다로 흡수.
  > - **실시간 순위 4탭 가용성 렌더**: 4탭 전부 프로브(staleTime 60s 캐시로 레이트리밋 흡수) → available 탭만 노출·unavailable 탭 **DOM 제거**(흐림 아님)·활성 탭 소실 시 첫 available 자동 이동·1개면 정적 라벨·**0개면 `MaintenanceNotice`**.
  > - **순매수 당일 일관 적용**: 시각 게이팅 폐기, unavailable 시 점검 안내 + "7일 누적 보기" 넛지. **7일 누적(kv)은 무변경**(항상 정상). 초판 강제 cumulative 넛지·settledRef 제거.
  > - **관리자 전용 재시도**: `GET /api/auth/me`(readSession HMAC 읽기전용) + `useIsAdmin` → "다시 시도"는 관리자에게만. 일반 사용자는 버튼 슬롯 비움.
  > - **MaintenanceNotice**(신규, 중립 muted·다음 개장 표기 없음·`critical` 미사용) — 실시간 순위·순매수 공용. **초판 `MarketClosedNotice` 제거**.
  > 
  > **유지(초판 유효 커밋)**: `73dedc8`(useMarketStatus KST 폴백)·`b032baa`(호가·체결 폴링 스왑). `isRegularOpen` 은 이제 폴링에서만 소비.
  > 
  > ## 유지된 것 / 걷어낸 것
  > 
  > | | |
  > |---|---|
  > | 유지 | KST 폴백·폴링 게이트(호가·체결). 7일 누적. |
  > | 폐기 | 실시간 순위/순매수의 `isRegularOpen` 하드 게이팅·`enabled && isRegularOpen`·`MarketClosedNotice`·강제 cumulative 넛지·탭 opacity 흐림. |
  > 
  > ## 자가검증
  > 
  > **게이트**
  > - `npm run design:sync` → no-op(theme.json 무변경).
  > - `npx tsc --noEmit` → 0 에러.
  > - `npm run lint` → 0.
  > - `npm run build` → 성공.
  > - `npx vitest run lib/market lib/api/toss lib/utils/__tests__/dataSource.test.ts` → **16 files / 138 tests 통과**(availability·rankingView·dataSource 유닛 신규 포함).
  > 
  > **가용성 유닛(신규)**
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **prod 야간점검 실검증**: 평일 21:50~23시대 KIS 전 TR 500 시각에 홈 진입 → 4탭 전부 unavailable → `MaintenanceNotice` 노출 + 관리자 "다시 시도" 동작 확인(로컬은 KIS 설정돼 available 만 관측됨). 주간(정상)·야간(점검) 양쪽 EGW00201 레이트리밋 실측(§8 q2 — staleTime 캐시가 4탭 프로브를 흡수하는지).
  - **QA 재검증 필요**: 초판 대비 방향 전면 개정(시각 게이팅 폐기·가용성 기반). 기존 `qa-passed` 무효 → AC-1~AC-14 재실행(특히 부분 탭 숨김·자동 이동·관리자 재시도·dev mock 정상 표시).
  - 관련 slug: `toss-market-calendar`(②, `isRegularOpen` 원천 — 폴링에서만 소비).

### 2026-07-05 — feat(home): 지금 뜨는 산업 — 업종 등락 랭킹 + 구성종목 모달 (#250)

- **slug**: `trending-sectors` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/250
- **요약**: feat(home): 지금 뜨는 산업 — 업종 등락 랭킹 + 구성종목 모달
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 토스 홈의 "지금 뜨는 산업"을 마켓 홈에 이식한다. 업종을 등락률로 정렬한 랭킹 리스트(순번·업종명·등락률·"N개 중 M개 상승")를 실시간 순위·수급과 형제로 렌더하고, 업종 행을 누르면 구성종목 모달(수익률/시가총액 세그먼트 + 현재가·등락·미니차트)이 열린다.
  > 
  > - **업종 랭킹** = 단일 콜 `FHPUP02140000`(카테고리별 지수) → `[5,30]` 산업 화이트리스트 필터 → 등락률 내림차순 상위 13.
  > - **breadth** = 상위 N 업종만 `FHPUP02100000` fan-out(동시성 캡·순차 딜레이·fail-soft).
  > - **구성종목** = `FHPST01700000` + `fid_input_iscd=<업종코드>` top-30 movers + 토스 마스터 시총 best-effort.
  > - **prod 전용 이중 게이트**(`isKisConfigured && prod`) + `withTimeout` + transient 재시도 + never-throw mock 폴백, `X-Data-Source`(kis/mock/mock-*). 실패는 공용 `MaintenanceNotice`.
  > 
  > ## AC 대응 (로컬 라이브 KIS prod 검증)
  > 
  > 로컬 `.env.local` 이 KIS prod + 토스 구성이라 mock 이 아닌 **실데이터로 자가검증**했다(포트 3099, 게이트만 로컬 무력화).
  > 
  > | AC | 결과 |
  > |---|---|
  > | AC-1/2 업종 랭킹+breadth | `GET /api/market/sectors` → `x-data-source: kis`, 13건. 예: `전기·전자 +8.15% · 81개 중 35개 상승`, `운송장비·부품 +2.07% · 60개 중 52개 상승`. 등락률 내림차순, 규모티어(0002~4)·테마(0163/2180…) 제외 |
  > | AC-3 dev mock | 비-prod/무키 시 `x-data-source: mock`(never-throw) — mock 랭킹/구성종목 정상 |
  > | AC-4/5 구성종목+정렬 | `GET /api/market/sectors/0013/constituents` → 30건, 종목명·현재가·등락률·marketCap(토스 shares×price) 채워짐. 세그먼트 수익률(등락률 desc)/시가총액(desc, null 후순위) 클라 재정렬 |
  > | AC-6 종목 상세 이동 | 구성종목 행 클릭 → `stockDetailPath(ticker)` |
  > | AC-7 점검 | never-throw → mock-timeout/mock-error → `unavailable` → `MaintenanceNotice` |
  > | AC-8 빈/미지원 업종 | `/sectors/0099/constituents` → 200 kis, count=0 → 빈 상태. 잘못된 코드 `abc` → 400 |
  > | AC-11 반응형 | 데스크탑 중앙 다이얼로그 / 모바일 바텀시트(`useBreakpoint`), 행 우열 세로 스택 |
  > | AC-12 컨벤션 | 신규 컴포넌트 hex/px 0, 카피 `lib/copy/market/sectors.ts` 단일, queryKey `queryKeys.market.sectorRanking/sectorConstituents` 단일, 클라 `fetch(` 0, `useQuery` 직접 import 0 |
  > 
  > ## 게이트 수치
  > 
  > - `npm run design:sync` → `tailwind.theme.json` `sector-row-h: 56px` 1줄만 추가(SSOT=finsight-redesign.md).
  > - `npx tsc --noEmit` 0, `npm run lint` 0(warning 0), `npm run build` 성공(`/api/market/sectors`·`/api/market/sectors/[code]/constituents` 등록).
  > - `npx vitest run lib/api/kis lib/market` → 24 파일 215 통과(신규 매핑/화이트리스트/정렬 11 포함).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 매출·영업이익률 세그먼트(토스 4탭 중 2탭 축소분) — DART 재무 의존, 후속 PRD.
  - KOSDAQ 업종(`FID_INPUT_ISCD=1001`)·해외 섹터 확장(현재 KOSPI 국내 1열, grid 2열 확장 대비 완료).
  - 기간수익률 카드(어제/1개월/3개월/1년, 업종지수 시계열) — DESIGN R9 조건부, 시계열 확보 시.
  - breadth fan-out 최적화(웹소켓/캐시 공유) + prod 장중 KIS 실검증(평일 09~15:30).

### 2026-07-05 — 실시간 순위 컬럼/옵션 확장 — 헤더행·시총·산업·경고배지·위험숨기기 (#251)

- **slug**: `ranking-columns` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/251
- **요약**: 실시간 순위 컬럼/옵션 확장 — 헤더행·시총·산업·경고배지·위험숨기기
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 마켓 홈 실시간 순위(`RealtimeRankingSection`, 4탭)에 **헤더 컬럼 행 + 시가총액·산업 컬럼 + 경고 배지 인라인 + 위험종목 숨기기 토글**을 얹었다. #247 가용성 모델·`MaintenanceNotice`·가변 탭바·관리자 재시도는 **완전 무편집**(순수 add). 시총(토스 마스터)·산업(KIS)은 서버 전용 자격증명이라 BFF route enrich, 경고는 기존 클라 배치 훅 재사용.
  > 
  > PRD `docs/prd/ranking-columns.md` · DESIGN `docs/design/ranking-columns.md`.
  > 
  > ## 커밋 분할 (PRD §8 권고 준수)
  > 
  > 1. `feat(market)` — 행 타입 확장(marketCap·sector 옵셔널) + route 서버 enrich(`enrichMarketCap` 공용화 `marketCapEnrich.ts` + `rankingEnrich.ts` 산업 fan-out) + mock 채움 + 유닛테스트
  > 2. `chore(utils)` — `formatMarketCap`(조/억) + 카피(헤더 라벨·토글·빈 상태) + 유닛테스트
  > 3. `feat(home)` — 헤더 컬럼 행 + 시총/산업 셀 + 경고 배지 배선 + 위험숨기기 토글 + 반응형
  > 
  > ## AC 대응 / 자가검증
  > 
  > | AC | 결과 |
  > |---|---|
  > | AC-1/2 경고 배지 인라인·배치 1회 | `useQueryStockWarningsBatch(가시 union)` 섹션 단일 인스턴스. 라이브: `/api/stock/warnings/batch` union 조회 → 활성 3종목(`122350`,`001210`,`002990`) 검출, 200 |
  > | AC-3 시총 컬럼 | 라이브 `/api/market/volume-rank`(dataSource=kis) 9/9행 marketCap 채움(삼성전자 1809조). enrich 실패·미설정은 `formatMarketCap`→"-" |
  > | AC-4 산업 컬럼 | 라이브 9/9행 sector(전기·전자·건설·유통…). 미조회 빈칸 |
  > | AC-5/6 위험숨기기 토글 | severity `critical`+`warn` 필터(배치 재사용, 추가 fetch 0). 전량필터 시 "숨긴 종목뿐이에요" 빈 상태 |
  > | AC-7 헤더 컬럼 행 | 바디와 동일 `RANK_GRID` 트랙 공유 → 빌드 CSS `grid-template-columns:1.5rem 1.25rem 1fr 128px 5.5rem 4rem 96px`(col-sector/col-marketcap 토큰) |
  > | AC-8 enrich never-block | `enrichRankingRows` never-throw + 예산 3s race. 실패 시 컬럼만 빈값, 랭킹 응답 무붕괴 |
  > | AC-9 레이트 억제 | top-N≤14 + 산업 dedup·동시성캡6 + `loadKisPriceMeta` 10분 캐시 + 토스 24h. 라이브 주간 진입 EGW00201 미관측(9/14행 전량 enrich 성공) |
  > | AC-10 mock | 무키 mock 채움(marketCap·sector) |
  > | AC-11 #247 무회귀 | `git diff main -- lib/market/availability.ts lib/market/rankingView.ts components/market/MaintenanceNotice.tsx` = **무변경** |
  > | AC-12 반응형 | 산업·시총 `hidden md:block`, 배지 `useBreakpoint` max 1↔2 |
  > | AC-13 컨벤션 | hex/px 직타 0(주석 제외), 카피 `lib/copy/home/marketOverview.ts` 단일, 클라 `fetch(` 0, useQuery 직접 import 0, 시총 포맷터 단일 |
  > 
  > ## 게이트
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 활성탭 값 컬럼(거래대금 순 원값) — 행 타입에 원값 필드 없음(PRD §3-1 범위 밖). 필드 추가는 PM 영역
  - 국내/해외(US) 랭킹 토글 — 후속 PRD
  - 기간별 랭킹(1일·1주·1개월·1년) — 현행 실시간 스냅샷 유지, 후속
  - 운영: prod 주간 장중(평일 09~15:30) 산업 fan-out EGW00201 실측 — 관측 시 활성탭 한정/N 축소 폴백(PRD §8 q2)

### 2026-07-05 — perf(peek): 미리보기 차트 hover 선반입 + recharts 청크 워밍 (#253)

- **slug**: `peek-chart-prefetch` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/253
- **요약**: perf(peek): 미리보기 차트 hover 선반입 + recharts 청크 워밍
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 실시간 순위 리스트에서 행에 hover 하면 미니 차트를 그려주는데, 캐시 안 된 종목은 **1~2초 공백** 뒤에 차트가 뜬다(사용자 관찰). 원인은 (1) 일봉 차트 쿼리가 **팝오버가 마운트된 뒤에야** 페치를 시작하고, (2) 첫 hover 는 recharts 지연 로드 청크 다운로드까지 기다리기 때문.
  > 
  > ## 변경
  > 경량 UX 폴리시(PRD 없음). 두 레버로 지연을 흡수:
  > 
  > 1. **hover 의도 시점 차트 선반입** — `usePrefetchStockDetail({ warmDailyChart: true })` opt-in. Peek 지면(랭킹·관심·검색)만 hover 의도(120ms)에서 일봉 차트 쿼리를 미리 데운다. 팝오버가 뜰 땐 캐시 히트 → 즉시 그림. 상세 이동 전용 선반입 지면은 차트를 안 열므로 기본 false(과페치 없음).
  > 2. **recharts 청크 유휴 워밍** — `preloadPeekChunk()` 를 마우스 기기(`pointer: fine`)에서 유휴 시 세션당 1회 호출. 첫 hover 의 청크 다운로드 지연 제거. 터치 전용 기기는 hover peek 이 없어 recharts 를 미리 받지 않는다(mobile-perf 무회귀).
  > 
  > ### 키 정합
  > 프리패치 쿼리키는 `warmupFetchDays("D", MINI_CHART_DEFAULT_DAYS)`(단일 출처)로 `useChartData` 요청과 **정확히 동일**하게 맞춘다. WARMUP_DAYS 복제 시 값 드리프트로 캐시 미스가 나므로 단위 테스트로 고정.
  > 
  > ## 영향 범위
  > - `usePrefetchStockDetail` — optional 인자 추가(기본 false). 기존 3개 detail-nav 콜러(useStockNavClick·StockSearchContainer·InvestorFlowTop10Card) 동작 무변경.
  > - `GlobalStockPeek` — dynamic 정의를 `peekDynamic.ts` 로 이전(동일 청크, 코드 스플리팅 유지).
  > - rate-limit: 차트 선반입은 hover 의도(120ms) 게이트 + prefetchQuery fresh no-op(1일 staleTime)라 단일 활성 Peek 설계와 정합.
  > 
  > ## 테스트
  > - `hooks/stock/__tests__/peekChartPrefetch.test.ts` — 프리패치 키 = useChartData 요청 정합(280봉) 고정.
  > - `npx tsc --noEmit` clean · `eslint` clean · `npm run build` 통과.
  > 
  > ## 다음 작업
  > - Peek 배치 실험(팝업 vs 순위표 우측 도킹 패널) — 디자이너 레이아웃 판단 선행 (`project_realtime-ranking-followups`).
  > - 보이는 상위 9~14행 배경 프리패치(requestIdleCallback 스태거) — 더 공격적 옵션, 이번엔 hover 의도 프리패치만 도입.
  > - 실시간 순위 값 컬럼(거래대금 순 원값)·기간별 랭킹.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - Peek 배치 실험(팝업 vs 순위표 우측 도킹 패널) — 디자이너 레이아웃 판단 선행 (`project_realtime-ranking-followups`).
  - 보이는 상위 9~14행 배경 프리패치(requestIdleCallback 스태거) — 더 공격적 옵션, 이번엔 hover 의도 프리패치만 도입.
  - 실시간 순위 값 컬럼(거래대금 순 원값)·기간별 랭킹.

### 2026-07-05 — feat(home): 실시간 순위 값 컬럼 (거래량/거래대금) (#256)

- **slug**: `ranking-value-column` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/256
- **요약**: feat(home): 실시간 순위 값 컬럼 (거래량/거래대금)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 실시간 순위표가 종목·현재가·등락률·산업·시총은 보여주지만, **정작 그 탭이 무엇으로 줄 세운 값**(거래량 탭의 거래량, 거래대금 탭의 거래대금)은 안 보였다. 토스는 이 정렬 기준 값을 컬럼으로 노출한다.
  > 
  > ## 변경
  > 경량 UX 폴리시(PRD 없음). 활성 탭의 정렬 기준 값을 **md+ 값 컬럼**으로 추가(등락률과 시총 사이):
  > 
  > | 탭 | 값 컬럼 |
  > |---|---|
  > | 거래량 | 거래량(주) — `formatShareVolume` 억/만/주 컴팩트 |
  > | 거래대금 | 거래대금(원) — `formatWonCompact` 조/억 컴팩트 |
  > | 급상승/급하락 | **없음** — 정렬 기준인 등락률이 이미 본체 컬럼 |
  > 
  > - 값은 `VolumeRankRow`(volume·tradingValue)에 **이미 실려 온다** → 신규 API/enrich/페치 0.
  > - 급상승/급하락은 `FluctuationRow`에 거래량/거래대금 필드가 없어(해당 TR 미제공) 값 컬럼을 두지 않는다 — 헤더도 그 탭에선 미표시.
  > - 그리드는 탭별로 적응(값 컬럼 유무). **Tailwind JIT 안전**: 두 그리드 변형을 각각 완전한 리터럴 상수로 두고 `hasValue` 로 선택(런타임 `grid-cols-[${x}]` 조합 금지 — CSS 미방출 함정 회피). 빌드 CSS에 두 트랙(`…4rem 96px` / `…4rem 104px 96px`) 방출 확인.
  > 
  > ### 토큰/포맷터
  > - 신규 spacing `col-value: 104px`(DESIGN.md → `design:sync` → theme.json). hex/px 직타 없음.
  > - `formatMarketCap` 을 `formatWonCompact` 로 일반화(원 금액 컴팩트 단위 규칙 SSOT 1곳). `formatMarketCap` 은 시총 의미 별칭으로 유지 → 기존 호출부 무변경.
  > - `formatShareVolume` 신규(억/만/주, NaN·0·음수 → "-").
  > 
  > ## 영향 범위
  > - `RealtimeRankingSection` — 값 컬럼 셀/헤더 추가(md+), 그리드 분기. 모바일 레이아웃 무변경(값은 산업·시총과 동일하게 md+ only).
  > - 4번(가용성)·경고배지·위험숨기기 무회귀(같은 컴포넌트 내 가산 변경).
  > 
  > ## 테스트
  > - `formatShareVolume.test.ts`(신규) 억/만/주 경계·fail-soft, `formatMarketCap.test.ts` 유지.
  > - `tsc` clean · `eslint` clean · `npm run build` 통과(그리드 두 변형 CSS 방출 확인).
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 모바일 값 노출(현재 md+ only) — 좁은 폭에서 거래대금/거래량을 어떻게 보일지(예: 시총 대체 토글) 디자이너 판단.
  - 급상승/급하락 값 컬럼 — 거래대금을 enrich(`loadKisPriceMeta`에 tradeAmount 노출)로 실으면 4탭 통일 가능(별도 티켓).
  - 값 컬럼 정렬/기간별 랭킹(1일~1년).

### 2026-07-05 — feat(peek): 초광폭 우측 도킹 미리보기 (여백 있을 때만) (#260)

- **slug**: `peek-dock-wide` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/260
- **요약**: feat(peek): 초광폭 우측 도킹 미리보기 (여백 있을 때만)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 실시간 순위 hover peek 은 커서 앵커 팝오버라 시선을 따라 흔들리고 작다. 사용자 제안: **화면 우측에 여백이 충분하면 큰 차트를 우측에 고정 도킹**하고, 여백이 없으면 기존 팝오버.
  > 
  > ## 레이아웃 사실
  > - 홈 콘텐츠 = `max-w-main-max-w`(1152px) 중앙 정렬, 사이드바 208px(접힘 76px).
  > - 콘텐츠 **바깥** 우측 여백 = `(vw − sidebar − 1152) / 2` → 1920px 뷰포트(흔한 외부 모니터)에서 ≈280px.
  > - 순위표는 1152px 풀폭 → 여백은 초광폭에서만 생김(사용자와 합의).
  > 
  > ## 변경 (경량 UX 폴리시, PRD 없음)
  > - **`useMediaQuery`**(신규, `hooks/utils`) — `useBreakpoint` 일반형(임의 임계, SSR-safe). matchMedia 캡슐화는 hooks/utils 안에서만(frontend.md §8).
  > - **`StockPeekDock`**(신규) — 우측·세로중앙 **고정** 패널. 커서 안 쫓음. 차트 220px + 축 노출(팝오버 96px·축없음보다 큼). `pointer-events-none`로 팝오버와 동일 안전 시맨틱(행 클릭/hover 통과, `aria-hidden`). 폭 248px·우측 16px 여백은 runtime-positioned JS 상수(팝오버 PEEK_WIDTH 관례).
  > - **`GlobalStockPeek`** — `mode==="popover"`일 때 `useMediaQuery("(min-width:1920px)")` 매칭이면 도크, 아니면 팝오버. 시트(모바일 롱프레스)·포커스 경로 무변경.
  > - **`peekDynamic`** — 도크 dynamic 추가(recharts 는 팝오버와 공유 청크 → 추가 워밍 불필요).
  > 
  > ### 임계 근거
  > 사이드바 확장(208px) 최악 기준으로 `(vw−208−1152)/2 ≥ 248+여유` → `vw ≳ 1920`. 이 폭 아래에선 도크가 콘텐츠를 침범할 수 있어 팝오버 유지. 단일 임계로 예측 가능하게 고정(접힌 사이드바면 더 여유 있으나 보수적으로).
  > 
  > ## 무회귀
  > - <1920px·터치·포커스 모두 기존 경로 그대로. #253 프리패치·청크워밍과 정합(도크도 같은 `StockPeekContent`/차트 캐시 히트).
  > - SSR 초기 false → 첫 렌더 팝오버, 마운트 후 폭 반영(dock 은 client dynamic, mismatch 0).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean · `npm run build` 통과.
  > - 시각 검증은 QA(뷰포트 ≥1920px 로 도크, <1920 로 팝오버, 모바일 시트).
  > 
  > ## 다음 작업
  > - 도크 인터랙티브화(hover 툴팁) — 현재 pointer-events-none(안전 우선). 원하면 hide 지연+close 어포던스로 확장.
  > - 도크 폭/차트 크기를 여백에 따라 가변(초광폭일수록 크게) — 현재 고정 248px.
  > - 모바일 값 컬럼 노출, 급상승/급하락 거래대금 enrich (⑤ 후속).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 도크 인터랙티브화(hover 툴팁) — 현재 pointer-events-none(안전 우선). 원하면 hide 지연+close 어포던스로 확장.
  - 도크 폭/차트 크기를 여백에 따라 가변(초광폭일수록 크게) — 현재 고정 248px.
  - 모바일 값 컬럼 노출, 급상승/급하락 거래대금 enrich (⑤ 후속).

### 2026-07-05 — feat(home): 급상승/급하락 값 컬럼 거래대금 (4탭 통일) (#261)

- **slug**: `ranking-value-column-unify` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/261
- **요약**: feat(home): 급상승/급하락 값 컬럼 거래대금 (4탭 통일)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > ⑤ 값 컬럼(#256)에서 거래량/거래대금 탭은 값이 보이지만, **급상승/급하락 탭은 값 컬럼이 비어** 있었다. 급등락률만 보면 얇은 거래로 튄 종목과 실수급 종목을 구분 못 한다 → 거래대금(유동성)을 함께 보여주면 유용.
  > 
  > ## 핵심: 신규 네트워크 0
  > 급상승/급하락 랭킹 TR(`FHPST01700000`)은 거래대금을 안 준다. 하지만 **enrich 가 이미 그 탭 행마다 `loadKisPriceMeta`(inquire-price)를 산업(sector) 위해 호출**하고 있다. 그 응답의 `acml_tr_pbmn`(누적 거래대금)을 함께 뽑으면 **추가 호출 없이** 거래대금을 채운다.
  > 
  > ## 변경
  > - `inquire-price` 응답 `acml_tr_pbmn` → `StockPrice.tradeAmount` 매핑(타입+매퍼).
  > - `loadKisPriceMeta` 가 `tradeAmount` 노출 → `rankingEnrich` 가 `tradingValue` 채움:
  >   - **행 자체 값 우선**(거래량/거래대금 탭은 랭킹 TR 값 = 더 정확·최신), 없으면 enrich 거래대금, 미확보 `null`(fail-soft).
  >   - `loadSectors` → `loadKisMeta`(sector+tradeAmount 한 번에), `enrichRankingRows` 반환 `tradingValue: number | null` 추가.
  > - `FluctuationRow.tradingValue` 추가, `VolumeRankRow.tradingValue` 를 `number | null` 로 정렬(marketCap 계약과 동일).
  > - 컴포넌트: 급상승/급하락도 거래대금 값 컬럼 반환 → **4탭 모두 값 컬럼**(탭 전환 시 컬럼 안정, 레이아웃 시프트 제거).
  > 
  > ## 무회귀
  > - **두 라우트(volume-rank·fluctuation) 코드 무변경** — 둘 다 이미 `enrichRankingRows` 호출, `tradingValue` 가 자동 채워짐.
  > - 거래량/거래대금 탭 값은 랭킹 TR 값 그대로(enrich 로 덮지 않음). never-block·예산캡·60s캐시 그대로.
  > - distinct 필드(`tradeAmount`)로 volume-rank 기존 `tradingValue` 충돌 없음(`Omit` 반환 타입).
  > 
  > ## 테스트
  > - `rankingEnrich.test.ts` +2 케이스(자체값 우선 vs enrich 채움, tradingValue fail-soft null). 총 6.
  > - `tsc` clean · `eslint` clean · `npm run build` 통과. fluctuation mock 에 tradingValue 추가(dev 렌더).
  > 
  > ## 다음 작업
  > - 모바일 값 노출(현재 md+ only) — 좁은 폭 UX 판단.
  > - 값 컬럼 정렬 옵션·기간별 랭킹(1일~1년).
  > - 도크 인터랙티브화/가변 폭(#260 후속).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 모바일 값 노출(현재 md+ only) — 좁은 폭 UX 판단.
  - 값 컬럼 정렬 옵션·기간별 랭킹(1일~1년).
  - 도크 인터랙티브화/가변 폭(#260 후속).

### 2026-07-05 — feat(home): 실시간 순위 값 모바일 노출 (종목명 아래 캡션) (#263)

- **slug**: `mobile-ranking-value` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/263
- **요약**: feat(home): 실시간 순위 값 모바일 노출 (종목명 아래 캡션)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 실시간 순위 값 컬럼(#256/#261)은 **md+ only** 라, 모바일에선 활성 탭이 무엇으로 줄 세운 순위인지(거래량/거래대금)가 안 보였다. 현재가·등락률만으론 정렬 기준을 알 수 없다. 토스도 모바일에서 이 값을 노출한다.
  > 
  > ## 변경 (경량 UX 폴리시)
  > 종목 셀(모바일 flex-col)에 **모바일 전용 muted 캡션**을 추가 — 종목명 아래에 "거래대금 5.3조" / "거래량 1,823만주" 형태로 활성 탭의 값을 표시. `md:hidden` 이라 md+ 에선 기존 전용 컬럼이 담당(중복 없음).
  > 
  > - 기존 `valueColumn`(4탭 통일) 그대로 재사용 → 거래량 탭=거래량, 나머지=거래대금.
  > - **신규 클래스 리터럴·토큰 0** (text-caption·tabular-nums·text-text-muted·md:hidden 전부 기존 사용).
  > - fail-soft: 미보유 값은 포맷터가 "-".
  > 
  > ## 무회귀
  > - md+ 레이아웃·전용 값 컬럼·경고배지·위험숨기기·가용성 전부 무변경.
  > - 모바일 행이 값 캡션 한 줄 만큼 늘어남(정보 밀도 ↑, 토스 패리티).
  > 
  > ## 테스트
  > - `tsc --noEmit` clean · `eslint` clean. 새 클래스 없음 → 빌드 저위험(QA 빌드 검증).
  > - 격리 worktree 작업(공유 트리 병렬 세션 충돌 회피).
  > 
  > ## 다음 작업
  > - 값 컬럼 정렬 옵션·기간별 랭킹(1일~1년).
  > - 도크 인터랙티브화(hover 툴팁)·가변 폭(#260 후속).
  > - ⑥ 확장(매출/영업이익률 DART)·US 주식 지원.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 값 컬럼 정렬 옵션·기간별 랭킹(1일~1년).
  - 도크 인터랙티브화(hover 툴팁)·가변 폭(#260 후속).
  - ⑥ 확장(매출/영업이익률 DART)·US 주식 지원.

### 2026-07-05 — perf(peek): 보이는 순위 상위 행 차트 배경 선반입 (#266)

- **slug**: `peek-visible-prefetch` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/266
- **요약**: perf(peek): 보이는 순위 상위 행 차트 배경 선반입
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > #253(hover 의도 선반입 + recharts 청크 워밍) 이후에도 **미캐시 종목은 첫 hover 에 네트워크 왕복**을 기다린다(120ms 헤드스타트만). 사용자 원래 불만(peek 1~2초)을 완전히 없애려면 미리 데워야 한다.
  > 
  > ## 변경 (경량 perf)
  > 리스트가 뜬 뒤 **유휴 시점**에 활성 탭 **상위 6행**의 일봉 차트를 배경 선반입 → hover 시 팝오버/도크가 캐시 히트로 **거의 항상 즉시**.
  > 
  > - **`useVisibleChartPrefetch`**(신규) — `requestIdleCallback`(폴백 setTimeout) 트리거, 상위 6, 한 건씩 **400ms 스태거**(초당 ~2.5), `(pointer: fine)` 마우스 기기만, 세션 dedupe(`warmed` Set), `prefetchQuery` fresh no-op.
  > - 키는 `warmupFetchDays("D", MINI_CHART_DEFAULT_DAYS)` 단일 출처(=#253·`useChartData` 요청과 정확히 동일) → peek 그대로 캐시 히트.
  > - 랭킹 **리스트 뷰에서만**(로딩·점검 미실행). 탭 전환 시 새 상위 6 스케줄, 이미 데운 건 skip.
  > 
  > ## 레이트리밋 안전 (KIS EGW00201)
  > 유휴·상위6·스태거400ms·마우스만·세션1회 → 최대 6건을 ~2.4초에 걸쳐, 초기 렌더 버스트가 가라앉은 뒤 발사. 서버 enrich 팬아웃과 시간 분리.
  > 
  > ## 무회귀
  > - 터치/모바일·<pointer:fine> 무영향(배경 프리패치 skip). #253 hover 프리패치·#260 도크와 정합(같은 캐시 키).
  > - 신규 Tailwind 클래스·토큰 0(순수 로직 훅).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 키 정합은 #253 `peekChartPrefetch.test.ts`(warmupFetchDays)로 이미 고정.
  > - 격리 worktree 작업(node_modules exclude 선제 가드).
  > 
  > ## 다음 작업
  > - 배경 프리패치를 관심종목·검색 지면으로 확장(현재 랭킹 한정).
  > - 도크 인터랙티브화(hover 툴팁)·가변 폭(#260 후속).
  > - 기간별 랭킹·⑥ DART 확장·US 주식.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배경 프리패치를 관심종목·검색 지면으로 확장(현재 랭킹 한정).
  - 도크 인터랙티브화(hover 툴팁)·가변 폭(#260 후속).
  - 기간별 랭킹·⑥ DART 확장·US 주식.

### 2026-07-05 — perf(peek): 관심종목 상위 행 차트 배경 선반입 (#266 확장) (#267)

- **slug**: `watchlist-chart-prefetch` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/267
- **요약**: perf(peek): 관심종목 상위 행 차트 배경 선반입 (#266 확장)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > #266 배경 프리패치는 **홈 랭킹**에만 적용됐다. 사용자가 **자기 종목을 자주 hover 하는 관심종목 화면**에도 적용하면 체감이 크다.
  > 
  > ## 변경 (경량 perf)
  > `WatchlistContainer` 에 `useVisibleChartPrefetch(tickers, !isEmpty)` 배선 — 관심종목 상위 6행의 일봉 차트를 유휴 시점에 배경 선반입 → hover peek 즉시.
  > 
  > - **훅 재사용**(#266 `useVisibleChartPrefetch`) — 신규 로직 0, 배선 1줄 + import.
  > - 레이트리밋 가드(유휴·상위6·스태거400ms·`pointer:fine`·세션 dedupe)는 훅 내부.
  > - 세션 `warmed` Set 공유 → 랭킹에서 이미 데운 종목은 관심에서 재요청 skip(중복 0).
  > 
  > ## 무회귀
  > - 빈 관심목록(`isEmpty`)·터치 기기 미실행. 관심 시세/경고/디그레이드 행 로직 무영향.
  > - 신규 Tailwind 클래스·토큰 0.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 키 정합은 #253 `peekChartPrefetch.test.ts`로 이미 고정.
  > - 격리 worktree(node_modules exclude 가드).
  > 
  > ## 다음 작업
  > - 검색 결과 지면 배경 프리패치(결과 churn 고려해 신중히).
  > - 도크 인터랙티브화(hover 툴팁)·가변 폭.
  > - 기간별 랭킹·⑥ DART 확장·US 주식.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 검색 결과 지면 배경 프리패치(결과 churn 고려해 신중히).
  - 도크 인터랙티브화(hover 툴팁)·가변 폭.
  - 기간별 랭킹·⑥ DART 확장·US 주식.

### 2026-07-05 — feat(peek): 우측 도크 가변 폭 (여백에 맞춰 차트 크게) (#268)

- **slug**: `peek-dock-variable-width` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/268
- **요약**: feat(peek): 우측 도크 가변 폭 (여백에 맞춰 차트 크게)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > #260 우측 도크는 폭이 **고정 248px**이라, 2560px 같은 초광폭에서도 1920px과 똑같이 작았다. 사용자가 원한 "좀 더 크게"를 화면 여유에 맞춰 살린다.
  > 
  > ## 변경 (경량 UX 폴리시)
  > 도크 폭을 **콘텐츠(1152px) 우측 빈 여백 실측**에 맞춰 스케일:
  > - 여백 = `(main 실폭 − 1152) / 2`, 도크 폭 = `여백 − 우측갭(16) − 최소간격(12)`, `[248, 400]` 클램프.
  > - 차트 높이도 폭에 비례(`220~360`).
  > - 1920px(사이드바 확장): 여백≈280 → 폭≈252(≈기존). 2560px: 여백≈600 → 폭 400(상한, 훨씬 큰 차트).
  > - `useLayoutEffect` + resize 리스너로 실측·갱신(페인트 전, 깜빡임 없음).
  > 
  > ## 무회귀·안전
  > - `<main>` 미발견·여백 부족 시 **최소 248**(호스트의 `≥1920px` 게이트가 최소 여백을 이미 보장 → 겹침 없음).
  > - `MAIN_MAX_W`(1152)는 `spacing.main-max-w` 토큰 동기 레이아웃 상수(여백 산출용, 스타일 적용 아님).
  > - 폭은 runtime-positioned 인라인 style(팝오버 `PEEK_WIDTH` 관례) → **신규 Tailwind 클래스·토큰 0**.
  > - 팝오버·시트·<1920px·모바일 무영향. pointer-events-none 등 #260 시맨틱 유지.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 격리 worktree(node_modules exclude 가드).
  > 
  > ## 다음 작업
  > - 도크 인터랙티브화(hover 툴팁 — mouseleave race 처리 필요).
  > - 기간별 랭킹·⑥ DART 확장·US 주식.
  > - (검색 결과 배경 프리패치는 드롭다운 churn·낮은 hover 가치로 보류 권장.)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 도크 인터랙티브화(hover 툴팁 — mouseleave race 처리 필요).
  - 기간별 랭킹·⑥ DART 확장·US 주식.
  - (검색 결과 배경 프리패치는 드롭다운 churn·낮은 hover 가치로 보류 권장.)

### 2026-07-05 — feat(peek): 우측 도크 인터랙티브화 (차트 툴팁 + 클릭 이동) (#269)

- **slug**: `peek-dock-interactive` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/269
- **요약**: feat(peek): 우측 도크 인터랙티브화 (차트 툴팁 + 클릭 이동)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > #260/#268 우측 도크는 `pointer-events-none` 라 큰 차트를 hover 해 툴팁을 볼 수 없었다(팝오버와 동일 제약). 도크는 커서를 안 쫓는 고정 배치라, 인터랙티브하게 만들기 가장 적합하다.
  > 
  > ## 변경 (경량 UX 폴리시)
  > 도크를 **`pointer-events-auto`** 로 바꿔 차트 툴팁 hover + 클릭 상세 이동을 지원. 핵심 난점(행 mouseleave 가 도크를 닫는 race)은 **도크 모드에서만 hide 를 grace 지연**해 해결:
  > 
  > - **provider(peekProvider)**: `canDock`(ref 로 읽음) 일 때만 `hidePopover` 를 `300ms` 지연하고, 도크 `onMouseEnter`→`cancelHide`(신규 액션)로 대기 hide 취소. **팝오버 모드(비-초광폭)는 기존대로 즉시 hide → 무회귀.** 콜백 식별자 안정 유지(ref 로 canDock 읽어 30행 리렌더 불변), 타이머는 라우트 변경·언마운트·새 표시 요청 시 정리.
  > - **도크**: `onMouseEnter=cancelHide`·`onMouseLeave=hidePopover`, **클릭 시 상세 이동**(힌트 "클릭하면 상세로 이동" 과 일치 — 팝오버는 통과 클릭이라 행이 처리했지만 도크는 gutter 위라 직접 처리).
  > - `PEEK_DOCK_QUERY` 를 provider 로 이관(호스트·프로바이더 공용, 단일 출처).
  > 
  > ## 왜 300ms 로 충분한가
  > #268 가변 폭으로 도크가 우측 여백을 채워 **행↔도크 간격이 작다**(1920px≈16px, 2560px≈184px). 커서가 그 틈을 건너는 데 300ms 면 충분(간격이 dock 폭에 반비례).
  > 
  > ## 무회귀·안전
  > - <1920px 팝오버·모바일 시트 무변경(즉시 hide 유지). 단일 활성 Peek·rate-limit 설계 무영향.
  > - 포커스 가능 자식 없어 `aria-hidden` 유지(키보드/SR 은 행·상세로 접근). 신규 Tailwind 클래스 0(`cursor-pointer` 기존 사용).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean(렌더 중 ref 쓰기 → effect 동기화로 수정). `peekChartPrefetch.test` 2/2.
  > - 격리 worktree(node_modules exclude 가드).
  > 
  > ## 다음 작업
  > - 기간별 랭킹·⑥ DART 확장·US 주식(모두 큰 건).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 기간별 랭킹·⑥ DART 확장·US 주식(모두 큰 건).

### 2026-07-05 — fix(peek): 우측 도크를 순위표 옆에 붙임 (콘텐츠 우측 앵커) (#270)

- **slug**: `peek-dock-anchor` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/270
- **요약**: fix(peek): 우측 도크를 순위표 옆에 붙임 (콘텐츠 우측 앵커)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적(스크린샷): 넓은 화면에서 우측 도크가 **브라우저 창 오른쪽 끝에 딱 붙어** 순위표와 동떨어져 보인다. 순위표 바로 옆에 붙어야 자연스럽다.
  > 
  > ## 변경
  > 도크 좌측 앵커를 **뷰포트 우측 끝 → 콘텐츠(순위표) 우측 끝 + 12px** 으로 변경:
  > - `measureDockWidth`(우측 여백 폭) → `measureDockLayout({left, width})`.
  > - `left = main.left + min(main.width, (main.width+1152)/2) + 12`(콘텐츠 우측 끝 + 간격).
  > - `width = viewportW − left − 16` 을 `[248, 400]` 클램프.
  > - 결과: **표 옆에 붙고**, 초광폭이면 도크 오른쪽에 빈 공간(far-right)이 남는다(기존=far-right 고정으로 표와 멀었음).
  > 
  > ## 무회귀·안전
  > - `<main>` 미발견 시 우측 가장자리 폴백(기존 동작). ≥1920 게이트가 최소 여백 보장.
  > - 세로중앙 고정·pointer-events-auto·툴팁·클릭이동·hover-hold(#269) 무변경. 팝오버/시트/<1920 무영향.
  > - lazy init 실측(client-only dock)로 첫 페인트 깜빡임 0. 신규 Tailwind 0(폭·좌측 인라인 style).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 격리 worktree(node_modules exclude 가드).
  > 
  > ## 다음 작업
  > - 도크 차트 다중 패널화(가격+이평선·거래량·MACD·RSI) — 사용자 요청, 별도 PR 예정.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 도크 차트 다중 패널화(가격+이평선·거래량·MACD·RSI) — 사용자 요청, 별도 PR 예정.

### 2026-07-05 — feat(peek): 도크 다중 패널 차트 (가격+이평선·거래량·MACD·RSI) (#271)

- **slug**: `peek-dock-rich-chart` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/271
- **요약**: feat(peek): 도크 다중 패널 차트 (가격+이평선·거래량·MACD·RSI)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 요청(스크린샷): 우측 도크 차트에 **거래량·MACD·RSI** 서브플롯과 **이동평균선**을 같이 띄워달라. 지금은 가격 캔들만(`MiniStockChart`).
  > 
  > ## 변경
  > 도크 미리보기를 상세에 가까운 **4패널**로:
  > 1. 가격 — 캔들 + **이동평균선 MA 5/20/60/120**
  > 2. 거래량
  > 3. MACD (12/26/9)
  > 4. RSI (14)
  > 
  > - **`PeekChart`(신규)** — `StockDailyChart` 4패널을 컨트롤·카드셸·오버레이 토글 없이 압축한 읽기 전용. 데이터/색/아톰은 상세 차트와 **동일 소스** 재사용(`useChartData`·`useChartTheme`·CandleBar/CandleTooltip/SubLabel). 컴팩트 서브플롯 높이 + 우측 축.
  > - **`StockPeekContent` 를 차트 render-prop 화** — 이 컴포넌트는 팝오버/시트/도크 **공용(공유 청크)** 이라, 여기서 `PeekChart` 를 import 하면 무거운 4패널 차트가 팝오버/시트 청크에도 딸려간다(mobile-perf 저해). 차트를 주입받아 **`PeekChart` 는 도크 청크에만 로드**. 팝오버/시트는 `MiniStockChart` 주입(동작 무변경).
  > - `PeekChart` 도 `useChartData(ticker,"D",90)` → 배경 선반입(#266)·hover(#253) 캐시를 **그대로 히트**(추가 페치 0). 도크 인터랙티브(#269)라 각 패널 툴팁 hover 가능.
  > 
  > ## 무회귀·안전
  > - 팝오버(캔들만)·시트·모바일·<1920px 무변경(MiniStockChart 주입). 도크만 PeekChart.
  > - 신규 Tailwind 클래스·토큰 0(기존 유틸 + 상세 차트 아톰 재사용). 캐시 키 동일.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint`(변경 5파일) clean. 격리 worktree(node_modules exclude 가드).
  > - ⚠️ Turbopack build 는 worktree 심볼릭 node_modules 제약으로 미실행 → **QA 빌드 검증 필요**(신규 Tailwind 0·상세 차트와 동일 recharts 패턴이라 저위험).
  > 
  > ## 다음 작업
  > - (옵션) 이평선 색 범례 도크에도 추가 검토.
  > - 기간별 랭킹·⑥ DART 확장·US 주식(큰 건).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (옵션) 이평선 색 범례 도크에도 추가 검토.
  - 기간별 랭킹·⑥ DART 확장·US 주식(큰 건).

### 2026-07-05 — fix(peek): 도크 차트 로딩 스피너 + 프리패치 커버리지·타이밍 강화 (#273)

- **slug**: `peek-dock-loading` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/273
- **요약**: fix(peek): 도크 차트 로딩 스피너 + 프리패치 커버리지·타이밍 강화
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자: 넓은 화면 도크 차트가 **간헐적으로 몇 초 걸리는 종목**이 있다. + 로딩 스피너를 넣어달라 + 프리패치 점검.
  > 
  > ## 진단 (프리패치 점검 결과)
  > 프리패치 **키는 정확히 일치**해 동작은 정상: `PeekChart` 의 `useChartData(ticker,"D",90)` → `stock.chart(ticker,"D",280)` = 배경 선반입 키. **문제는 커버리지·타이밍**:
  > - 배경 프리패치가 **상위 6행만** 데움 → 7행 이하 hover 는 콜드 페치(KIS 일봉 수 초).
  > - `requestIdleCallback` **timeout 3000ms** → 데이터 많은 홈이 바쁘면 프리패치 시작이 최대 3초 지연 → 조기 hover 콜드.
  > - 도크는 팝오버와 **별도 청크**인데 청크 워밍은 팝오버만 → 첫 도크가 청크(+PeekChart) 다운로드 대기.
  > 
  > ## 변경
  > 1. **프리패치 커버리지·타이밍** (`useVisibleChartPrefetch`): `MAX_PREFETCH` 6→**14**(랭킹 TOP_N 전부 커버)·`STAGGER` 400→300ms·idle timeout 3000→**1200**·폴백 1200→800. 초당 ~3.3건으로 KIS 한도 안전 유지, 사용자 hover 전에 데움.
  > 2. **로딩 스피너** (`PeekChart`): Skeleton → 중앙 `Loader2` 스피너(수 초 대기 명시, `aria-busy`+sr-only).
  > 3. **도크 청크 워밍** (`peekDynamic`+`useStockPeek`): `preloadPeekDockChunk()` 신설, 초광폭(`≥1920`)에서 도크 청크(PeekChart 4패널)도 유휴 워밍 → 첫 도크 청크 대기 제거. 좁은 화면은 팝오버 청크만(무낭비).
  > 
  > ## 무회귀·안전
  > - 레이트리밋: 14행 300ms 스태거 = 3.3/s(KIS EGW00201 안전), 세션 dedupe·pointer:fine 유지.
  > - 팝오버/시트/모바일·<1920px 무변경. `animate-spin`·`Loader2` 기존 사용(신규 Tailwind 0).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 격리 worktree.
  > - ⚠️ **QA 빌드 검증 요망**(worktree 심볼릭 node_modules → Turbopack 미실행). 신규 컴포넌트 없음·저위험.
  > 
  > ## 다음 작업
  > - 기간별 랭킹·⑥ DART 확장·US 주식(큰 건).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 기간별 랭킹·⑥ DART 확장·US 주식(큰 건).

### 2026-07-05 — fix(home): 지금 뜨는 산업 행 밀도 — 실시간 순위표와 통일 (#275)

- **slug**: `sectors-density` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/275
- **요약**: fix(home): 지금 뜨는 산업 행 밀도 — 실시간 순위표와 통일
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적(스크린샷): "지금 뜨는 산업" 섹션만 행이 **과하게 크고 간격이 넓다**. 바로 위 형제 섹션인 실시간 순위표(카드리스 플랫 행)와 밀도가 안 맞는다.
  > 
  > ## 원인
  > - 행 높이가 `h-sector-row-h`(**56px 고정**) — 순위표의 `ListRow`(`py-md` 자동 높이)보다 큼.
  > - 업종명 `text-body-strong`, 등락률은 크기 클래스 없이 상속(≈16px 볼드) — 순위표는 `text-body-sm-strong`(14px).
  > - 순번이 회색 배지, 행 간 헤어라인 없음.
  > 
  > ## 변경 (경량 UX 폴리시)
  > 실시간 순위표(`RealtimeRankingSection`)와 **동일 디자인 컴포넌트·폰트**로 통일:
  > - `h-sector-row-h`(56px) 제거 → **`ListRow`**(카드리스 플랫, 헤어라인 `border-b` + `py-md`) 채택.
  > - 업종명·등락률 → **`text-body-sm-strong`**(순위표 정합). breadth `text-caption` 유지.
  > - 순번 회색 배지 → **plain 넘버**(`text-caption font-bold tabular-nums`, 순위표와 동일).
  > - `-mx-sm px-sm rounded-sm hover:bg-surface-muted` 로 hover/포커스도 순위표 정합. 스켈레톤도 플랫 헤어라인.
  > - **`sector-row-h` 토큰 제거**(유일 사용처였음) — DESIGN.md → `design:sync` → theme.json.
  > 
  > ## 무회귀·안전
  > - 클릭→구성종목 모달·가용성·breadth 로직 무변경. 키보드(Enter/Space) 접근성 유지(ListRow div + onKeyDown).
  > - 신규 커스텀 Tailwind 클래스 0(전부 순위표가 쓰는 기존 유틸). 변경 3파일(컴포넌트·DESIGN.md·theme.json 1줄).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean · `design:sync` 멱등(theme.json sector-row-h 1줄만 제거).
  > - ⚠️ QA 빌드 검증 요망(worktree 심볼릭 node_modules). 신규 클래스 0·저위험.
  > 
  > ## 다음 작업
  > - ⑥ 확장(매출/영업이익률 DART·기간수익률·해외) — 별도 큰 건.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - ⑥ 확장(매출/영업이익률 DART·기간수익률·해외) — 별도 큰 건.

### 2026-07-05 — fix(market): 구성종목 모달 — 배치 스파크라인 + UI 통일 + 시총탭 정리 (#277)

- **slug**: `sector-modal-polish` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/277
- **요약**: fix(market): 구성종목 모달 — 배치 스파크라인 + UI 통일 + 시총탭 정리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 (사용자 지적)
  > 구성종목 모달의 문제 4가지:
  > 1. **차트 API 콜 폭주** — 행마다 개별 `MiniStockChart` = top-30 열면 최대 30개 `/api/stock/chart` 동시 발사(레이트리밋 위험), 빈 네모가 종목별로 **순차** 채워짐(지연 로딩도 근본 해결 X).
  > 2. **우하단만 직각** — 스크롤 본문/스크롤바가 둥근 모서리를 뚫음.
  > 3. **폰트 통일성** — 모달 숫자만 순위표보다 크게 튐(현재가·등락률 크기 미지정 → 상속).
  > 4. **시가총액 탭 무반응** — marketCap 이 prod 에서 전부 null(토스 미설정) → 정렬 no-op.
  > 
  > ## 변경
  > 
  > ### ① 배치 스파크라인 (개별 콜 → 일괄, 사용자 선택)
  > - 신규 BFF `GET /api/market/sparklines?tickers=a,b,c` — **한 요청**으로 전 종목 최근 종가를 서버가 모아 반환(동시성 캡 8·이중 게이트·`withTimeout`·never-throw). `loadSparklines`=`fetchStockDaily`(일자별 시세 ~30봉) 종가(지표 워밍업 불필요→경량).
  > - `useQuerySectorSparklines` 배치 훅 + `getSparklines` 어댑터 + `queryKeys.market.sparklines`(티커 정렬·join 안정 키).
  > - **경량 SVG `Sparkline`** 컴포넌트(recharts 30개 대신 `polyline` 하나, `currentColor`+`text-signal-up/down` 토큰색, 다크 자동) — 구간 추세 색.
  > - 모달: 차트 열이 **스켈레톤 → 배치 도착 시 전 행 일괄** 표시(빈 네모·순차 렌더 소멸). 개별 차트 콜 0.
  > 
  > ### ② 우하단 직각 → `overflow-hidden`
  > 모달 컨테이너에 `overflow-hidden` 추가 → 스크롤이 둥근 모서리로 클립.
  > 
  > ### ③ 폰트 순위표 정합
  > 종목명·현재가·등락률 `text-body-sm-strong` + 헤어라인 행(`border-b`, `-mx-sm px-sm rounded-sm hover`) — 실시간 순위표/섹터 섹션과 동일 밀도.
  > 
  > ### ④ 시가총액 탭 정리
  > `marketCap` 이 전부 null 이면(토스 미설정) 탭을 **숨김**(죽은 탭 방지). 토스 설정 시 자동 노출.
  > 
  > ## 무회귀·안전
  > - 레이트리밋: 개별 30콜(클라 버스트) → 서버 배치 1요청(동시성 캡 8·staleTime 캐시). 
  > - 신규 커스텀 Tailwind/토큰 0(Sparkline 은 토큰 색 클래스+currentColor). 가용성·breadth·모달 열기 무변경.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean · **`npm run build` Compiled successfully**(실 node_modules, `/api/market/sparklines` 라우트 등록 확인).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (옵션) 시총을 KIS(상장주수×가)로 계산해 시가총액 탭을 prod 에서도 활성.
  - ⑥ 확장(매출/영업이익률 DART·기간수익률·해외).

### 2026-07-05 — fix(home): 지금 뜨는 산업 — 등락률·상승종목수 가로 컬럼 분리 (#279)

- **slug**: `sectors-columns` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/279
- **요약**: fix(home): 지금 뜨는 산업 — 등락률·상승종목수 가로 컬럼 분리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적(스크린샷): "지금 뜨는 산업"이 아직 좀 큼. 원인 = 우측에 **등락률%와 "N개 중 M개 상승"을 세로 2줄로 스택** → 행 높이가 커짐.
  > 
  > ## 변경
  > 토스 증권 UI처럼 **별도 가로 컬럼**으로 분리 → 한 줄 유지, 행 높이 축소:
  > - 등락률 → 우측 고정폭 컬럼(`w-16 text-right`)
  > - 상승 종목수(breadth) → 등락률 왼쪽 별도 컬럼(`w-32 text-right text-caption`), **sm+ 노출**(좁은 모바일은 폭 부족으로 숨김 — 실시간 순위표의 부가 컬럼 md+ 관례와 동일 취지)
  > - `total===0` 업종은 breadth 빈칸(정렬 유지)
  > 
  > ## 무회귀·안전
  > - 클릭→구성종목 모달·가용성·색·순번 무변경. 신규 커스텀 Tailwind/토큰 0(w-16·w-32·hidden sm:block 등 기존 유틸).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 단일 파일·표현 변경.
  > 
  > ## 다음 작업
  > - (옵션) 모바일에서도 breadth를 보이려면 별도 처리 검토.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (옵션) 모바일에서도 breadth를 보이려면 별도 처리 검토.

### 2026-07-06 — perf(market): 구성종목 스파크라인 배치 레이트리밋 보강 (#282)

- **slug**: `sparkline-ratelimit` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/282
- **요약**: perf(market): 구성종목 스파크라인 배치 레이트리밋 보강
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적: 시가총액 탭(KIS 시총)을 붙이면 rate limit 안 걸리나? → 확인 결과 **앱에 전역 KIS 리미터가 없고**(기능별 동시성 캡만) 홈 위젯 겹침 시 이미 간헐 EGW00201(초당 한도 ~20/s)이 발생. #277 스파크라인 배치(30콜)도 **동시성 8·재시도 없이** 발사라 prod 라이브에서 일부 드롭 위험.
  > 
  > ## 결정
  > - **시가총액 탭(KIS 시총 계산)은 보류** — 토스는 IP 화이트리스트라 Vercel 불가, KIS 시총은 배치 엔드포인트 없어 구성종목당 +30콜(상장주수) → rate limit 리스크 가중. 부가 정렬이라 안 함(지금처럼 자동 숨김 유지).
  > - **대신 기존 스파크라인 배치를 rate-limit 안전하게 보강**(우선순위 높음).
  > 
  > ## 변경 (`loadSparklines` 3중 방어)
  > - **동시성 8→5** 축소.
  > - **배치 간 120ms 지연**(마지막 제외) — 초당 한도 버스트 억제.
  > - 각 콜을 **`fetchWithTransientRetry`** 로 감싸 EGW00201/네트워크 시 backoff 후 **1회 재시도**, 그래도 실패면 `[]`(생략) — fail-soft 유지(throw 없음).
  > 
  > ## 무회귀·안전
  > - 반환 계약 무변경(티커→종가 시리즈 맵, 미확보 생략). 클라/모달 무변경.
  > - 서버 로직만(UI·Tailwind 0). 기존 bffUtils 헬퍼(delay·fetchWithTransientRetry) 재사용.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 30콜 배치가 5동시성+지연+재시도로 초당 한도 여유.
  > 
  > ## 다음 작업
  > - prod 배포 후 구성종목 모달 열어 스파크라인 누락(EGW00201 드롭) 없는지 라이브 관찰.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - prod 배포 후 구성종목 모달 열어 스파크라인 누락(EGW00201 드롭) 없는지 라이브 관찰.

### 2026-07-06 — fix(intraday): 호가창·체결강도 우측 sticky 도킹 (#284)

- **slug**: `intraday-orderbook-dock` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/284
- **요약**: fix(intraday): 호가창·체결강도 우측 sticky 도킹
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적: 단타 워치 페이지에 최근 추가된 호가창·체결강도(①#243·③#245)가 **워치 표 한참 아래에 세로로 쌓여** 떠서 어색하고 세로로 길다. 표 보다가 아래로 스크롤해야 함.
  > 
  > ## 변경 (사용자 선택: 우측 도킹 사이드)
  > 워치 표 + 선택 종목 상세를 **마스터-디테일 2컬럼**으로:
  > - **데스크탑(lg+)**: 좌 = 워치 표(flex-1), 우 = 호가창 + 체결강도 **sticky 도킹**(`lg:sticky lg:top-lg lg:w-[22rem]`) → 행 클릭 시 옆에 바로 뜨고 스크롤해도 따라옴.
  > - **모바일(<lg)**: 기존대로 표 아래 세로 스택(무회귀).
  > - 표는 이미 `overflow-x-auto` 래핑이라 좌측 컬럼이 좁아져도 가로 스크롤로 흡수(깨짐 없음).
  > 
  > ## 무회귀·안전
  > - 선택 상태·폴링·행 클릭 종목 전환 로직 무변경. compact 패널 그대로. 신규 커스텀 Tailwind/토큰 0(`lg:w-[22rem]`은 arbitrary 리터럴, 기존 `lg:max-w-[22rem]`과 동일 관례).
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean. 단일 파일 레이아웃 변경.
  > 
  > ## 다음 작업
  > - (옵션) 우측 패널이 뷰포트보다 길면 내부 스크롤(`lg:max-h`/`overflow-y-auto`) 검토.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (옵션) 우측 패널이 뷰포트보다 길면 내부 스크롤(`lg:max-h`/`overflow-y-auto`) 검토.

### 2026-07-06 — fix(intraday): 호가/체결강도 펼침 차트 밑으로 + "AI 단타" 리네임 (#285)

- **slug**: `intraday-expand-panels` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/285
- **요약**: fix(intraday): 호가/체결강도 펼침 차트 밑으로 + "AI 단타" 리네임
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적: #284 우측 sticky 도크가 **창이 좁을 때 워치 표를 밀어** 컬럼이 깨진다(포지션 세로 줄바꿈·AI 잘림). 새 제안 = 종목 펼침 시 **차트 밑에 호가창(좌)·체결강도(우)**.
  > 
  > ## 변경
  > ### 1. 호가/체결강도 → 펼침 차트 탭 밑
  > - `IntradayWatchTable` 펼침 차트 탭에서 `IntradayMiniChart` 아래 `grid grid-cols-1 sm:grid-cols-2`로 **호가창(좌) + 체결강도(우)**.
  > - 종목 **펼칠 때만** 렌더 → 폴링도 그때만(도크처럼 표를 밀지 않음). 좁은 창에서도 표 폭 온전.
  > - 워크스페이스 우측 도크(`aside`) 제거 → 표 **단일 컬럼 복귀**(#284 되돌림). 미사용 import·selectedName 정리.
  > 
  > ### 2. "단타 워치" → "AI 단타" 리네임
  > - 사이드 메뉴(`NAV_MENU_INTRADAY`), 페이지 타이틀(`INTRADAY_WATCH_COPY.title`), 뒤로가기(`PAPER_TRADING_BACK_TO_WATCH`), 자동틱 안내(`PAPER_TRADING_AUTO_TICK_NOTE`).
  > - 내부 주석의 "단타 워치"는 비노출이라 유지.
  > 
  > ## 무회귀·안전
  > - 펼침 체결내역 탭·행 선택 하이라이트·폴링·후보·검색 무변경. 신규 커스텀 Tailwind/토큰 0.
  > - ⚠️ 펼침 여러 개면 호가/체결 폴링이 그만큼(사용자 opt-in 펼침). prod는 토스 미설정으로 dormant.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean.
  > 
  > ## 다음 작업
  > - navbar 장 상태 표시를 토스처럼 **시간 + 국장/미장 둘 다**로 확장(사용자 후속 요청 — 별도 티켓).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - navbar 장 상태 표시를 토스처럼 **시간 + 국장/미장 둘 다**로 확장(사용자 후속 요청 — 별도 티켓).

### 2026-07-06 — fix(ui): 드롭다운 하단 공간 부족 시 위로 플립 (전 드롭다운 공통) (#287)

- **slug**: `dropdown-flip-up` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/287
- **요약**: fix(ui): 드롭다운 하단 공간 부족 시 위로 플립 (전 드롭다운 공통)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적(스크린샷): 드롭다운(모의 투자금 select)이 **항상 아래로만** 열려, 뷰포트 하단 근처 트리거에선 마지막 옵션이 잘려 **선택 불가**. "모든 드롭다운에 해당" → 공통 처리.
  > 
  > ## 변경
  > 아래 공간이 메뉴보다 부족하고 **위가 더 넉넉하면 위로** 펼침. 앱의 드롭다운 4종 전부:
  > - **신규 `useDropdownFlip(open, triggerRef, menuRef)`** — 메뉴 **실측 높이**로 `useLayoutEffect`(페인트 전 결정 → 깜빡임 0). `absolute` 패널용 `dropUp` 반환.
  > - **`SelectMenu`·`ChartOptionsDropdown`** (absolute `top-full`): `dropUp` 시 `bottom-full mb-xs`. → 투자금·주기·차트봉·기간·등급·차트옵션 커버.
  > - **`IntradayWatchTable` MenuPanel·`AIDecisionCardMenu`** (fixed `rect.bottom`): 패널 실측 후 하단 초과 + 위 여유면 앵커 위로(`top` 재계산). `anchorTop` 추가.
  > - 아래로 충분하면 **그대로 아래**(무회귀).
  > 
  > ## 무회귀·안전
  > - 열림/닫힘·외부클릭·선택·정렬(left/right) 무변경. 신규 커스텀 Tailwind/토큰 0.
  > - `useLayoutEffect` 페인트 전 결정으로 위치 플리커 없음.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean.
  > 
  > ## 다음 작업
  > - 좌우 오버플로(수평 플립)는 별도(현재 세로만).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 좌우 오버플로(수평 플립)는 별도(현재 세로만).

### 2026-07-06 — fix(intraday): 세션 생성 중 다른 종목 시작 버튼 막힘 해제 (#288)

- **slug**: `intraday-concurrent-start` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/288
- **요약**: fix(intraday): 세션 생성 중 다른 종목 시작 버튼 막힘 해제
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적(스크린샷): 한 종목 세션을 시작하면(세션 생성 중) **다른 종목들의 "모의 시작" 버튼까지 잠긴다**. "로직적으로 정책인가?" → **아니오, 과잉 방지 버그.**
  > 
  > ## 원인
  > - `isCreating = createMutation.isPending` = **전역 pending 플래그**(mutation 1개 공유).
  > - 시작 버튼이 `disabled={isCreating}` → 아무 종목이나 생성 중이면 전 행 잠김.
  > - 인트라데이 세션은 **종목당 1개·병렬 허용**이라 다른 종목까지 막을 이유 없음. 눌린 행엔 이미 per-row `starting`("세션 생성 중" 스피너)가 있어 전역 disable은 불필요.
  > 
  > ## 변경
  > - 시작 버튼 disabled 를 전역 `isCreating` → **그 행 한정 `starting`** 으로. 생성 중인 행만 잠기고 다른 종목은 즉시 시작 가능.
  > - 안 쓰게 된 `isCreating` prop 스레딩 제거(table props·row props·workspace 전달). 훅 export(`usePaperTradingSessions`)는 무회귀로 유지.
  > 
  > ## 무회귀·안전
  > - 눌린 행의 "세션 생성 중" 스피너·중복 클릭 방지(자기 행 disabled) 동일. 세션 생성/시작 로직 무변경. 신규 커스텀 Tailwind 0.
  > 
  > ## 테스트
  > - `tsc` clean · `eslint` clean.
  > 
  > ## 다음 작업
  > - (옵션) 전역 동시 생성 상한이 필요하면 서버측 세마포어로(현재 UI는 병렬 허용).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (옵션) 전역 동시 생성 상한이 필요하면 서버측 세마포어로(현재 UI는 병렬 허용).

### 2026-07-06 — fix(intraday): 틱 스케줄러 프리즈 방지 + 멈춤 UI 표시 (#292)

- **slug**: `intraday-tick-freeze-guard` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/292
- **요약**: fix(intraday): 틱 스케줄러 프리즈 방지 + 멈춤 UI 표시
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 사용자 지적: 단타 세션이 "실행 중"인데 마지막 판단이 14:14에서 멈춤(지금 15:16 장중, 서버는 살아있음=401 응답).
  > 
  > ## 원인 (프리즈 확정)
  > - 스케줄러는 60초마다 running 세션을 틱하며 `cycleRunning` 으로 사이클 중첩을 막음.
  > - 틱의 **CLI 분석 호출에 타임아웃이 없음**(`abortSignal` 생성만 되고 미발화). 한 틱이 무한 대기하면 → `runWithLimit`(Promise.all)이 안 끝남 → `cycleRunning=false` 로 되돌리는 `finally` 미실행 → 이후 모든 사이클이 즉시 `return -1` → **스케줄러 전체 정지**.
  > - 재시작하면 풀리던 이유: 새 프로세스 = `cycleRunning=false` 리셋 + 세션 재수화 + 인터벌 재기동.
  > 
  > ## 변경
  > ### ① 프리즈 방지 (`tickScheduler.ts`)
  > - 매 틱을 **`Promise.race` 로 상한**(`INTRADAY_TICK_TIMEOUT_MS`, 기본 120초·30초~10분)과 race → 사이클이 항상 유한하게 완료 → `cycleRunning` 항상 리셋. hang 한 틱이 스케줄러 전체를 얼리지 못함.
  > 
  > ### ② 멈춤 UI 표시 (`isPaperSessionStalled` 신규 + 배지)
  > - `running` + **장중**(`isKstMarketHoursWithCloseGrace`) + 마지막 틱 창이 **2주기+2분** 넘게 끊기면 → "멈춤" `warn` 배지(재시작 유도).
  > - **★장 마감·주말은 예외**(멈춤 아님) — 안 도는 게 정상(사용자 요청).
  > - refresh 폴링 재렌더마다 재평가.
  > 
  > ## 무회귀·안전
  > - 서버 전용 스케줄러 로직 + 순수 판정 util + 클라 배지. 기존 scheduler 테스트 8개 통과. 신규 stale 테스트 5개.
  > 
  > ## 테스트
  > - `tsc`·`eslint` clean · vitest 13(신규 5 + scheduler 8).
  > 
  > ## 다음 작업
  > - (옵션) hang 한 세션의 poisoned tickChain 자가 복구(abortSignal 타임아웃 배선 or tickChain 리셋) — 현재는 멈춤 배지+재시작으로 대응.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (옵션) hang 한 세션의 poisoned tickChain 자가 복구(abortSignal 타임아웃 배선 or tickChain 리셋) — 현재는 멈춤 배지+재시작으로 대응.

### 2026-07-06 — fix(intraday): 틱 타임아웃에 abort 배선 — hang 세션 자가 복구 (#293)

- **slug**: `intraday-tick-abort` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/293
- **요약**: fix(intraday): 틱 타임아웃에 abort 배선 — hang 세션 자가 복구
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > #292 후속. #292는 스케줄러 **전체 정지**(cycleRunning 고착)만 막았고, hang 한 **개별 세션**은 poisoned tickChain 으로 다음 dev 재시작까지 degraded(글로벌 동시성 슬롯 점유·매 사이클 timeout)로 남았다.
  > 
  > ## 변경 — abortSignal 3계층 배선 + 타임아웃 abort
  > CLI 호출(`invokeAgentCliStream`)은 **이미 abortSignal을 수신·존중**하고, intradayCli 는 그 에러를 try/catch로 삼켜 **결정론 폴백**으로 이어진다. 그래서 스케줄러가 타임아웃에 abort 하면 → CLI 중단 → 폴백으로 틱이 **settle** → 해당 세션 `tickChain` 이 풀려 **자가 복구**(다음 사이클 정상 틱), hang 한 CLI 프로세스도 종료된다.
  > 
  > - **abortSignal 배선**: `runPaperTradingSessionTick` → `runTickOnce` → `runPaperTradingTick` → resolver args(`resolveIntradayTickDecision` 이미 `abortSignal?` 수신) → `decideIntradayWithCli` → `invokeAgentCliStream`(이미 존중).
  > - **`tickScheduler.tickWithTimeout`**: `TICK_TIMEOUT_MS` 에 `controller.abort()` → 위 경로로 틱 settle. + 백스톱 `Promise.race`(`+ABORT_SETTLE_GRACE_MS` 15s)는 취소 미존중 hang 대비 사이클 진행 보장(#292 동작 유지).
  > 
  > ## 무회귀·안전
  > - 서버 전용 스케줄러/틱 로직. abortSignal 은 옵셔널(미주입 시 기존 동작). 정상 틱(빠름)엔 타이머만 붙고 clearTimeout. paperTrading vitest 46 통과.
  > 
  > ## 테스트
  > - `tsc`·`eslint` clean · paperTrading vitest 46(scheduler 8 포함).
  > 
  > ## 다음 작업
  > - (옵션) 취소 미존중 데이터 fetch(fetchDailyChunked 등)에도 signal 전파 — 현재 CLI hang 은 자가복구, 그 외는 백스톱+멈춤 배지.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (옵션) 취소 미존중 데이터 fetch(fetchDailyChunked 등)에도 signal 전파 — 현재 CLI hang 은 자가복구, 그 외는 백스톱+멈춤 배지.

### 2026-07-06 — feat(signal): MACD 수렴·저점우상향/고점우하향 반전 임박 룰 추가 (#294)

- **slug**: `signal-reversal-rules` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/294
- **요약**: feat(signal): MACD 수렴·저점우상향/고점우하향 반전 임박 룰 추가
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD `signal-reversal-rules` §3.2 항목 1~8을 구현했다. 시그널 엔진(추세·모멘텀 축)에 "반전 임박" 신호 2종을 추가한다.
  > 
  > - **MACD 히스토그램 수렴**: 최근 4봉(`MACD_CONVERGE_LOOKBACK`) 연속으로 `|histogram|`이 단조 축소되면 반전 임박으로 판단. 음수에서 축소 중이면 `MACD_CONVERGE_UP`(+1), 양수에서 축소 중이면 `MACD_CONVERGE_DOWN`(-1).
  > - **저점 우상향 / 고점 우하향**: 최근 30봉(`HIGHER_LOW_LOOKBACK`) 구간의 스윙 피벗(`findSwingLows`/`findSwingHighs`, 기존 `STRUCTURE_SWING_WINDOW=3` 재사용) 마지막 두 값을 비교 — 저점이 우상향이면 `HIGHER_LOW_BASE`(+1, 바닥 다지기), 고점이 우하향이면 `LOWER_HIGH_TOP`(-1, 천장 다지기).
  > 
  > ## 변경 파일 (PRD §3.2 1~8)
  > 
  > 1. `lib/signal/weights.ts` — `MACD_CONVERGE_LOOKBACK`/`HIGHER_LOW_LOOKBACK` 상수 + `RULE_WEIGHTS.macdConverge`(1)/`higherLowBase`(2) 추가. **기존 키 값 무변경**.
  > 2. `lib/signal/factors/momentum.ts` — MACD 수렴 룰(null 방어 포함), 레짐 게이트가 자동 적용되는 동일 `raw` 배열에 추가.
  > 3. `lib/signal/factors/trend.ts` — `evaluateTrend(ctx, opts?)`로 옵셔널 확장, 스윙 피벗 기반 구조 반전 룰 추가.
  > 4. `lib/types/signal/index.ts` + `lib/signal/engine.ts` — `EvaluateOptions.trendHigherLowLookback` seam, 엔진 호출부 배선.
  > 5. `lib/copy/signal/labels.ts` — 신규 4개 규칙 한글 라벨.
  > 6. `app/api/stock/ai-analysis/route.ts` — 프롬프트에 규칙 키 대신 `ruleLabel()` 한글 라벨 표기.
  > 7. `lib/signal/__tests__/_fixtures.ts` — `CandleOpts.lows` 오버라이드 추가(하위호환 유지).
  > 8. `lib/signal/__tests__/factors.test.ts` — 발화 케이스(MACD 수렴 UP, 저점 우상향, 고점 우하향) + 비발화 케이스(단조 상승 시퀀스) 4건 추가.
  > 
  > ## 무회귀 보장
  > 
  > - `evaluateTrend`/`evaluateMomentum` 시그니처 변경은 전부 옵셔널 — grep으로 유일 호출부(`engine.ts`) 확인 완료.
  > - 분봉(`intradayProfile.ts`)은 신규 필드 만들지 않고 기존 `structureLookback`을 `trendHigherLowLookback`에 그대로 재사용(단타 안전장치 유지).
  > - 기존 `RULE_WEIGHTS`/`AXIS_SCALE` 등 값 변경 없음(diff 확인).
  > 
  > ## 검증
  > 
  > - `npx tsc --noEmit -p tsconfig.json` — clean
  > - `npx vitest run lib/signal/__tests__/factors.test.ts` — 11/11 통과
  > - `npx vitest run lib/signal` — 89 통과, 3 skip(RUN_LIVE_BACKTEST 라이브 전용, 이 단계 미실행)
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - (머지 후 후속) `MACD_CONVERGE_LOOKBACK`/`STRUCTURE_SWING_WINDOW` 분봉 프로필화 검토 — QA 분봉 스팟체크에서 5분봉 발화율(HIGHER_LOW_BASE 49~64%, LOWER_HIGH_TOP 42~52%, MACD_CONVERGE 19~22%)이 일봉 기저(22~45%)보다 다소 높게 관찰됨. 일봉은 AC-9 백테스트로 순예측력 확인됐으나 분봉 전용 백테스트 하니스가 없어 이 빈도대의 분봉 예측력은 미검증 — 라이브 모의세션 관찰 기반 후속 모니터링 필요(`docs/qa/signal-reversal-rules.md` "에지 케이스" 절 참조).
  - (머지 후 후속) `STRONG_BULL_TRIGGERS`/`STRONG_BEAR_TRIGGERS`에 `macdConverge`/`higherLowBase` 키 추가 여부 — QA 백테스트에서 `HIGHER_LOW_BASE`가 표본이 클수록(47→242) 더 강한 양의 예측력(+0.55%→+0.97%)을 보였으므로, 트리거 승격을 별도 PRD/PR로 검토할 근거가 될 수 있음.
  - (머지 후 후속) `AXIS_SCALE`(momentum=9, trend=11) 상향 여부 — 이번 백테스트에서 조기 포화로 인한 명백한 왜곡은 관찰되지 않았으나(pooled 지표 개선), 라이브 운영 중 포화 빈도를 계속 관찰.
  - 리뷰어: QA 리포트(`docs/qa/signal-reversal-rules.md`)의 AC-10 HD현대 재현 결과(`HIGHER_LOW_BASE` 미발화가 look-ahead 안전 설계상 정상임) 및 분봉 발화율 비교표 확인 요청.

### 2026-07-08 — feat(intraday): 단타 판단 고도화 PR-0 — 실패 관측성(agentDiagnostics) + PRD (#307)

- **slug**: `intraday-decision-overhaul` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/307
- **요약**: feat(intraday): 단타 판단 고도화 PR-0 — 실패 관측성(agentDiagnostics) + PRD
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 단타 AI 판단 고도화 시리즈(PRD `docs/prd/intraday-decision-overhaul.md`)의 첫 PR. **행동 무변경** — 에이전트 CLI 실패의 원문·사유를 틱 payload 로 영속해, 지금까지 소급 진단이 불가했던 실패(2,199틱 감사에서 125틱, 94%가 빈 응답)를 다음 장중부터 데이터로 답할 수 있게 한다.
  > 
  > ## 배경 (전수 감사 핵심)
  > 
  > - judge LLM 942회 실행 → 실질 100% HOLD. 실제 체결 8건은 전부 CLI 실패 폴백에서 발생.
  > - 실패 원문이 어디에도 저장되지 않아(`parseLooseJson` 후 폐기) 원인 분석 불가 → 본 PR 이 그 갭을 막는다.
  > 
  > ## 변경
  > 
  > - `IntradayAgentDiagnostics`/`IntradayTickAgentDiagnostics` 타입 신설 (`lib/types/intraday/intradayDecision.ts`)
  > - `PaperTradingDecision.agentDiagnostics?` — payload jsonb 탑승, DB 마이그레이션 0
  > - `decideIntradayWithCli`: 분석가·판단가 실패 캡처 — failureKind(empty/parse/timeout/abort/error), attempts, rawTextHead(2KB 캡, parse 실패 원문), errorMessage(300자), 실패 시도 usage 보존(기존엔 유실)
  > - 재시도 병합: 마지막 실패 기준 + 앞선 실패의 원문·usage 이월 / 재시도 끝 성공은 `recovered: true`
  > - 전부 성공 틱은 미기록 — 행동·payload 완전 무변경
  > 
  > ## 검증
  > 
  > - 신규 테스트 6종 (`intradayCliDiagnostics.test.ts`): AC-1 빈응답×2, AC-2 비-JSON 2KB 절단, AC-3 재시도 회복(+judgeModel 성공 의미 유지), AC-4 전부 성공 미기록, timeout 분류, 병합 이월
  > - 전체 vitest **1053 passed** / tsc 클린
  > 
  > ## 다음 작업
  > 
  > - PR-1a: ATR 폴백 TP/SL — `buildIntradayLevels` 구조 null 시 ATR(14)×3/1.5 (RRR null 77% 해소)
  > - PR-1b: graded 축(거래량 z-score·VWAP σ) + `axisOverrides` seam + 백테스트 evaluate 훅
  > - PR-2: 틱 자가채점 루프(intraday_tick_labels) + /intraday 캘리브레이션 대시보드
  > - PR-3a~c: judge 점수화(convictionScore)·결정론 컷·폴백 진입 금지 / preGate 교차 트리거 / CLI 신뢰성
  > - PR-4: 장중 실검증(5분 주기 표준) + env 컷 캘리브레이션
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-1a: ATR 폴백 TP/SL — `buildIntradayLevels` 구조 null 시 ATR(14)×3/1.5 (RRR null 77% 해소)
  - PR-1b: graded 축(거래량 z-score·VWAP σ) + `axisOverrides` seam + 백테스트 evaluate 훅
  - PR-2: 틱 자가채점 루프(intraday_tick_labels) + /intraday 캘리브레이션 대시보드
  - PR-3a~c: judge 점수화(convictionScore)·결정론 컷·폴백 진입 금지 / preGate 교차 트리거 / CLI 신뢰성
  - PR-4: 장중 실검증(5분 주기 표준) + env 컷 캘리브레이션

### 2026-07-08 — feat(intraday): 단타 판단 고도화 PR-1a — 구조 미확보 시 ATR 폴백 TP/SL (#309)

- **slug**: `intraday-atr-fallback` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/309
- **요약**: feat(intraday): 단타 판단 고도화 PR-1a — 구조 미확보 시 ATR 폴백 TP/SL
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 시리즈 PRD `docs/prd/intraday-decision-overhaul.md` §3 PR-1a. 전수 감사에서 **RRR null 77%**(구조 barrier 미확보)가 사후 게이트·결정론 폴백의 모든 매수를 자동 봉쇄하던 갭을 ATR 비대칭 폴백으로 해소한다.
  > 
  > ## 변경
  > 
  > - `buildIntradayLevels`: `structureBarrierAt` null → **TP=종가+3×ATR(14) · SL=종가−1.5×ATR** (손익비 정확히 2.0), `tpSource/slSource: "atr"` — 스냅샷에 출처 영속
  > - `lib/signal/levels/atr.ts` 신설: ATR 계산·폴백 배수를 백테스트(`label.ts`)와 라이브가 **공유**(백테스트 best 파라미터와 라이브 어긋남 방지, label.ts 행동 무변경 리팩터)
  > - 안전 가드: ATR 워밍업 미달(15봉 미만)·완전 평탄봉(ATR=0)은 기존처럼 null 유지
  > - `IntradayLevels.tpSource` 문서에 atr 소스 추가 — 소비처는 프롬프트 raw 문자열뿐(전수 확인, UI 카피맵 없음)
  > 
  > ## ⚠️ 행동 변경 (첫 행동 변경 PR — PRD §7-2)
  > 
  > 결정론 폴백(`deriveFromSignal`)의 canBuy 가 RRR 조건을 충족하는 틱이 늘어난다. 안전핀은 전부 유지: 시장경보 게이트·약세 레짐 veto·15:00 신규금지·일일손실킬·목표 +5% 캡(사후 게이트)·익절/손절 forced-exit.
  > 
  > ## 검증
  > 
  > - 신규 테스트 5종 (`intradayLevels.test.ts`): AC-5 폴백 정확값(TP 10,300/SL 9,850/rrr 2.0), AC-6 구조 존재 시 무변경, 워밍업 미달 null, ATR=0 미적용, 큰 ATR TP(+9%)도 사후 게이트 +5% 캡 확인
  > - 기존 tripleBarrier 백테스트 테스트 무회귀(공유 유틸 추출 검증)
  > - 전체 vitest **1058 passed** / tsc 클린
  > 
  > ## 다음 작업
  > 
  > - PR-1b: graded 축(거래량 z-score·VWAP σ) + `axisOverrides` seam + 백테스트 evaluate 훅 + PRIOR_DAYS 1→3
  > - PR-2: 틱 자가채점 루프(intraday_tick_labels) + /intraday 캘리브레이션 대시보드
  > - PR-3a: judge 점수화(convictionScore)·결정론 컷·폴백 진입 금지
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-1b: graded 축(거래량 z-score·VWAP σ) + `axisOverrides` seam + 백테스트 evaluate 훅 + PRIOR_DAYS 1→3
  - PR-2: 틱 자가채점 루프(intraday_tick_labels) + /intraday 캘리브레이션 대시보드
  - PR-3a: judge 점수화(convictionScore)·결정론 컷·폴백 진입 금지


### 2026-07-08 — feat(signal): 단타 판단 고도화 PR-1b — graded 축(거래량 z-score·VWAP σ) + axisOverrides seam (#311)

- **slug**: `intraday-graded-axes` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/311
- **요약**: feat(signal): 단타 판단 고도화 PR-1b — graded 축(거래량 z-score·VWAP σ) + axisOverrides seam
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 시리즈 PRD `docs/prd/intraday-decision-overhaul.md` §3 PR-1b. 전수 감사의 핵심 원인 — **volume/volatility 이진 축이 만성 중립이라 동의도가 2/4=50%에 박제**(LLM이 '신뢰 부족'으로 읽어 전량 HOLD) — 를 연속값 축으로 해소한다.
  > 
  > ## 변경
  > 
  > - **엔진 seam**: `EvaluateOptions.axisOverrides` — composite 직전 축 교체(미지정/빈 객체 = 비트 동일, 일봉 경로 무접촉·무회귀 테스트 고정)
  > - **`lib/signal/intradayAxes.ts` 신설**:
  >   - volume = 직전 40봉 log-거래량 **z-score**(0~3 가중 = AXIS_SCALE 정렬, 레거시 `VOLUME_SURGE_*` 키는 1.5배 충족 시 병행 방출 → 트리거·attribution 호환)
  >   - volatility = 당일 **VWAP σ-거리**(0~2 가중, 추세확인형 — 평균회귀 밴드터치는 과거 백테스트 역예측이라 교체)
  >   - 산출 불가(룩백 미달·σ=0)면 null → 레거시 축 유지 (엡실론 가드 포함)
  > - **graded 동의도**: 동의 축 비율 → 축 기울기 가중평균(0~1), limitedData 0.6 캡 재적용
  > - **`BacktestOptions.evaluate` 훅**: 하네스(diag·live)가 라이브와 같은 `evaluateIntradaySignal` 사용 — 정적 opts로는 봉마다 동적인 graded 축 표현 불가(A/B 측정 전제)
  > - **PRIOR_DAYS 1→3** (`INTRADAY_PRIOR_DAYS` env): z-score 워밍업용. structureLookback 불변. 콜드캐시 페치 증가 유의(toss 병행 권장)
  > 
  > ## 오프라인 A/B (12종목 fixtures, RUN_INTRADAY_DIAG=1)
  > 
  > | 지표 | legacy | graded |
  > |---|---|---|
  > | volatility 축 비중립 | 12% (sd 4.7) | **95% (sd 27.6)** |
  > | volume 축 비중립 | 18% | **44%** |
  > | 동의도 0.5 박제 비율 | 70% | **5%** |
  > | 15분봉 trig 적중/PF/평균 | 38.3% / 0.86 / −0.125% | **41.8% / 0.98 / −0.018%** |
  > | 5분봉 everyBar 적중/PF | 36.9% / 0.66 | 37.4% / 0.63 |
  > | 3분봉 trig 적중 | 35.6% | 37.1% |
  > 
  > → **박제 해소 목표 달성**(AC-8), 거래 지표 무회귀(15분봉 개선). 게이트 수치는 참고 지표(PRD §6 — 엣지 증명이 목표 아님).
  > 
  > ## ⚠️ 행동 변경
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-2: 틱 자가채점 루프(intraday_tick_labels) + /intraday 캘리브레이션 대시보드
  - PR-3a: judge 점수화(convictionScore)·결정론 컷·폴백 진입 금지
  - PR-4: 장중 실검증 — graded 축의 preGate 스킵률·LLM 콜 볼륨 실측


### 2026-07-08 — feat(intraday): 단타 판단 고도화 PR-2 — 틱 자가채점 루프(intraday_tick_labels) + 캘리브레이션 패널 (#314)

- **slug**: `intraday-tick-labels` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/314
- **요약**: feat(intraday): 단타 판단 고도화 PR-2 — 틱 자가채점 루프(intraday_tick_labels) + 캘리브레이션 패널
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD `intraday-decision-overhaul` **PR-2 — 틱 자가채점 루프**(§3 PR-2, §5 AC-9, §9 q3).
  > 
  > 영속된 모의 단타 틱(`decision.intradaySnapshot`)을 그날 이후 분봉 경로와 대조해 **WIN / LOSS / NEUTRAL / UNRESOLVED** 로 채점하고 신규 `intraday_tick_labels` 테이블에 멱등 upsert 한다. **HOLD 틱도 스냅샷 구조 레벨로 "만약 그 레벨로 진입했다면"의 반사실(counterfactual) 라벨**을 남겨, conviction 컷·임계값 캘리브레이션(PR-3a/PR-4)의 ground truth 를 만든다. 기존 ~2,199틱 코퍼스는 `/intraday` 관리자 패널의 "라벨링 실행" 반복 클릭으로 백필한다.
  > 
  > **트레이딩 루프 행동 변경 0** — 라벨링은 관측 전용이며, 세션 완료 훅은 fire-and-forget + never-throw.
  > 
  > ## 변경
  > 
  > - **SQL** `docs/sql/intraday-tick-labels.sql` — `tick_id` PK + 필터 최소 컬럼 + `payload` jsonb(시그널 score/action/confidence·rrr·tp/sl·기준가·**conviction placeholder**), (session_id)/(ticker) 인덱스, RLS service-role 전용. ⚠️ **Supabase SQL Editor 수동 1회 실행 필요**(선례 동일, 미생성 시 fail-soft skip).
  > - **라벨링 엔진** `lib/server/intraday/tickLabels.ts`
  >   - `labelTick` — 진입가=`snapshot.basePrice`, TP/SL=LLM 결정가(`targetPrice`/`invalidationPrice`) 우선·null 이면 스냅샷 구조 레벨(HOLD 반사실). 판단 스탬프(KST) **초과** 봉만 당일 15:20(강제 청산 창 상수 파생)까지 워크, 봉 내 TP·SL 동시 터치는 **손절 우선**(`tripleBarrier` 보수 규칙 미러 — 절대가 배리어·basePrice 진입·벽시계 horizon 이라 직접 재사용 대신 로컬 워커, 사유 주석).
  >   - `labelSessionTicks` — (ticker, KST 일자)당 분봉 1회 페치(`fetchTodayMinuteCandles`/`fetchMinuteCandlesForDate`, timeframe=`deriveIntradayTimeframe`), `on_conflict=tick_id` merge-duplicates 멱등 upsert(persistence.ts 관례 — supabaseConfig/4s 타임아웃/warnOnce). KIS·Supabase 미설정 → 무저장 skip(never-throw).
  >   - `summarizeLabels`/`bucketizeLabels` — 출처×액션 버킷(WIN/LOSS/NEUTRAL/UNRESOLVED 카운트+평균수익률) + 시그널 점수대 밴드(<40/40~60/60+), 페이지네이션 캡 20k 후 클라이언트 집계.
  >   - 출처 복원 — `IntradayDecision.source` 미영속이라 **judge 성공 시에만 기록되는 `judgeModel` 존재 여부**로 intraday-cli/fallback 파생.
  > - **완료 훅** — `sessionStore.patchPaperTradingSessionStatus` 완료 **전이** 시 `scheduleSessionTickLabeling` fire-and-forget(프로세스당 세션 1회 가드). 마감 스윕(`closeOutRunningSessionsAtClose`)·수동 PATCH 모두 이 함수를 지나는 공통 choke point(§9 q3 — 완료 전이 시 라벨링, 부분 장중 라벨 없음).
  > - **BFF** `POST /api/intraday/labels/run`(완료 세션 최근순 최대 N=3·캡 10, 기존 라벨 tick_id dedupe, `remaining` 보고) + `GET /api/intraday/labels/summary`. 게이트 `requireProdAdminApi`(prod=admin+·로컬 전체 — /intraday 페이지·paper-trading 라우트 정합).
  > - **UI** `components/intraday/IntradayCalibrationPanel.tsx` — /intraday 하단 카드리스 패널(버킷 표+점수대 밴드+실행 버튼 loading+인라인 결과), `useTickLabels` 도메인 훅 + `hooks/query` 페칭 훅 + `lib/api/intraday/labels.ts`, queryKeys/queryConfig 단일 위치, `INTRADAY_CALIBRATION_COPY` 한글 카피. 신규 토큰 0.
  > 
  > ## 검증
  > 
  > - `npx vitest run` — **1094 passed | 3 skipped (130 files)**, 신규 36건(엔진 26 + 라우트 10: WIN/LOSS/동시터치 손절우선/만료/UNRESOLVED/HOLD 반사실/멱등 upsert/dedupe/집계 수학/403 게이트).
  > - `npx tsc --noEmit` — clean. `npm run lint` — clean.
  > - ⚠️ **KIS 과거 분봉은 최근 며칠만 조회 가능** — 오래된 코퍼스 틱의 UNRESOLVED 는 기대 동작(코드 주석·UI staleNote 명시). 실데이터 백필·버킷 검증은 로컬 dev(KIS+Supabase env)에서 "라벨링 실행"으로 수행.
  > 
  > ## 다음 작업
  > 
  > - [ ] Supabase SQL Editor 에서 `docs/sql/intraday-tick-labels.sql` 수동 1회 실행 → 로컬 dev 에서 "라벨링 실행" 반복 클릭으로 기존 코퍼스 백필(AC-9 실데이터 확인)
  > - [ ] PR-3a judge 점수화 — convictionScore 스키마(듀얼 normalize)·env 컷(BUY≥65/SELL≤40)·사이징·재진입 쿨다운·judge 실패 시 폴백 신규 진입 금지(라벨 payload `conviction` placeholder 배선)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] Supabase SQL Editor 에서 `docs/sql/intraday-tick-labels.sql` 수동 1회 실행 → 로컬 dev 에서 "라벨링 실행" 반복 클릭으로 기존 코퍼스 백필(AC-9 실데이터 확인)
  - [ ] PR-3a judge 점수화 — convictionScore 스키마(듀얼 normalize)·env 컷(BUY≥65/SELL≤40)·사이징·재진입 쿨다운·judge 실패 시 폴백 신규 진입 금지(라벨 payload `conviction` placeholder 배선)
  - [ ] PR-3b preGate 교차 트리거 — VWAP 재탈환·ORB 돌파·volume z≥2(crossing 이벤트 시맨틱)
  - [ ] PR-4 장중 실검증 — 5분 주기 표준 세션 + 라벨 버킷 승률로 env 컷 튜닝


### 2026-07-08 — feat(intraday): 단타 판단 고도화 PR-3a — judge 확신 점수화(convictionScore) + 결정론 컷·사이징 + 폴백 진입 금지 (#315)

- **slug**: `intraday-conviction-judge` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/315
- **요약**: feat(intraday): 단타 판단 고도화 PR-3a — judge 확신 점수화(convictionScore) + 결정론 컷·사이징 + 폴백 진입 금지
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PRD [intraday-decision-overhaul](docs/prd/intraday-decision-overhaul.md) **PR-3a — judge 점수화(시리즈 센터피스)**. judge LLM 942회 실행 실질 100% HOLD("모호하면 HOLD" 편향 + 신호생성·위험거부 융합)를 해체한다: judge 는 **방향 확신 점수(convictionScore 0~100)만** 내고, BUY/SELL 컷·사이징은 **결정론 코드**가 담당. judge 실패 시 폴백은 신규 진입 불가(보유 관리만). AC-10·AC-11·AC-12 대응.
  > 
  > ## 변경
  > 
  > - **judge 스키마 v2 + 듀얼 normalize**: `convictionScore` 유한 숫자면 v2(컷·사이징·표시 enum 전부 서버 파생), 아니면 v1 레거시 파싱 유지(전환기 호환) + 근사 확신 합성(BUY→70/SELL→30/HOLD→50)·`judgeSchema` 마커.
  > - **결정론 컷·사이징**(`deriveActionFromConviction`·`convictionEntryPositionPct`·`convictionToConfidence` 순수 export): BUY≥65 / 보유 중 SELL≤40(전량), 사이징 `clamp(20+(확신−컷)×2, 20, 80)`, 표시 신뢰도 |Δ50|→HIGH/MEDIUM/LOW. env `INTRADAY_BUY_CONVICTION_MIN`/`INTRADAY_SELL_CONVICTION_MAX` (PM 권고 65/40, §9 q1) — PR-4 에서 무코드 튜닝.
  > - **재진입 쿨다운**: `ticksSinceLastExit`(마지막 SELL 체결 틱 기준) < `INTRADAY_REENTRY_COOLDOWN_TICKS`(기본 2틱=10분, §9 q2)면 신규 BUY 차단 — 사전·사후 게이트 공유, 사유 별도 기록("재진입 쿨다운 — 청산 후 N틱 대기").
  > - **폴백 신규 진입 금지(AC-11)**: judge 실패 시 `deriveFromSignal` 에 noNewEntry 강제 — 보호 SELL·직전 목표/손절 유지·forced-exit 무변경. 사유 "AI 판단 응답 실패 — 신규 진입 금지(보유 관리만)". preGate 스킵 경로는 구조상 BUY 불가(신호 HOLD 전제) 확인, 무변경.
  > - **conviction 영속 + 에코**: `PaperTradingDecision.convictionScore`/`judgeSchema`(payload jsonb, 무마이그레이션) → `buildPreviousEcho` → `[직전 틱 내 결정] ... 확신 N점` 프롬프트 주입("58점 거의 매수"의 무상태 노이즈 제거, §8).
  > - **JUDGE_SYSTEM v2 재작성**: 역할="점수는 정직하게, 안전핀은 서버 게이트"(신호생성·위험거부 분리) · HOLD 편향 문구 삭제·"50 고정 금지, 전 대역 사용" · 고정 2~5% 목표 → 구조 TP/ATR 레벨 상대화(LLM-HOLD 이유 A 87% 대응) · 캔들·구조 해석/판단 주기 가이드 유지 · atr 소스 "(ATR 추정)" 표기(리뷰 N2).
  > - **표시 호환(AC-12)**: 파생 action/confidence 로 카피맵·Slack 포매터·IntradayReadCard·틱 시트 전부 무변경.
  > - **PR-1b 리뷰 후속**: `LIMITED_DATA_CONFIDENCE_CAP` export·공유(리터럴 0.6 제거), `SignalResult.confidence` graded 의미 doc, `RULE_LABEL` graded 키 4종 라벨.
  > - **안전핀 무변경**: 경보 게이트·레짐 veto·RRR<1.5·TP/SL clamp·+5% 캡·15:00·손실킬·forced-exit·maxPositionPct 캡 전부 기존 로직·순서 유지.
  > 
  > ## 검증
  > 
  > - `npx vitest run` **1,111 passed** (3 skipped — live 게이트), 신규/갱신 테스트 ~40건: 컷 경계 65/64(AC-10)·사이징·enum 파생·듀얼 normalize·env 오버라이드(resetModules)·쿨다운 강등/해제·**AC-11 플로우**(신호 BUY+손익비 2.0 에서 judge 실패 → HOLD, 스냅샷으로 전제 증명)·보호 청산 유지·에코 라운드트립·파생 BUY 위 경보/+5% 캡 발화.
  > - `npx tsc --noEmit` 클린.
  > - 행동 변경: judge 성공 시 확신 컷 기반 거래 시작 / judge 실패 시 폴백 매수 0. 장중 실검증은 PR-4.
  > 
  > ## 다음 작업
  > 
  > - PR-3b: preGate 교차 트리거(VWAP 재탈환·ORB 돌파·volume z≥2 — crossing 이벤트 시맨틱, callLlm 만 유발)
  > - PR-3c: CLI 신뢰성 — PR-0 텔레메트리 1주 축적 후(AGENT_TIMEOUT env 화·타임아웃 예산 불변식·failureKind 별 재시도 정책)
  > - PR-4: 장중 실검증 — 5분 주기 표준 세션, 버킷 승률로 컷(INTRADAY_BUY_CONVICTION_MIN 등) 캘리브레이션
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-3b: preGate 교차 트리거(VWAP 재탈환·ORB 돌파·volume z≥2 — crossing 이벤트 시맨틱, callLlm 만 유발)
  - PR-3c: CLI 신뢰성 — PR-0 텔레메트리 1주 축적 후(AGENT_TIMEOUT env 화·타임아웃 예산 불변식·failureKind 별 재시도 정책)
  - PR-4: 장중 실검증 — 5분 주기 표준 세션, 버킷 승률로 컷(INTRADAY_BUY_CONVICTION_MIN 등) 캘리브레이션

### 2026-07-08 — feat(intraday): 단타 판단 고도화 PR-3b — preGate 교차 이벤트 트리거 확장 (#318)

- **slug**: `intraday-pregate-triggers` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/318
- **요약**: feat(intraday): 단타 판단 고도화 PR-3b — preGate 교차 이벤트 트리거 확장
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 단타 판단 고도화 시리즈 **PR-3b** — preGate 의 "무포지션+HOLD+직전 HOLD → LLM 스킵" 최적화(감사 기준 틱의 51%)를 뚫는 트리거를 기존 전고 돌파 1종에서 4종으로 확장합니다. 다음 틱까지 기다리면 늦는 셋업 순간(VWAP 재탈환·오프닝 레인지 상단 돌파·거래량 z≥2 급증)에 AI 에게 묻습니다.
  > 
  > 핵심 시맨틱: **상태 검사가 아니라 교차 이벤트** — 직전 마감봉에서는 성립하지 않았고 이번 마감봉에서 처음 성립할 때만 발화합니다. 상태 검사("VWAP 위")로 만들면 오후 내내 매 틱 재발화해 스킵 최적화가 무력화됩니다(AC-13).
  > 
  > ## 변경
  > 
  > - `lib/signal/intradayFeatures.ts`
  >   - `IntradayFeatureRead` 에 교차 리드 3종 추가: `vwapReclaim`(직전 마감봉 종가 ≤ 그 시점 누적 VWAP && 이번 마감봉 종가 > 현재 누적 VWAP), `orBreakout`(OR 형성 완료 후 직전 ≤ OR 고가 && 이번 > OR 고가), `volumeZSurge`(이번 z≥2 && 직전 z<2)
  >   - 마지막 봉은 진행 중(미확정) 취급 — 판정 쌍은 항상 "마지막 마감봉 vs 그 직전 마감봉"(기존 꼬리 읽기와 동일 규칙, 주석 문서화)
  >   - `formatIntradayFeatures`: 발화 틱에만 `[셋업 이벤트] …` 한 줄 추가(미발화 시 무주입 — 프롬프트 길이 영향 최소)
  > - `lib/signal/intradayAxes.ts`
  >   - `volumeZAt(candles, idx)` 헬퍼 추출 — `gradedVolumeAxis` 와 교차 트리거가 **z 산식을 단일 공유**(산식 중복 금지). gradedVolumeAxis 동작은 비트 동일(회귀 테스트로 고정)
  > - `lib/server/paperTrading/decisionProviders/intradayCli.ts`
  >   - `deriveStructureEvent(features, regime)` 추출·export — 기존 "전고 돌파 진행" 유지 + 신규 3종, 동시 성립 시 `" · "` 결합(스냅샷·프롬프트에 전부 기록). `regime !== -1` 가드 유지(약세면 사후 게이트가 매수를 죽이므로 트리거로 안 침)
  >   - `evaluatePreGate` 로직 자체는 무변경 — structureEvent 는 `callLlm` 만 유발하며, PR-3a 재진입 쿨다운은 3번째 인자로 `noNewEntry` 에 합산돼 관통을 차단(테스트로 확인)
  > 
  > ## AC-13 검증
  > 
  > | 시나리오 | 기대 | 결과 |
  > |---|---|---|
  > | VWAP 아래→위 교차 봉 | 발화 1회 | ✅ 테스트 |
  > | VWAP 위 체류 중 다음 평가 | 재발화 없음 | ✅ 테스트 |
  > | OR 상단 체류 중 | 재발화 없음 | ✅ 테스트 |
  > | 연속 z≥2(급증 지속) | 재발화 없음 | ✅ 테스트 |
  > | 경계(직전 종가=VWAP·룩백 경계 z 미산출) | ≤ 성립 발화 / 교차 불성립 미발화 | ✅ 테스트 |
  > 
  > 안전 불변식(테스트 고정): 트리거는 `callLlm` 만 유발 — `deriveFromSignal`(폴백) 불관여, 시장경보 사후 게이트 그대로 발화(경보 우회 금지), noNewEntry(15:00+·손실킬·쿨다운)가 관통 차단.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-3c: CLI 신뢰성 — PR-0 텔레메트리 장중 축적 후(AGENT_TIMEOUT env화·타임아웃 예산 불변식·failureKind별 재시도 정책)
  - PR-4: 장중 실검증 — 5분 주기 표준 세션, 왕복 2~5회/일 목표, 버킷 승률로 env 컷 캘리브레이션
  - Supabase `intraday-tick-labels.sql` 수동 실행 + 기존 코퍼스 백필(PR-2 라벨 루프 활성화)

### 2026-07-09 — fix(intraday): 세션 목록 현재가 '—' 수정(30 soft cap 절단) + 시세 지연로드 (#325)

- **slug**: `fix/intraday-watchlist-softcap` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/325
- **요약**: fix(intraday): 세션 목록 현재가 '—' 수정(30 soft cap 절단) + 시세 지연로드
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 (근본 원인)
  > 
  > `/intraday`(AI 단타) 세션 목록에서 일부 세션 행의 **현재가/등락률이 "—"** 로 뜨는 버그.
  > 
  > - `IntradayWatchWorkspace` 가 `quoteTickers = [...new Set([...오늘 티커, ...전체 과거 티커])]` 를 만들어 **하나의** `useQueryWatchlist` 로 넘겼다.
  > - `/api/watchlist` route 는 요청당 **soft cap 30**(`SOFT_CAP`, `unique.slice(0, SOFT_CAP)`)이 있어 31번째부터 **조용히 절단**한다(`X-Watchlist-Truncated` 헤더만 통지 → 클라 `getWatchlist` 는 무시).
  > - 오늘 16 + 과거 19 = 유니크 32 > 30 → 뒤쪽 2+ 티커가 응답에서 빠져 그 행이 "—".
  > - **어떤 티커가 잘리는지 비결정적**(클라 localStorage `watch` 순서 의존) — 특정 브라우저에선 SK하이닉스/SK스퀘어가, 다른 기기에선 다른 종목이 빠짐.
  > - KIS `fetchIntstockMultprice` 자체는 전 티커를 정상 반환(라이브 확인) — 순수하게 combined 리스트의 30 cap 문제.
  > 
  > ## 변경
  > 
  > - **오늘 기본 페치**: 오늘 표 시세는 항상 **오늘 행만** 조회(`useQueryWatchlist(rowTickers)`) → 정상 사용에서 요청이 cap 이하로 유지되며 "—" 버그가 직접 해소.
  > - **과거 그룹 펼침 지연로드**: 과거 표는 **펼친 날짜 그룹의 티커만** 별도 조회(`useQueryWatchlist(expandedPastTickers, { enabled })`). 기본은 가장 최근 과거 날짜 1개 그룹만 펼침(표 규칙 유지).
  > - **로딩 UI**: 과거 그룹을 펼쳐 시세를 불러오는 동안 그 행의 현재가/등락률 셀에 **스켈레톤**(`components/ui/Skeleton`, `isFetching`). 표 전체를 막지 않고 로딩 행만.
  > - **`getWatchlist` 청크(방어)**: 30 초과 입력을 30단위로 나눠 `Promise.all` 후 입력 순서대로 병합. 각 청크 ≤ cap → 절단 0. 30 이하는 단일 요청 무변경(관심종목 기능엔 no-op). generic `chunk` 헬퍼(`lib/utils/chunk.ts`) 신설.
  > - **경보 배치 스코프 축소**: `warningTickers` union 도 `전체 과거` → `펼친 과거`로 좁혀 토스 경보 배치 호출 축소(별 endpoint, 60s 캐시).
  > 
  > ### 설계 선택 / 근거
  > 
  > - **펼침 상태 리프트**: "펼친 과거 그룹만 조회" 를 계산하려면 워크스페이스가 펼침 상태를 알아야 해서, 과거 표를 **controlled** 로 전환(`expandedDateKeys`/`onToggleGroup`/`onSetAllGroups`). 표의 기본-펼침 규칙(가장 최근 1개)은 워크스페이스가 그대로 재현. **오늘 표는 그대로 uncontrolled**(그룹 1개·항상 펼침이라 리프트 불필요).
  > - **그룹핑 순수 함수화**: 날짜 그룹핑을 `groupWatchItemsByDate`(순수·export)로 분리해 표 렌더와 워크스페이스의 지연로드 계산이 **동일 그룹핑을 공유**(드리프트 방지).
  > - **과거 로딩 신호 = `isFetching`**: `keepPreviousData` 로 이미 로드된 행은 유지되고, 새로 펼친 그룹의 아직 없는 행만 스켈레톤(quote null && isFetching). 오늘 표는 `isLoading`(초기 1회만) 사용해 폴링/티커변경 시 스켈레톤 깜빡임 없음.
  > - **폴링(`useIntradayPaperRefresh`) 무변경**: 세션 데이터만 30초 무효화하고 watchlist 쿼리는 건드리지 않는 기존 동작 그대로 보존(회귀 0). 과거 시세는 펼칠 때 요청 + `staleTime` 로 충분(완료 세션은 공격적 폴링 불필요).
  > - "오늘" 요약(자금가중 합산·승/패·진행중)은 세션 데이터 기반이라 시세 분리와 무관 — 영향 없음(확인).
  > 
  > ## 검증
  > 
  > Turbopack 이 심볼릭 `node_modules` 를 거부하는 알려진 함정 때문에 **라이브 브라우저 구동은 스킵**하고, vitest/tsc/lint + 정독으로 검증했다. 논리적으로 확인: 오늘-기본 페치는 정상 사용에서 ≤cap → 절단 없음, 청크는 >cap 케이스(모두 펼치기)를 커버.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **PR B: 세션 소유자 구분 + 소유자별 틱 게이트 + 백필** — 본 PR 머지 후 착수(같은 컴포넌트 `IntradayWatchWorkspace`/`IntradayWatchTable` 를 접촉하므로 충돌 방지 목적으로 분리).
  - 월요일 장중 라이브에서 오늘 표 시세 + 과거 그룹 펼침 시 스켈레톤->시세 전환 실측 확인(브라우저 구동 스킵분).

### 2026-07-09 — feat(intraday): 단타 세션 소유자(operator) 구분 + 소유자별 틱 게이트 + 배지/필터 (#326)

- **slug**: `feat/intraday-session-owner` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/326
- **요약**: feat(intraday): 단타 세션 소유자(operator) 구분 + 소유자별 틱 게이트 + 배지/필터
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 두 사람이 각자 로컬 서버를 띄우고 **하나의 공유 Supabase** 를 함께 쓴다. 세션은 매 틱마다 write-through 로 Supabase 에 upsert 되고, 각 서버는 부팅 시 최근 세션(최대 50개)을 전부 하이드레이트한다. 그런데 틱 스케줄러(`selectSchedulableSessions`)가 스토어의 **모든** running cli-agent 세션을 틱하므로 → 두 서버가 서로의 세션을 **이중 틱**하고 소유 상태를 덮어쓴다. 또 UI 상 어느 세션이 누구 것인지 **구분이 안 된다**.
  > 
  > 스케줄러는 요청 없는 `setInterval`(쿠키·로그인 신원 접근 불가)에서 돌기 때문에 소유자 키는 **request-less 로 안정적으로** 얻어야 한다 → 로그인 이메일이 아니라 env(`INTRADAY_OPERATOR`) → `os.hostname()` 폴백으로 해석한다(프로세스 수명 동안 고정, 생성 시 스탬프와 스케줄링 시 비교가 항상 일치).
  > 
  > ## 변경
  > **서버**
  > - `resolveServerOperator()` 신설(`lib/server/paperTrading/operator.ts`): `env INTRADAY_OPERATOR → os.hostname() → "local"`, 64자 컷. 서버 전용(`os` 는 클라 번들 금지).
  > - 타입: `PaperTradingSession.owner?` (레거시는 미기록) + `PaperTradingSessionsResponse.currentOperator`.
  > - `createPaperTradingSession` 이 새 세션에 `owner` 스탬프(payload 통째로 Supabase 영속 → 무마이그레이션). 멱등 재사용 가드는 **기존 owner 유지**(다른 서버 owner 로 덮어쓰지 않음).
  > - `selectSchedulableSessions` 에 **소유자 게이트**: `running && cli-agent && (내 소유 || 미지정)`. 이 한 곳이 틱(`runScheduledIntradayTicks`)·마감 종료(`closeOutRunningSessionsAtClose`)·밀린 세션 복구(`closeOutStaleCrossdaySessions`) 세 경로를 모두 own-or-unowned 로 제한 → 서버 A 가 서버 B 의 세션을 틱/마감/복구하지 않는다.
  > - 목록 GET 이 `currentOperator` 반환.
  > 
  > **클라이언트**
  > - `usePaperTradingSessions`·`useIntradayPaperWatch` 가 `currentOperator` 노출.
  > - `IntradayWatchTable` 각 행에 **소유자 배지**: 내 세션=`나`(accent), 다른 서버=운영자 라벨(muted·truncate), 미지정/무세션은 미표시(하위호환).
  > - `IntradayWatchWorkspace` **"내 세션만"** 필터 토글: 다른 운영자 소유 세션 숨김. 기본 OFF, localStorage 유지, **다른 서버 소유 세션이 있을 때만 노출**(단독 운영 시 UI 무변경). 오늘·과거 표 + 과거 시세 지연로드에 동일 필터 적용.
  > 
  > ## 롤아웃 주의
  > - **두 서버 모두 pull + 재시작** 해야 게이트가 양쪽에서 성립한다(한쪽만 배포하면 여전히 이중 틱).
  > - 각자 `INTRADAY_OPERATOR` 를 사람이 읽을 이름으로 설정 권장(미설정 시 hostname 이 배지에 그대로 노출됨).
  > - **오늘 이전에 만든 세션 6개는 owner 미지정**(레거시) — own-or-unowned 규칙으로 두 서버가 계속 처리(orphan 아님). 정확한 귀속을 원하면 **서버 정지 상태에서** Supabase `paper_trading_sessions.payload.owner` 백필.
  > 
  > ## 하위호환
  > - 레거시(미지정) 세션은 계속 틱됨. 필터 기본 OFF. `currentOperator` 없는 구 클라이언트도 배지·필터가 no-op 로 동작.
  > - 거래 판단 로직(intradayCli/runTick)·PR #325 시세 페치·스코어카드는 무변경(owner 는 직교 메타데이터 + 스케줄러 게이트).
  > 
  > ## 검증
  > - `npx vitest run` — **1206 passed** / 3 skipped(라이브 백테스트), 신규 14개(operator env/hostname/64컷 · 스케줄러 소유자 게이트 · 생성 owner 스탬프/멱등 유지 · closeOut 소유자 게이트 · isForeignOwnedSession).
  > - `npx tsc --noEmit` clean · `npx eslint` clean.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 오늘 이전 6개 세션 owner 백필(서버 정지 중 Supabase payload.owner 세팅).
  - 친구 서버에 `INTRADAY_OPERATOR` 설정 + 양쪽 재시작 후 라이브 확인(서로의 세션이 상대 배지·"내 세션만" 필터로 분리되는지, 이중 틱 0).
  - PR-4 장중 실검증(평일 09~15:30) — 두 서버 동시 가동 시 각자 자기 세션만 틱하는지.

### 2026-07-09 — feat(intraday): 펼침 차트 체결 마커 점 → 화살표 + B/S (#327)

- **slug**: `feat/intraday-chart-trade-markers` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/327
- **요약**: feat(intraday): 펼침 차트 체결 마커 점 → 화살표 + B/S
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 단타 목록에서 종목 펼침 시 나오는 당일 분봉 차트의 **가상 체결 마커를 단순 점 → 화살표 + B/S 글자**로 변경(사용자 요청). 매매 방향·구분이 한눈에 들어옵니다.
  > 
  > ## 변경
  > 
  > - `components/intraday/IntradayMiniChart.tsx`:
  >   - `ReferenceDot` 점(r=4) → 커스텀 `shape`(삼각형 화살표 + B/S 텍스트)
  >   - **매수 B**: 빨강(theme.C.stroke), 가격 아래에서 위로 찌르는 삼각형(꼭짓점=가격쪽)
  >   - **매도 S**: 파랑(theme.C.down), 가격 위에서 아래로
  >   - 글자에 surface 헤일로(`paintOrder=stroke`)로 캔들 위 가독성
  >   - 색은 **기존 캔들 테마 재사용**(런타임 resolve 값 그대로) — 다크모드 정합 유지
  >   - `tradeMarkerGeometry` 순수 헬퍼 추출
  > 
  > ## 검증
  > 
  > - 신규 테스트 3건(`tradeMarkerGeometry.test.ts`): 매수=가격 아래·꼭짓점 위, 매도=가격 위·꼭짓점 아래, 상하 대칭
  > - 전체 vitest **1209 passed** / tsc·eslint 클린
  > - ⚠️ 라이브 브라우저 렌더는 Turbopack 심볼릭 node_modules 함정으로 생략 — ReferenceDot 이 커스텀 shape 에 cx/cy 주입(cloneElement)하는 표준 API 사용, 로직·기하는 테스트로 검증
  > 
  > ## 다음 작업
  > 
  > - 겹치는 체결(같은 분봉 버킷 다중 체결) 마커 오프셋은 후속 여지(현재 기존 점과 동일하게 겹침)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 겹치는 체결(같은 분봉 버킷 다중 체결) 마커 오프셋은 후속 여지(현재 기존 점과 동일하게 겹침)

### 2026-07-09 — feat(intraday): 체결 마커 시인성 개선 — 원형 핀 + 흰 링/글자 (#328)

- **slug**: `feat/intraday-marker-pin` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/328
- **요약**: feat(intraday): 체결 마커 시인성 개선 — 원형 핀 + 흰 링/글자
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 직전 PR(#327)의 체결 마커(얇은 삼각형+같은 색 글자)가 **같은 색 캔들 사이에서 묻히는** 문제를 해결. 렌더 시안을 사용자와 반복 확정 후 **원형 핀(꽉 찬 색 원 배지 + 흰 링 2px + 흰 B/S 글자)** 으로 재구현.
  > 
  > ## 변경
  > 
  > - `components/intraday/IntradayMiniChart.tsx`:
  >   - 삼각형+글자 → **꼬리 삼각형(H10, 체결가 지시) + 색 원 배지(R9) + 흰 링 2px + 흰 글자**
  >   - 매수 B(빨강 theme.C.stroke) / 매도 S(파랑 theme.C.down) — 원색은 기존 캔들 테마 재사용
  >   - **흰 링·흰 글자**로 채도 높은 원 위 대비 확보(다크/라이트 공통), 캔들과 완전 분리
  >   - `tradeMarkerGeometry` 를 원형 핀 기하(tailPoints·circleX/Y·radius)로 갱신
  > 
  > ## 시안 확정 과정 (사용자 검수)
  > 
  > 렌더 미리보기로 반복 확정: 마커 스타일 A(원형 핀) → 꼬리 크기 A1 → 배지 테두리 흰색 링 2px.
  > 
  > ## 검증
  > 
  > - 기하 테스트 3건 갱신(꼬리 방향·원 위치·상하 대칭), 전체 vitest **1214 passed** / tsc·eslint 클린
  > - ⚠️ 흰색(#ffffff)은 **채도 높은 배지 위 고정 대비색**(테마 토큰 아님) — 링·글자에만 사용, 다크/라이트 무관하게 유효
  > 
  > ## 다음 작업
  > 
  > - 겹치는 체결(같은 분봉 다중 체결) 마커 오프셋 후속 여지
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 겹치는 체결(같은 분봉 다중 체결) 마커 오프셋 후속 여지

### 2026-07-09 — feat(intraday): 단타 손절 신뢰성 A+B+C — 60초 리스크 스윕·하드스톱·세션별 손절 상한 (#333)

- **slug**: `intraday-stop-slippage` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/333
- **요약**: feat(intraday): 단타 손절 신뢰성 A+B+C — 60초 리스크 스윕·하드스톱·세션별 손절 상한
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 7/9 첫 실전 체결에서 **다스코**: 진입 5,473 · 손절선 **5,420(−1%)** · 실제 청산 **5,077(−7.96%)** —
  > 12:00봉 장대음봉이 손절선을 건너뛰고 급락했지만 판정이 **틱 주기(5분)에 묶여** 다음 틱(12:05)에서야 청산됐다. **손절선의 8배 손실.**
  > "버텼으면 됐다"가 아니다 — 데이터 검증: 오늘 손절 6건 중 청산 후 진입가 **회복 2건, 미회복 4건**(홀드는 표본상 지는 전략).
  > 진짜 개선은 **손절을 제대로(일찍) 작동**시키는 것. (PRD: `docs/prd/intraday-stop-slippage.md`)
  > 
  > ## 변경 (A + B + C)
  > 
  > ### A. 60초 리스크-only 스윕 (핵심)
  > - `tickScheduler` 매 60초 사이클에서 **LLM 5분 틱 앞**에 `runIntradayRiskSweep(now)` 실행 — owner-게이트로
  >   running cli-agent 세션의 **보유 포지션만 신선 가격으로** 검사(동적 손절선·익절가·하드스톱·장막판). **LLM 호출 0.**
  > - `sessionStore.runPaperTradingSessionRiskCheck`: LLM 틱과 **같은 tickChain 직렬화**로 조율(리스크 먼저 → LLM 틱은
  >   무포지션으로 봄, 중복 EXIT 없음). 무발동/무포지션/무신선은 **no-op**(60초 HOLD 틱 스팸 방지, 멱등).
  > - 최근 틱 `decision.targetPrice`/`invalidationPrice`(영속)에서 동적 손절선/익절가를 읽는다. 슬리피지 상한 5분 → ~60초.
  > 
  > ### B. 하드스톱 cli-agent 배선
  > - `resolveForcedExit` 에 포지션(`unrealizedPnlPct ≤ −N%`)·세션(`세션 수익률 ≤ −M%` flatten) 하드스톱 절 추가.
  > - `runTick` 이 세션 설정 하드스톱 + 신선 마크 세션 수익률을 forced-exit 에 주입 —
  >   **LLM 5분 틱과 A 60초 스윕이 같은 백스톱 공유(단일 지점)**. mock 경로 무영향.
  > 
  > ### C. 하드스톱 % 세션별 설정 (UI)
  > - `PaperTradingSession`/CreateRequest 에 `positionHardStopPct?`/`sessionHardStopPct?` 추가(payload jsonb, 무마이그레이션).
  > - 세션 생성 폼에 **'손절 상한' 셀렉트**(−3 보수 / −5 표준 / −8 공격 / **끄기**). '끄기'는 경고(물타기 무제한 리스크).
  > - 기본값 = riskMode 연동(보수 −3 / 균형 −5 / 공격 −8) + 명시 override. **'끄기'여도 동적 손절선은 유지**(하드스톱만 off).
  > 
  > ### 관측성 (AC-7)
  > - 손절/포지션 하드스톱 청산 시 `guardAdjustments` 에 **"손절선 5,420원 대비 실체결 5,077원 (−6.3%)"** 갭 기록 → 슬리피지 추적.
  > 
  > ## 검증
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-4 "손절 후 진입가 회복률" 지표 캘리브레이션 대시보드/라벨에 상시화(A 효과=더 일찍 끊어 회복 못 하는 손실 회피를 데이터로 추적).
  - 장중 실검증(평일 09:00~15:30) — 리스크 스윕 EXIT·하드스톱·슬리피지 노트 라이브 확인.
  - 세션 하드스톱 UI 노출(현재 −7 기본, override 는 API 만) 여부 판단.

### 2026-07-10 — fix(intraday): 타 운영자 단타 세션 조회 시 DB 최신본 재조회 (새로고침 갱신) (#339)

- **slug**: `intraday-foreign-session-refresh` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/339
- **요약**: fix(intraday): 타 운영자 단타 세션 조회 시 DB 최신본 재조회 (새로고침 갱신)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 / 증상
  > 
  > 찬민(타 운영자)이 돌린 단타 세션이 하영 로컬 `/intraday` 화면에서 **"최근 판단"이 오전 한 시점(예: 10:00)에 멈춰** 보이고, **브라우저 새로고침으로도 갱신되지 않던** 문제.
  > 
  > 실제 데이터는 정상이었음 — Supabase `paper_trading_ticks` 직접 조회 시 찬민 세션 14종목 전부 09:15~**15:20(마감)** 40~41틱 축적 확인. 데이터 누락이 아니라 **인메모리 스냅샷 고착** 문제였음.
  > 
  > ## 원인
  > 
  > - 단타 데이터는 인메모리(`globalThis` 스토어)가 SSOT, Supabase 는 write-through 백업.
  > - `ensureHydrated()` 는 **부팅 후 1회만** DB → 메모리 복원(이미 있는 id 는 안 건드림).
  > - **소유자 게이트**(`tickScheduler` `!owner || owner === operator`) 때문에 이 서버는 **남의 세션을 틱하지 않음** → 남의 세션 인메모리 복사본은 부팅 스냅샷에 **영구 고정**.
  > - 목록/상세 API 는 인메모리만 읽고, 같은 프로세스 = 같은 메모리라 **브라우저 새로고침으로도 안 풀림**(재조회 트리거가 프로세스 재시작뿐).
  > 
  > ## 변경
  > 
  > `lib/server/paperTrading/sessionStore.ts` (+58):
  > 
  > - `refreshForeignSessions(operator)` 추가 — `owner && owner !== operator` 세션만 `loadPersistedPaperTrading()` 로 DB 최신본을 되읽어 인메모리 덮어씀.
  > - **TTL 20초 게이트 + single-flight** — 잦은 폴링/새로고침이 매번 전량 리로드하지 않도록. 단타 판단 5분 주기라 신선도 충분.
  > - `listPaperTradingSessions` / `getPaperTradingSessionDetail` 진입부에 훅. 상세는 대상이 남의 세션(또는 부팅 후 새로 등장한 미지 세션)일 때만 트리거.
  > - **내/레거시(미소유) 세션은 미변경** — 이 서버가 직접 틱해 메모리가 항상 최신. 소유자 게이트와 대칭.
  > - 실패 시 `foreignRefreshedAt` 미갱신 → 다음 접근 재시도.
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` ✅ / `eslint` ✅
  > - **실 DB 통합 검증**: 실코드 `loadPersistedPaperTrading` + 동일 필터로 찬민 14세션 `lastTickWindowStart 10:00(stale) → 15:20(최신)`, 40~41틱 전량, status=paused 로 해소. 내/레거시 36세션은 재조회 제외 확인.
  > 
  > ## 리스크 / 범위
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 남의 세션 재조회를 **세션 단위 경량 로드**(해당 session_id 만)로 최적화 검토 — 현재는 top-50 전량 리로드 재사용.
  - `latestDecision`/`lastTickWindowStart` 만 필요한 목록용 **가벼운 요약 쿼리** 분리 여지(전체 틱 페이지네이션 회피).
  - 소유자 미지정(레거시) 세션을 두 서버가 동시에 틱하는 기존 다중 서버 해저드는 이 PR 범위 밖 — 별도 티켓.

### 2026-07-10 — fix(analyze): 저장 결과 카드 열 때 AI 패널 헤더 종목명 즉시 표시 (티커 깜빡임 제거) (#340)

- **slug**: `fix/ai-panel-name-flicker-saved-card` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/340
- **요약**: fix(analyze): 저장 결과 카드 열 때 AI 패널 헤더 종목명 즉시 표시 (티커 깜빡임 제거)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 증상
  > 
  > `/analyze` 에서 **저장된 분석 결과 카드를 클릭**해 AI 패널을 열면, 헤더에 **종목번호(예: 005930)가 잠깐 떴다가 종목명(삼성전자)으로** 바뀌는 깜빡임. 이름은 클릭 시점에 카드가 이미 알고 있는데도(카드 자체가 이름으로 렌더됨) 헤더는 시세 조회를 기다림.
  > 
  > ## 원인
  > 
  > - 카드 클릭 → `openFor(ticker, nameOf(ticker))` — **이름은 정상적으로 전달됨**.
  > - 그러나 `openFor` 는 그 이름을 `namesRef`(비반응형 mutable ref)에만 저장하고, `namesRef` 는 분석 **시작(startSlot)** 시 슬롯 시드용으로만 읽힘.
  > - 슬롯/탭이 없는 "보기만" 하는 경로에선 헤더의 `knownName = tabs.find(...)?.name ?? null` 이 **항상 null** → `displayName = null ?? stockData?.name ?? ticker` → `useQueryStockPrice` 응답 전까지 **티커 폴백 = 깜빡임**.
  > - **PR #320("종목명 재매칭 제거")은 `tabs`(슬롯) 있는 경우만 고쳐**, 이 경로(저장 카드 보기)에는 no-op 이었음. 커밋 메시지는 "티커 깜빡임 해소"라 했지만 not-yet-analyzed 케이스를 배선하지 않음.
  > 
  > ## 변경
  > 
  > 클릭 시점 이름을 `namesRef`(ref) 대신 **반응형 state `viewName`** 으로 표면화:
  > - `AIAnalysisState.viewName` 추가 + `setView` 액션이 이름 운반 → 리듀서가 `slots[ticker]?.name ?? action.name` 로 세팅(슬롯 있으면 탭 이름 우선).
  > - 컨텍스트에 `viewName` 노출(`{...ctx}` 스프레드로 패널 자동 전달).
  > - 패널 헤더: `knownName = 탭이름 ?? (현재 보는 종목이면) viewName ?? null`. `viewTicker` 가드로 다른 탭에 오염 방지.
  > 
  > **핵심**: `viewName` 이 `viewTicker` 와 **같은 dispatch 에서 동기 설정**돼, 열리는 순간 이미 이름이 있음 → 티커가 뜰 타이밍 창 자체가 사라짐(async 경합 없음).
  > 
  > 2파일 +26/−5. 거동 무변경(표시 전용), 이름 미전달 진입점은 기존대로 시세→티커 폴백.
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` ✅ / `eslint` ✅ (aiAnalysisProvider·AIAnalysisPanel·GlobalAIAnalysis)
  > - `setView` dispatcher 단일(openFor)만 존재 확인 — name 필수화 무회귀.
  > - 런타임 트레이스: 카드 클릭 → openFor(ticker, "삼성전자") → setView name="삼성전자" → viewName="삼성전자"(슬롯 없음) → 컨텍스트 → 패널 knownName="삼성전자" → 헤더 즉시 표시(시세 대기 없음).
  > 
  > ## 다음 작업
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 이름 없는 저장 항목(dbName·KIS 둘 다 미해석)은 여전히 티커 폴백 — 드문 에지, 별도 개선 여지.
  - `namesRef` 와 `viewName` 의 역할 분리(시작 시드 vs 표시)는 유지 — 향후 이름 캐시 통합 리팩터 시 재검토.

### 2026-07-10 — chore(data): 종목 검색 시드 최신화 — 신규 상장 3종목 추가·폐지 14종목 정리 (v0.4.0) (#342)

- **slug**: `chore/symbols-seed-refresh-0710` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/342
- **요약**: chore(data): 종목 검색 시드 최신화 — 신규 상장 3종목 추가·폐지 14종목 정리 (v0.4.0)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 종목 검색(종목명 자동완성)은 라이브 API가 아니라 **저장소 번들 정적 시드** `lib/api/kis/symbols.json` 에 대한 클라이언트 매칭이다(`useQueryStockSearch` → `lib/api/kis/search.ts`). 이 시드는 수동 스크립트로만 갱신되고(npm/cron/CI 없음), **마지막 재생성이 2026-06-03(#110, v0.3.1)** 이라 이후 상장 종목이 검색·`getSymbolName`/`getCorpCode` 전부에서 누락됐다.
  > 
  > ## 변경
  > 
  > `python3 scripts/update-symbols.py` 재실행 — KRX KIND 상장법인목록 + OpenDART CORPCODE.xml 재수집. **2,611 → 2,600 종목**(KOSPI 830 + KOSDAQ 1,770), `$meta` v0.4.0 / createdAt 2026-07-10.
  > 
  > **신규 상장 3종목(직전 시드 이후, 이제 검색 가능):**
  > | 종목 | 티커 | 상장 | 시장 |
  > |---|---|---|---|
  > | 스트라드비젼 | 475040 | 2026-06-30 | KOSDAQ |
  > | 져스텍 | 153890 | 2026-06-29 | KOSDAQ |
  > | 레몬헬스케어 | 365660 | 2026-07-06 | KOSDAQ |
  > 
  > **상장폐지/스팩합병 14종목 제거**(검색 시 stale 결과 나오던 것): KB제27호스팩·NPX·노블엠앤비·바이온·비유테크놀러지·아이엠·아크솔루션스·에코마케팅·엔에이치스팩29호·프로브잇·한국제13호스팩·JK리버스톤리츠·에이리츠·일정실업.
  > 
  > **스크립트 보정**: `version` 하드코딩값 0.3.0 → 0.4.0(커밋본 0.3.1보다 역행하던 것 교정, 단조 증가) + note 에 KIND 6자리 숫자 티커 한계 명시.
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` 0(JSON import 형태 정합).
  > - **실 검색 함수 exercise**(tsx): `searchSymbols("스트라드비젼"|"져스텍"|"레몬헬스케어")` 각 1건 정확 반환, `getSymbolName(475040|153890|365660)` 정확. 제거 종목 `searchSymbols("에코마케팅"|"일정실업"|"KB제27호스팩")` 전부 0건.
  > - 신규 3종목 상장일은 뉴스핌·이데일리 등으로 교차확인(전부 6/29~7/6 코스닥 신규상장).
  > 
  > ## 알려진 한계 / 다음 작업
  > 
  > - **KIND 상장법인목록은 6자리 *숫자* 티커만 수록** → 영숫자 코드(신 코드체계) 또는 당일 상장분은 며칠 지연 반영. 예: **매드업(7/1 코스닥)·한국제16호스팩(6/30)** 은 이번 재수집에도 아직 미포함. 며칠 뒤 재실행 시 편입 예상.
  > - **근본 과제**: 이 갱신이 100% 수동(npm/cron/CI 없음). 신규 상장 반영이 사람 손에 의존 → 주기적 자동 갱신(예: 주간 GitHub Actions로 스크립트 실행 후 PR) 별도 티켓 검토 여지.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 매드업 등 KIND 지연 반영 종목 편입을 위해 며칠 뒤 스크립트 1회 재실행.
  - symbols 시드 주기적 자동 갱신(GitHub Actions) 도입 검토 — 수동 의존 제거.

### 2026-07-10 — ci(data): 종목 검색 시드 주간 자동 최신화 워크플로 (PR 자동생성) (#343)

- **slug**: `chore/symbols-weekly-automation` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/343
- **요약**: ci(data): 종목 검색 시드 주간 자동 최신화 워크플로 (PR 자동생성)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 종목명 검색 시드 `lib/api/kis/symbols.json` 은 정적 번들이라 `scripts/update-symbols.py` 수동 재실행 없이는 신규 상장이 검색되지 않는다(#342 에서 5주 지연분 3종목 수동 반영). 이 수동 의존을 주간 자동화로 제거한다. (사용자 요청, [[reference_stock-symbol-search-index]] 후속.)
  > 
  > ## 변경 (3파일)
  > 
  > **`.github/workflows/symbols-refresh.yml`** (신규)
  > - `schedule` 주 1회(일 18:00 UTC = 월 03:00 KST, DART 할당량 배려 야간) + `workflow_dispatch`(수동).
  > - Vercel Hobby cron 미발화라 GHA 사용(기존 `flow-snapshot.yml` 과 동일 패턴).
  > - `setup-python@v5` 3.12 고정(스크립트는 stdlib 전용, pip 불필요).
  > - 흐름: 재생성 → `git diff` 변경 감지(무변경 시 PR 생략) → 무결성 게이트 → **PR 자동 생성**(impl-ready).
  > 
  > **`scripts/symbols_ci.py`** (신규)
  > - **무결성 게이트**: count 정상범위(2400~2800)·`$meta` 정합·6자리 티커·빈 이름 0·중복 0·HEAD 대비 급감(<97%) 방지. 실패 시 `::error::` + exit 1 → **워크플로 실패, PR 미생성**(garbage/부분 KRX fetch 가 시드를 조용히 덮어쓰는 것 차단).
  > - HEAD 대비 **델타(신규/폐지/corp_code 교정)** 계산 → PR 본문 마크다운 렌더(검토자가 증감 종목을 바로 확인).
  > 
  > **`scripts/update-symbols.py`** (손질)
  > - symbols 배열이 실제로 바뀔 때만 write, 무변경 시 no-op 종료 — `createdAt` 만 바뀌는 헛 diff 로 매주 no-op PR 이 열리는 것 방지.
  > 
  > ## 검증 (로컬)
  > 
  > - `py_compile` 통과, `from __future__ import annotations` 로 py3.9+ 호환.
  > - 무결성 게이트 실측: 정상 시드 통과(0 err), **절반 유실→급감+범위 초과 감지**, **중복 티커→count 불일치+중복 감지**.
  > - 델타 렌더 실측: old 에서 스트라드비젼·져스텍 빠지고 가짜폐지주 추가한 케이스 → "신규 2 / 폐지 1" 정확 렌더.
  > - 무변경 케이스 본문("종목 증감 없음") 정상.
  > 
  > ## ★사전 준비 (사용자 1회, 머지 후)
  > 
  > 1. 리포 **Secret 에 `OPENDART_API_KEY` 추가** — 스크립트 docstring 경고대로 **앱과 별개 전용 키 권장**(CORPCODE.xml 다운로드가 일일 할당량 20k 를 앱 공시 API 와 공유하면 rate-limit). Settings > Secrets and variables > Actions.
  > 2. Settings > Actions > General > **"Allow GitHub Actions to create and approve pull requests" 활성화** (봇 PR 생성 권한).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 첫 스케줄/수동 실행으로 실제 PR 생성 E2E 확인(secret 설정 후).
  - KIND 6자리 숫자 티커 한계(당일/영숫자 IPO 지연)는 주간 캐이던스로 자연 흡수 — 매드업 등은 다음 주 편입 예상.

### 2026-07-13 — feat: 미국 주식 검색·조회 지원 (P0 검색 + P1 표시) (#346)

- **slug**: `us-stock-display` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/346
- **요약**: feat: 미국 주식 검색·조회 지원 (P0 검색 + P1 표시)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 미국 주식 검색·조회 지원 (P0 검색 + P1 표시)
  > 
  > PRD `docs/prd/us-stock-support.md`. 스코프 = **US 종목 검색 + 시세·차트·호가 조회**. P2(펀더멘털/AI 동급)는 백엔드 의존이라 비범위. 조회·분석 전용 원칙 준수(주문 없음). **로컬 스파이크로 US Toss 데이터 검증 완료**(AAPL/NVDA/TSLA), 전 과정 격리 워크트리 작업(공유 트리 무영향).
  > 
  > ### P0 — 검색
  > - **US 심볼 인덱스** `lib/api/marketdata/us-symbols.json`(NASDAQ Trader 소스, 10,618종목, 보통주+ETF·파생 제외) + 생성 스크립트 `scripts/update-us-symbols.py`.
  > - **한글명 보강** `scripts/enrich-us-korean-names.ts`(Toss batch, koName 10,367/10,618=97.6%).
  > - **검색 통합+랭킹** `search.ts`: KR+US 통합, 정확티커→이름접두→부분 랭킹(ETF 후순위), **한글명 매칭**("애플"→AAPL), **별칭**(구글→알파벳), 결과 한글명 표시. `StockSearchMarket` 타입 확장. getCorpCode/getMarketByTicker는 KR 전용 유지(US=null→스코어카드 무회귀).
  > - 단위테스트 17(US 8 + KR 9).
  > 
  > ### P1 — 표시
  > - **KR 전용 섹션 숨김**(회사개요·공시·수급 — DART·KIS 소스) via `isUsTicker` 게이트.
  > - **분봉 탭 숨김**(US 분봉 미지원) via ChartShell `allowMinute`.
  > - **통화 표시**: 헤더 USD·y축 평문숫자·툴팁 $ (원화 만/억 오포맷 제거).
  > - **원화 환산 병기**: Toss `/exchange-rate`(USD/KRW) → BFF 라우트+훅 → 헤더 "$314.97 · 약 474,628원"(데스크탑 전체·모바일 만단위 축약, 등락률 줄바꿈 방지).
  > - **차트 y축 동적 폭**: 하드코딩 56 → 4차트 공통 최대 라벨폭 실측(정렬 유지), US는 값이 작아 축 축소(우측 여백 감소).
  > - 헤더·일봉·호가·체결·시그널은 기존 Toss 경로로 US 작동(로컬 MARKET_DATA_SOURCE=toss).
  > 
  > ### 검증
  > - tsc·eslint·vitest(search 17 + chartConfig 6) 통과.
  > - 브라우저 육안(사용자): 검색(한글+영문·별칭)·US 상세(섹션 숨김·통화·환율·분봉없음)·KR 무회귀 확인 완료.
  > 
  > ### 알려진 한계 / 다음 작업
  > - **prod Toss 미설정**: US 시세/차트는 현재 **로컬(MARKET_DATA_SOURCE=toss)에서만** 동작. prod 반영은 티커포맷 라우팅(US=Toss·KR=KIS 유지) 별도 결정(Q3 보류).
  > - 시총 헤더(net-new)·US 분봉/장중(P1.5)·백엔드 US AI(P2) 미범위.
  > - 차트 알약 예약 여백(현재가/AI 알약이 축 밖 확장)은 별도 레버 — 필요 시 후속.
  > - KIND/NASDAQ 소스 주간 자동화(us-symbols) 편입 여지.
  > 
  > ## 다음 작업
  > - prod US=Toss 라우팅 결정 + 시총·분봉(P1.5) + 백엔드 US 분석(P2)은 별도 트랙.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - prod US=Toss 라우팅 결정 + 시총·분봉(P1.5) + 백엔드 US 분석(P2)은 별도 트랙.

### 2026-07-13 — feat(intraday): 단타 오토파일럿 PR-1 — 자동 포트폴리오 스크리너·로테이션 코어 (#348)

- **slug**: `intraday-autopilot-core` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/348
- **요약**: feat(intraday): 단타 오토파일럿 PR-1 — 자동 포트폴리오 스크리너·로테이션 코어
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > 출근 전 버튼 하나로 AI 단타를 자동 운영하는 오토파일럿의 **서버 코어**입니다. 오토파일럿 "런"이 기존 단일종목 cli-agent 세션을 자식으로 생성/회수하며, 장중에 단타 적합 종목을 스스로 고르고(스크리너) 죽은 종목을 교체(로테이션)합니다. 기존 틱·judge·체결·자가채점·daily.mts 캘리브레이션 경로는 **무변경**(자식 = 일반 세션이라 관측성 공짜).
  > 
  > ## 구조
  > 
  > - **스크리너(결정론 2단)**: KIS 랭킹 4콜(거래대금·등락률·외인/기관 수급) union → 하드필터(정리매매/투자위험/투자경고·가격 1천~30만·거래대금 100억↓·등락률 +1~25%) → 1차 점수(모멘텀 0.45·유동성 0.35·수급 0.20, percentile 정규화, 단기과열 감점) → 상위 8 shortlist 당일 5분봉 → 2차 점수(ATR% 삼각 0.30·거래량z 0.25·VWAP 위치 0.25·구조 0.20). 종목 선정에 LLM 불개입(PR-4 conviction 역상관 교훈) — `rerank` 훅만 예약.
  > - **로테이션**: 10분 창 스윕. flat 슬롯만 교체(★포지션 보유 슬롯 불가침 — 청산은 judge/하드스톱 전담), 교체 조건 = 랭킹 12위 밖 또는 무주문 6틱+conviction≤55. 쿨다운 30분, fill 창 09:05~14:00, 스윕당 2 fill 캡. 랭킹 미가용 시 무근거 교체 방지.
  > - **스케줄러**: 기존 60초 사이클에 `closeOutAutopilotRuns`(①ᴮ)·`sweepAutopilotRuns`(②ᴮ) 2스테이지 삽입. 자식 세션 틱은 기존 스테이지가 자동 처리.
  > - **다중 운영자 격리**: 런 owner=operator 엄격 일치만 스윕/마감. 오늘 running 티커(소유자 무관) 사전 제외 + 생성 후 owner/autopilotRunId 검증으로 친구 서버·수동 세션과 경합/흡수 없음.
  > - **영속**: `paper_trading_autopilot_runs`(payload jsonb) write-through + 부팅 hydrate(내 owner 만). 재시작 후 슬롯·쿨다운·스윕 창 복원.
  > - **API**: `GET/POST /api/paper-trading/autopilot`(시작은 09:00 이전·KIS 미설정에도 허용, kisReady 힌트), `PATCH .../[runId]`(중지 — 자식 세션은 건드리지 않음).
  > 
  > ## 검증
  > 
  > - `npm test` 1281 passed(신규 41: rotation/screener/runStore — 포지션 불가침·창 게이트·쿨다운·멱등가드 충돌·owner 게이트·창 dedup)
  > - `tsc --noEmit` / `eslint` / `next build` 통과
  > - 라이브 검증은 평일 장중 로컬 dev 로 진행 예정(가이드: 본문 하단)
  > 
  > ## ⚠️ 수동 스텝
  > 
  > - Supabase SQL Editor 에서 `docs/sql/paper-trading-autopilot.sql` 1회 실행(테이블 생성). 미실행이어도 인메모리로 동작(재시작 시 런 소실만).
  > 
  > ## 라이브 검증 가이드
  > 
  > 1. 평일 08:50 dev 기동 → `curl -X POST localhost:3000/api/paper-trading/autopilot -H 'Content-Type: application/json' -d '{}'`
  > 2. 09:05+ `[autopilot]` 로그로 유니버스/fill 확인, 워치 표에 자식 세션 등장
  > 3. 교체 강제 유발: `AUTOPILOT_REPLACE_RANK_THRESHOLD=3`
  > 4. 15:41 후 런·자식 completed, 다음날 daily.mts 집계 포함 확인
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-2 `feature/intraday-autopilot-ui`: /intraday 오토파일럿 카드(시작/중지·슬롯 칩·손익·로테이션 히스토리) + 워치 표 "오토" 배지 + 훅
  - 평일 라이브 검증(스크리너 품질 관찰 → env 임계 튜닝)
  - 후속: LLM 스카우트 재랭킹 훅 실험(결정론 대비 A/B)

### 2026-07-13 — fix(scorecard): 지수 일봉 종가 필드명 오기 수정 — excess 채점 무한 pending 해소 (#347)

- **slug**: `scorecard-index-field-fix` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/347
- **요약**: fix(scorecard): 지수 일봉 종가 필드명 오기 수정 — excess 채점 무한 pending 해소
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > AI 종합분석 결과의 자가채점(`signal_scorecard`)이 **2026-06-26 이후 전면 정체**돼 있었습니다. 사후검증 감사 중 발견:
  > 
  > - 원장 69행 중 채점 완료는 6/23의 d1 6건뿐, 이후 w1/w2/m1 전량 pending
  > - KV 마커 `scorecard:cron:meta`는 매 영업일 `ok:true, errors:0, scored:0, pendingKept:234` — "성공적으로 아무것도 안 하는" 조용한 실패
  > - cron 트리거(GHA flow-snapshot)와 판정 로직 자체는 건강
  > 
  > ## 근본 원인
  > 
  > `inquire-daily-indexchartprice`(TR `FHKUP03500100`) 응답의 지수 종가를 **존재하지 않는 `bstp_nmix_clpr` 필드로 매핑**하고 있었습니다. 실제 KIS 응답 필드는 `bstp_nmix_prpr`이며, 저장소 자체 문서(`docs/references/kis-api/domestic-stock-quotations.md` L248)에는 이미 올바르게 적혀 있었습니다.
  > 
  > - `toNumber(undefined)` → 0 → `close > 0` 필터에서 전 봉 탈락 → **지수 일봉이 항상 빈 배열**
  > - v2 채점(excess)은 벤치마크 지수가 없으면 fail-soft로 pending 유지 → `errors=0`인 채 무한 보류
  > - v1(절대수익)이 마지막으로 돌던 6/23까지만 채점이 존재하고, v2(#149, 6/26 머지) 배포 후 채점 성공 0건
  > 
  > 로컬 dry-run으로 재현·수정 확인: 지수 일봉 `0봉 → 91봉`, `scored: 0 → 9`(hit/miss/flat + excess 정상 산출).
  > 
  > ## 변경
  > 
  > - **`index-chart.ts` / `types.ts`**: 종가 필드 `bstp_nmix_clpr` → `bstp_nmix_prpr`
  > - **`index-chart.ts` 스키마 가드**: `output2`에 봉이 있는데 매핑 결과가 0건이면 throw. 향후 같은 종류의 필드명 회귀가 **조용한 pending 대신 `errors` 카운터·KV 마커로 드러나도록** 함
  > - **`indexChartChunked.ts`**: `CHUNK_DAYS` 130 → 60. 이 TR은 실측 1콜 최대 50봉만 반환하고 범위가 넓어도 최근 50봉만 주고 과거를 조용히 버리는데, 130일(≈88영업봉) 청크는 과거 봉을 소실시켜 베타 추정 윈도우(60영업일)에 구멍을 냈음
  > - **`index-chart.test.ts`**: 필드명·스키마 가드·빈 응답·rt_cd 회귀 테스트 4종 신규 (기존 스코어카드 테스트 125건 + 신규 4건 전부 통과)
  > 
  > ## 배포 영향
  > 
  > 배포 후 다음 채점 cron이 밀린 pending을 **설계상 자동 소급 채점**합니다(별도 백필 불필요). prod KIS prod 게이트에서만 지수 조회가 일어나므로 로컬/preview 무영향.
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 첫 cron(평일 16:10 KST 전후) 실행 뒤 `signal_scorecard`의 w1/w2/m1 status가 채워지는지, KV 마커 `scored > 0`인지 라이브 확인
  - 채점 정체를 조기 감지할 관측 채널 검토 — `scorecard:cron:meta`를 `/api/flow/cron-status`류 라우트에 함께 노출
  - (별건, 감사 후속) 판정 생성 개선: 약세 콜 target/stop 세맨틱 모순 정리, verdict/confidence 분포 붕괴(전원 MEDIUM·약세 편중), 베타/알파 미구분 — 분석 프롬프트 차원

### 2026-07-13 — feat(intraday): 단타 오토파일럿 PR-2 — 자동 시작 카드·슬롯 현황 UI (#349)

- **slug**: `intraday-autopilot-ui` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/349
- **요약**: feat(intraday): 단타 오토파일럿 PR-2 — 자동 시작 카드·슬롯 현황 UI
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 
  > PR-1(#348) 코어 위의 UI 레이어입니다. /intraday 상단에 오토파일럿 카드를 얹어 **출근 전 "자동 시작" 한 번**으로 자동 포트폴리오 모의 단타를 켜고, 슬롯 현황·런 누적 손익·선정/교체 기록을 보여줍니다.
  > 
  > **base = `feature/intraday-autopilot-core`** (PR-1 머지 후 base 가 main 으로 자동 전환되도록 시리즈 구성 — 머지 게이트 절차 준수)
  > 
  > ## 내용
  > 
  > - **IntradayAutopilotCard**: 미실행 시 총자본(기본 1천만)·슬롯(기본 3종목) 입력 + 자동 시작. 실행 중엔 상태 라인(09:05 전 "장 시작 대기"/가동 중), 슬롯 칩(종목명·수익률·종료 표시), 런 손익(교체 회수된 완료 자식 포함 합산), 스크리너 요약(후보→통과), 선정·교체 기록 접이식 목록, 중지 버튼(자식 세션은 유지 안내). KIS 미설정 시 경고 배지. 로컬 dev 전용 노출(Vercel 스케줄러 no-op).
  > - **훅**: `useIntradayAutopilot`(런↔자식 세션 조인, `computeRunPnl`), `useQueryAutopilotRun`(active 시 30초 폴링), start/stop 뮤테이션(전역 토스트 opt-out·인라인 에러). queryKeys·queryConfig 단일 위치 등록.
  > - **워치 표**: `autopilotRunId` 자식 세션에 "오토" 배지 — 수동 세션과 구분.
  > - 카피는 `INTRADAY_AUTOPILOT_COPY`(lib/copy) 한 곳.
  > 
  > ## 검증
  > 
  > - `npm test` 1283 passed(신규 computeRunPnl 2본 — 런 귀속 자식만 합산·완료 자식 포함·남의 세션 제외)
  > - `tsc --noEmit` / `eslint` / `next build` 통과
  > - 브라우저 육안 검증은 평일 라이브에서(PR-1 가이드와 함께)
  > 
  > ## 다음 작업
  > 
  > - 평일 장중 라이브 검증: 08:50 시작→09:05 첫 fill→슬롯 칩·오토 배지·교체 기록 육안 확인
  > - Supabase `docs/sql/paper-trading-autopilot.sql` 수동 1회 실행(PR-1 참조)
  > - 후속: 스크리너 임계 env 튜닝·LLM 스카우트 재랭킹 A/B
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 평일 장중 라이브 검증: 08:50 시작→09:05 첫 fill→슬롯 칩·오토 배지·교체 기록 육안 확인
  - Supabase `docs/sql/paper-trading-autopilot.sql` 수동 1회 실행(PR-1 참조)
  - 후속: 스크리너 임계 env 튜닝·LLM 스카우트 재랭킹 A/B

### 2026-07-13 — feat(ai-analysis): PM 판정 캘리브레이션·추론 품질 프롬프트 강화 (#352)

- **slug**: `pm-prompt-calibration` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/352
- **요약**: feat(ai-analysis): PM 판정 캘리브레이션·추론 품질 프롬프트 강화
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > AI 종합분석 사후검증 감사(#347·#350 후속)에서 나온 **판정 품질 결함**을 프롬프트로 교정합니다. 39종목 감사에서:
  > 
  > - **confidence 전원 MEDIUM** (39/39) — 확신도 캘리브레이션 기능이 사실상 무의미
  > - **자기 나열 반대신호 기각** — RSI 과매도·외국인 순매수·수주 촉매를 key_strengths/key_risks에 적어놓고 verdict는 반대로 (예: 주성엔지니어링 REDUCE 후 +46%, S-Oil UNDERWEIGHT 후 +54%)
  > - **베타/알파 미구분** — 절대 방향 적중 61% vs **초과수익(excess) 44%**. 하락장에서 시장 베타에 편승했을 뿐 종목 선별력(알파)은 동전던지기 이하
  > - **박스권 헤지 남발** — 단기전망 다수가 "박스권 등락"으로 수렴, 검증 불가
  > 
  > ## 변경 (프롬프트 4개, `lib/prompts/stock/aiAnalysis.ts` PM 시스템 프롬프트)
  > 
  > 1. **confidence MEDIUM 남용 금지** — 방향 합의·데이터 명확 시 HIGH, 상충·부족 시 LOW로 명확히 가르도록. MEDIUM은 진짜 이견이 있을 때로 한정
  > 2. **반대 신호 명시 처리** — verdict와 반대 방향 신호가 있으면 reasoning에서 명시하고 왜 방향을 못 뒤집는지 반박하도록 강제(나열만 하고 침묵 금지)
  > 3. **시장 베타 vs 종목 알파 구분** — '시장이 빠지니 약세'식 베타 편승 대신 동종업종·지수 대비 상대 강약을 명시하도록 요구(프롬프트에 이미 주입되는 시황 컨텍스트 활용). excess 적중률 개선 겨냥
  > 4. **전망 구체화** — short_term_outlook의 '박스권 등락' 양비론 억제, 검증가능한 방향·레벨·트리거 제시
  > 
  > ## 의도적으로 하지 않은 것
  > 
  > **verdict 방향 분포(약세 34/39·BUY 0)는 건드리지 않았습니다.** 감사 데이터가 KOSPI 3주 -20% 하락장이라 약세 다수가 오히려 정답일 수 있고, 진짜 결함은 방향이 아니라 알파 부재(변경 3번)입니다. 방향 분포를 억지로 맞추는 건 감사에서 경계한 "컷 튜닝=노이즈 추가" 함정이라 회피했습니다. (사용자 결정)
  > 
  > ## 검증 — 세션 내 불가, 스코어카드로 시간 두고 측정
  > 
  > 프롬프트 캘리브레이션 변경이라 판정 품질 효과는 **이번 세션에서 검증 불가**합니다. 효과는 이제 복구된 `signal_scorecard`(#347)가 신규 분석을 채점하며 누적돼야 측정됩니다.
  > 
  > 세션 내 확인한 것:
  > - JSON 스키마 **구조 무변경**(파싱 무영향) — 추가 텍스트 가이드만
  > - 타입체크·ESLint·관련 테스트 통과
  > - 조립된 PM 프롬프트에 4개 가이드가 올바른 위치(verdict 기준 ↔ stop 기준 사이)에 삽입됨 확인
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 신규 분석이 쌓이면 `/dashboard/scorecard`에서 confidence 분포(HIGH/MEDIUM/LOW 실제 분화 여부)·excess 적중률 추이를 추적
  - 여력 시 기존 ab-harness로 구/신 프롬프트 A/B(동일 골든셋) — confidence 분화·excess 개선 정량 비교
  - (감사 phase-2) target/무효화 터치 기반 채점 도입 — 이제 약세 콜 방향 밴드가 반대라 판별력 확보(#350)

### 2026-07-13 — perf(bundle): 검색 BFF 이전 + 2MB 심볼 JSON 클라 제거 + recharts 지연 로드 (#355)

- **slug**: `mobile-perf-bundle` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/355
- **요약**: perf(bundle): 검색 BFF 이전 + 2MB 심볼 JSON 클라 제거 + recharts 지연 로드
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 모바일에서 메뉴 이동 딜레이 + 브라우저 탭 메모리 재시작 증상의 최대 원인 진단 결과, `lib/api/kis/search.ts` 가 국내 `symbols.json`(329KB) + 미국 `us-symbols.json`(1.72MB, 10,618종목)을 정적 import 하고, `/watchlist` 클라 컨테이너(`getSymbolName`)와 검색 훅(lazy import)이 이를 클라이언트로 끌어와 **2MB JSON 다운로드+파싱+힙 상주**가 발생하고 있었다. (mobile-perf 이니셔티브 PR 1/4)
  > 
  > ## 변경
  > 
  > ### 1. 종목 검색 BFF 이전 — 2MB JSON 클라 완전 제거
  > - `app/api/stock/search/route.ts` 신설: GET `?q=` → 서버 `searchSymbols` (정책 불변 — 6자리 티커 정확매칭·한글 별칭·관련도 랭킹·최대 20건). `X-Symbols-Source` 버전 헤더 + `Cache-Control`(시드는 배포 단위 정적).
  > - `lib/api/stock/search.ts`: 클라 fetcher (`chart.ts` 패턴).
  > - `hooks/stock/useQueryStockSearch.ts`: queryFn 을 동적 import → BFF fetcher 로 교체. queryKey·TTL 불변이라 소비처 3곳(홈·워치리스트·피커) 무수정.
  > 
  > ### 2. WatchlistContainer 시드 폴백 제거
  > - BFF `/api/watchlist` 가 이미 서버에서 시드 name 을 보강해 응답 — 클라 `getSymbolName` 폴백은 '시세 실패+구버전 엔트리+상세 미방문' 삼중 교집합에서만 발동하는 사실상 데드 티어. 제거로 `lib/api/kis/search` 클라 소비처 0 = 번들 완전 이탈.
  > 
  > ### 3. recharts 정적 import 3곳 지연 로드 (`peekDynamic.ts` 정합)
  > - `IntradayMiniChart` → 행 펼침 시 로드 (`/intraday` 진입 번들에서 recharts 이탈)
  > - 자산곡선을 `PaperTradingEquityChart.tsx` 로 분리 후 dynamic (`/intraday/[sessionId]`)
  > - `SectorConstituentsModal` → 행 클릭 시 로드 (홈 초기 번들에서 이탈)
  > 
  > ### 4. next.config
  > - `experimental.optimizePackageImports: ["recharts"]" (lucide-react 는 Next 기본 목록 포함)
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` 통과, vitest **1305 passed** (lint 에러 11건은 기존 main `scripts/intraday/daily.mts` 것)
  > - 프로덕션 빌드 후 클라 청크 grep: 심볼 JSON 흔적(`count_kosdaq` 등) **0건** (이전 빌드는 221KB 청크에 KR 시드 포함)
  > - `next start` 스모크: `/api/stock/search` 4케이스(한글 정확·미국 한글명 '애플'→AAPL·6자리 티커·q 누락 400) 정상
  > - 브라우저 실검증: /stock 검색 드롭다운(BFF 경유), /watchlist 종목명 정상(디그레이드 없음), /intraday 행 펼침 미니차트, 세션 상세 자산곡선, 홈 업종 모달 — 콘솔 에러 0
  > 
  > ## 리스크
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] PR2 `feature/nav-loading-ux` — async 라우트 5곳 loading.tsx + useLinkStatus 네비 즉시 피드백
  - [ ] PR3 `feature/mobile-perf-memory` — 일봉/기업개황 gcTime 7일 → 30분/1시간 하향 + 프리패치 warmed Set 제거
  - [ ] PR4 `feature/intraday-table-refactor` — 단타 표 행 분리·memo·펼침 아코디언화(3s 폴링 상한)
  - [ ] 머지 후 모바일 실기기에서 탭 킬 재발 여부 며칠 관찰

### 2026-07-13 — perf(memory): 일봉·기업개황 gcTime 하향 + 프리패치 warmed Set 제거 (#356)

- **slug**: `mobile-perf-memory` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/356
- **요약**: perf(memory): 일봉·기업개황 gcTime 하향 + 프리패치 warmed Set 제거
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 모바일 장시간 세션에서 브라우저 탭이 메모리 부하로 재시작하는 증상의 두 번째 벡터. `stock.daily` 등 대용량 쿼리의 `gcTime: 7일` 때문에 세션 중 방문/프리패치한 **모든 종목의 캔들 배열(종목당 최대 ~3000봉 × 파생 15필드)이 observer 0 이후에도 7일간 힙에 잔류**했다. (mobile-perf 이니셔티브 PR 3/4 — PR1 #355 번들, 본 PR 힙)
  > 
  > ## 변경
  > 
  > | 키 | gcTime | 근거 |
  > |---|---|---|
  > | `stock.daily` | 7일 → **30분** | 캔들 배열 힙 누적 주범. 세션 내 재방문(뒤로가기·peek)은 30분이면 충분, 이후 refetch 1회로 복구. staleTime 1일 불변 |
  > | `stock.description` | 7일 → **1시간** | 자유 텍스트, 건당 큼 |
  > | `disclosure.company` | 7일 → **1시간** | 동일 축 |
  > 
  > - `queryConfig.ts` 헤더의 "gcTime > staleTime 의무" 주석 정정 — TanStack 실제 제약이 아니며, 대용량 도메인은 gcTime < staleTime 으로 힙 회수를 우선한다는 정책을 명문화 (안 고치면 본 변경과 자기모순).
  > - `useVisibleChartPrefetch` 의 모듈 스코프 `warmed` Set 제거 — ① 세션 내내 무한 축적(자체 누수), ② gcTime 하향과 결합 시 **'gc 됐는데 warmed 로 남아 영구 콜드' 버그 벡터**. dedupe 는 `prefetchQuery` 의 fresh-캐시 no-op 이 이미 담당(재스케줄 비용 = 타이머 몇 개, 실호출 0).
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` 통과, vitest **1305 passed**
  > - 스태거(300ms)·`(pointer: fine)` 게이트·idle 트리거 등 레이트리밋 보호 로직 무변경 — diff 는 gcTime 상수 3곳 + Set 제거뿐
  > 
  > ## 리스크
  > 
  > - gc(30분) 후 재방문 시 KIS 일봉 재호출 소폭 증가 — 프리패치 스태거가 초당 ~3.3건으로 한도 보호 중이라 수용. 데스크탑 hover peek 즉시성은 30분 창 내 동일.
  > 
  > ## 다음 작업
  > 
  > - [ ] PR2 `feature/nav-loading-ux` — async 라우트 5곳 loading.tsx + useLinkStatus 네비 즉시 피드백
  > - [ ] PR4 `feature/intraday-table-refactor` — 단타 표 행 분리·memo·펼침 아코디언화
  > - [ ] PR1+본 PR 머지 후 모바일 실기기에서 탭 킬 재발 여부 며칠 관찰 (DevTools Memory 힙 스냅샷으로 30분 후 차트 배열 해제 확인 가능)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] PR2 `feature/nav-loading-ux` — async 라우트 5곳 loading.tsx + useLinkStatus 네비 즉시 피드백
  - [ ] PR4 `feature/intraday-table-refactor` — 단타 표 행 분리·memo·펼침 아코디언화
  - [ ] PR1+본 PR 머지 후 모바일 실기기에서 탭 킬 재발 여부 며칠 관찰 (DevTools Memory 힙 스냅샷으로 30분 후 차트 배열 해제 확인 가능)

### 2026-07-13 — feat(nav-loading): async 라우트 5곳 loading.tsx + 네비 pending 즉시 피드백 (#357)

- **slug**: `nav-loading-ux` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/357
- **요약**: feat(nav-loading): async 라우트 5곳 loading.tsx + 네비 pending 즉시 피드백
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 모바일 BottomNav 이동 딜레이의 직접 원인: async 서버 라우트(`hasServerRole`·`cookies()` await)는 로딩 경계가 없으면 **RSC 응답까지 직전 화면이 얼어붙는다**. 이 프리즈는 `stock/[ticker]/loading.tsx` 가 이미 진단·해결한 패턴인데, BottomNav 직접 대상인 `/analyze`·`/intraday`·`/profile` 등 5개 라우트에 그대로 남아 있었다. 또한 탭을 눌러도 페인트까지 아무 시각 반응이 없어 '안 눌린 줄 알고 또 누르는' 체감 지연을 키웠다. (mobile-perf 이니셔티브 PR — #355 번들, #356 메모리와 독립)
  > 
  > ## 변경
  > 
  > ### 1. loading.tsx 5곳 신설 (`stock/[ticker]` 패턴 복제)
  > | 라우트 | 스켈레톤 (첫 화면 미러) |
  > |---|---|
  > | `/analyze` | 탭 pill + 분석 카드 4행(`ResultsSkeleton` 과 동일 구조) |
  > | `/intraday` | 오토파일럿 행 + AI 단타 카드 + 검색바 + 추천 칩 + 표 5행 |
  > | `/intraday/[sessionId]` | 컨테이너 자체 isLoading 분기와 **동일 스켈레톤**(시프트 0) |
  > | `/profile` | 아바타 hero + 내 자산 블록 + 2-column 그리드 |
  > | `/dashboard/scorecard` | 타이틀/부제 + 표 블록(운영자 뷰, 최소) |
  > 
  > 공통: 서버 컴포넌트 · `aria-busy` + sr-only 한글 라벨(`ROUTE_LOADING`, navCopy) · 기존 `Skeleton` 원자만 사용. 권한 거부(AccessDeniedView)가 스켈레톤 뒤에 뜨는 것은 허용(프리즈보다 낫다).
  > 
  > ### 2. 네비 클릭 즉시 피드백 — `useLinkStatus` (next 16.2.6)
  > - `NavLinkPending` 신설: Link **내부** 자식에서 `useLinkStatus().pending` 을 읽어 `.nav-link-pending` 조건부 부여. BottomNav·Sidebar(펼침/접힘 모두) 적용 — 래퍼가 부모 내부 레이아웃을 복제해 시각 무변경.
  > - `.nav-link-pending`: **액센트 틴트 즉시**(탭 반응성) + **펄스 150ms 지연 시작**(즉시 완료 내비에선 한 프레임도 안 보임 — Next 공식 권장 패턴). `prefers-reduced-motion` 존중.
  > - ⚠️ 속성 선택자(`[data-*]` + @apply) Turbopack 미방출 함정(#234) 회피 — 조건부 리터럴 클래스만 사용. 이징은 기존 모션 토큰(standard)만 — **신규 디자인 토큰 0, design:sync 불필요**.
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` 통과, vitest **1305 passed**, 프로덕션 빌드 74/74 페이지 정상
  > - 브라우저: /profile·/analyze 렌더·전환 정상(사이드바 레이아웃 무변경), 콘솔 에러 0
  > - 스켈레톤 체감은 스로틀 환경에서 유효 — 로컬은 즉시 완료라 펄스 지연(150ms) 덕에 플래시 없음(설계 의도)
  > 
  > ## QA 체크리스트
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] PR4 `feature/intraday-table-refactor` — 단타 표 행 분리·memo·펼침 아코디언화
  - [ ] `/admin` loading.tsx (후속 chore — BottomNav 대상 아님)
  - [ ] View Transitions API 는 이번 이니셔티브 제외(실험 플래그 리스크)

### 2026-07-13 — refactor(intraday): 워치 표 행 분리(memo) + 펼침 아코디언(폴링 1행 상한) (#359)

- **slug**: `intraday-table-refactor` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/359
- **요약**: refactor(intraday): 워치 표 행 분리(memo) + 펼침 아코디언(폴링 1행 상한)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > > #358 대체(재생성) — 베이스 브랜치(#355) 머지·삭제 시 자동 close 됐고 리베이스(force-push) 후라 재오픈 불가. 내용 동일, main 위로 리베이스 완료(tsc·vitest 1305 재통과).
  > 
  > ## 배경
  > 
  > `IntradayWatchTable.tsx` 는 1,228줄 단일 컴포넌트로, ① 30초 세션 invalidation·3초 패널 폴링·시트 상태가 표 전체를 재렌더시키고(행 memo 없음 — 프로젝트 전체 memo 2곳뿐), ② 행마다 독립 `expanded` useState 라 **여러 행 동시 펼침 = 행 수 × (호가+체결강도) × 3초 폴링 중첩**이 가능했다. 모바일 단타 화면의 프레임 드랍·부하 기여 요인. (mobile-perf 이니셔티브 PR 4/4 — #355 번들·#356 메모리·#357 로딩UX 머지 완료)
  > 
  > ## 변경
  > 
  > ### 1. 행 분리 — `IntradayWatchRow.tsx` 신설 (~950줄 이동)
  > - `WatchRow` + 전속 부품(OwnerBadge · useFixedMenu/MenuPanel · IntervalSelect · HardStopSelect · CashInput · 컴팩트 버튼 상수 · 포맷 헬퍼) 이동. 코드 자체는 무수정 이동(diff 는 크지만 로직 변경은 아래 2·3뿐).
  > - `IntradayWatchTable.tsx` 는 표 셸(날짜 그룹핑·그룹 헤더·그룹 펼침 제어)만 잔류(~350줄). `groupWatchItemsByDate`·`WatchDateGroup` 등 기존 export 유지 — 워크스페이스·기존 테스트 무수정 통과.
  > 
  > ### 2. memo 유효화
  > - `export const IntradayWatchRow = memo(WatchRow)`
  > - `onRemove={() => onRemove(item.ticker)}` 인라인 클로저 제거 → `(ticker) => void` 시그니처로 부모 콜백 직결
  > 
  > ### 3. 펼침 아코디언 — 폴링 구조적 상한
  > - 행 내부 `expanded` useState → 표 레벨 `expandedTicker: string | null` 승격, `onExpandChange(ticker, expanded)` 안정 콜백(useCallback + 함수형 업데이트)
  > - 효과: **동시 펼침 1행 → 펼침 패널 3초 폴링이 행 수와 무관하게 최대 1쌍** — env 손잡이 없이 코드 구조로 고정
  > - 동작 변화(의도): 다른 행을 펼치면 이전 행이 접힌다(아코디언)
  > 
  > ## 검증
  > 
  > - `tsc --noEmit` 통과, vitest **1305 passed** (main 리베이스 후 재실행), 프로덕션 빌드 정상
  > - 브라우저 실검증: /intraday 레메디 펼침(차트+호가+체결강도) → 모나미 펼침 시 **레메디 자동 접힘** 확인, 콘솔 에러 0
  > 
  > ## QA 체크리스트
  > 
  > - [ ] React DevTools Profiler: 장중 시세 폴링 1주기에 미펼침 행 재렌더 0
  > - [ ] 장중 네트워크 탭: 행 2개 연속 펼침 시 orderbook/trades 요청이 최신 1종목만
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] mobile-perf 이니셔티브 4PR 머지 완료 후 모바일 실기기에서 탭 킬·이동 딜레이 재발 여부 며칠 관찰
  - [ ] 후속 chore 후보: RealtimeRankingSection RankRow memo(≤14행, 효과 미미)·/admin loading.tsx·토스트 motion→CSS 전환

### 2026-07-13 — feat(analyze): AI 분석 메뉴 일반 유저 개방 (단타는 admin 유지) (#360)

- **slug**: `analyze-open-access` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/360
- **요약**: feat(analyze): AI 분석 메뉴 일반 유저 개방 (단타는 admin 유지)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > prod 에서 `/analyze`(AI 분석)가 admin 전용이라 일반 유저에게 메뉴·페이지·데이터가 모두 숨겨져 있었다. 판정 카드가 사용자 대면 가치라 일반 유저에게 개방한다. **AI 단타(`/intraday`)는 그대로 admin 전용 유지.**
  > 
  > ## 변경
  > 
  > | 계층 | 변경 |
  > |---|---|
  > | 메뉴 (`navItems.ts`) | `/analyze` 의 `localOnly` 제거 → prod 사이드바·바텀nav 노출 (`/intraday` 는 유지) |
  > | 페이지 (`analyze/page.tsx`) | `hasServerRole(admin)` 게이트 제거 + async 해제(정적 셸화 — 전환도 빨라짐) |
  > | 데이터 (`decisions` API) | `requireProdAdminApi` 제거 — 판정 카드 목록 개방. **로그인 자체는 전역 proxy 게이트가 계속 요구** |
  > 
  > **운영정보 격리는 그대로 유지**:
  > - 토큰 사용량 대시보드: `usage` API admin 가드 유지 + prod 에선 탭 자체 숨김(`AnalyzeTabsContainer` IS_PROD)
  > - 카드 삭제: superadmin 가드(API+UI 버튼 모두)
  > - 분석 실행·워커: 기존 그대로(로컬 전용/큐)
  > 
  > 참고: 판정 카드 메타에 토큰량·비용($) 표기는 포함되어 일반 유저에게도 보인다(사용자 결정).
  > 
  > ## 검증
  > 
  > - `tsc --noEmit`·vitest **1305 passed** (apiGuard 게이트 테스트 포함)
  > - 게이트 로직 diff 는 3곳의 boolean 제거뿐 — prod 동작은 배포 후 일반 유저 계정으로 메뉴 노출·카드 목록 로드 확인 권장
  > 
  > ## 다음 작업
  > 
  > - [ ] 배포 후 일반 유저 계정으로 /analyze 메뉴 노출·카드 목록·상세 열람 확인
  > - [ ] (별도 PR) 모바일 뒤로가기 시 AI 분석 패널만 닫히게 히스토리 연동
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 배포 후 일반 유저 계정으로 /analyze 메뉴 노출·카드 목록·상세 열람 확인
  - [ ] (별도 PR) 모바일 뒤로가기 시 AI 분석 패널만 닫히게 히스토리 연동

### 2026-07-13 — fix(ai-panel): 모바일 뒤로가기가 패널만 닫도록 히스토리 연동 (#361)

- **slug**: `ai-panel-back-close` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/361
- **요약**: fix(ai-panel): 모바일 뒤로가기가 패널만 닫도록 히스토리 연동
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 (사용자 리포트)
  > 
  > 모바일에서 /analyze 카드를 눌러 AI 분석 패널(풀스크린 오버레이)을 연 뒤 **하드웨어 뒤로가기/스와이프**를 하면, 패널만 닫히길 기대했지만 라우트가 뒤로 가서 이전 페이지(예: 종목분석)로 이탈했다. 패널이 브라우저 히스토리에 얹혀 있지 않았기 때문.
  > 
  > ## 변경 (`hooks/stock/aiAnalysisProvider.tsx` +45줄)
  > 
  > - **열림**: 패널이 열리면(모바일 한정, `useBreakpoint`) marker 엔트리 1개를 `history.pushState` — 이후 뒤로가기(popstate)는 **패널만 닫고 라우트는 유지**
  > - **UI 닫기(X 등)**: `history.back()` 으로 marker 를 소비해 히스토리 잔여 없음(다음 뒤로가기가 정상적으로 이전 페이지로)
  > - **라우트 이동 collapse**: 현재 엔트리가 marker 가 아니므로 back() 없이 disarm 만(페이지 이탈 방지)
  > - 무장은 `isOpen` 전이 effect + armed ref — 카드 클릭·분석 시작·재열기 등 **모든 열림 경로** 커버, StrictMode 이중 실행 안전. push 지점이 한 곳이라 marker 중복 없음
  > - 데스크탑(사이드 패널)은 기존 동작 유지(뒤로가기=페이지 이동)
  > 
  > ## 검증 (모바일 뷰포트 492px, 브라우저 실검증)
  > 
  > - /stock → /analyze → 카드 클릭(패널 열림, `history.state.aiPanelOpen=true`) → **back → 패널만 닫힘 + /analyze 유지 + marker 소비** → back 한 번 더 → /stock ✅
  > - X 닫기 → marker 소비 확인(잔여 엔트리 0) ✅
  > - `tsc --noEmit`·vitest 1305 passed·프로덕션 빌드 정상
  > 
  > ## 다음 작업
  > 
  > - [ ] 실기기(안드로이드 하단 뒤로가기·iOS 스와이프)에서 동일 시나리오 확인
  > - [ ] 후속 후보: 단타 체결내역 시트·업종 모달 등 다른 모바일 오버레이에도 동일 패턴 확장
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 실기기(안드로이드 하단 뒤로가기·iOS 스와이프)에서 동일 시나리오 확인
  - [ ] 후속 후보: 단타 체결내역 시트·업종 모달 등 다른 모바일 오버레이에도 동일 패턴 확장

### 2026-07-13 — feat(overlay): 모바일 뒤로가기 오버레이 닫기 공용 훅 + 시트·모달 확장 (#362)

- **slug**: `overlay-back-close` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/362
- **요약**: feat(overlay): 모바일 뒤로가기 오버레이 닫기 공용 훅 + 시트·모달 확장
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > #361 에서 AI 분석 패널에 넣은 "모바일 뒤로가기 → 오버레이만 닫기" 히스토리 연동을, 사용자 요청으로 **체결내역 시트**(단타)와 **업종 구성종목 모달**(홈)에도 확장. 세 오버레이가 같은 패턴을 쓰므로 **공용 훅으로 추출**해 일원화했다.
  > 
  > ## 변경
  > 
  > ### `hooks/utils/useOverlayBackClose.ts` 신설 (도메인 무관 훅)
  > - 오버레이가 열릴 때(모바일 한정, `useBreakpoint`) marker 엔트리 push → **popstate(뒤로가기)는 오버레이만 닫음**(라우트 유지)
  > - UI 닫기(X·배경·Escape) → `back()` 으로 marker 소비(히스토리 잔여 0)
  > - 라우트 이동으로 닫힘 → 현재 엔트리가 marker 가 아니므로 정리만(페이지 이탈 방지)
  > - **중첩 오버레이**: 모듈 스택으로 최상단 marker 소유자만 응답 + 같은 popstate 이벤트 dedupe(WeakSet) — 오버레이 위 오버레이에서 back 한 번에 하나만 닫힘
  > - **StrictMode 안전**: 소비를 다음 tick 예약 + 이중 마운트가 같은 marker 를 adopt(재사용)하며 예약 취소
  > - **프로그래매틱 back 구분**: marker 소비용 back() 이 유발한 popstate 는 suppress 카운터로 무시(아래 오버레이 연쇄 닫힘 방지)
  > - 사용: 항상 마운트형 `useOverlayBackClose(isOpen, close)` / 열릴 때만 마운트형 `useOverlayBackClose(true, onClose)`
  > 
  > ### 적용 3곳
  > | 오버레이 | 변경 |
  > |---|---|
  > | AI 분석 패널 (`aiAnalysisProvider`) | #361 인라인 구현(45줄) → 훅 호출로 교체(동작 동일) |
  > | 체결내역 시트 (`IntradayPaperDetailSheet`) | 훅 적용 |
  > | 업종 구성종목 모달 (`SectorConstituentsModal`) | 훅 적용 |
  > 
  > ## 검증 (모바일 뷰포트 492px, 브라우저 실검증)
  > 
  > - **업종 모달**: 홈 → 화학 클릭 → 모달(marker `ovl-1`) → back → **모달만 닫힘 + 홈 유지 + marker 소비** / X 닫기 → marker 소비 ✅
  > - **AI 패널(회귀)**: /analyze → 카드 → 패널(marker) → back → 패널만 닫힘 + /analyze 유지 ✅
  > - **체결내역 시트**: /intraday 세션 행 체결내역 → 시트(marker) → back → **시트만 닫힘 + /intraday 유지** ✅
  > - 콘솔 에러 0 · `tsc`·vitest 1305 passed·프로덕션 빌드 정상
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 실기기(안드로이드 뒤로가기·iOS 스와이프)에서 3개 오버레이 확인
  - [ ] 남은 모바일 오버레이(StockPeekSheet 등) 필요 시 동일 훅 적용

### 2026-07-13 — feat(peek): 종목 peek 바텀시트에도 뒤로가기 닫기 훅 적용 (#363)

- **slug**: `peek-sheet-back-close` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/363
- **요약**: feat(peek): 종목 peek 바텀시트에도 뒤로가기 닫기 훅 적용
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > #362 의 `useOverlayBackClose` 공용 훅을 마지막 남은 모바일 오버레이인 **종목 peek 바텀시트**(롱프레스 미리보기, `StockPeekSheet`)에 적용. 이로써 모바일 오버레이 4곳(AI 패널·체결내역 시트·업종 모달·peek 시트) 전부 뒤로가기가 오버레이만 닫는다.
  > 
  > ## 변경
  > 
  > - `components/stock/StockPeekSheet.tsx`: `useOverlayBackClose(true, onClose)` 1줄(+import) — 열릴 때만 마운트되는 시트라 다른 두 곳과 동일 사용법
  > - 상세 진입 CTA(`goDetail`: onClose → router.push) 경로는 훅이 marker 를 소비(선행 시)하거나 매몰 처리(후행 시)해 어느 순서든 히스토리 안전
  > 
  > ## 검증 (모바일 뷰포트, 브라우저 실검증)
  > 
  > - 홈 랭킹 행 롱프레스(touchstart 450ms) → peek 시트 열림 + marker `ovl-1` 무장 확인
  > - **back → 시트만 닫힘 + 홈 유지 + marker 소비** ✅
  > - `tsc`·vitest **1305 passed**·프로덕션 빌드 정상
  > 
  > ## 다음 작업
  > 
  > - [ ] 실기기에서 4개 오버레이(AI 패널·체결내역 시트·업종 모달·peek 시트) 뒤로가기 일괄 확인
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 실기기에서 4개 오버레이(AI 패널·체결내역 시트·업종 모달·peek 시트) 뒤로가기 일괄 확인

### 2026-07-14 — feat(intraday): 세션 상태 시인성 — 상태 필+스트라이프+일시정지 디밍 (#364)

- **slug**: `intraday-session-status` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/364
- **요약**: feat(intraday): 세션 상태 시인성 — 상태 필+스트라이프+일시정지 디밍
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > /intraday 워치 표에서 세션 상태가 회색 캡션("실행 중")과 재생/일시정지 아이콘뿐이라, 어떤 세션이 돌고 있는지 훑어서 구분할 수 없었다(사용자 지적). 시안 4종 비교 후 추천안(필+스트라이프+절충 디밍) 채택.
  > 
  > ## 변경 내용
  > 
  > 1. **상태 필(StatusPill)** — 회색 캡션+경고배지를 색+모양+텍스트 삼중 부호 필로 교체
  >    - 실행 중: 녹색 필 + 맥박 점 (`market-badge-open` 장중 배지와 같은 문법·토큰)
  >    - 일시정지: 회색 필 + 정지 아이콘 (의도된 정지)
  >    - 판단 끊김(구 "멈춤"): 앰버 경고 필, hover 힌트 유지
  >    - 완료: 테두리형 조용한 필 / 실패: critical
  > 2. **좌측 상태 스트라이프** — 첫 셀 w-xs 세로 바(실행=녹색·판단 끊김=앰버·일시정지=회색). 펼침 패널에도 같은 색 연장
  > 3. **일시정지 절충 디밍** — 일시정지 행만 종목명·현재가·등락률·수익률·평가금액 muted (완료 세션은 성과 비교 대상이라 유지)
  > 4. **그룹 요약 정합** — 날짜 그룹 "실행 N" 카운트 accent-vivid → market-open
  > 5. **카피** — stalled 배지 "멈춤" → "판단 끊김" (일시정지와 의미 겹침 해소)
  > 
  > ## 설계 노트
  > 
  > - 신규 토큰 0 — 전부 기존 토큰(market-open·warn·critical 계열) 재사용, 다크모드 자동
  > - 상태 클래스는 조건부 리터럴 (속성 선택자+@apply Turbopack 누락 함정 회피)
  > - memo 행 유지 — 신규 props 없음, stripe/dimmed 는 행 내부 파생값
  > 
  > ## 다음 작업
  > 
  > - 모바일 실기기에서 스트라이프·필 시인성 확인 (mobile-perf 이니셔티브 잔여 관찰과 함께)
  > - 세션 상세(/intraday/[sessionId]) 헤더에도 동일 StatusPill 문법 적용 검토
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 모바일 실기기에서 스트라이프·필 시인성 확인 (mobile-perf 이니셔티브 잔여 관찰과 함께)
  - 세션 상세(/intraday/[sessionId]) 헤더에도 동일 StatusPill 문법 적용 검토

### 2026-07-14 — feat(intraday): 체결 내역 판단 메모 + 기본 탭 변경 + 그리드 정렬 (#365)

- **slug**: `intraday-order-log-rationale` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/365
- **요약**: feat(intraday): 체결 내역 판단 메모 + 기본 탭 변경 + 그리드 정렬
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 단타 워치 펼침의 체결 내역이 팩트(시각·구분·수량×가격·손익)만 보여줘 "왜 샀/팔았는지"를 보려면 시트나 상세로 이동해야 했다. 또 기본 탭이 차트라 체결 확인까지 클릭이 한 번 더 필요했다(사용자 요청).
  > 
  > ## 변경 내용
  > 
  > 1. **체결별 판단 메모** — 틱 rationale 을 체결에 실어 각 행 우측에 표시. 최대 2줄 말줄임(`line-clamp-2`) + hover 전문(title). 모바일(sm 미만)은 팩트 아래 전폭 랩
  > 2. **기본 탭 변경** — 펼침 기본 탭 차트 → 체결 내역, 탭 순서 '체결 내역 | 차트'. recharts 지연 로드가 차트 탭 첫 진입까지 미뤄져 기본 펼침 경로 경량화(#355 정합)
  > 3. **보이지 않는 그리드 정렬** — ul 5트랙 grid + li `grid-cols-subgrid` 로 행마다 팩트 폭이 달라도 컬럼 시작점 일치. 손익 null 행(매수)도 빈 셀로 트랙 유지해 메모 컬럼 안 밀림
  > 
  > ## 설계 노트
  > 
  > - subgrid: 2023년부터 전 모던 브라우저 지원
  > - 판단은 틱 단위라 같은 틱의 매수/매도 체결엔 같은 메모가 붙음(의도)
  > - 차트 탭 마커 데이터(allOrders)에 rationale 필드 추가는 마커 렌더에 무영향
  > 
  > ## 다음 작업
  > 
  > - 체결 메모 클릭 시 전문 확장(현재 hover title만) 검토
  > - 세션 상세(/intraday/[sessionId]) 체결 테이블에도 동일 그리드 정렬 적용 검토
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 체결 메모 클릭 시 전문 확장(현재 hover title만) 검토
  - 세션 상세(/intraday/[sessionId]) 체결 테이블에도 동일 그리드 정렬 적용 검토

### 2026-07-20 — feat(intraday): 오토파일럿 스크리너 ATR 결함 수정 + 2차 피처 영속·선정품질 eval (#369)

- **slug**: `autopilot-screener-tune` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/369
- **요약**: feat(intraday): 오토파일럿 스크리너 ATR 결함 수정 + 2차 피처 영속·선정품질 eval
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 — 측정으로 확인한 것
  > 
  > 스크리너 스냅샷(가격 포함, 4일 축적)으로 **judge와 무관한 선정 품질**을 처음 측정했습니다. 스냅샷은 각 종목이 여러 스윕(10분)에 걸쳐 랭킹에 등장할 때마다 가격이 찍혀 있어, 그 자체가 forward 가격경로(KIS 재조회·만료 무관)입니다.
  > 
  > | | 7/13 | 7/14 | 7/15 | 7/20 | 풀링 |
  > |---|---|---|---|---|---|
  > | scoreSpear(점수→range) | +0.12 | +0.22 | +0.17 | +0.27 | **+0.19** (n=4,789) |
  > 
  > - ★ **스크리너 점수가 forward range(움직임 폭)를 일관되게 양으로 예측** — judge 트랙의 convSpear(~0)·sigSpear(−0.10)과 대조. **선정에는 실제 스킬이 있음**(방향 retSpear~0 은 예상대로, 이 속도로 방향 예측 불가·스크리너 임무도 아님).
  > - 하드필터 정상: 탈락 종목 range 1.61% vs 통과 3%+.
  > - **결함**: 최종 선정 마진에서 뽑힌 종목(range 3.19%)이 미선정 상위5(3.51%)보다 **덜 움직임**. 2차 ATR 삼각(0.25/0.8/2.0)의 고변동성 감점(2%↑→0)이 최대 무버를 상위에서 끌어내린 것이 원인.
  > 
  > ## 변경
  > 
  > 1. **ATR 삼각 → 포화(saturating)**: `saturatingScore(min 0.25 / plateau 1.5 / extreme 6.0)` — min→plateau 상승, plateau~extreme 만점(**고변동성 무감점**), extreme 초과만 soft 감점(상한가·VI 근처 체결 리스크, 0.3 floor로 0 안 죽임). forward range 가 검증된 타깃이라 움직임 큰 종목을 끌어내릴 이유가 없음. **stage1(1차 점수)은 무변경** — 데이터상 정상(scoreSpear +0.19 는 stage1 포함 결과, '유동성 이중계산' 가설은 반증됨).
  > 2. **2차 피처 영속**: `AutopilotStage2Features`(atrPct·volumeZ·vwapGap 등)를 `candidate.stage2` 로 저장 → 스냅샷 자동 편입. 원재료가 있어야 "ATR 가중을 바꾸면 더 나은가"를 소급 반사실 재점수 가능(과거 분봉은 만료돼 재조회 불가).
  > 3. **`scripts/intraday/screener-eval.mts`**: 선정 품질 측정 도구(daily.mts 대칭·judge 무관·읽기 전용). scoreSpear + 뽑음/미선정/탈락 group range 를 매일 추적.
  > 
  > ## 검증
  > 
  > - `npm test` 1306 pass(신규: saturatingScore 프로파일·stage2 영속). `tsc`/`eslint(lib)` 통과.
  > - eval 스크립트 4일 실측 재현 확인.
  > - ⚠️ 스코어링 변경 효과는 **다음 며칠 라이브 + eval 로 반사실 검증** 예정(지금은 마진 결함의 유력 원인 수정 + 측정 인프라). 효과 없으면 되돌리기 쉬움(constants 3줄).
  > 
  > ## 다음 작업
  > 
  > - dev 재시작 후 며칠 라이브 → `screener-eval.mts` 로 '뽑음 range% ≥ 미선정상위' 로 역전됐는지 확인(포화 수정 효과).
  > - stage2 피처가 쌓이면 ATR 외 2차 가중(volumeZ·VWAP·structure)도 forward range 반사실로 재튜닝.
  > - 선정 품질이 확정되면, 산출물로서의 워치리스트(decision-support 피벗 대비) 가치 검토.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - dev 재시작 후 며칠 라이브 → `screener-eval.mts` 로 '뽑음 range% ≥ 미선정상위' 로 역전됐는지 확인(포화 수정 효과).
  - stage2 피처가 쌓이면 ATR 외 2차 가중(volumeZ·VWAP·structure)도 forward range 반사실로 재튜닝.
  - 선정 품질이 확정되면, 산출물로서의 워치리스트(decision-support 피벗 대비) 가치 검토.

### 2026-07-27 — feat(intraday): AI 단타 가이드·오답노트와 장마감 호출 제어 (#371)

- **slug**: `ai-intraday-guide-product` · **author**: @devbob0701
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/371
- **요약**: feat(intraday): AI 단타 가이드·오답노트와 장마감 호출 제어
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경 내용
  > - Supabase Egress 긴급 차단 스위치와 저용량 조회 경로를 추가합니다.
  > - AI 단타 가이드, 오답노트 수집·검증·Compact Memory 흐름과 운영 UI를 추가합니다.
  > - 가이드 액션 버튼 배치를 정리하고 사용자 조작 흐름을 개선합니다.
  > - KST 평일 15:40부터 진행 중 자동 틱을 취소하고 오토파일럿·단타 세션을 완료 처리합니다.
  > - 신규 AI 분석, 가격 리스크 점검, 화면 폴링, 자동 라벨링을 장마감 뒤 중단합니다.
  > - Vercel·GitHub Actions 예약 실행을 제거하고 관련 작업을 수동 실행 전용으로 전환합니다.
  > 
  > ## 원인 및 영향
  > 기존에는 Supabase 반복 조회와 장외 스케줄러·cron 호출이 계속될 수 있었고, 단타 가이드 결과를 장기적으로 검증하고 재사용할 구조가 없었습니다. 이번 변경으로 Egress를 즉시 차단할 수 있으며, 15:40 종료 상태 저장 뒤 같은 날 자동 외부 호출을 반복하지 않습니다.
  > 
  > ## 검증
  > - 전체 Vitest: 1,341 passed / 3 skipped
  > - 집중 Vitest: 75 passed
  > - `npm run lint`
  > - `npm run typecheck`
  > - 셸 문법 검사 및 `git diff --check`
  > 
  > ## 다음 작업
  > - 장중 운영 환경에서 15:30 신규 분석 중단과 15:40 자동 종료 로그를 확인합니다.
  > - KRX 공휴일 캘린더 연동 여부를 후속 검토합니다.
  > - 오답노트 OOS 표본을 누적해 Compact Memory 승격 기준을 점검합니다.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 장중 운영 환경에서 15:30 신규 분석 중단과 15:40 자동 종료 로그를 확인합니다.
  - KRX 공휴일 캘린더 연동 여부를 후속 검토합니다.
  - 오답노트 OOS 표본을 누적해 Compact Memory 승격 기준을 점검합니다.

### 2026-07-28 — fix(ai-analysis): enum 폴백 관측성 + 테제 무효화 배지 (#372)

- **slug**: `fix/decision-enum-normalization` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/372
- **요약**: fix(ai-analysis): enum 폴백 관측성 + 테제 무효화 배지
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > > PR #372 에 이어붙인 두 번째 커밋입니다(같은 브랜치). 첫 커밋은 enum 조용한 폴백 제거·관측성이고, 이 커밋은 아래 기능입니다.
  > 
  > ## 배경 — 조기경보가 아무도 안 보는 곳에서 울리고 있었다
  > 
  > 픽스 이후 판정 19건을 실제 일봉과 대조한 결과(2026-07-28):
  > 
  > - **약세 판정의 상방 무효화 라인이 실제로 3건 발동**했고, 그중 **2건(HMM·SK)은 발동 후 주가가 7~8% 더 올라** "이 약세 판정은 틀렸다"를 일주일 앞서 정확히 경고했습니다. (감사에서 S-Oil을 UNDERWEIGHT하고 +54% 방치했던 결함의 해소를 실증)
  > - 목표·손절 **동시 터치 0건** (구 시맨틱은 39건 중 19건이 같은 날 동시 터치)
  > 
  > 그런데 이 신호를 표면화하는 곳이 **저장 결정 상세뷰뿐**이라(`SavedDecisionView`), `/analyze` 목록에선 어떤 판정이 깨졌는지 알 수 없었습니다. 종목을 콕 집어 열어보지 않으면 영영 모르는 상태였습니다.
  > 
  > ## 변경
  > 
  > | 계층 | 내용 |
  > |---|---|
  > | `lib/stock/thesisBreach.ts` (신규) | 현재가가 무효화(약세 상방)/손절(강세 하방) 라인을 넘었는지 판정하는 **순수 함수**. 레벨 파생은 `deriveAiVerdictLevels` 재사용(차트 오버레이와 동일 기준). `decisionStaleness`의 "근접 3%"와 달리 **실제 돌파**만 좁게 봄(목록 배지 오탐 억제) |
  > | `decisionStore.getDecisionThesisLevels` | 배지에 필요한 4개 필드만 뽑는 **경량 JSONB projection**. 카드 RPC를 바꿔 SQL 마이그레이션을 유발하지 않음 |
  > | decisions 라우트 | 배치 시세(`intstock_multprice` 1콜) + 레벨 합성. **전 구간 fail-soft** — 2.5s 예산, KIS 미설정/비-prod 스킵, 실패 시 배지만 빠지고 목록은 정상 |
  > | `ThesisBreachBadge` + 카피 + 카드 배선 | 경고(warn) 토큰 배지, title에 라인 가격·초과폭. 토큰만 사용(hex·`dark:` 클래스 0) |
  > 
  > ## 검증
  > 
  > - **라이브 end-to-end**: 라우트 핸들러 직접 호출 → **200**, 실데이터 20건 중 **삼성전자 OVERWEIGHT가 손절선 262,500을 16.2% 아래로 이탈**해 배지 대상으로 잡힘. 응답 페이로드에 `thesisBreach` 정상 포함
  > - 회귀 테스트 9종 신규 / 전체 **1315 테스트 통과**, 타입체크·ESLint 클린
  > 
  > ## 알려진 한계 (의도)
  > 
  > 배지는 **현재 상태**만 봅니다. HMM·SK처럼 돌파 후 라인 아래로 되돌아온 판정은 배지가 사라집니다 — 과거 돌파 이력을 보려면 종목별 일봉 경로가 필요한데 목록 엔드포인트 예산을 넘습니다. "지금 깨져 있는 판정"을 잡는 용도로 한정됩니다.
  > 
  > ## 다음 작업
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 사후검증에서 함께 나온 개선 후보: ①HOLD 판정의 target/stop 세맨틱(크래프톤이 목표·손절 둘 다 터치) ②무효화 폭 편차(한국전력 +13%로 사실상 발동 불가 — 프롬프트 가이드는 +4~8%) ③강세 콜 성적 부진(1/3, 표본 작음)
  - confidence·time_horizon 상수 문제는 첫 커밋 PR 본문 참조(미해결, 결정론 신호 기반 산출 검토 권고)

### 2026-07-28 — feat(analyze): 카드에 채점 결과 표시 — '이 판단이 맞았나' (#373)

- **slug**: `feat/analyze-outcome` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/373
- **요약**: feat(analyze): 카드에 채점 결과 표시 — '이 판단이 맞았나'
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 — 피드백 루프의 마지막 고리
  > 
  > `signal_scorecard`는 판정마다 d1/w1/w2/m1 네 시점의 적중을 쌓습니다. **#347로 채점이 복구된 뒤 매일 정상 축적 중**입니다(현재 82행, 카드 20건 중 14건이 이미 채점 완료).
  > 
  > 그런데 그 결과를 보려면 `/dashboard/scorecard` 집계로 가야 했습니다. 정작 **판정을 읽는 자리**인 `/analyze` 카드에는 피드백이 0이라, "이 판단이 맞았나"를 알 수 없었습니다. 앞선 PR #372가 "지금 이 판정이 깨졌나"(무효화 배지)를 붙였다면, 이건 "지난 판정이 맞았나"입니다 — 같은 카드에서 짝을 이룹니다.
  > 
  > ## 변경
  > 
  > | 계층 | 내용 |
  > |---|---|
  > | `lib/stock/decisionOutcome.ts` (신규, 순수) | 카드(종목당 최신 1건, upsert) ↔ 원장(실행마다 append) **매칭을 시각 근접으로** 해결. 48h 창 밖은 다른 실행으로 보고 제외(오귀속 방지). 표시는 **가장 성숙한 채점 완료 시점 1건**만(m1>w2>w1>d1) — 네 시점을 다 보여주면 카드가 시끄러움. `skipped`(봉 부재)는 판정 성패가 아니라 데이터 사정이라 제외 |
  > | `scorecardStore.getRecentOutcomeRows` | 해당 종목·필요 컬럼만 뽑는 경량 조회. 집계용 `getAllScorecardRows`(2,000행 전 컬럼)는 목록 엔드포인트에 과함. fail-soft |
  > | decisions 라우트 | outcome 합성. 예산 1.5s + catch warn 로그 — 실패해도 목록은 정상 |
  > | 카드 메타라인 | `1주 적중` / `2주 빗나감` 표기. **방향색(강세 빨강/약세 파랑)과 혼동되지 않게 방향 무관 톤** 사용(적중=accent, 빗나감=warn). title에 초과수익(%p) 병기 + "자가 채점·초과수익 기준" 명시 |
  > 
  > ## 검증
  > 
  > - **라이브 end-to-end**: 라우트 핸들러 직접 호출 200, 카드 20건 중 **14건에 결과 부착**
  >   - SK하이닉스 `w1 적중`(exc −7.2%p) · SK `w2 빗나감`(exc +6.7%p) · 아리바이오랩 `w2 적중`(exc −13.4%p)
  >   - 삼성전자는 `w1 보합` + **손절이탈 배지 동시 표시**(두 기능이 함께 동작)
  > - 회귀 테스트 8종 신규 / 전체 **1324 테스트 통과**, 타입체크·ESLint 클린
  > - SQL 마이그레이션 불필요(기존 컬럼만 사용)
  > 
  > ## 설계 메모
  > 
  > - 결과 기준은 **초과수익(벤치 지수 대비)**이라 "시장 대비" 성패입니다. 절대수익으로 보면 하락장에서 약세 판정이 과대평가되므로(감사에서 절대 61% vs excess 44%로 확인), title에 기준을 명시했습니다.
  > - `flat`(±기준 밴드 안)은 적중/빗나감 어느 쪽도 아니라 "보합"으로 별도 표기 — 집계 분모에서도 빠지는 값입니다.
  > 
  > ## 다음 작업
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **phase-2 터치 기반 채점** — target/무효화 터치를 cron이 매일 기록. 선행조건(#350 반대 방향 밴드)이 충족됐고, PR #372 배지의 "현재 상태만 본다"는 한계도 함께 해소됨(과거 돌파 이력이 영구 기록). **신규 컬럼 필요 → SQL 수동 실행**
  - 폴링(30s/15s)마다 KIS 1콜 — 짧은 서버 캐시 또는 장중 게이팅 검토(#372 후속)
  - HOLD 판정의 target/stop 세맨틱(구조 수정 성격, 빈도 낮아 후순위)

### 2026-07-28 — feat(scorecard): phase-2 터치 채점 — 목표·무효화 라인 실제 도달 기록 (#374)

- **slug**: `feat/scorecard-touch-scoring` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/374
- **요약**: feat(scorecard): phase-2 터치 채점 — 목표·무효화 라인 실제 도달 기록
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > > **선행 조건 충족** — `docs/sql/scorecard-touch-scoring.sql` 은 prod Supabase에 **이미 적용 완료**(프로젝트 관례대로 코드 머지 전 수동 선적용).
  > 
  > ## 배경
  > 
  > phase-1 채점은 horizon(d1/w1/w2/m1)의 **종가 방향**만 봅니다. 정작 판정이 스스로 내건 검증 가능한 약속 — **목표가·무효화 라인** — 은 저장만 하고 채점에 쓰지 않았습니다.
  > 
  > **#350이 이걸 가능하게 만들었습니다.** 약세 콜의 target(하방 재진입)과 stop(상방 무효화)이 **반대 방향 밴드**가 되면서 비로소 "무엇이 먼저 닿았나"가 판별력을 갖습니다. 구 시맨틱은 둘 다 하방이라 39건 중 **19건(49%)이 같은 날 동시 터치**였습니다.
  > 
  > 또한 이건 PR #372 무효화 배지의 **"현재 상태만 본다"는 한계**를 해소합니다 — 돌파 후 되돌아온 판정도 "그날 깨졌다"가 영구 기록으로 남습니다.
  > 
  > ## 변경
  > 
  > | 계층 | 내용 |
  > |---|---|
  > | `touchScoring.ts` (신규, 순수) | **부호가 방향**(target≥0·stop>0 은 고가, 음수는 저가) — `thesisBreach`·차트 오버레이와 동일 기준. 증분 커서로 멱등, **최초 터치만** 보존, 창(45일=m1+여유) 종료 후 스캔 중단. entry 당일 봉 제외(진입가가 라인에 닿아 보이는 오판정 방지) |
  > | `levelsOnlyUpdate` | 레벨은 일봉 없이도 산출 가능 → **당일 진입 행도 즉시** target_price/stop_price 를 채운다(커서는 전진 안 함) |
  > | `scorecardStore` | 스캔 대상 조회(미스캔 우선 + **최신 판정 우선** — 활성 구간이 배치를 먼저 차지) + 부분 갱신 |
  > | `runTouchScan` | ticker 단위 격리. **실패 시 커서를 전진시키지 않아** 다음 실행이 같은 구간을 재시도(누락 대신 재시도) |
  > | cron | `flow-snapshot` 단계 ④로 배선(독립 try/catch — 다른 단계와 무관하게 실행) |
  > 
  > ## 라이브 검증 (실제 기록됨)
  > 
  > 실행 결과 `scanned:35, targetHits:23, stopHits:21, errors:0`. **신규 시맨틱 14행**의 터치 선후:
  > 
  > | 종목 | 판정 | 목표/재진입 | 무효화/손절 | 선후 |
  > |---|---|---|---|---|
  > | 052900 | UNDERWEIGHT | 1,108 → 07-20 | 1,300 → **07-15** | **무효화 먼저** |
  > | 034730 | UNDERWEIGHT | 541,000 → 07-28 | 629,000 → **07-22** | **무효화 먼저** |
  > | 259960 | HOLD | 259,000 → 07-27 | 219,000 → **07-20** | 손절 먼저 |
  > | 011200 | UNDERWEIGHT | 미터치 | 20,500 → 07-16 | 무효화만 |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **터치 데이터를 표면화** — 현재는 원장에만 쌓입니다. /analyze 카드나 스코어카드 대시보드에 "무효화 07-22 돌파" 같은 이력을 노출하면 PR #372 배지의 현재상태 한계가 완전히 해소됩니다
  - 터치 기반 **집계 지표**(무효화 발동률·목표 도달률·선후 분포)를 `/dashboard/scorecard` 에 추가 검토
  - 감사 잔여: HOLD 판정의 target/stop 세맨틱(크래프톤이 목표·손절 둘 다 터치 — 이번 데이터로 재확인됨), 무효화 폭 편차(한국전력 +13% 미발동)

### 2026-07-28 — fix(ai-analysis): 가격 레벨 실측값 주입 + 일봉 1년 창 + 재진입가 실측 지지 앵커 (#375)

- **slug**: `feat/price-levels-context` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/375
- **요약**: fix(ai-analysis): 가격 레벨 실측값 주입 + 일봉 1년 창 + 재진입가 실측 지지 앵커
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경 — 무엇이 문제였나
  > 
  > AI 종합분석이 받던 기술 데이터는 축 점수와 지표 **값**(%B, ADX)뿐이라, "볼린저 하단을 터치했다"는 사실은 알아도 **그 하단이 얼마인지는 몰랐다**. 그 결과 모델이 레벨을 추정해 서술했다.
  > 
  > - 실측: 삼성전자 분석이 **"233,000원(20일선)"** 이라 했으나 실제 20일선은 **276,350원** (18% 오차)
  > - 반면 데이터로 주어진 값(52주 저가 등)은 정확 → **정보 부재가 원인이지 모델 능력 문제가 아님**
  > 
  > 또한 사용자 관점의 핵심 판단 — "현재가가 여러 매물대 중 하나를 깨고 내려왔는지, 아래에 다음 매물대가 남았는지" — 이 아예 입력에 없었다.
  > 
  > ## 무엇을 했나
  > 
  > ### 1. 가격 레벨 실측값 주입 (`lib/signal/levels/`)
  > 
  > - `computePriceLevels` — 이동평균(5/20/60/120) **실제 가격**, 볼린저(20,2) 상/중/하단 가격, 직전 상승 파동 + 피보나치 되돌림, 매물대(최근 1년 거래량 가격분포)
  > - 매물대를 현재가 기준 **위(저항) / 도달(지지 시도) / 아래(다음 지지 후보)** 로 분류
  > - `formatPriceLevelsForPrompt` — 해석 규칙까지 함께 주입: "매물대를 깨고 내려왔다면 아래 첫 매물대까지 **추가 하락 여지**, 도달·근접했다면 **지지 시도 구간**, 위쪽 매물대 돌파는 **추세 전환 트리거**"
  > - route 에는 **fail-soft** 로 붙인다(계산 실패 시 레벨 없이 진행 — 무회귀)
  > 
  > ### 2. 일봉 창 200일 → 365일
  > 
  > 200일 창(≈134봉)이 반년 전 매물대를 통째로 놓쳐 **"아래 지지 공백"으로 오판**하고 있었다. 두산에너빌리티 실측 대조:
  > 
  > | | 200일 창 | 365일 창 |
  > |---|---|---|
  > | 현재가 도달 매물대 | **없음** | 63,948원 (비중 11.6%) |
  > | 아래 지지 후보 | **"없음 — 공백"** | 60,277원 (6.2%) |
  > | 피보나치 | **미생성** (창 안 최저가라 되돌릴 파동 없음) | 전체 (되돌림 86%) |
  > | 봉 수 | 134 (120일선·limitedData 임계 턱걸이) | 244 |
  > 
  > 원시 봉은 프롬프트에 실리지 않고 파생 지표로만 요약되므로 토큰 증가는 미미하다.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 여러 종목 표본으로 `target_pct` 앵커 규칙 준수율 관측 — 규칙을 무시하는 빈도가 유의미하면 프롬프트가 아닌 **후처리 검증**(공백 구간이면 서버에서 null 강제)으로 승격
  - 급등 종목의 원거리 매물대 처리(거리 상한 도입 여부) 판단
  - `confidence`·`time_horizon` 이 전 종목 상수(MEDIUM/중기)로 나오는 문제 — 프롬프트 튜닝이 이미 무효로 확인됐으므로 **결정론적 계산**으로 전환 검토

### 2026-07-30 — fix(ai-analysis): PM 타임아웃 상한을 실측 분포에 맞춰 상향 (480s → 900s) (#376)

- **slug**: `fix/pm-timeout-headroom` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/376
- **요약**: fix(ai-analysis): PM 타임아웃 상한을 실측 분포에 맞춰 상향 (480s → 900s)
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 증상
  > 
  > 한미약품 분석이 **계속 '응답 시간 초과'로 실패**. 확인해 보니 한미약품만의 문제가 아니고, **최종 단계(portfolio_manager)에서만** 죽어 **12분 걸린 분석 전체가 버려지는** 실행이 반복 관측됐다.
  > 
  > `ai_agent_usage` 기록(에이전트별 성공 시에만 행이 남음) — 한미약품 3회 시도:
  > 
  > | run | 시각(UTC) | 완료 단계 | PM |
  > |---|---|---|---|
  > | 529e97f7 | 07-28 09:32 | 14 | 260.7s 성공 |
  > | 5a0db213 | 07-29 02:50 | 13 | **없음 = 실패** |
  > | d30ee3f4 | 07-29 23:34 | 13 | **없음 = 실패** |
  > 
  > 같은 패턴이 셀트리온·SK하이닉스·036570 에서도 나온다.
  > 
  > ## 원인 — 상한은 그대로인데 실측 분포가 밀렸다
  > 
  > `T.PM = 480_000` 의 코드 주석에 설정 근거가 남아 있었다: *"실측 성공 139~224초"*. 지금 실측(n=115):
  > 
  > | 기간 | n | 중앙값 | 최대 |
  > |---|---|---|---|
  > | ~7/19 | 93 | 155s | 310s |
  > | **7/20~** | 22 | **261s (+68%)** | **405s** |
  > 
  > 480초까지 남은 여유가 **75초(18%)** 뿐이다. 그 사이 PM 프롬프트에 무효화 라인(#350)·캘리브레이션 4규칙(#352)·가격 레벨 블록과 재진입 앵커 규칙(#375)이 누적됐다. **PM 이 읽고 판단할 게 늘어난 만큼 시간도 늘었는데 뚜껑만 그대로였다.**
  > 
  > 검증한 반증 두 가지:
  > - **#375 때문이 아니다** — 머지 전인 07-28 09:15(036570)에도 같은 실패가 있었고, #375 이후 PM 은 283s·301s 로 정상 범위다.
  > - **동시 실행 부하 때문도 아니다** — 겹침 수와 실패율에 상관이 없었다(겹침 0 에서도 실패, 겹침 4 에서 전부 성공).
  > 
  > ## 구조적 원인 — 슬랙이 0이었다
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PM 소요시간 추세 관측 — 900초도 잠식되면 프롬프트 다이어트가 필요하다는 신호
  - `confidence`·`time_horizon` 이 전 종목 상수인 문제를 결정론 계산으로 전환(프롬프트 튜닝은 2회 실패 확인) — PM 부담을 줄이는 방향과도 맞물린다

### 2026-07-30 — feat(ai-analysis): 약세 재진입가를 실측 매물대에 서버가 강제 앵커 (#377)

- **slug**: `feat/reentry-anchor-enforcement` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/377
- **요약**: feat(ai-analysis): 약세 재진입가를 실측 매물대에 서버가 강제 앵커
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > #375 에서 프롬프트 규칙으로 재진입가 모순을 막았지만, 그 PR 이 스스로 남긴 한계가 있다:
  > 
  > > 프롬프트 규칙은 **행동 유도이지 강제가 아니다**. 모델이 규칙을 무시하면 다시 임의 값이 나올 수 있고, 이는 사후에만 검출된다.
  > 
  > 이 숫자는 단순 텍스트가 아니라 **차트 오버레이의 재진입 라벨과 phase-2 터치 채점을 구동**한다. 규칙이 한 번 무시되면 아래에 받쳐줄 매물대가 없는 위험한 가격이 권위 있는 숫자로 화면에 찍힌다(실측: 두산에너빌리티 −13% = 55,400원 — 매물대 공백 한복판).
  > 
  > ## 변경
  > 
  > - **`checkReentryAnchor` 신설**(순수 함수) — 약세(UNDERWEIGHT/REDUCE)의 재진입 예상가가 현재가 이하 매물대 **구간 안**에 있는지 검증. 아니면 `target_pct` 를 null 로 강제하고 `target_pct_voided_reason` 에 사유 기록(JSONB, 마이그레이션 불필요).
  > - **허용 오차 = 매물대 구간폭의 절반.** 고정 %가 아니다 — 구간폭은 종목의 1년 가격 범위에서 나오므로 변동성에 자동 스케일한다(실측: HMM 379원 vs 삼성전기 95,000원). 고정 ±3% 는 저변동주에서 헐겁고 고변동주에서 빡빡하다.
  > - **강세는 검증하지 않는다.** 비대칭이 실재한다 — 현재가 아래 공백은 "받아줄 매수 평단이 없다"(낙폭 확대)지만, 위쪽 공백은 "팔 물량이 없다"(오히려 잘 오름). 상방 목표가 저항 위에 있는 건 모순이 아니다.
  > - `PriceLevels.binWidth` 노출. route 는 프롬프트에 주입한 **같은 레벨 객체**를 검증에 재사용 — KIS 추가 조회 0건.
  > 
  > ### 프롬프트–서버 규칙 불일치 교정
  > 
  > dry-run 중 발견했다. 기존 프롬프트 문구는 *"아래에 받쳐줄 매물대가 **없으면** null"* 이라 **총공백만** 다루는데, 서버 규칙은 *"매물대 **안에** 있어야 한다"* 는 더 엄격한 조건이었다. 이대로면 PM 이 프롬프트를 지켜도 서버가 무효화해 **준수율 측정이 오염**된다.
  > 
  > 어느 쪽이 맞나 — 사용자가 정의한 논리는 *"아직 매물대가 더 아래에 있으면 그 가격까지 하락 위험이 있는 것이고, 이미 지지대 근처면 매수 타이밍"*. 삼성전기 사례(재진입가 1,002,800원인데 실제 매물대는 944,500원 = 아직 5.8% 하락 여지)가 정확히 이 케이스라 **서버가 맞고 프롬프트가 느슨했다.** 프롬프트를 교정했다.
  > 
  > ## 검증 — 라이브 3종목, 실측 1:1 대조
  > 
  > | 종목 | 실측 지지 매물대 | 모델이 낸 재진입가 | |
  > |---|---|---|---|
  > | 삼성전기 | 944,500원 (비중 3.6%) | −4.7% = **944,423원** (77원 차) | 앵커 ✓ |
  > | HMM | 20,372원 (비중 13.6%) | −3.5% = **20,362원**, 본문에 "20,372원, 매물대 비중 13.6%" 명시 | 앵커 ✓ |
  > | 한미약품 | **없음 — 완전 공백** | **null** + "353,927원 거래량 동반 돌파 시 추세 전환"(실측 저항 정확) | 폴백 ✓ |
  > 
  > 개선 전 같은 종목: 삼성전기 −8% = 1,002,800원(매물대 아님) / HMM −8% = 17,968원(지지를 깨고 내려간 공백).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `target_pct_voided_reason` 발동률 관측 — 잦으면 카드에 "재진입가 미제시 — 아래 지지 공백" 표기 추가
  - 원거리 매물대 상한 도입 여부 판단(표본 축적 후)
  - **목표·무효화 라인이 노이즈 안에 있는 문제** — 별도 분석에서 확인됐다: 제시 밴드 중앙값 9.0%/8.0% vs 2주 실제 변동 중앙값 8.8%. 터치 채점 82건 중 47건(57%)이 두 라인을 모두 터치해 변별력이 없다. ATR 기반 변동성 스케일링 검토 필요(`lib/signal/levels/atr.ts` 기존 자산)

### 2026-07-30 — feat(ai-analysis): 목표·무효화 라인을 종목 변동성에 맞춘다 — 통상 변동폭 주입 (#378)

- **slug**: `feat/volatility-scaled-levels` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/378
- **요약**: feat(ai-analysis): 목표·무효화 라인을 종목 변동성에 맞춘다 — 통상 변동폭 주입
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 문제
  > 
  > 프롬프트가 모든 종목에 **고정 폭**(약세 무효화 +4~8%, 강세 손절 -5~8%)을 쓰는데, 종목별 **통상 2주 변동폭은 2.4%~13.3% 로 5배 넘게 갈린다**(실측 80건).
  > 
  > 그 결과 변동성 큰 종목일수록 무효화 라인이 노이즈에 잠긴다 — 논거가 깨져서가 아니라 **평소 움직임만으로 발동**한다:
  > 
  > | 종목 | 통상 2주 변동 | 무효화폭 | |
  > |---|---|---|---|
  > | SK하이닉스 | ±14.6% | ±8.0% | **0.55배 — 노이즈 안** |
  > | 삼성전기 | ±11.8% | ±7.0% | **0.59배 — 노이즈 안** |
  > | 두산에너빌리티 | ±7.5% | ±6.2% | **0.83배 — 노이즈 안** |
  > 
  > 반대로 제일기획(통상 ±2.6%)에는 고정 4~8% 가 통상 변동폭의 1.5~3배라 사실상 발동하지 않는다. 터치 채점 82건 중 47건(57%)이 목표·무효화를 둘 다 터치해 두 라인이 변별력을 잃은 것도 같은 뿌리다.
  > 
  > ## 변경
  > 
  > - **`PriceLevels.typicalMove` 신설** — 1주/2주/1개월 |수익률| 중앙값을 과거 1년 겹치는 창에서 **직접** 측정해 프롬프트 레벨 블록에 주입.
  > - **프롬프트의 고정 % 가이드를 변동성 상대 기준으로 교체.** 통상 변동폭보다 좁게 잡으려면 왜 노이즈가 아닌 구조적 경계인지(매물대·직전 저점) reasoning 에 근거를 대게 한다.
  > - **`checkStopNoiseBand`** — 라인이 통상 변동폭 안이면 **기록만** 한다(`stop_noise_warning`, 강제 안 함). 매물대 같은 구조적 경계면 좁아도 정당할 수 있어서다. 재진입 앵커(#377)와 같은 "계측 먼저, 필요하면 승격" 패턴.
  > 
  > ### ATR×√N 은 검증에서 탈락시켰다
  > 
  > | 공식 | 실측 2주 변동 / 예측 |
  > |---|---|
  > | 일간 ATR% × √10 | **0.29배** (3.4배 과대추정) |
  > | **기간 맞춰 직접 측정** | **1.30배** ← 채택 |
  > 
  > ATR 은 변동성 급등 직후 과거를 보느라 부푼다(삼성전자 7/29 일중 범위 21%, 일간 ATR 11.55%). √10 배로 늘리면 2주 기대 변동폭이 28.9% 가 되어, 그 밖에 라인을 두라고 하면 **영원히 발동하지 않는다.** `lib/signal/levels/atr.ts` 를 쓰려던 초기 계획을 보정 실패로 폐기했다.
  > 
  > ## 검증 — 라이브 9종목
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 동시 터치율 추이 관측 — 57% 에서 내려가는지가 이 변경의 실제 성패
  - 배수 상한 필요 여부 판단(과도하게 넓은 라인)
  - **signal_score 역상관 검증용 표본 보충 진행 중** — 고득점 종목을 겨냥해 7건 추가(60점 이상 12건 → 20건, 70점 이상 1건 → 4건). w1 채점은 5영업일 뒤

### 2026-07-31 — refactor(copy): '무효화' → '재검토' — 뜻이 바로 읽히는 말로 교체 + 라벨 단일화 (#379)

- **slug**: `chore/rename-invalidation-copy` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/379
- **요약**: refactor(copy): '무효화' → '재검토' — 뜻이 바로 읽히는 말로 교체 + 라벨 단일화
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 차트의 **"무효화 라인"**이 한 번에 이해되지 않는다는 피드백. **무엇이** 무효가 되는지가 드러나지 않는 게 원인이다.
  > 
  > 이 선의 실제 의미는 *"여기까지 오르면 약세로 본 근거가 깨지므로 판단을 다시 봐야 하는 가격"* 이라, 화면에서는 **"재검토 가격"** 으로 부른다. 강세 쪽 **"손절"** 은 익숙한 말이라 그대로 둔다.
  > 
  > ## 화면 문구 변경 (5곳)
  > 
  > | 위치 | 전 | 후 |
  > |---|---|---|
  > | 차트 우측 축 알약 | `무효화 353,927` | `재검토 353,927` |
  > | AI 패널 레벨 | `무효화` | `재검토 가격` |
  > | /analyze 카드 배지 | `무효화` | `재검토 필요` |
  > | 배지 마우스오버 | "무효화 라인 … 약세 판단 근거가 깨졌어요. 재분석을 권해요." | "재검토 가격 … 약세로 본 근거가 깨졌어요. 다시 분석해 보세요." |
  > | 재분석 배너 | `무효화 라인 부근이에요` | `재검토 가격 부근이에요` |
  > | 단타 판독 필드 | `무효화가` | `재검토가` |
  > 
  > 차트 알약은 3자로 길이가 같아 레이아웃 영향이 없다.
  > 
  > ## 라벨 단일화
  > 
  > 같은 `role → 라벨` 매핑이 **차트 축 라벨 2곳 + 판정 스트립**에 하드코딩돼 있었다. 문구를 바꾸는 김에 `AI_LEVEL_ROLE_LABEL` 로 copy 계층에 모은다 — 다음에 문구가 갈라지지 않는다.
  > 
  > 내부 role 명 `invalidation` 은 **도메인 개념어라 유지**한다. AGENTS.md 상 UI 문구는 `lib/copy/` 가 담당하므로, 개념어와 표시어를 분리하는 게 구조에 맞다.
  > 
  > ## PM 프롬프트 용어도 맞췄다
  > 
  > 프롬프트가 이 레벨을 "무효화" 라 부르면 **모델이 `short_term_outlook` 등 사용자에게 보이는 텍스트에 그대로 써서** 화면 표기와 어긋난다. 서술형 텍스트에서는 "재검토 가격" 을 쓰도록 명시했다.
  > 
  > ## 이름 충돌 해소
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 하영님 브라우저에서 차트 알약·카드 배지 육안 확인 (자가 PR 이라 실질 오버사이트가 사용자 확인)

### 2026-08-03 — feat(intraday): AI 단타 판단 고도화 1주차 — 선행 정보 주입 + conviction 천장 제거 + 관측 창 (#380)

- **slug**: `hylee/intraday-improvement-week1` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/380
- **요약**: feat(intraday): AI 단타 판단 고도화 1주차 — 선행 정보 주입 + conviction 천장 제거 + 관측 창
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을
  > 
  > AI 단타 판단의 **신뢰도 개선 1주차** — 선행 정보 주입(I1~I3), conviction 인공 천장 제거, 관측 가능성 확보. 라이브 3거래일 검증 완료.
  > 
  > > ⚠️ **수익성을 주장하지 않는다.** 이 PR의 범위는 **판단 품질의 구조적 결함 제거 + 측정 가능하게 만들기**다. 수익 판정은 20~30 라운드트립 누적 후(현재 21건).
  > 
  > ## 왜
  > 
  > 기존 judge 는 942회 실질 100% HOLD → 컷을 65로 열었더니 이번엔 **conviction 이 62-64 에 47% 밀집하고 65를 못 넘는 인공 천장**이 생겨 실매매가 사실상 0이었다. 원인은 프롬프트가 `높은 확신(65↑)` 으로 **컷 숫자를 못 박은 것**(코드 컷은 58인데 LLM 은 65 기준으로 판단 = 서로 다른 기준).
  > 
  > ## 핵심 변경
  > 
  > | # | 변경 | 효과(실측) |
  > |---|---|---|
  > | I1 | 일봉 흐름 컨텍스트 주입(MA 배열·MACD 교차·RSI·20일 위치) | rationale 에 “역배열 일봉이라 A+ 아님” 등 반영 |
  > | I2 | A+ 셋업 우선순위 + 거부권 + 충돌 해소 규칙 | “절반 좋고 절반 나쁨”을 관망으로 정직 판정 |
  > | I3 | 수급 선행(체결강도·호가 잔량) judge 주입 | “수급 확인/확인 실패” 로 확신 조정 |
  > | — | **밴드 재배치 + 컷 숫자 제거** (A+ 75~89 · 단일근거 60~74 신설) | 62-64 **25%→2%**, 최대 **65→80**, A+ 밴드 **첫 사용** |
  > | — | BUY 컷 65→58 | 실매매 **0 → 21 라운드트립** |
  > | — | **약세 레짐 관측 창** — 사전 게이트만 개방 | AI 호출률 35%→**73%**. **사후 레짐 veto 무변경**이라 하락장 진입 위험 불변 |
  > | — | 오답노트 규칙 문구에서 코드 컷 참조 제거 | 컷을 바꿔도 규칙 의미가 안 변함 |
  > | — | 오토파일럿 신규 fill 마감 14:00→15:00 | 늦게 시작한 날도 종목 로테이션(하루 33종목 순회) |
  > | — | `scripts/intraday/today.mts` 신규 | 일일 실황 + **비용 분해** + 청산 사유 한 줄 조회 |
  > 
  > ## 검증
  > 
  > QA 리포트: `docs/qa/intraday-improvement-week1.md` (AC 10항목 전부 PASS)
  > 
  > - 전체 **1432 테스트 통과** / tsc 0 / 변경 파일 lint 0 에러 / 프로덕션 빌드 성공
  > - **라이브 3거래일**(7/29·30·31) 실장 운영 — 런타임 에러 **0건**(틱 344·405·290)
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 실매매 **20~30 라운드트립**까지 누적 후 수익성 판정 — 기준은 **순수 가격손익이 왕복비용 0.28%를 넘는가**. 매일 `npx tsx scripts/intraday/today.mts` 로 비용 분해·청산 사유 기록.
  - [ ] 그때까지 컷 58·밴드 구성·손절 폭 **동결**(하루치 눈짐작 튜닝 금지). 손절 확대는 반사실 재시뮬에서 이미 기각(승률 24→38%인데 net −0.86%→−1.44% 악화).
  - [ ] 계속 0 근처면 컷 튜닝이 아니라 **4축 신호·판단 토대 재설계**로 피벗(2모델 교차검증 결론과 합류).
  - [ ] 오답노트 필수화 작업과의 결합 후 conviction 분포 재확인(규칙이 하방으로만 작동하므로 재압축 여부 감시).

### 2026-08-04 — feat(intraday): 오답노트 다음 장 활용 고도화 (#381)

- **slug**: `intraday-mistake-note-v2` · **author**: @devbob0701
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/381
- **요약**: feat(intraday): 오답노트 다음 장 활용 고도화
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을
  > 
  > - 16:30 KST 이후 오답노트 review가 당일 원장을 선택하고, 동일 날짜 성공 manifest는 원격 수집 전에 종료합니다.
  > - Compact Memory를 분석가에 중복 주입하지 않고 최종 judge에 포지션 상태별 규칙 1개(최대 160자)만 필수 참고로 제공합니다.
  > - CM hash·규칙 ID·원천 일자와 PRESENTED/APPLIED 상태를 판단 payload에 기록합니다.
  > - PR #380의 컷 숫자 제거·conviction 밴드·약세 레짐 관측 창 설계를 유지한 채 통합했습니다.
  > 
  > ## 검증
  > 
  > - npm test: 1,441 passed / 3 skipped
  > - npm run typecheck: 통과
  > - npm run lint: 오류 0 (기존 경고 2)
  > - npm run intraday:notes:merge: 4 rules / conflicts 0
  > - npm run intraday:notes:validate: VALID / 1,103 chars
  > - npm run build: 성공
  > - 집중 회귀: 34 tests passed
  > 
  > ## 영향
  > 
  > - UI·BFF route·Supabase schema 변경 없음
  > - 런타임 외부 fetch 및 LLM 호출 수 증가 없음
  > - 긴 CM 원문은 payload에 저장하지 않음
  > - 손실킬·15:00 신규 진입 금지·15:20 청산·하드스톱·사후 레짐 veto 유지
  > 
  > ## 다음 작업
  > 
  > - [ ] 20거래일 rolling provider usage와 conviction 분포를 관찰해 prompt 비용 ≤5% 및 재압축 여부 확인
  > - [ ] 최소 100 closed trades·20 ticker-days에서 D+1 OOS expectancy/PF/MDD 검증
  > - [ ] 기준 충족 전 BUY 컷·포지션 비중·손절 한도 자동 상향 금지
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 20거래일 rolling provider usage와 conviction 분포를 관찰해 prompt 비용 ≤5% 및 재압축 여부 확인
  - [ ] 최소 100 closed trades·20 ticker-days에서 D+1 OOS expectancy/PF/MDD 검증
  - [ ] 기준 충족 전 BUY 컷·포지션 비중·손절 한도 자동 상향 금지

### 2026-08-10 — fix(intraday): 과거 내역 페이지네이션 + 실시간 갱신 교착 해소 + 표 버그 3종 (#382)

- **slug**: `hylee/intraday-history-pagination` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/382
- **요약**: fix(intraday): 과거 내역 페이지네이션 + 실시간 갱신 교착 해소 + 표 버그 3종
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > `/intraday` 에서 사용자가 실제로 겪은 3가지 + 그 과정에서 드러난 main red 를 함께 해소한다.
  > 
  > | | 증상 | 원인 |
  > |---|---|---|
  > | **BUG-1** | 종목 펼치면 표 컬럼이 흔들려 "무포지 션"·"5 분" 줄바꿈 | 전폭 `colSpan={13}` 셀이 auto 레이아웃 컬럼 폭 계산에 참여 |
  > | **BUG-2** | 과거 내역이 하루치·종목당 1건만 보임 | 인메모리 창(20건)이 실질 상한 + 행 정체성이 ticker |
  > | **BUG-3** | 오래된 세션 펼치면 상세 404 | 메모리 창 밖이면 `getPaperTradingSessionDetail` 이 null |
  > | **BUG-4** | 단타 시작해도 새로고침 전엔 화면이 안 바뀜 | 폴링 **교착**(아래) |
  > | **BUG-5** | main 테스트 5건 red | 오답노트 규칙 `UNTIL` 판정이 실제 벽시계 |
  > 
  > ### BUG-4 = 교착이었다
  > 
  > ```
  > useIntradayPaperRefresh(runningSessionIds)   ← 페이지의 유일한 갱신 장치
  >   if (ids.length === 0) return;              ← 실행 중 세션을 "이미 알아야" 타이머가 돈다
  >         ↑                                                    │
  >         └──────── 그 목록을 갱신하는 게 이 타이머다 ◄─────────┘
  > ```
  > 
  > 폴러의 입력이 폴러의 산출물이라, 캐시된 목록이 비어 있으면 새 세션을 영영 발견하지 못한다.
  > 오토파일럿이 특히 크게 물렸다 — POST 는 런만 만들고 **자식 세션은 60초 서버 스윕이 나중에** 만들어서,
  > mutation 시점 무효화로는 발견이 구조적으로 불가능하고 지속 폴링만이 유일한 경로였다.
  > 
  > ## 변경
  > 
  > **과거 내역 페이지네이션 (서버)**
  > - `GET /api/paper-trading/sessions/history` 신설 — limit/offset, `limit+1` 오버페치로 `hasMore` 판정(count 쿼리 0회), 오늘(KST) 제외를 서버가 `payload->>startedAt` 으로 처리. 미설정은 200 `configured:false`, 로드 실패는 502.
  > - `getArchivedPaperTradingSessionDetail` — 메모리 창 밖 과거 세션 상세를 저장본에서 복원(5분 TTL 캐시).
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **⚠️ 오답노트 CM.md 재생성 필요(코드 아님)** — 규칙이 전부 `UNTIL:2026-08-04` 로 만료돼 **8/5부터 프로덕션 judge 에 오답노트가 빈 값으로 주입되고 있다**. `npm run intraday:notes:*` 로 재생성해야 기능이 되살아난다. 만료가 조용한 EMPTY 로 흡수되는 구조라 아무도 몰랐다 — 만료 전용 상태(EXPIRED)나 경고 로그를 붙이는 것도 후속 후보.
  - 브라우저 육안 확인 2건: 네트워크 탭에서 `sessions` 가 실행 세션 0개일 때도 30초/2분 주기로 도는지, 오토파일럿 시작 후 새로고침 없이 자식 세션 행이 뜨는지.
  - 자정 롤오버 — `todayKey` 가 마운트 시점 고정이라 탭을 자정 넘겨 열어두면 어제 세션이 "오늘" 그룹에 남는다. 교착과 무관해 이번 범위에서 뺐고, 고치면 날짜별 localStorage 워치 목록이 자정에 초기화되는 동작 변화가 따라붙는다.
  - Vercel 상세 폴링 — `resolveServerOperator()` 가 램다 호스트명이라 모든 세션이 "남의 세션" 판정 → 상세마다 Supabase **증분** 왕복(`refreshForeignSessionTicks` 가 `afterTickIndex` 이후만 읽어 대부분 0행 응답). admin 게이트 1인 사용이라 수용했고, 문제 시 해법은 클라 분기가 아니라 그 함수에 TTL 추가.
  - `positionsBySessionId` — 라우트가 만들고 훅이 노출하는데 컴포넌트 소비처가 0건이다. **쓸 거면** `mergeHistoryPages` 의 병합 비대칭(세션은 첫 페이지 유지, 포지션은 `Object.assign` 이라 마지막 페이지 승리)을 함께 맞추고, **안 쓸 거면 필드를 지우는 쪽**이 두 항목을 한 번에 없앤다.
  - `payload->>startedAt` 이 NULL 인 행 확인 — PostgREST `lt` 필터는 NULL 을 제외하므로 그런 레거시 행이 있으면 과거 내역에서 영원히 안 보인다. 타입상 `startedAt: string` 이라 0건일 가능성이 높으니 **한 줄 조회로 확인만** 하면 항목이 소멸한다.
  - 「다음 판단 예정」 둘째 줄 `aria-label` — 스크린리더에 컬럼 헤더(「최근 판단」) 다음으로 이어져 예정 시각을 과거 판단 시각으로 오독할 수 있다. `title` 은 SR·키보드에 전달되지 않는다. 폴리시 묶음에 태우면 충분.
  - 아카이브 상세 캐시 FIFO — TTL 만료 후 재삽입 시 `Map` 이 기존 삽입 순서를 유지해 자주 보는 세션이 먼저 축출된다. 상한 50이라 실질 영향 없음(관찰 항목).

### 2026-08-23 — docs(signal): 신호 토대 감사 — 4축은 비용을 넘는 예측력이 없음, 단타 자동매매 트랙 종료 (#383)

- **slug**: `hylee/signal-edge-audit` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/383
- **요약**: docs(signal): 신호 토대 감사 — 4축은 비용을 넘는 예측력이 없음, 단타 자동매매 트랙 종료
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을
  > 
  > `lib/signal/` 4축 신호에 **예측력이 있는지** 오프라인으로 감사하고, 그 결과에 따라 **단타·신호 자동매매 트랙을 종료**한다.
  > 
  > 코드 동작 변경 **0건** — 감사 스크립트·리포트만 추가한다. 라이브는 전 기간 동결 상태였다.
  > 
  > ## 왜
  > 
  > Week1 개선(#380) 후 5거래일 실매매 결과: 실현 −192,618원 · 승률 26% · **가격손익 −0.117% vs 비용 0.140%**.
  > 비용을 0으로 해도 지는 구조라, 컷·프롬프트 층이 아니라 **신호층**을 의심할 근거가 됐다.
  > 
  > ## 감사 결과 — 네 번의 독립 검증이 같은 답
  > 
  > | 검증 | 유니버스 | 타임프레임 | 표본 | 결과 |
  > |---|---|---|---|---|
  > | 분봉 감사 | 모멘텀 스크리닝 | 5·15·30·60분 | 20,354관측·27일 | 일자내 IC **−0.176**, 상위십분위 **−0.269%** |
  > | 분봉 OOS | 동일 | 동일 | 49,087관측·21일 | 역방향 재현(IC −0.110, 86% 날 일치) |
  > | 경로 검증 | 동일 | 60분 | 49,059진입 | 배리어 적용 **−0.337%**, 무선별 대조군도 −0.370% |
  > | **일봉 재감사** | **KOSPI 828** | **3·5·10·20일** | **93,136관측·356일** | **정·역 양방향 전부 미달** |
  > 
  > ### ★핵심 발견 1 — 풀링 통계가 몇 주간 판단을 오염시켰다
  > 
  > `signalScore` 풀링 IC **+0.052**(양수!)인데 **일자내 IC −0.176**, 양수인 날 19%.
  > Simpson's paradox — "좋은 날엔 점수도 수익도 높다"는 **날짜 효과**였다.
  > *"sigSpear는 양수인데 왜 잃지?"* 라는 역설의 정체가 이것이었다.
  > 
  > ### ★핵심 발견 2 — 신호는 과거는 정확히 재는데 미래를 예측하지 않는다
  > 
  > | 십분위 | 평균 점수 | ←과거 20일 | 미래 20일→ |
  > |---|---|---|---|
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] **재시도 금지 목록 준수** — 컷 튜닝·프롬프트 개선·손절 확대·물타기·타임프레임 상향·역방향 매매는 전부 검증 후 기각됨. 근거 없이 재시도하지 않는다.
  - [ ] 재검토는 **새 정보원이 오프라인 IC 감사를 통과할 때만** — 체결 미시구조·수급(외국인·기관·프로그램)·공시 이벤트·업종 상대강도. 반드시 **구현 전에** `edge-audit` 로 먼저 거른다.
  - [ ] 순서를 **"입력 후보 → 오프라인 감사 → 통과분만 구현"** 으로 고정. "구현 → 라이브 → 손실 → 분석"을 반복하지 않는다.
  - [ ] 페이퍼트레이딩·오토파일럿 코드는 관측 인프라로 존치(추가 운영 계획 없음). 제거 필요 시 별도 판단.

### 2026-08-23 — docs(analysis): 종료 기록 라이브 최종 집계 — 64 라운드트립, 후반 개선은 유의하지 않음 (#384)

- **slug**: `hylee/closeout-final-tally` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/384
- **요약**: docs(analysis): 종료 기록 라이브 최종 집계 — 64 라운드트립, 후반 개선은 유의하지 않음
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을
  > 
  > 종료 기록(`intraday-track-closeout.md`)에 **라이브 최종 집계**를 추가한다. 문서만 변경(코드 0건).
  > 
  > 종료 결정(#383) 시점에는 27 라운드트립까지만 집계돼 있었다. 이후 미분석분(8/11·13·18·21)을 마저 돌려 **하영 계정 9거래일 전량 64 라운드트립**을 확정했다.
  > 
  > ## 결과
  > 
  > | | 라운드트립 | 실현 | 가격손익 | 비용 | 승률 |
  > |---|---|---|---|---|---|
  > | 전반 7/29~8/7 | 27 | −195,602원 | −0.221% | 0.140% | 19% |
  > | 후반 8/10~21 | 37 | −5,561원 | **+0.133%** | 0.140% | 38% |
  > | **전체** | **64** | **−201,163원** | **−0.005%** | 0.140% | 30% |
  > 
  > ## ★후반 개선은 유의하지 않다
  > 
  > 거래당 가격수익률(비용 제외):
  > 
  > | | n | 평균 | SE | 95% CI |
  > |---|---|---|---|---|
  > | 전반 | 27 | −0.536% | ±0.351% | [−1.223, +0.152] |
  > | 후반 | 37 | +0.168% | ±0.368% | [−0.554, +0.890] |
  > 
  > **차이 +0.704%p ± 0.509, t = 1.38** → 유의하지 않음. 분할 자체도 사후(post-hoc) 구분이다.
  > 
  > ## ★라이브만으로는 애초에 판정 불가
  > 
  > 거래당 표준편차 **2.09%** vs 찾는 엣지 **0.28%** — 신호 대 잡음 **1:7.5**.
  > `t=3` 판정에 **약 540 라운드트립 ≈ 70 거래일(3.5개월)** 이 필요하다.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 종료 상태 유지 — 재시도 금지 목록(컷 튜닝·프롬프트 개선·손절 확대·물타기·타임프레임 상향·역방향 매매) 준수.
  - [ ] 재검토는 §6 조건 충족 시에만 — 새 정보원이 **구현 전** `edge-audit` 오프라인 감사를 통과하거나, 비용 구조(제세금 0.15% 하한)가 바뀔 때.
  - [ ] 향후 어떤 아이디어든 **라이브 손익으로 판정하지 않는다** — 신호대잡음 1:7.5라 수개월이 필요하다. 오프라인 감사가 1차 관문.

### 2026-08-23 — docs(analysis): 잔여 구멍 점검 — 1~2일·변동성 조건부 모두 기각, 고변동 회피 규칙 확보 (#385)

- **slug**: `hylee/closeout-vol-addendum` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/385
- **요약**: docs(analysis): 잔여 구멍 점검 — 1~2일·변동성 조건부 모두 기각, 고변동 회피 규칙 확보
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 무엇을
  > 
  > 종료 기록에 **§5-1 잔여 구멍 점검**을 추가한다. 문서만 변경(코드 0건).
  > 
  > *"지금까지 지표로 보면 더 개선 포인트가 있나?"* 에 추측으로 답하지 않고, **아직 측정하지 않은 구간 두 개를 실제로 쟀다.** 일봉 픽스처 재사용 — **137,313관측 · 484거래일**.
  > 
  > ## 결론: 새로 열리는 문은 없다
  > 
  > ### 구멍 1 — 보유 1~2일 (분봉 60분 ↔ 일봉 3일 사이, 미측정 구간)
  > 
  > | | 1일 | 2일 | 3일 | 5일 | 10일 | 20일 |
  > |---|---|---|---|---|---|---|
  > | 상위십분위 | −0.082 | −0.132 | −0.177 | −0.144 | −0.250 | −0.273 |
  > | 하위십분위 | −0.042 | −0.003 | +0.028 | +0.076 | +0.186 | +0.278 |
  > 
  > 상위는 전 구간 음수. **구멍 없음.**
  > 
  > ### 구멍 2 — 변동성 조건부 ★유망해 보였으나 기각
  > 
  > 총합 음수가 **고변동성이 끌어내린 것**임이 드러났다(일자내 ATR 3분위, 룩어헤드 없음):
  > 
  > | 분위 | ATR | 20일 상위십분위 | **양(+)인 날** | 2024/2025/2026 |
  > |---|---|---|---|---|
  > | 저변동 | 3.0% | **+0.656%** | **56%** | +1.44 / **+0.15** / +1.32 |
  > | 중변동 | 4.9% | **+0.852%** | **47%** | **−0.66** / +0.57 / +1.81 |
  > | 고변동 | 8.1% | −1.320% | 38% | −2.87 / −1.77 / −0.34 |
  > 
  > 평균만 보면 저·중변동이 비용선을 크게 넘는다. **그러나 기각한다**:
  > 
  > 1. 양(+)인 날 **47~56%** — 사전 등록 기준(**≥60%**) 미달, 사실상 동전던지기
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - [ ] 종료 상태 유지. §5 재시도 금지 목록(8항목)과 §6 재검토 조건 준수.
  - [ ] 누군가 *"저변동 종목이면 되지 않을까"* 라고 물으면 §5-1 로 답한다 — 평균이 아니라 **안정성**이 기각 사유임을 함께 전달.
  - [ ] 새 입력(C) 탐색 시에도 판정은 **평균이 아니라 [평균 + 일자 안정성 ≥60% + 연도 일관성]** 3종 세트로.

### 2026-08-23 — feat(analyze): 계정별 분석 카드 분리 + 전 종목 검색 분석 + 미로그인 실행 차단 (#386)

- **slug**: `hylee/analyze-owner-filter` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/386
- **요약**: feat(analyze): 계정별 분석 카드 분리 + 전 종목 검색 분석 + 미로그인 실행 차단
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > `/analyze` 분석 결과 카드가 전 계정 공유였다. `ai_analysis_decisions` 가 ticker PK 라 구조적으로 계정 분리가 불가능했고, 상단 검색은 이미 로드된 목록만 필터링해 "없는 종목을 분석 시작"하는 경로가 없었다.
  > 
  > ## 변경
  > 
  > ### 1. 계정별 카드 분리
  > 
  > PK 를 `ticker` → `(ticker, requested_by)` 복합키로. 계정마다 자기 카드를 남긴다. **"최신 1건만 유지" 정책은 그대로** — 같은 계정이 재분석하면 그 계정 행만 덮어쓴다.
  > 
  > 노출 규칙 2분기:
  > - 로그인 → `requested_by = 내 계정` 행만
  > - 미로그인 → 세션 없이 저장된 분석(`''`) + 데모 종목(삼성전자·SK하이닉스·NAVER)
  > 
  > 소유자 배선:
  > - `enqueue` · 분석 handler 가 세션 이메일 기록. 워커 요청엔 쿠키가 없어 `startProcessing` 이 queue 행에서 소유자를 **서버 조회**한다(요청 body 불신).
  > - 목록 RPC · 인플라이트 큐 · 테제 무효화 배지 · 저장 결론 조회 · 삭제 · 종목명 백필을 모두 같은 뷰어 스코프로 통일.
  > - `run_id` 컬럼 추가 — 한 종목에 여러 계정 행이 생기면 "그 종목의 최신 run" 으로는 남의 분석 토큰이 내 카드에 붙는다. 행이 자기 run 을 들고 있게 한다.
  > 
  > ### 2. 전 종목 검색 → 즉시 분석
  > 
  > 상단 검색을 목록 내 필터 → `StockSearchPicker`(BFF `/api/stock/search` 재사용)로 교체. 선택 즉시 `openFor` — 카드 클릭·재분석 버튼과 같은 진입점. 목록이 비어도 검색은 남는다(첫 분석 진입점). 목록 필터링 코드는 삭제(순감).
  > 
  > ### 3. 미로그인 분석 실행 차단
  > 
  > - `requireProdSessionApi` 신설, `enqueue` 라우트에 적용(prod 한정 401). prod 의 유일한 실행 경로가 enqueue 다(직접 실행 라우트는 Vercel 에서 이미 503). 로컬 dev · 로컬 워커는 localhost 라 통과 — 개발 흐름 · 큐 드레인 무영향.
  > - prod CTA 3곳을 기존 `requested` 스위치에 `authenticated` 를 합쳐 한 번에 숨기고 "로그인하면 분석을 요청할 수 있어요" 안내로 대체. 저장된 결과 열람은 유지.
  > 
  > ## 마이그레이션
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - prod `GOOGLE_OAUTH_*` env 설정 — 미설정이면 `/api/auth/me` 가 전원 `authenticated:false` 라 prod 에서 아무도 분석 요청을 못 한다.
  - 데모 종목(`DEMO_TICKERS`) 노출 확인 — NAVER(035420) 분석 결과 적재 후 미로그인 화면 3종목 라이브 검증.
  - `ai_agent_usage` 는 소유자 컬럼이 없다. 토큰 대시보드(usage 탭)는 여전히 전역 집계 — 계정별 비용 분리가 필요해지면 별도 작업.

### 2026-08-23 — refactor(profile): 마이페이지 mock 걷어내고 실데이터로 교체 (#387)

- **slug**: `hylee/profile-real-data` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/387
- **요약**: refactor(profile): 마이페이지 mock 걷어내고 실데이터로 교체
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 배경
  > 
  > 마이페이지가 거의 전부 mock 이었다 — 김투자 / investor.kim@example.com / PRO 멤버십 / 공격투자형, 총자산 1.425억, 키움·업비트 "연동됨". 가짜 숫자를 진짜처럼 보여주고 있었다.
  > 
  > ## 삭제 — 원천이 없는 섹션
  > 
  > 총자산 히어로 · 자산비중 도넛 · 보유종목 표 · 연동 거래소를 들어냈다. 실계좌 잔고는 조회·분석 전용 스코프라 붙일 계획이 없고, 거래소 연동은 미구현이다. **채울 수 없는 지면을 가짜로 채우느니 비운다.**
  > 
  > | 종류 | 삭제 |
  > |---|---|
  > | components | AssetSection · AssetHero · AssetDonut · HoldingsTable · ConnectedExchangesCard |
  > | mock | portfolio · holdings · exchanges · user |
  > | types | portfolio · holdings · exchanges · user |
  > | 죽은 코드 | `hooks/profile/useQueryHoldings` · `lib/api/profile/holdings` (사용처 0건) + `queryKeys.profile` · `queryConfig.profile` |
  > 
  > ## 교체 — 실제로 계정에 있는 데이터
  > 
  > - **ProfileCard** — `profiles` 테이블(`getProfileBySub`)의 `displayName · email · role · createdAt · status`. 멤버십 티어·투자성향은 스키마에 개념 자체가 없어 제거. 아바타는 Google `picture` 를 세션에 안 실어(sub/email/role 만) 이니셜로 대체. 동작하지 않던 "프로필 수정" 버튼도 제거. DB 조회 실패는 세션 값만으로 축약 프로필(fail-soft) — 로그아웃 진입점이라 DB 가 죽어도 렌더돼야 한다.
  > - **MyAnalysisSummary** — analyze-owner-cards 로 계정별 분리된 AI 판정 이력 상위 3건. `useQueryAIDecisions` 재사용이라 `/analyze` 와 캐시 공유(이동 시 재요청 0).
  > - **MyStocksSummary** — 관심종목 · 최근 본 종목. ⚠️ 둘 다 **브라우저 로컬 저장**이라 계정이 아니라 기기에 묶인다. 오해 없게 "이 기기에만 저장돼요" 안내를 함께 둔다.
  > 
  > ## 설정 메뉴 정리
  > 
  > 알림 · 보안 · 결제는 `href` 도 핸들러도 없어 눌러도 아무 일이 없었다. 화면에 있는데 안 움직이는 행은 mock 과 같은 종류의 거짓말이라 제거. 남은 항목은 전부 동작한다 — 테마 토글 · 성적표 · 유저관리 · 로그아웃.
  > 
  > `lib/mock/profile/menuItems` 는 mock 이 아니라 고정 구성이라 `lib/types/profile/menuItemsConfig` 로 이관.
  > 
  > ## 검증
  > 
  > - `npx tsc --noEmit` 통과 / `npx eslint` 에러·경고 0
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `components/profile/` 폴더가 유저 프로필 컴포넌트와 **종목 상세 페이지 컴포넌트**(StockDailyChart · StockHeader · CompanyOverview · DisclosureList 등 15개)를 같이 담고 있다. "profile" 이 두 뜻으로 쓰여 혼란스러움 — `components/stock-detail/` 분리 검토.
  - 관심종목·최근 본 종목 서버 영구화(계정 귀속). `useWatchlistTickers` 가 저장소 중립이라 시그니처 유지한 채 store 만 교체 가능.
  - 알림·보안·결제 설정이 실제로 필요해지면 기능과 함께 메뉴 복원.

### 2026-08-23 — fix(auth): 특권 경로는 쿠키 대신 DB 등급 대조 + 세션 7일 (#388)

- **slug**: `hylee/live-role-check` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/388
- **요약**: fix(auth): 특권 경로는 쿠키 대신 DB 등급 대조 + 세션 7일
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 문제
  > 
  > 세션 쿠키에 발급 시점 `role` 이 구워져 있고 `status` 는 아예 실리지 않는다. 그래서 **강등·승인취소가 기존 쿠키에 반영되지 않고**, 강등된 관리자가 쿠키 만료(30일)까지 관리자 API 를 계속 쓸 수 있었다. 서버가 남의 쿠키를 지울 방법은 없으므로, **특권을 판정하는 쪽이 요청 시점에 DB 를 확인**하도록 바꾼다.
  > 
  > ## B — 특권 경로 라이브 조회
  > 
  > `lib/server/auth/liveRole` 신설. 세션 `sub` 로 `profiles` 를 조회해 현재 `role`·`status` 를 돌려주고, 특권 판정(`hasLivePrivilege`)은 `approved` + 등급 위계를 함께 본다.
  > 
  > 적용 지점:
  > - `apiGuard` 3함수 — `requireAdminApi` · `requireProdAdminApi` · `requireSuperadminApi`
  > - `serverGuard.hasServerRole` — `/intraday` · `/intraday/[sessionId]` · `/dashboard/scorecard` · `/admin`
  > - `app/api/admin/*` 3종의 인라인 게이트를 공용 가드로 통합(중복 제거)
  > - `/api/auth/me` 도 DB 등급 반환 — 강등된 관리자에게 관리자 메뉴가 계속 보이던 **UI 불일치** 해소
  > - `/profile` 관리자 메뉴도 조회된 프로필 기준으로 판정
  > 
  > **실패 정책**: 스토어 미설정(로컬 dev)은 세션 폴백(개발 무마찰), 스토어 오류·행 없음은 **거부(fail-closed)** — 설정됐는데 확인이 안 되면 열지 않는다.
  > 
  > **적용 범위는 저빈도 특권 경로만**. 일반 조회 API 와 Edge 게이트(`proxy.ts`)는 그대로 둔다 — 게이트는 "네트워크 I/O 0"(AC-15)이 명시적 설계 원칙이고, cron·스케줄러·워커는 HTTP 를 타지 않고 `lib/server` 를 직접 import 하므로 영향이 없다.
  > 
  > ## A — 세션 수명 30일 → 7일
  > 
  > 일반 조회 API 는 여전히 쿠키 유효기간만큼 열리므로, 그 잔여 노출 창을 좁힌다.
  > 
  > ## 검증
  > 
  > 실계정을 **하나도 바꾸지 않고** 강등을 재현했다 — 일반 유저(`DB role=user`)의 `sub` 로 `role: "superadmin"` 을 구운 **정상 서명 쿠키**를 만들면 "강등됐는데 옛 쿠키를 들고 있는 상태"와 동일하다.
  > 
  > | 검사 | 강등 상황 | 정상 superadmin |
  > |---|---|---|
  > | `/api/admin/users` | **403** | 200 |
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **남는 노출(설계상 수용)**: 일반 조회 API 는 그대로라 승인취소된 유저가 쿠키 만료(7일)까지 데이터 열람 가능. 즉시 전면 차단이 필요해지면 KV revocation 마커 + Edge 게이트 대조로 확장(= 게이트 I/O 0 원칙을 깨는 결정이라 별도 판단 필요).
  - 세션 슬라이딩 갱신(만료 임박 시 재서명) — 7일 재로그인이 번거로우면 검토.

### 2026-10-18 — fix(scorecard): 멈춘 AI 판정 채점을 매 영업일 예약 실행으로 복구 (#390)

- **slug**: `scorecard-schedule-restore` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/390
- **요약**: fix(scorecard): 멈춘 AI 판정 채점을 매 영업일 예약 실행으로 복구
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > AI 판정 채점이 2026-07-27 부터 멈춰 있던 문제를 복구한다.
  > 
  > - **원인**: #371 이 "장 마감 후 자동 호출 중지" 정책으로 `flow-snapshot.yml` 의 예약(schedule)을 제거했다. 채점(backfill → relativeRunScoring → 터치 스캔)이 같은 디스패처에 묶여 있어 함께 멈췄다. 마지막 예약 실행 2026-07-27, 이후 `signal_scorecard` pending 50건 누적(7월 진입분 40건 포함).
  > - **변경**
  >   - `.github/workflows/score-decisions.yml` 신규 — 평일 17:10 KST(08:10 UTC) 예약 + 수동 실행. `/api/cron/score-decisions` 만 호출한다.
  >   - `app/api/cron/score-decisions/route.ts` — 터치 스캔(`runTouchScan`) 단계를 채점 뒤에 추가(독립 try/catch). flow-snapshot 디스패처와 같은 채점 범위를 유지한다.
  > - **유지**: `flow-snapshot`(수급 스냅샷)은 수동 실행 그대로. 단타 자동 호출 정책과 무관 — 채점은 pending 행의 일봉 종가만 하루 1회 조회한다.
  > 
  > ## 확인
  > - 2026-10-18 `flow-snapshot` 수동 실행 2회로 밀린 pending 을 소진(배치 60건 상한). 1회차 응답: `scoring.scored=122 errors=0`, `touch.scanned=1`.
  > - `tsc --noEmit`, `eslint` 통과.
  > 
  > ## 리스크
  > - #371 의 "Supabase Egress 긴급 차단" 맥락과 충돌하는지 #371 작성자 확인 필요. 채점은 pending 부분 인덱스로 최대 60행 조회·갱신이라 egress 영향은 작다고 본다.
  > 
  > ## 다음 작업
  > - 오픈베타 전환 기준(방향별 적중률 ≥ 같은 기간 찍기 비율 + 10%p, 방향별 50건 이상) 측정을 정기화한다.
  > - AI 판정이 UNDERWEIGHT 로 쏠림(130건 중 79건, BUY·SELL 0건) — 강한 방향 판단 회피 문제를 별도 과제로 다룬다.
  > - 분석량 감소(8월 7건·9월 1건·10월 0건)로 표본이 쌓이지 않는다.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 오픈베타 전환 기준(방향별 적중률 ≥ 같은 기간 찍기 비율 + 10%p, 방향별 50건 이상) 측정을 정기화한다.
  - AI 판정이 UNDERWEIGHT 로 쏠림(130건 중 79건, BUY·SELL 0건) — 강한 방향 판단 회피 문제를 별도 과제로 다룬다.
  - 분석량 감소(8월 7건·9월 1건·10월 0건)로 표본이 쌓이지 않는다.

### 2026-10-18 — fix(scorecard): 멈춘 AI 판정 채점을 매 영업일 예약 실행으로 복구 (#390)

- **slug**: `scorecard-schedule-restore` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/390
- **요약**: fix(scorecard): 멈춘 AI 판정 채점을 매 영업일 예약 실행으로 복구
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > AI 판정 채점이 2026-07-27 부터 멈춰 있던 문제를 복구한다.
  > 
  > - **원인**: #371 이 "장 마감 후 자동 호출 중지" 정책으로 `flow-snapshot.yml` 의 예약(schedule)을 제거했다. 채점(backfill → relativeRunScoring → 터치 스캔)이 같은 디스패처에 묶여 있어 함께 멈췄다. 마지막 예약 실행 2026-07-27, 이후 `signal_scorecard` pending 50건 누적(7월 진입분 40건 포함).
  > - **변경**
  >   - `.github/workflows/score-decisions.yml` 신규 — 평일 17:10 KST(08:10 UTC) 예약 + 수동 실행. `/api/cron/score-decisions` 만 호출한다.
  >   - `app/api/cron/score-decisions/route.ts` — 터치 스캔(`runTouchScan`) 단계를 채점 뒤에 추가(독립 try/catch). flow-snapshot 디스패처와 같은 채점 범위를 유지한다.
  > - **유지**: `flow-snapshot`(수급 스냅샷)은 수동 실행 그대로. 단타 자동 호출 정책과 무관 — 채점은 pending 행의 일봉 종가만 하루 1회 조회한다.
  > 
  > ## 확인
  > - 2026-10-18 `flow-snapshot` 수동 실행 2회로 밀린 pending 을 소진(배치 60건 상한). 1회차 응답: `scoring.scored=122 errors=0`, `touch.scanned=1`.
  > - `tsc --noEmit`, `eslint` 통과.
  > 
  > ## 리스크
  > - #371 의 "Supabase Egress 긴급 차단" 맥락과 충돌하는지 #371 작성자 확인 필요. 채점은 pending 부분 인덱스로 최대 60행 조회·갱신이라 egress 영향은 작다고 본다.
  > 
  > ## 다음 작업
  > - 오픈베타 전환 기준(방향별 적중률 ≥ 같은 기간 찍기 비율 + 10%p, 방향별 50건 이상) 측정을 정기화한다.
  > - AI 판정이 UNDERWEIGHT 로 쏠림(130건 중 79건, BUY·SELL 0건) — 강한 방향 판단 회피 문제를 별도 과제로 다룬다.
  > - 분석량 감소(8월 7건·9월 1건·10월 0건)로 표본이 쌓이지 않는다.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 오픈베타 전환 기준(방향별 적중률 ≥ 같은 기간 찍기 비율 + 10%p, 방향별 50건 이상) 측정을 정기화한다.
  - AI 판정이 UNDERWEIGHT 로 쏠림(130건 중 79건, BUY·SELL 0건) — 강한 방향 판단 회피 문제를 별도 과제로 다룬다.
  - 분석량 감소(8월 7건·9월 1건·10월 0건)로 표본이 쌓이지 않는다.

### 2026-10-18 — fix(scorecard): 채점 적중·빗나감 색을 등락색과 분리 (#391)

- **slug**: `scorecard-outcome-color` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/391
- **요약**: fix(scorecard): 채점 적중·빗나감 색을 등락색과 분리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 채점 결과 색이 등락색(상승 빨강·하락 파랑)과 겹쳐 "이 판단이 맞았나"가 "올랐나/내렸나"로 읽히던 문제를 고친다.
  > 
  > - `/analyze` 카드 채점 배지: '적중'이 `text-accent-vivid`(#1d4ed8) — `signal-down`(하락 파랑)과 같은 hex. 강세 판정의 "1주 적중"이 하락처럼 보였다.
  > - `/dashboard/scorecard` 표: 적중=`signal-up` 빨강, 미적중=`signal-down` 파랑 — 약세 판정 적중이 상승색으로 칠해졌다.
  > 
  > ## 변경
  > - DESIGN.md(`docs/design/finsight-redesign.md`)에 방향 무관 토큰 `outcome-hit` 추가 — 라이트 #166534 / 다크 #4ade80. `npm run design:sync` 로 `tailwind.theme.json`·`app/theme-vars.css` 재생성.
  > - 적중 = `text-outcome-hit`, 빗나감·미적중 = `text-warn` 로 카드와 표 통일.
  > - `signal-done`(#12b76a) 은 흰 배경 대비 2.6:1 이라 글자색 부적합 → 새 토큰(대비 7.1:1)으로 분리. warn 은 6.0:1.
  > 
  > ## 확인
  > - `tsc --noEmit`, eslint(변경 2파일), vitest(components/scorecard·analyze 18건) 통과.
  > - `next build` 통과, 빌드 CSS 에 `.text-outcome-hit{color:var(--fs-outcome-hit)}` 및 라이트/다크 변수 방출 확인.
  > - `design.md lint` errors 0 (warnings 37→38, 추가분은 기존과 같은 orphaned-tokens 류).
  > 
  > ## 다음 작업
  > - 브랜드 8단계 05(신뢰) 진행 — 채점 기록 축적 과정 자체를 신뢰 증거로 설계.
  > - 적중률 자체가 아직 찍기 수준(2주 BUY 40% vs 기준 45%) — AI 판정 품질(UNDERWEIGHT 쏠림) 개선 과제.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 브랜드 8단계 05(신뢰) 진행 — 채점 기록 축적 과정 자체를 신뢰 증거로 설계.
  - 적중률 자체가 아직 찍기 수준(2주 BUY 40% vs 기준 45%) — AI 판정 품질(UNDERWEIGHT 쏠림) 개선 과제.

### 2026-10-18 — feat(scorecard): 성적표에 오픈베타 전환 기준 표시 (#392)

- **slug**: `scorecard-direction-gate` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/392
- **요약**: feat(scorecard): 성적표에 오픈베타 전환 기준 표시
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > `/dashboard/scorecard`(운영자 전용) 상단에 **오픈베타 전환 기준** 판정을 표시한다. 기준을 매번 수동 스크립트로 재지 않고, 매일 채점 cron 결과로 늘 최신 상태를 본다.
  > 
  > **기준 (2026-10-18 확정)**
  > - horizon 2주(10영업일).
  > - 강세군(BUY·OVERWEIGHT) 적중 = 2주 수익률 > 0, 약세군(SELL·REDUCE·UNDERWEIGHT) 적중 = 수익률 < 0.
  > - 찍기 점수 = 같은 표본 전체(HOLD 포함) 중 그 방향으로 움직인 비율. 고정 50% 는 장세에 따라 찍기로도 넘기 때문.
  > - 방향별 적중률 ≥ 찍기 점수 + 10%p, 방향별 50건 이상 → 통과. 두 방향 모두 통과해야 전체 통과.
  > 
  > ## 변경
  > - `lib/server/scorecard/constants.ts` — `OPEN_BETA_HORIZON`·`OPEN_BETA_MARGIN_PP`·`OPEN_BETA_MIN_N`.
  > - `lib/server/scorecard/summarize.ts` — 순수 함수 `summarizeDirectionGate`. 경계(+10%p) 부동소수 오차(9.999…) 반올림 처리.
  > - `lib/types/scorecard/scorecard.ts` — `DirectionGate`/`DirectionGateSide`, `ScorecardSummaryResponse.directionGate`.
  > - `app/api/scorecard/summary/route.ts` — 응답에 `directionGate` (미설정이면 null). admin 게이트 그대로.
  > - `components/scorecard/DirectionGatePanel.tsx` 신규 + `ScorecardContainer` 상단 배치. 판정 색 = 통과 `outcome-hit` / 미달 `warn` / 표본 부족 muted (등락색 미사용).
  > 
  > ## 확인
  > - vitest scorecard 146건 통과(신규 3건: 찍기 점수 산출·50건/+10%p 경계·미채점/수익률 0/null 처리). tsc·eslint 통과.
  > - 실데이터 130행으로 함수 실행 → 강세 20건 40% vs 찍기 45% (−4.6%p, 표본 부족) · 약세 101건 57% vs 55% (+2.0%p, 미달) → 전체 미달. 수동 측정값과 일치.
  > 
  > ## 한계
  > - 찍기 점수는 전 기간 풀링(진입 주 매칭 아님) — 국면이 섞이면 왜곡 가능. 코드에 `ponytail:` 주석으로 업그레이드 경로 명시.
  > 
  > ## 다음 작업
  > - AI 판정 품질: UNDERWEIGHT 쏠림(130건 중 79건)과 강세 판정 부족으로 강세군 50건 도달이 멀다.
  > - 카드 채점 배지 부착률(20장 중 14장) 원인 확인.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - AI 판정 품질: UNDERWEIGHT 쏠림(130건 중 79건)과 강세 판정 부족으로 강세군 50건 도달이 멀다.
  - 카드 채점 배지 부착률(20장 중 14장) 원인 확인.

### 2026-10-18 — docs(analysis): AI 방향 품질 진단·새 입력 감사 + 오픈베타 조건 재정의 (#393)

- **slug**: `ai-direction-quality-diagnosis` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/393
- **요약**: docs(analysis): AI 방향 품질 진단·새 입력 감사 + 오픈베타 조건 재정의
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 종목 AI 종합분석의 "오른다/내린다" 기조 적중 격차를 진단하고, 새 입력 후보를 오프라인 감사했다. **앱 동작 변경 없음** — PRD·사전 등록·결과 문서, 오프라인 스크립트, 순수 계산 모듈만.
  > 
  > ## 결론
  > - **Phase 1 진단** (`docs/analysis/ai-direction-diagnosis-2026-10-18.md`, 130행): 방향 예측력 없음(ρ = −0.003), 베타 착시 +12.4%p, 약세 판정은 이미 크게 빠진 종목(직전 20일 중앙값 −15.4%)에 몰림. 국면 추종·레짐 veto 원인은 기각.
  > - **E-2 새 입력 감사** (`docs/analysis/new-input-audit-result.md`, 12.5만 관측): 수급·업종 상대강도·공시 8개 후보 중 발견 구간 통과 **0**.
  > - **결정 (PRD §10, 사용자 확정)**: AI 종합분석 포지셔닝을 "방향 예측" → "근거 정리·가격 레벨 안내"로 전환. 오픈베타 조건 = **판정 정직성 5항목**(무효화 라인 보유율 ≥ 95%, 인용 가격 레벨 창작 0, 채점 워크플로 4주 무실패, 채점 배지 부착률 ≥ 95%, 적중·수익 문구 0). 방향 적중 게이트는 참고 지표로 강등.
  > 
  > ## 변경
  > - `docs/prd/ai-direction-quality.md` — PRD + §10 결정 기록.
  > - `docs/analysis/ai-direction-diagnosis-preregistration.md` → `…-2026-10-18.md` (사전 등록이 결과보다 먼저 커밋, 이후 수정 0).
  > - `docs/analysis/new-input-audit-preregistration.md` → `new-input-audit-result.md` (동일).
  > - `scripts/scorecard/direction-diagnosis.mts`, `lib/server/scorecard/directionDiagnosis.ts` + 테스트 20건 — Supabase GET 전용, `summarizeDirectionGate` 재사용.
  > - `scripts/signal/collect-flow.mts`, `scripts/signal/new-input-audit.mts` — KIS 조회 전용 수집·감사. 캐시 `scripts/signal/__flow__/` gitignore.
  > 
  > ## 단일 PR 룰
  > PRD §8-2 는 단계별 PR 을 계획했으나, 결정으로 Phase 0·2·E-1 이 보류돼 이 PR 하나로 시리즈를 닫는다.
  > 
  > ## 다음 작업
  > - `/dashboard/scorecard` 에 오픈베타 조건 5항목(판정 정직성) 자동 표시 패널 — 방향 적중 패널은 참고로 강등.
  > - 사용자 노출 카피 점검: 적중·수익 주장 문구 0 확인(조건 5).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `/dashboard/scorecard` 에 오픈베타 조건 5항목(판정 정직성) 자동 표시 패널 — 방향 적중 패널은 참고로 강등.
  - 사용자 노출 카피 점검: 적중·수익 주장 문구 0 확인(조건 5).

### 2026-10-18 — fix(scorecard): '실측 적중률' 배지·보정 API 를 관리자 전용으로 (#394)

- **slug**: `calibration-admin-only` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/394
- **요약**: fix(scorecard): '실측 적중률' 배지·보정 API 를 관리자 전용으로
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 오픈베타 조건 5 "사용자 노출 카피에 적중률·수익 보장 문구 0"(PRD `ai-direction-quality` §10-1) 점검 결과 위반 1곳을 고친다.
  > 
  > - AI 분석 패널(VerdictHero `.v-meta`)의 **"실측 적중률 N% (n=…)" 배지**가 일반 사용자에게 보였다. 집계 적중률은 운영자 지표다(사용자가 그걸로 할 행동이 없음 — 성적표를 운영자 전용으로 둔 2026-10-18 결정과 같은 원칙).
  > - 그 데이터 API `/api/scorecard/calibration` 은 권한 검사 없이 매 호출 채점 원장 전체를 읽었다(Supabase egress).
  > 
  > ## 변경
  > - `app/api/scorecard/calibration/route.ts` — `requireAdminApi` 게이트(비관리자 403, 원장 조회 전에 차단).
  > - `hooks/scorecard/useConfidenceCalibration.ts` — `useMe().isAdmin` 일 때만 조회. 비관리자는 `null` → 배지 미표시(기존 "데이터 없음" 경로 그대로, 무회귀). 호출처 3곳(AIAnalysisPanel·SavedDecisionView·ProdAnalysisQueueCard)은 훅 한 곳에서 일괄 적용.
  > - 라우트 테스트 2건(비관리자 403 + 원장 미조회 / 관리자 200).
  > 
  > ## 점검했지만 유지
  > - `/analyze` 카드의 "1주 적중 / 2주 빗나감" — 개별 판정의 채점 결과(정직성 표시). 유지.
  > - "신뢰도 상·중·하" — 모델 자기 평가 등급이지 적중률 주장 아님. 다만 거의 항상 '중'이라 정보 가치 낮음(별도 과제, 결정론 산출 권고 유지).
  > - 성적표 메뉴 — 이미 admin 게이트(`app/(main)/profile/page.tsx`).
  > - 단타 문구 — "수익 보장 아님" 고지 존재.
  > 
  > ## 확인
  > - vitest(app/api/scorecard, hooks/scorecard) 통과, `tsc --noEmit`·eslint 통과.
  > 
  > ## 다음 작업
  > - `/dashboard/scorecard` 에 오픈베타 조건(판정 정직성 5항목) 패널 — 방향 적중 패널은 참고로 강등.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - `/dashboard/scorecard` 에 오픈베타 조건(판정 정직성 5항목) 패널 — 방향 적중 패널은 참고로 강등.

### 2026-10-18 — feat(scorecard): 성적표에 오픈베타 조건(판정 정직성) 패널 (#395)

- **slug**: `open-beta-conditions-panel` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/395
- **요약**: feat(scorecard): 성적표에 오픈베타 조건(판정 정직성) 패널
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 운영자 전용 `/dashboard/scorecard` 최상단에 **오픈베타 조건 (판정 정직성)** 패널을 추가했다. 근거는 `docs/prd/ai-direction-quality.md` §10-1(2026-10-18 확정된 5항목)이다. 경량 흐름이라 새 PRD는 쓰지 않았다. 기존 `DirectionGatePanel` 은 패널 아래로 내리고 제목을 "방향 적중 (참고 지표)"로 바꿨으며, "오픈베타 조건이 아니에요" 안내를 붙였다.
  > 
  > | # | 항목 | 방식 | 통과 기준 |
  > |---|---|---|---|
  > | 1 | 무효화 라인 보유율 | 자동 | 최근 28일(entry_date, KST) 진입한 BUY·OVERWEIGHT·SELL·REDUCE·UNDERWEIGHT 중 `stopLossPct != null` ≥ 95%. 표본이 0건이면 판정 보류 |
  > | 2 | 인용 가격 레벨 창작 0 | 수동 | 안내만 표시: "최근 분석 10건 표본 감사" |
  > | 3 | 채점 연속성 | 자동 (**대리 지표**) | `readScorecardCronMeta()` 의 마지막 실행이 `ok` 이고 오늘(KST) 기준 3영업일 이내 |
  > | 4 | 채점 배지 부착률 | 자동 | `updated_at` 이 16일 이상 지난 KR 카드 중 `resolveDecisionOutcome` 결과가 non-null 인 비율 ≥ 95% |
  > | 5 | 적중률·수익 주장 0 | 수동 | 안내만 표시: "최근 점검 PR #394(2026-10-18)" (카피 상수) |
  > 
  > **3번은 대리 지표다.** PRD 원문은 "최근 4주 `score-decisions` 워크플로 실패 0" 이다. 서버에서 GitHub API를 부르지 않으려고 KV 헬스 마커로 대신 판정한다. 마커에는 마지막 1회 실행만 남기 때문에, 중간에 실패했다가 회복한 경우는 잡지 못한다. 원 정의는 계속 `gh run list` 로 수동 확인해야 한다. 이 내용은 패널 설명 문구에 적었고, PRD §10-1 표의 3번 측정 칸도 이 정의로 바꿨다.
  > 
  > 헤드라인 규칙은 이렇다. 자동 3항목이 모두 통과면 "자동 항목 통과 · 수동 2항목 확인 필요", 하나라도 미달이면 "미달 N항목", 미달은 없고 보류나 확인 불가가 있으면 "판정 보류 N항목". 색은 통과 `text-outcome-hit`, 미달 `text-warn`, 보류·확인 불가·수동 `text-text-muted` 를 쓴다. 등락색은 쓰지 않았다.
  > 
  > ## 구조
  > - `lib/server/scorecard/openBetaConditions.ts` — 순수 함수 3개와 묶음 함수 1개. `now` 를 인자로 받아 결과가 결정론적이다. 영업일 계산은 기존 `businessDaysBetween` 을 재사용했다(주말만 제외하고, 공휴일은 3영업일 여유로 흡수). KST 날짜를 로컬 자정으로 바꿔 넘기므로 실행 TZ와 상관없다(테스트를 TZ=UTC·LA에서도 통과시킴).
  > - `lib/stock/decisionOutcome.ts` — `toOutcomeCandidate(ScorecardRow)` 를 추가했다. 이미 로드한 원장 행을 후보로 재사용하기 위해서다. route 의 attachOutcome 은 매핑을 route 안에 두지 않고 `getRecentOutcomeRows`(raw projection)에서 하기 때문에, 그 함수와 같은 필드 규칙의 순수 함수만 새로 두었다. **같은 ticker 후보 안에서만 매칭**한다(attachOutcome 의 byTicker 와 같은 규칙).
  > - `lib/server/ai/decisionStore.ts` — `getDecisionCardKeysBefore(beforeIso)` 를 추가했다. `select=ticker,updated_at,run_id` 만 가져오고 decision JSONB 는 끌어오지 않는다(egress 절약). 실패하면 `null` 을 반환해 "대상 0건(빈 배열)"과 구분한다.
  > - `app/api/scorecard/summary/route.ts` — 응답에 `openBeta` 를 추가했다. admin 게이트는 그대로다. 원장, 카드 키, KV 마커를 병렬로 조회한다. 카드 키나 KV 조회가 실패하거나 3초 안에 끝나지 않으면 해당 항목만 "확인 불가"로 표시하고 응답 전체는 정상으로 돌려준다(fail-soft). Supabase 미설정이면 `openBeta: null`.
  > - 튜닝값은 `lib/server/scorecard/constants.ts` 의 코드 상수 `OPEN_BETA_COVERAGE_MIN_RATE` / `_STOP_LINE_WINDOW_DAYS` / `_CRON_MAX_BUSINESS_DAYS` / `_BADGE_MATURE_DAYS` 로 두었다(env 없음).
  > - `components/scorecard/OpenBetaConditionsPanel.tsx` — 새 패널. 표 스타일과 `overflow-x-auto` 래퍼는 DirectionGatePanel 과 같은 패턴이다. 카피는 `lib/copy/scorecard/labels.ts` 에 있다.
  > 
  > ## 실데이터 실측 (2026-10-18, 로컬 임시 스크립트, 커밋 안 함)
  > | # | 결과 | 값 |
  > |---|---|---|
  > | 1 무효화 라인 | **판정 보류** | 최근 28일 진입 0건(원장 130행 중 마지막 진입 2026-09-02). 참고로 전체 방향 판정 121건은 모두 stop 을 보유(121/121) |
  > | 3 채점 연속성 | **통과** | 마지막 실행 2026-10-18T08:05:52Z, ok:true, 0영업일 전 |
  > | 4 채점 배지 | **통과** | 100% (67/67). 카드 67건 중 `run_id` 컬럼을 가진 건 1건뿐이고, 나머지는 시각 근접(±10분) 폴백으로 매칭됐다 |
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - QA: admin 로그인 상태로 `/dashboard/scorecard` 를 375/1280 두 뷰포트에서 확인한다(5행 표의 가로 스크롤, 조건 설명 줄바꿈, 헤드라인 색).
  - 수동 2·5번은 점검할 때마다 `OPEN_BETA_COPY_AUDIT`(lib/copy/scorecard/labels.ts) 의 PR·날짜를 갱신한다. 3번 원 정의(4주 워크플로 실패 0)는 `gh run list --workflow score-decisions.yml` 로 따로 확인해야 한다.
  - 1번은 새 분석이 들어와야 판정이 난다. 원장이 2000행을 넘기면 `getAllScorecardRows` 상한 때문에 오래된 카드의 배지 부착률이 과소 집계될 수 있으니, 그때 4번 조회 범위를 좁힌다.

### 2026-10-18 — style(scorecard): 성적표 섹션 구분·정보 위계 정리 (#396)

- **slug**: `scorecard-section-hierarchy` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/396
- **요약**: style(scorecard): 성적표 섹션 구분·정보 위계 정리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 운영자 `/dashboard/scorecard` 가독성 개선(사용자 피드백: "섹션별 구분감이 부족하고 중요 정보와 부가 정보가 한눈에 구분이 안 됨", 카드 UI 는 원치 않음).
  > 
  > ## 변경
  > - **섹션 구분**: 오픈베타 조건 / 방향 적중(참고) / 판정별 상세 3섹션을 `gap-2xl` + 섹션 위 헤어라인(`border-t pt-2xl`)으로 분리. 상세 섹션에 제목 "판정별 상세" 추가(이전엔 제목 없이 필터부터 시작).
  > - **위계**: 세 섹션 제목 모두 `text-h2`(섹션 구분), 중요도는 순서·"(참고 지표)" 표기·판정 아이콘으로. 오픈베타 판정은 아이콘(통과 ✓ / 미달 ! / 보류 – / 수동 클립보드) + bold, 자동 항목 실측값은 `body-sm-strong`.
  > - **수동 항목**: "현재" 칸의 긴 안내문을 "—"로 비우고, 점검 방법·최근 점검을 설명 아래 보조 줄로 이동 — 값 칸에는 실측값만.
  > - **판정별 상세 표**: 정렬은 순수 함수 `lib/scorecard/orderDetailCells.ts`(그룹 최대 표본 기준, 테스트 4건). 구분별 그룹화(라벨은 그룹 첫 행만, 헤어라인은 그룹 사이만), 그룹 안 평가 시점 1일→1주→2주→1달 정렬(이전: 표본·적중률 순이라 시점이 섞임), 행 패딩 축소. 표본 부족 안내는 행마다(평가 시점 칸). 375 에서는 보합·적중률(절대) 열을 숨겨 핵심 열을 첫 화면에.
  > - 데이터·API 무변경. 색은 기존 토큰(등락색 미사용).
  > 
  > ## 다음 작업
  > - 오픈베타 감사(분석 10건 → 조건 1·2) 진행 후 수동 항목 2번 "최근 감사" 카피 갱신.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 오픈베타 감사(분석 10건 → 조건 1·2) 진행 후 수동 항목 2번 "최근 감사" 카피 갱신.

### 2026-11-01 — [PR-1/5] 스윙 규칙서 swing-v1 오프라인 검증 — 체크리스트 출시 결정 (#397)

- **slug**: `swing-rulebook` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/397
- **요약**: [PR-1/5] 스윙 규칙서 swing-v1 오프라인 검증 — 체크리스트 출시 결정
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > AI 종합분석(12에이전트가 판정)을 **규칙은 사람이 정하고 판정은 코드가 하는 스윙 판정 엔진**으로 재구축하는 시리즈(단일 PR 룰 예외, 5PR)의 첫 PR. 사용자 스윙 체크리스트를 버전 고정 규칙서 `swing-v1`(lib/swing)로 옮기고, 과거 데이터로 **사전 등록 검증**했다. **앱 동작 변경 없음** — `app/`·`components/`·`hooks/` diff 0.
  > 
  > ## 결론
  > - **v1 체크리스트 전체("매수 후보")**: 발견 구간(2024–25) 평균 +0.41% 이나 NW t 1.00(임계 2.24), 중앙값 −0.41%(왜도 구동) → **미달 → 사전 등록 결정표대로 KOSPI·KOSDAQ 체크리스트 출시**.
  > - **v2 (미사용 홀드아웃 2022–23·2026 으로 검증, 사용자 결정)**:
  >   - ✅ **제외 집단(고변동·과열·자금조달 공시·거래정지) 저조 — 홀드아웃 2.5년 −0.568%/10일, t −3.87, 음수 달 79%**. 세 구간·두 시장 모두 같은 방향. 이번 작업에서 표본 밖까지 성립한 유일한 규칙.
  >   - ❌ 수급 동시 조건(개인−·외국인+·기관+) 증분: +0.047%, t 0.26 — 발견 구간 +0.33%p 재현 안 됨.
  >   - ❌ 새 데이터 피처 8종(투신·금융투자·기타법인 수급, 신용잔고율·변화율, 프로그램매매, 목표가 상승여력·수정): 발견 통과 0.
  > - 제품 함의: 스크리너의 단단한 가치 = "지금 피해야 할 종목과 그 이유". 매수 쪽은 체크리스트(조건별 실측값 + 과거 통계).
  > 
  > ## 변경
  > - `lib/swing/` — rulebook(SSOT)·features·patterns(쌍바닥)·plan(손절/목표/사후 결과)·judge(등급) + audit·auditV2·candidates + `stats-v1.json`(147셀, 재실행 해시 동일) + 테스트.
  > - `lib/api/kis/investor-flow.ts` — `fetchInvestorTradeDaily`·`…Detail`(FHPTJ04160001, 개인·외국인·기관계·연기금·사모 + 세부 주체, 엄격 파싱·상장 전 채움 행 제거). `lib/api/dart/disclosure.ts` — `fetchMajorReports`. 앱 라우트 미사용(PR-2 가 씀).
  > - `lib/signal/levels/swingLevels.ts` — 인덱스 반환 `swingLowPoints`(기존 동작 불변). `neweyWestT` 를 `directionDiagnosis.ts` 로 이동.
  > - `scripts/swing/collect.mts`(KIS·DART 조회 전용 수집, 캐시 gitignore) · `audit.mts`(v1) · `audit-v2.mts`(v2).
  > - 문서: `docs/prd/swing-judgment.md`(시리즈 PRD + 결정 기록), 사전 등록·결과 v1·v2, `docs/qa/swing-rulebook.md`.
  > 
  > ## 검증
  > - `npm test` 1,652 통과 · `typecheck` 0 · `lint` 에러 0(경고 3건은 기존 스크립트)
  > - 사전 등록 커밋 → 수익률 계산 → 결과 커밋 순서: v1 `56e97a1` → `b813039`, v2 `0b1307b` → `3a10721` (동결 코드 변경 없음)
  > - 재실행 결과(v1 발견·v2 홀드아웃·과거 통계) 해시 동일
  > - 수집: 일봉 2,534 · 수급/세부/신용/프로그램/투자의견 각 2,445, 주문 API 0
  > 
  > ## 다음 작업
  > - PR-2 `swing-live-engine`: 매일 07:20 KST 스크리너(GHA→Vercel 배치 크론), `swing_judgments` 저장(유니버스 전 종목 = 전진 검증 데이터), `/api/swing/screener`·`/api/swing/judgment/[ticker]` BFF. 체크리스트 모드 + 제외 사유 우선.
  > - PR-2b(dev-manager-bot) Slack 봇 계약 전환 → PR-3 `swing-ui`(`/swing`, 판정 카드, DESIGN.md) → PR-4 AI 뉴스 노트 → PR-5 기존 12에이전트 파이프라인 정리.
  > - 홀드아웃은 소진됨 — 규칙 변경(예: 기타법인 순매수 v3 후보)은 2026-11 이후 전진 데이터로만 확인.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-2 `swing-live-engine`: 매일 07:20 KST 스크리너(GHA→Vercel 배치 크론), `swing_judgments` 저장(유니버스 전 종목 = 전진 검증 데이터), `/api/swing/screener`·`/api/swing/judgment/[ticker]` BFF. 체크리스트 모드 + 제외 사유 우선.
  - PR-2b(dev-manager-bot) Slack 봇 계약 전환 → PR-3 `swing-ui`(`/swing`, 판정 카드, DESIGN.md) → PR-4 AI 뉴스 노트 → PR-5 기존 12에이전트 파이프라인 정리.
  - 홀드아웃은 소진됨 — 규칙 변경(예: 기타법인 순매수 v3 후보)은 2026-11 이후 전진 데이터로만 확인.

### 2026-11-01 — [PR-2/5] 라이브 스윙 판정 — 07:20 스크리너·압축 저장·조회 API (#398)

- **slug**: `swing-live-engine` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/398
- **요약**: [PR-2/5] 라이브 스윙 판정 — 07:20 스크리너·압축 저장·조회 API
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 스윙 규칙서 swing-v1(PR-1, 결정론 엔진 `lib/swing`)을 라이브로 돌린다. **매일 07:20 KST 전 거래일 확정 데이터로 전 종목 판정·저장**하고, 목록·종목 상세 조회 API 를 연다. LLM 호출 0. **화면 변화 없음**(UI 는 PR-3).
  > 
  > PR-1 결과(체크리스트 출시, 표본 밖까지 성립한 건 제외 규칙뿐)를 반영해 계획보다 가볍게 만들었다 — 압축 열만 저장, 상세는 같은 엔진으로 즉시 계산 + KV 캐시, 5·10일 결과 채우기는 오프라인 감사로.
  > 
  > ## 변경
  > - `lib/server/swing/compute.ts` — `computeSwingJudgment`: 스크리너·즉시 판정 **공용**. KIS 일봉(1차 거르기 1콜 → 통과 시 3콜) + 수급 1콜 + DART 시장 전체(45일, KV 캐시) → `judgeSwing`. 입력 해시.
  > - `app/api/cron/swing-screener` — 거래일 t = KOSPI 지수 마지막 봉, 230초 예산 구간 처리 + `next` 이어받기, 완료 마커 skip, `finalize`(실패 ≤ 2%). KIS 페이서(초당 8회 이하, 일시 오류 재시도).
  > - `app/api/swing/screener`(최신 거래일, `flow`·`excluded`·`all`, ADV20 순 50행) · `app/api/swing/judgment/[ticker]`(즉시 계산·36시간 캐시 + 과거 통계 셀 + 저장 행 해시 대조 + 시장경보 오버레이).
  > - `docs/sql/swing-judgments.sql`(수동 1회 적용) · `.github/workflows/swing-screener.yml`(07:20 + 08:20·09:20 재시도).
  > - PRD PR-2 AC + **#371 예외 결정**(LLM 0·다음 날 07:20·호출 상한). AGENTS.md 에 `lib/swing` 도메인.
  > 
  > ## 검증
  > - `npm test` 1,668 통과 · `typecheck` 0 · `lint` 에러 0
  > - **라이브 vs 오프라인 정합**: 같은 날(2026-10-30) 4종목(삼성전자·SK하이닉스·에코프로비엠·알테오젠) 입력 해시·판정 **완전 일치** → 백테스트 과거 통계를 라이브 판정에 그대로 붙여도 된다는 근거
  > - 로컬 dev `/api/swing/judgment/005930` 200(첫 7.0초·캐시 0.4초), 미국 종목 404 한글 안내, 목록 API 빈 상태 정상
  > - QA `docs/qa/swing-live-engine.md` — AC-2.7(prod 적용)만 승인 대기
  > 
  > ## prod 적용 순서 (사용자 승인 필요)
  > 1. Supabase SQL Editor 에서 `docs/sql/swing-judgments.sql` 1회 실행
  > 2. 머지 → Vercel 배포
  > 3. Actions `swing-screener` `workflow_dispatch` 1회 → `select count(*) from swing_judgments where trade_date = '…'` 확인
  > 
  > ## 다음 작업
  > - prod 적용(위 3단계) 후 다음 영업일 07:20 예약 실행 확인(GHA·KV 마커 `swing:screener:meta`).
  > - PR-2b(dev-manager-bot) Slack 봇이 `/api/swing/judgment/{ticker}` 를 쓰도록 계약 전환.
  > - PR-3 `swing-ui`: `/swing` 스크리너(수급 조건 목록 + **제외 종목·사유를 가장 눈에 띄게**) + 종목 판정 카드(조건별 실측값·과거 통계·체크리스트 모드 문구) + DESIGN.md.
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - prod 적용(위 3단계) 후 다음 영업일 07:20 예약 실행 확인(GHA·KV 마커 `swing:screener:meta`).
  - PR-2b(dev-manager-bot) Slack 봇이 `/api/swing/judgment/{ticker}` 를 쓰도록 계약 전환.
  - PR-3 `swing-ui`: `/swing` 스크리너(수급 조건 목록 + **제외 종목·사유를 가장 눈에 띄게**) + 종목 판정 카드(조건별 실측값·과거 통계·체크리스트 모드 문구) + DESIGN.md.

### 2026-11-01 — feat(swing): 스윙 체크 화면 — /swing 스크리너 + 종목 카드 [PR-3/5] (#399)

- **slug**: `swing-ui` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/399
- **요약**: feat(swing): 스윙 체크 화면 — /swing 스크리너 + 종목 카드 [PR-3/5]
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 스윙 규칙서 swing-v1 판정(PR-2 가 매일 07:20 KST 저장)을 화면에 낸다. PR-1 검증 결과대로 **체크리스트 모드** — 매수 추천이 아니라 "조건이 몇 개 맞는지, 지금 피해야 할 이유가 있는지"를 숫자로 보여 준다. 표본 밖까지 성립한 유일한 규칙인 **주의(제외) 사유**를 가장 눈에 띄게 둔다.
  > 
  > ## 변경
  > - **`/swing` 스크리너** — 탭 3개(수급 조건 충족 · 주의 종목 · 전체) × 시장(전체 · KOSPI · KOSDAQ). 탭 상태는 URL 쿼리(`?tab=`·`?market=`)라 종목 상세에 갔다 뒤로 와도 유지. 거래대금 순(PRD OQ-2 권고), 행마다 "충족 n/7"·연기금 순매수·국면 칩, 주의 종목은 사유 칩.
  > - **종목 상세 스윙 체크 카드(국내)** — 기존 4축 시그널 요약 자리를 대체(미국 종목은 기존 유지). 주의 사유(실측값 + 기준값 + 그 상태의 과거 통계) → 조건별 실측값(수급 금액 = S × ADV20, 억 원) → 참고 지지·저항(호가 단위)·2주 통상 변동폭 → 과거 통계(n ≥ 30 일 때만) → 면책.
  > - **내비** "AI 분석"(/analyze) → "스윙 체크"(/swing). /analyze 는 PR-5 까지 URL 로만 접근.
  > - 클라이언트 계층: `lib/api/swing/*` · `hooks/swing/useQuerySwing*` · `queryKeys.swing` · `queryConfig.swing` · `lib/copy/swing/labels.ts`. 조건 비트 헬퍼는 `lib/swing/itemBits.ts` 로 옮겨 서버·화면 공용(기존 import 경로는 재노출로 유지).
  > - 미지원 종목 404 문구 정정 — 국내 ETF 에 "국내 종목만 지원"은 틀린 안내라 "KOSPI·KOSDAQ 상장 주식만(ETF·ETN·해외 제외)".
  > - DESIGN.md `docs/design/swing-ui.md` — 기존 토큰만(신규 색·타이포·spacing 0), lint 0/0.
  > 
  > ## 검증
  > - `vitest` 1,683 통과 · `tsc` 0 · `lint` 에러 0 · `next build` 통과(`/swing` 정적 프리렌더)
  > - 카피 테스트: 주의 사유·조건 실측값 문장, 과거 통계 문장, **체크리스트 모드 금지어 가드**(매수 후보·추천·확실·손절가·목표가 등), 탭 URL 매핑
  > - 390×844 · 1440×900 캡처(prod 데이터 2026-10-30): 수급 조건 충족 3종목, KOSDAQ 주의 종목 50행, 빈 목록, 삼성전자 고변동 주의 카드(ATR 7.0% vs KOSPI 4.97%, 과거 16,674건 −0.48%p), 한국가스공사 충족 5/7 카드, ETF 404, 미국 종목 카드 없음
  > - QA `docs/qa/swing-ui.md` — 캡처 중 고친 것 4건(천 단위·호가 단위·줄표·빈 목록 문구)
  > 
  > ## 다음 작업
  > - PR-2b(dev-manager-bot): Slack 봇이 `/api/swing/judgment/{ticker}` 를 쓰도록 계약 전환(체크리스트 모드 문구).
  > - PR-4 `swing-ai-note`: 뉴스·공시 수집(고정 JSON) + 해설 검증기, 사용자 요청 시 큐 → 로컬 워커. 판정 불가침.
  > - PR-5 `swing-retire-legacy`: 12에이전트 파이프라인 삭제·테이블 동결·`/analyze` → `/swing` 리다이렉트. 이때 `SegmentedTabs` 를 `components/ui/` 로 이동.
  > - 후속(미룸): 판정 레벨 차트 오버레이 — 체크리스트 모드에선 카드 숫자로 충분, 필요해지면.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-2b(dev-manager-bot): Slack 봇이 `/api/swing/judgment/{ticker}` 를 쓰도록 계약 전환(체크리스트 모드 문구).
  - PR-4 `swing-ai-note`: 뉴스·공시 수집(고정 JSON) + 해설 검증기, 사용자 요청 시 큐 → 로컬 워커. 판정 불가침.
  - PR-5 `swing-retire-legacy`: 12에이전트 파이프라인 삭제·테이블 동결·`/analyze` → `/swing` 리다이렉트. 이때 `SegmentedTabs` 를 `components/ui/` 로 이동.
  - 후속(미룸): 판정 레벨 차트 오버레이 — 체크리스트 모드에선 카드 숫자로 충분, 필요해지면.

### 2026-11-01 — feat(swing): AI 뉴스·공시 정리 노트 + 봇 토큰 경로 [PR-4/5] (#400)

- **slug**: `swing-ai-note` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/400
- **요약**: feat(swing): AI 뉴스·공시 정리 노트 + 봇 토큰 경로 [PR-4/5]
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > AI 는 **수집·요약만** 한다는 재구축 원칙의 마지막 조각. 종목 스윙 체크 카드에 "최근 뉴스·공시 (AI 정리)" 섹션을 붙인다 — 사용자가 누를 때만 로컬 AI 워커가 웹 검색 1회로 최근 30일 기사·공시를 고정 JSON 으로 모으고, 서버 검증기를 통과한 항목만 보여 준다. **판정(조건 충족·주의 사유)에는 쓰지 않고, 노트 경로는 판정 저장소를 아예 모른다(테스트로 고정).**
  > 
  > 함께: Slack 봇(PR-2b)이 새 판정 API 를 부르면 로컬 로그인 게이트에 401 로 막히는 문제를 찾아, 프록시에 **봇 전용 토큰 경로**(판정 조회 GET 한 경로만)를 넣었다 — PR 수를 늘리지 않으려고 여기에 동봉.
  > 
  > ## 변경
  > - `docs/sql/swing-ai-notes.sql` — 노트 테이블이 곧 큐(pending → 워커 claim → done/failed). 등급·가격 컬럼 없음. **수동 1회 적용 필요.**
  > - `lib/swing/note.ts` `validateSwingNote` — 최근 30일·http(s) URL·분류/방향/중요도 enum·요약의 권유·단정 표현 제거·(URL+제목) 중복 제거·최대 10건.
  > - `lib/server/swing/noteStore.ts`(요청: 진행 중·6시간 안 완료면 재사용, 대기 20건 상한) · `noteRunner.ts`(CLI 1회 + 닫는 괄호 누락 1회 보정) · `scripts/analysisWorker.ts` 남는 슬롯에서 노트 처리.
  > - `/api/swing/note/[ticker]` GET·POST(prod 로그인 필요, 상한이면 429).
  > - 카드 `SwingNoteSection` — 없음(요청 버튼)·처리 중(안내 + 10초 폴링)·완료(제목 링크·요약·날짜·출처·분류·방향·중요 배지·정리 시각).
  > - `proxy.ts` 봇 경로 — `GET /api/swing/judgment/<ticker>` + `Authorization: Bearer ${SWING_BOT_TOKEN}`(32자 이상, 미설정이면 꺼짐). 다른 경로·메서드는 그대로 게이트.
  > - 해설 에이전트는 뺐다 — 카드의 조건별 실측값 문장이 이미 코드 해설이라, LLM 해설은 숫자 위조 위험만 늘린다.
  > 
  > ## 검증
  > - `vitest` 1,706 통과 · `tsc` 0 · `lint` 에러 0 · `next build` 통과
  > - **실제 CLI 스모크 2회**(DB 쓰기 없음): 한국가스공사 235초 — 응답 끝 `}` 누락으로 실패 → 보정 추가. 삼성전자 260초 — 같은 기사에서 뽑은 다른 사실이 URL 중복으로 빠짐 → 기준을 URL+제목으로. 이후 3건 모두 통과.
  > - 노트 섹션 세 상태 390×844 캡처(가짜 응답 + 실측 항목). 테이블 미적용 상태에선 섹션만 "불러오지 못했어요", 카드 나머지 무회귀.
  > - 프록시 테스트 4건(맞는 토큰만 통과, 다른 경로·POST·하위 경로·틀린/짧은/미설정 토큰은 게이트).
  > - QA `docs/qa/swing-ai-note.md`
  > 
  > ## 머지 후 사용자 작업
  > 1. Supabase SQL Editor 에서 `docs/sql/swing-ai-notes.sql` 1회 실행
  > 2. 노트를 쓰려면 로컬 `npm run all`(또는 `npm run analyze:worker`)
  > 3. 봇 연동 시 `SWING_BOT_TOKEN`(32자 이상) 을 프론트 `.env.local` 과 봇 env 에 같은 값으로(봇이 prod 를 부르면 Vercel env 에도)
  > 
  > ## 다음 작업
  > - PR-2b(dev-manager-bot 레포 세션): `analyze.py` 가 `GET /api/swing/judgment/{ticker}` 를 `Authorization: Bearer <SWING_BOT_TOKEN>` 으로 호출, `formatter.py` 는 체크리스트 모드 문구(충족 n/7·주의 사유 실측값·참고 레벨·면책, 긍정 반응 이모지 없음).
  > - PR-5 `swing-retire-legacy`(봇 PR 머지 뒤): 12에이전트 파이프라인 삭제·`ai_analysis_decisions`·`signal_scorecard` 쓰기 동결·`/analyze` → `/swing`·`SegmentedTabs` 를 `components/ui/` 로 이동.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - PR-2b(dev-manager-bot 레포 세션): `analyze.py` 가 `GET /api/swing/judgment/{ticker}` 를 `Authorization: Bearer <SWING_BOT_TOKEN>` 으로 호출, `formatter.py` 는 체크리스트 모드 문구(충족 n/7·주의 사유 실측값·참고 레벨·면책, 긍정 반응 이모지 없음).
  - PR-5 `swing-retire-legacy`(봇 PR 머지 뒤): 12에이전트 파이프라인 삭제·`ai_analysis_decisions`·`signal_scorecard` 쓰기 동결·`/analyze` → `/swing`·`SegmentedTabs` 를 `components/ui/` 로 이동.
  - (리뷰 보강) 사용자: Supabase SQL `docs/sql/swing-ai-notes.sql` 1회 실행 — 그 전엔 카드의 노트 섹션만 "불러오지 못했어요".
  - (리뷰 보강) PR-5 주의: 노트 처리는 `scripts/analysisWorker.ts` 루프 안에 있다 — 분석 파이프라인을 걷어내도 워커 루프·노트 경로는 남겨야 한다.
  - (리뷰 보강) CLI 하드닝: 노트·분석가 CLI 는 이 PR 에서 로컬 도구 차단(`--disallowedTools`)·임시 폴더 실행으로 막았다. 워크벤치 어댑터(`app/api/workbench/_adapters/claudeCli.ts`)는 웹 도구가 없어 그대로 — 필요하면 같은 규칙 적용. 자식 프로세스 env 에 `.env.local` 비밀이 그대로 들어가는 점은 도구 차단으로 막혀 있지만, env 걸러 넘기기는 후속 검토.

### 2026-11-02 — refactor(swing): 기존 AI 종합분석 파이프라인 삭제 [PR-5/5] (#401)

- **slug**: `swing-retire-legacy` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/401
- **요약**: refactor(swing): 기존 AI 종합분석 파이프라인 삭제 [PR-5/5]
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 스윙 판정 재구축의 마지막 단계 — **기존 AI 종합분석(12에이전트 토론·PM 판정) 파이프라인을 걷어낸다.** 사용자 결정(2026-11-02): 마지막 판정이 9월 2일, 채점 대기 0건이라 지금 삭제. Slack 봇 전환(PR-2b)은 하지 않고(당분간 봇 미사용), 오픈베타 조건은 스크리너 기록이 8주쯤 쌓이면 스윙 기준으로 다시 제안한다.
  > 
  > 삭제 경계는 탐색 에이전트로 import·`vi.mock`·동적 import·문자열 경로를 끝까지 추적해 정했다 — 단타·시황 분석·스윙 AI 노트가 같이 쓰는 모듈은 남겼다.
  > 
  > ## 변경
  > - **삭제(188파일)**: 분석 SSE·저장 결론·enqueue·usage·worker-status 라우트, A/B 하니스, 채점 크론·`/api/scorecard/*`·`score-decisions.yml`, `/dashboard/scorecard`, 분석 패널·`/analyze` 카드·토큰 대시보드, 종목 화면 AI 판정 스트립·차트 AI 레벨 오버레이·헤더 "AI 종합분석" 버튼, 홈 AI 밴드, 마이페이지 "내 분석", 12에이전트 프롬프트, 결정·채점·큐·하트비트·동시성 게이트·사용량 저장소, 판정 보조(thesisBreach·decisionStaleness·validateReentry 등).
  > - **유지**: `/api/stock/ai-analysis/providers`(단타 AI 판단이 씀), `agentCli`·`claudeAgent`·`detectCli`·`cliPaths`·`parseLooseJson`, 로컬 워커(스윙 AI 노트 전용으로 축소), `lib/signal`(미국 종목 요약·단타).
  > - **옮김**: 감사 통계 함수 → `lib/utils/stats.ts`(스윙·신호 감사가 씀, 테스트 동반), `SegmentedTabs` → `components/ui/`, 비용·토큰 포맷 → `components/paperTrading/format.ts`.
  > - `/analyze` → `/swing` 리다이렉트, `/dashboard/scorecard` → 404. 수급 크론(`flow-snapshot`)은 채점 단계를 빼고 적립만. 프록시의 옛 SSE matcher 예외 제거.
  > - 의존성 정리: react-markdown·remark-gfm·@tailwindcss/typography(101 패키지 감소), 안 쓰는 CSS 80줄, `lib/types/stock/aiAnalysis.ts` 는 남은 5개 타입만.
  > - README·AGENTS.md·`.env.example` 갱신.
  > 
  > ## 검증
  > - `vitest` 1,249 통과(옛 파이프라인 테스트는 코드와 함께 삭제) · `tsc` 0 · `lint` 에러 0 · `next build` 통과
  > - dev 서버: `POST /api/stock/ai-analysis` 404 · providers 200 · `/analyze` → `/swing` · `/dashboard/scorecard` 404
  > - Playwright 390×844: 홈·종목(KR·US)·마이페이지·관심종목·단타·`/swing` 모두 정상, "AI 종합분석" 진입점 0, 페이지 오류 0
  > - 워커(노트 전용) 기동·폴링 확인
  > - QA `docs/qa/swing-retire-legacy.md` — 동결 테이블 행 수(67·130)는 머지 뒤 확인
  > 
  > ## 다음 작업
  > - 머지 뒤: `ai_analysis_decisions`·`signal_scorecard` 행 수 불변(67·130) 확인.
  > - **스크리너 예약 실행 지연**: GitHub Actions 예약이 이 저장소에서 5~7시간 늦게 도는 것을 확인(`score-decisions` 08:10 UTC 예약 → 13:21~15:33 UTC 실행). 07:20 KST 스크리너도 같은 지연이면 장 시작 전에 목록이 없다 — 트리거 방식 결정 필요(외부 스케줄러 또는 라우트 자체 이어달리기 + Vercel Cron).
  > - 오픈베타 조건: 스크리너 기록 8주(≈2026-12 말) 뒤 스윙 기준으로 재제안.
  > - Slack 봇: 다시 쓰게 되면 봇 레포에서 `GET /api/swing/judgment/{ticker}` + `SWING_BOT_TOKEN` 으로 전환(프론트 토큰 경로는 준비됨).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - **(최우선) 스크리너 예약 실행 지연**: GitHub Actions 예약이 이 저장소에서 5~7시간 늦게 돈다(`score-decisions` 08:10 UTC 예약 → 13:21~15:33 UTC 실행). 2026-11-02(월) 09:54 KST 기준 오늘 `swing-screener` 예약 3회(22:20·23:20·00:20 UTC)가 하나도 시작되지 않았다(기록은 11-01 수동 1회뿐) — 같은 지연이면 장 시작 전에 목록이 없다. 트리거 방식 결정 필요.
  - 머지 뒤: `ai_analysis_decisions`·`signal_scorecard`·`ai_analysis_queue` 행 수 불변(67·130·117) 확인.
  - 로컬: main 을 받은 뒤 `npm run all` 을 재기동(옛 워커 프로세스는 재시작 전까지 옛 큐를 계속 폴링한다).
  - 오픈베타 조건: 스크리너 기록 8주(≈2026-12 말) 뒤 스윙 기준으로 재제안.
  - 사이트 설명 문구(`lib/copy/site.ts` "AI 기반 매수·매도 판단 보조 서비스")가 이제 사실과 다르다 — OQ-3(유사투자자문 문구)과 함께 정리.
  - Slack 봇: 다시 쓰게 되면 봇 레포에서 `GET /api/swing/judgment/{ticker}` + `SWING_BOT_TOKEN` 으로 전환(프론트 토큰 경로는 준비됨).

### 2026-11-02 — ci(swing): 스크리너 예약을 자정 이후 매시로 — GitHub 예약 지연 대응 (#402)

- **slug**: `swing-screener-schedule` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/402
- **요약**: ci(swing): 스크리너 예약을 자정 이후 매시로 — GitHub 예약 지연 대응
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 스윙 스크리너 예약을 **07:20 KST 1회(+재시도 2회) → 01:20~09:20 KST 매시**로 바꾼다. GitHub 예약이 이 저장소에서 5~7시간 늦게 시작해서, 그대로 두면 장 시작 전에 목록이 없다.
  > 
  > ## 근거(실측)
  > - `score-decisions` 는 10-18 이후 `10 8 * * 1-5`(08:10 UTC) 예약인데 실제 시작은 매일 13:21~15:33 UTC.
  > - 오늘(11-02 월) `swing-screener` 07:20·08:20·09:20 KST 예약 3회가 09:54 KST 까지 하나도 시작하지 않았다(기록은 11-01 수동 실행 1회뿐). 오늘은 이미 처리된 거래일(10-30)이라 영향 없지만, 내일부터 문제가 된다.
  > 
  > ## 변경
  > - 예약: `20 16-23 * * 0-4` + `20 0 * * 1-5`. 처음 끝까지 돈 1회만 처리하고 나머지는 route 가 `skip:"done"`(완료 마커). `cancel-in-progress: false` 라 늦게 온 트리거가 진행 중 실행을 끊지 않는다.
  > - 입력은 전 거래일 확정 데이터라 몇 시에 돌든 결과가 같다. 하루 처리량(KIS 약 7천 콜)도 그대로.
  > - 새벽(07시 전 KST)에 KIS 가 막혀 실패하면 성공 종료하고 다음 예약에 맡긴다(매일 실패 메일 방지). 07시 이후 실패는 그대로 실패.
  > - PRD OQ-1(#371 예외) 문구 갱신. PR-5 QA 의 AC-5.6(동결 테이블 행 수 67·130·117 불변) 통과 기록.
  > 
  > ## 검증
  > - YAML 파싱(js-yaml) 정상, 새벽 판정 스크립트(08·09 8진수 함정 포함) 정상.
  > - QA `docs/qa/swing-screener-schedule.md` — 실제 예약 실행은 머지 뒤 다음 영업일 새벽에 확인.
  > 
  > ## 다음 작업
  > - 머지 뒤 다음 영업일(11-03 화) `gh run list --workflow swing-screener.yml` 로 첫 예약 실행 시각·완료 여부 확인 → 여전히 08:30 KST 넘게 늦으면 외부 스케줄러(QStash·cron-job.org 등) + 라우트 자체 이어달리기로 전환 검토.
  > - 오픈베타 조건: 스크리너 기록 8주(≈2026-12 말) 뒤 스윙 기준으로 재제안.
  > - 사이트 설명 문구(`lib/copy/site.ts`)를 스윙 체크 기준으로 정리(OQ-3 과 함께).
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 머지 뒤 다음 영업일(11-03 화) `gh run list --workflow swing-screener.yml` 로 첫 예약 실행 시각·완료 여부 확인 → 여전히 08:30 KST 넘게 늦으면 외부 스케줄러(QStash·cron-job.org 등) + 라우트 자체 이어달리기로 전환 검토.
  - 오픈베타 조건: 스크리너 기록 8주(≈2026-12 말) 뒤 스윙 기준으로 재제안.
  - 사이트 설명 문구(`lib/copy/site.ts`)를 스윙 체크 기준으로 정리(OQ-3 과 함께).

### 2026-11-02 — feat(swing): 스윙 체크 목록 조건 매트릭스 — 충족·불리 신호·기준 말풍선 (#403)

- **slug**: `swing-matrix` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/403
- **요약**: feat(swing): 스윙 체크 목록 조건 매트릭스 — 충족·불리 신호·기준 말풍선
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 스윙 체크 목록을 조건 매트릭스 표로 바꾼다(사용자 피드백: 어떤 조건이 충족됐는지 안 보임·직관성·전문성). ● 충족 / ▲ 불리한 신호 / ○ 해당 없음, 열 이름 말풍선으로 기준, 상단 요약(N종목 중 충족·주의 비율).
  > 
  > ## 변경
  > - components/swing/SwingScreenerTable (데스크톱 표·모바일 압축 행·범례·조건 기준 펼침), SwingScreenerRow 삭제.
  > - 불리한 신호 비트(표시 전용) — items 정수 위쪽 비트, 스키마 변경 없음. 종목 카드 체크리스트에도 ▲ 불리.
  > - /api/swing/screener 에 counts(전체·수급 충족·주의).
  > - 열 이름 쉬운 말(개인 매도·외국인 매수·기관 매수·연기금 매수 / 지지선·추세·골든크로스·쌍바닥), 충족 점 색 signal-done.
  > 
  > ## 검증
  > - swing 테스트 134 통과 · tsc 0 · lint 에러 0 · 1440/390 캡처(말풍선·펼침) · QA docs/qa/swing-matrix.md
  > 
  > ## 다음 작업
  > - 오늘 밤 01:20~ 예약 집계 결과(11-02 기준일·수급 ▲ 표시) 확인.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 오늘 밤 01:20~ 예약 집계 결과(11-02 기준일·수급 ▲ 표시) 확인.

### 2026-11-02 — feat(swing): 차트 지지·저항선, 목록 정렬·순매수 금액, 점검 시간 축약 카드 (#404)

- **slug**: `swing-ui-followups` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/404
- **요약**: feat(swing): 차트 지지·저항선, 목록 정렬·순매수 금액, 점검 시간 축약 카드
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 스윙 화면 후속 3건(사용자 요청): 종목 차트에 참고 지지·저항선, 목록 정렬(충족 많은 순)·수급 순매수 금액, KIS 점검 시간 종목 카드 축약 표시.
  > 
  > ## 변경
  > - 차트: 스윙 참고 지지(초록)·저항(앰버) 점선+라벨, 옵션 '스윙 지지·저항'(기본 ON).
  > - 목록: 정렬 토글(URL ?sort=met, 서버 정렬), 수급 칸 아래 최근 5일 순매수(억 원) — swing_judgments.flow(jsonb) 열(SQL 적용 완료).
  > - 카드: 즉시 계산 실패 시 503 에 저장 행 동봉 → 충족·불리·주의 사유 축약 + 다시 시도.
  > 
  > ## 검증
  > - 테스트·타입·린트 통과, 차트·목록 캡처(1440·390), QA docs/qa/swing-ui-followups.md
  > 
  > ## 다음 작업
  > - 내일 아침: 01:20~ 예약 집계로 11-02 기준일·순매수 금액·수급 ▲ 표시 확인.
  > - 점검 시간(밤) 종목 카드 축약 표시 실제 확인.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 내일 아침: 01:20~ 예약 집계로 11-02 기준일·순매수 금액·수급 ▲ 표시 확인.
  - 점검 시간(밤) 종목 카드 축약 표시 실제 확인.

### 2026-11-02 — feat(swing): 종목 헤더 '스윙 체크' 버튼 + 사이드 패널 (#405)

- **slug**: `swing-check-panel` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/405
- **요약**: feat(swing): 종목 헤더 '스윙 체크' 버튼 + 사이드 패널
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 종목 상세 헤더(옛 AI 종합분석 자리)에 '스윙 체크' 버튼 — 상태 칩(충족 n/7·주의) + 누르면 사이드 패널(데스크톱 오른쪽 절반, 모바일 아래 시트)에 체크 결과와 AI로 정리하기. 스크롤 없이 바로 보이게(사용자 피드백).
  > 
  > ## 변경
  > - components/swing/SwingCheckButton(파란 채움 pill + ›), SwingCheckPanel(포털·배경·Esc·뒤로가기 닫기·스크롤 잠금), StockHeader 배선.
  > - 카드 제목 id useId(페이지·패널 동시 렌더).
  > 
  > ## 검증
  > - 1440·390 캡처, tsc·lint, QA docs/qa/swing-check-panel.md
  > 
  > ## 다음 작업
  > - 페이지 아래 스윙 체크 카드를 요약 한 줄 + '자세히 보기'로 줄일지 결정.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 페이지 아래 스윙 체크 카드를 요약 한 줄 + '자세히 보기'로 줄일지 결정.

### 2026-11-02 — feat(swing): 스윙 체크 패널 가독성 + 페이지 아래 카드 축약 (#406)

- **slug**: `swing-panel-readability` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/406
- **요약**: feat(swing): 스윙 체크 패널 가독성 + 페이지 아래 카드 축약
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 스윙 체크 사이드 패널이 "섹션 구분이 약하고 검정 텍스트 나열이라 어떤 데이터인지 알기 어렵다"는 피드백 반영.
  > 
  > - **패널 구간화**: 조건 체크 / 참고 가격대 / 과거 비슷한 조건의 10일 뒤 / 최근 뉴스·공시 — 굵은 구간 제목
  > - **조건 체크**: 수급(최근 5일)·가격·추세 두 묶음, 줄마다 이름 + 실측값 + 상태 칩(충족 초록 · ▲ 불리 앰버 · 미충족 회색)
  > - **참고 가격대·과거 통계**: 숫자 3칸 타일(지지·저항 점 색 = 차트 점선 색 / 표본·오른 비율·전체 대비 평균)
  > - **뉴스**: 기사별 카드(방향·분야·중요 칩, 날짜 우측)
  > - **종목 페이지 아래 카드 축약**: 한 줄 요약(충족 n/7 + 충족 조건 + 주의 사유 + 기준일) + "자세히 보기" → 같은 사이드 패널
  > 
  > 판정 로직·API 변경 없음(표시만).
  > 
  > ## 검증
  > - 1440·390 Playwright 캡처(한국가스공사), 자세히 보기 → dialog 1개
  > - tsc 0 · lint 0 · vitest 1252 통과
  > - QA: `docs/qa/swing-panel-readability.md`
  > 
  > ## 다음 작업
  > - 11-03 아침 첫 매시 스크리너 실행 확인(거래일 11-02 행·순매수 금액·▲ 불리 표시·야간 축약 카드)
  > - 사이트 설명 문구(lib/copy/site.ts) — OQ-3 와 함께
  > - 오픈베타 조건 재제안 — 스크리너 데이터 약 8주 뒤(12월 말)
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 11-03 아침 첫 매시 스크리너 실행 확인(거래일 11-02 행·순매수 금액·▲ 불리 표시·야간 축약 카드)
  - 사이트 설명 문구(lib/copy/site.ts) — OQ-3 와 함께
  - 오픈베타 조건 재제안 — 스크리너 데이터 약 8주 뒤(12월 말)

### 2026-11-07 — feat(swing): 시장 추세 표시(지수 5·60) + 운영자 사후 성적 패널 (#407)

- **slug**: `swing-forward-trend` · **author**: @HY0118
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/407
- **요약**: feat(swing): 시장 추세 표시(지수 5·60) + 운영자 사후 성적 패널
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 요약
  > 이평선 교차 백테스트 검토 후속 두 가지.
  > 
  > 1. **시장 추세 표시(/swing, 표시 전용)** — KOSPI·KOSDAQ 지수 EMA5 vs EMA60 상태 칩(▲ 상승 / ▼ 하락 + 시작일) + "기준" 펼침 설명.
  >    - 근거(우리 캐시 2021-01~2026-10, 왕복 0.28%): 지수 5·60 비보유가 최대낙폭 축소(KOSPI −40% → −27.5%). 개별 종목·골든크로스 직후에는 효과 없음(초과 −0.59%p, t −2.6) → 종목 판정에는 넣지 않음.
  >    - 계산: `lib/swing/marketTrend.ts`(순수) + `lib/server/swing/marketTrend.ts`(KV 거래일 캐시 36h). 크론 마무리에서 미리 채우고, 비어 있으면 목록 응답 뒤(`after`)에 채움. KIS 초당 한도 대응(시장 사이 대기 + 1회 재시도).
  > 2. **운영자 사후 성적(/admin)** — 저장 종가끼리 비교(시세 API 추가 호출 없음), 묶음(최상위 등급·관심·수급 충족·5개 이상·주의 없음·주의·고변동·과열) × 1·5·10 거래일 뒤의 시장 대비 초과·이긴 비율.
  >    - `lib/swing/forward.ts`(순수) + `/api/swing/forward`(requireAdminApi, KV 12h) + `SwingForwardPanel`.
  >    - 오픈베타 기준 재제안(약 8주 뒤) 근거 데이터.
  > 
  > 판정 로직·규칙서 변경 없음.
  > 
  > ## 검증
  > - 실지수: 11-05 기준 KOSPI 하락(10/7~) · KOSDAQ 하락(10/14~)
  > - 실DB 3,059행으로 사후 성적 계산 확인, 비로그인 403
  > - 1440·390 캡처, tsc 0 · lint 0 · vitest 1256 통과
  > - QA: `docs/qa/swing-forward-trend.md` (관리자 패널 화면은 배포 후 /admin 에서 확인)
  > 
  > ## 다음 작업
  > - 배포 후 /admin 사후 성적 패널 육안 확인(관리자 세션)
  > - 월요일(11-09) 새벽 크론 마무리 로그에 trend=ok 확인
  > - 약 8주 뒤(12월 말) 사후 성적 패널로 오픈베타 조건 재제안
  > - v2 후보: 고변동 기준 상대화(그날 순위), 시장 추세 구간별 체크리스트 성적 사전 등록
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 /admin 사후 성적 패널 육안 확인(관리자 세션)
  - 월요일(11-09) 새벽 크론 마무리 로그에 trend=ok 확인
  - 약 8주 뒤(12월 말) 사후 성적 패널로 오픈베타 조건 재제안
  - v2 후보: 고변동 기준 상대화(그날 순위), 시장 추세 구간별 체크리스트 성적 사전 등록

### 2026-12-27 — feat: 검토 계정 이메일 로그인과 조회 권한 분리 (#408)

- **slug**: `reviewer-login` · **author**: @devbob0701
- **PR**: https://github.com/deeptrading-lab/trading-signal-frontend/pull/408
- **요약**: feat: 검토 계정 이메일 로그인과 조회 권한 분리
- **현재 상태**: QA 통과 · 리뷰·머지 대기 (이 항목은 QA 통과 시점에 자동 기록됨)
- **PR 본문 발췌**:
  > ## 변경 내용
  > - 일반 사용자의 Google 승인 절차는 유지하고 사전 승인한 검토자 전용 이메일 폼을 추가합니다.
  > - Supabase Auth에서 인증한 후 기존 세션 서명 방식을 사용합니다. 검토자 세션은 2시간 동안 허용된 시세·종목·스윙 화면과 조회 API만 사용합니다.
  > - 개인 계정 정보와 인증 키는 저장소에 포함하지 않습니다.
  > 
  > ## 검증
  > 타입 검사와 운영 빌드 성공. 전체 테스트 1,260개 통과, 3개 제외. 모바일·데스크톱 로컬 로그인과 로그아웃 확인. 기존 스크립트의 린트 경고 3개가 있습니다.
  > 
  > ## 다음 작업
  > - 배포 후 운영 환경에서 검토용 로그인과 종목 상세 및 스윙 체크 조회를 확인합니다.
  > - 검토가 끝나면 계정 승인을 해제합니다. 이미 발급한 세션은 최대 두 시간 후 만료됩니다.
  > 
- **다음 작업 후보** (PR 본문 기반, 절대적 지시 아님):
  - 배포 후 운영 환경에서 검토용 로그인과 종목 상세 및 스윙 체크 조회를 확인합니다.
  - 검토가 끝나면 계정 승인을 해제합니다. 이미 발급한 세션은 최대 두 시간 후 만료됩니다.
