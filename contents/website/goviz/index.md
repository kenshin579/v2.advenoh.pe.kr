---
site: https://goviz.advenoh.pe.kr/
site_ko: https://goviz.advenoh.pe.kr/ko/
title: GoViz
cover: cover.png
stack:
  - Go
  - Wails
  - Svelte
  - TypeScript
  - Vite
  - HTML Canvas
ext: .go
order: 4
status_en: open source
status_ko: 오픈소스
year_en: 2026 — now
year_ko: 2026 — 현재
role_en: Solo
role_ko: 단독
description_en: An open-source macOS app that replays a Go execution trace one event at a time, showing who waited at which line and who woke them, right next to your own source code.
description_ko: Go 실행 기록(trace)을 사건 하나씩 다시 보여 주는 macOS용 오픈소스 앱. 누가 어느 줄에서 기다렸고 누가 깨웠는지 내 소스 코드 옆에서 볼 수 있다.
dek_en: See what your goroutines are waiting for.
dek_ko: 고루틴이 왜 기다리는지, 눈으로 본다.
overview_ko: |
  **왜 만들었나.** 고루틴을 눈으로 보여 준 도구로 gotrace가 있었지만, Go 런타임을 고쳐서 기록을 모으는 방식이라 Go 버전이 바뀔 때마다 깨졌고 결국 관리가 멈췄다. 런타임은 건드리지 않고 Go가 공식으로 남기는 실행 기록(trace)만 읽어, 같은 경험을 오래 쓸 수 있게 만들고 싶었다.

  - 네 가지 화면: 누가 누구를 깨웠나(시퀀스), 어디에 줄이 서나(노선도), 왜 이만큼 걸렸나(되짚기), 전체는 어떻게 생겼나(3D)
  - 그림 옆에 내 소스 코드를 띄우고, 사건마다 깨운 줄과 기다리던 줄을 함께 표시
  - 같은 함수를 실행하는 고루틴은 한 줄로 묶어 수천 개도 한 화면에
  - `go test` 기록은 테스트별로 나누고, 워커 풀·고루틴 누수 같은 예제 6개 내장
  - Wails v2: Go가 기록을 해석하고 Svelte와 Canvas가 그리는 macOS(Apple Silicon) 앱, MIT 오픈소스. 소개 사이트에서 설치 없이 체험

  **배운 것.** 실행 기록에는 누가 누구를 깨웠는지만 있고, 어느 채널이었는지는 없다. 소스 코드를 읽어 이름을 추정하되 확실하지 않으면 비워 둔다. 시각화 도구에서는 틀린 이름 하나가 빈칸보다 훨씬 해롭다.
overview_en: |
  **Why I built it.** gotrace made goroutines wonderfully visible, but it patched the Go runtime to collect its events, so it broke with each Go release and was eventually left unmaintained. I wanted the same experience to last, by leaving the runtime alone and reading only the official execution trace that Go produces.

  - Four views: who woke whom (sequence), where goroutines queue (metro map), why it took this long (critical path), and the whole shape (3D)
  - Your own source code next to the picture, with the line that woke and the line that waited lit up for every event
  - Goroutines that run the same function share a lane, so thousands still fit on one screen
  - Traces of `go test` are split by test, and six examples such as a worker pool and a goroutine leak are built in
  - Wails v2: Go parses the trace, Svelte and Canvas draw it, in a macOS (Apple Silicon) app under the MIT license. Try it in the browser on its site

  **What I learned.** A trace says who woke whom, but never which channel it went through. GoViz infers names from the source code and leaves a blank whenever there is doubt. In a visualization tool, one wrong name does far more harm than a missing one.
---
