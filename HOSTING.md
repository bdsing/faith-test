# GitHub Pages 배포

사이트 전용 공개 저장소는 [`bdsing/faith-test`](https://github.com/bdsing/faith-test)입니다. GitHub Actions가 `main` 브랜치의 변경을 검사·빌드한 뒤 GitHub Pages에 배포합니다. 대표 공개 주소는 `https://faith-testing.com/`이며, 기존 `https://bdsing.github.io/faith-test/` 접속도 커스텀 도메인(`dist/CNAME`)을 통해 새 주소로 자동 이동합니다.

## 빌드와 실행

```sh
npm run check
npm run dev
```

GitHub Pages는 정적 호스팅이므로 채점은 브라우저에서 실행합니다. 응답과 닉네임·소속 정보는 서버로 전송하거나 저장하지 않습니다. 공유 링크에는 교파 순위와 점수만 들어 있고 응답은 들어 있지 않습니다. 방문 수와 테스트 시작·완료 횟수만 GoatCounter(https://bdsing.goatcounter.com)로 쿠키 없이 익명 집계하며, 주소의 쿼리(공유 코드)·응답·닉네임·소속·결과는 보내지 않습니다. 향후 광고(Google AdSense) 게재 시의 쿠키 처리 안내는 `privacy.html`을 따릅니다.

정적 실행에 필요한 교파별 비교 기준과 채점 공식은 사이트 JavaScript에 포함되어 공개됩니다. 이 배포본은 질문·설명·채점 데이터만 사용하며 연구 노트, OCR, 문헌 원문, 평가 자료, 이전 버전은 복사하거나 배포하지 않습니다.

## 검증 범위와 한계

`npm run check`는 31개 문항, 11개 교파, 5점 응답 척도, 채점·공유 코드, 정적 배포 파일 허용 목록과 스크립트 문법을 검사합니다. 이는 비교 기준이 교파 전체나 공식 입장을 대표함을 보증하지 않습니다. 나의 신앙 좌표는 X(구원과 영성)·Y(예배의 태도)·Z(공적·사회적 태도) 세 축을 0~100으로 표시하는 탐색용 3D 시각화이며 권위 있는 신학 분류가 아닙니다. 축별 문항 배정은 `faith-map-v18/data.js`의 `mapAxes`에서 바꿀 수 있습니다.
