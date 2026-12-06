---
site: https://crisis-radar.advenoh.pe.kr/
site_en: https://crisis-radar.advenoh.pe.kr/en
title: Crisis Radar
cover: cover.png
stack:
  - Next.js
  - React
  - MapLibre GL
  - Go
  - Echo
  - GORM
  - chronos-go
  - MySQL
  - Redis
  - Kubernetes
  - Helm
ext: .go
order: 3
status_en: live
status_ko: 운영 중
year_en: 2026 — now
year_ko: 2026 — 현재
role_en: Solo
role_ko: 단독
description_en: A live map of armed conflicts and natural hazards around the world, refreshed automatically from public sources, with Telegram and email alerts.
description_ko: 세계의 무력 분쟁과 자연재해를 공개 자료로 모아 자동으로 갱신하는 지도. 텔레그램·메일 알림도 받을 수 있다.
dek_en: Wars and disasters on one map, with each source's limits shown alongside.
dek_ko: 전쟁과 재해를 한 지도에, 자료마다의 한계와 함께.
overview_ko: |
  **왜 만들었나.** 지진, 태풍, 분쟁 소식이 여러 사이트와 뉴스에 흩어져 있어 지금 세계 어디에서 무슨 일이 벌어지는지 한눈에 보기 어려웠다. 공개 자료를 뒤에서 모아 한 지도에 올려 두고, 자료가 어디서 왔고 얼마나 믿을 만한지까지 함께 보이게 만들었다.

  - 지진(USGS), 태풍·홍수·화산·산불·가뭄 경보(GDACS), 산불 핫스팟(NASA FIRMS)을 15분~3시간 주기로 수집해 24시간·7일·30일·60일 단위로 지도에 표시
  - 진행 중인 분쟁 지역과 연구자가 분류한 분쟁 사건(UCDP), 그리고 그 공백을 메우는 위키백과 Current events 최근 보도를 지도와 날짜별 타임라인으로
  - 보도 문장에서 사망자 규모와 공격한 쪽을 읽어 표시 크기와 점선으로 보이고, 한국어 화면에서는 Claude로 기계 번역한 문장을 원문과 함께
  - 구글 로그인 후 관심 재해·보도를 텔레그램과 메일로 알림
  - Go(Echo/GORM) 수집기를 chronos-go 스케줄러로 돌리고 Next.js + MapLibre GL로 그리는 구조, Kubernetes(Helm) 배포

  **배운 것.** 자료마다 늦는 정도와 믿을 수 있는 정도가 다르다. 검증된 UCDP 사건은 한 달쯤 늦게 나오고, 빠른 위키백과 보도는 검증되지 않았다. 둘을 섞어 보이려면 화면 곳곳에 무엇이 검증 안 된 것인지, 어디까지가 자료의 한계인지를 분명히 적는 일이 기능만큼 중요했다.
overview_en: |
  **Why I built it.** News of earthquakes, typhoons, and wars is scattered across many sites and feeds, so it was hard to see at a glance what is happening where right now. I wanted public data collected in the background onto one map, showing not just the events but where each one comes from and how far it can be trusted.

  - Earthquakes (USGS), cyclone / flood / volcano / wildfire / drought alerts (GDACS), and wildfire hotspots (NASA FIRMS), collected every 15 minutes to 3 hours and shown for 24 hours, 7, 30, or 60 days
  - Active conflict areas and researcher-coded conflict events (UCDP), with recent Wikipedia Current events reports filling the gap, on the map and in a day-by-day timeline
  - Death-toll size and the attacking side read from each report's sentence, drawn as marker size and dotted lines; the Korean UI shows Claude machine translations alongside the original
  - Google sign-in for Telegram and email alerts on chosen hazards and reports
  - Go (Echo/GORM) collectors run by the chronos-go scheduler, drawn with Next.js + MapLibre GL, deployed on Kubernetes (Helm)

  **What I learned.** Every source differs in how late and how reliable it is. Verified UCDP events arrive about a month late; the fast Wikipedia reports are unverified. Showing both together meant that stating, all over the screen, what is unverified and where each source's limits lie mattered as much as the features themselves.
---
