# 차량 리스 랜딩 — 미디어 제작 브리프 (v1, 생성 전)

- 작성일: 2026-12-07
- 상태: **기획만. 생성 미착수.** 배경·색감·조명 강도·주력 차종은 디자인 레퍼런스를 받은 뒤 확정
- 레퍼런스: 롯데렌터카 비즈카 기획전 랜딩. 섹션 구성(히어로 + 상담폼, 혜택 비교, 차종 추천, 사업자별 솔루션, 서비스·멤버십)만 참고
- 레퍼런스 미디어 구성: **텍스트로만 읽어서 미확인.** 이미지와 레이아웃은 직접 보지 않았음. 파일명상으로는 배너, 아이콘, 차량 카드 위주로 보임
- 히어로 배치: **왼쪽 제목·버튼 + 오른쪽 차량**(사용자 지정). 레퍼런스의 히어로 구성과는 별개로 이 기준을 따름

---

## 0. 제작 원칙 (전 컷 공통)

1. **차량 기준 시트를 먼저 만든다.** 특정 브랜드로 오인되지 않는 중형 SUV/세단 1대를 정면 3/4, 측면, 후면 3/4로 생성. 이후 **모든 A·B 생성에 참조 이미지로 넣는다.** 차체 비율, 휠, 헤드램프를 맞추는 건 프롬프트 문장이 아니라 이 참조 이미지다.
2. **정지 이미지를 먼저 만들고, 그 이미지를 영상의 첫 프레임으로 쓴다(이미지→영상).** 그러면 포스터 이미지와 움직임 줄이기(`prefers-reduced-motion`)용 이미지가 영상과 같은 장면으로 맞춰진다.
3. **모바일은 크롭이 아니라 따로 생성한다.** 16:9를 9:16으로 자르면 가로의 약 32%만 남아서, 오른쪽에 놓인 3/4 각도 차량이 잘린다.
4. **이미지 안에 문자는 넣지 않는다.** 번호판, 엠블럼, 배지, 간판 글자를 모두 금지한다(한국 번호판도 글자에 해당). 번호판 자리는 비워 둔다.
5. **차량은 정지하거나 아주 느리게만 움직인다.** 움직임은 카메라 트래킹과 차체를 스치는 반사광으로만 표현한다. 바퀴가 도는 장면은 AI 영상에서 가장 흔한 오류라서 피한다.
6. **변수 슬롯**(확정 전에는 기본값 사용)

| 슬롯 | 의미 | 기본값(임시) |
|---|---|---|
| `{VEHICLE}` | 차량 기준 시트 | 무브랜드 중형 SUV, 펄 화이트 |
| `{PALETTE}` | 색감 | 뉴트럴 쿨톤, 낮은 채도 |
| `{LIGHT_HERO}` | 히어로(A) 조명과 시간대 | 블루아워, 부드러운 측광, 차체에 긴 반사광 띠 |
| `{LIGHT_BODY}` | 본문(B1~B3) 조명과 시간대 | 이른 아침, 부드러운 낮은 측광 |
| `{BG_*}` | 배경 소재 | 각 컷 설명 참고 |

- 히어로와 본문의 조명을 다르게 잡은 건 **의도한 선택**이다. 히어로는 프리미엄한 첫인상, 본문은 일상적인 쓰임을 보여주기 위함. 하나로 통일하려면 두 슬롯에 같은 값을 넣으면 된다.
- 프롬프트 안의 `[[ ]]` 표시 문구는 슬롯의 **임시 기본값**이다. 확정되면 그 부분만 교체한다.

---

## 1. 차량 기준 시트 (REF)

- **역할**: 모든 컷의 차량 외형을 통일하는 기준. 웹에는 쓰지 않음
- **모델**: GPT Image 2.6, quality high, 2k, 3:2
- **프롬프트**
  > Studio vehicle design reference sheet of one fictional, unbranded mid-size SUV, pearl white paint, clean modern proportions, slim full-width LED headlamp bar, closed minimal grille, 19-inch dark multi-spoke wheels, three views on one seamless light-grey background: front three-quarter, pure side profile, rear three-quarter. Consistent scale, even soft studio lighting, photorealistic automotive photography.
- **네거티브**: logo, emblem, badge, brand name, license plate characters, text, watermark, people, distorted wheels, asymmetric headlamps

---

## 2. A — 첫 화면 히어로

### A-still-desktop (포스터 이미지, 영상 첫 프레임 겸용)
- **역할**: 영상이 로딩되기 전 표시, 움직임 줄이기 환경에서 대체 이미지, 영상의 start_image
- **비율**: 16:9 (2k 생성 → 웹용 1920×1080 WebP)
- **구도와 안전 영역**
  - 차량은 화면 **오른쪽 55~60%** 안에, 정면 3/4 각도(왼쪽 앞을 향함)
  - **왼쪽 40%는 디테일이 적은 조용한 영역**: 제목과 버튼 자리. 밝기 변화가 작은 벽면이나 하늘
  - 차량은 세로 **가운데 70%** 안에 둔다. 넓은 화면에서 `object-fit: cover`로 위아래가 잘려도 차가 남게 하기 위함
  - 시선 높이는 헤드램프 높이 근처, 렌즈 감은 35~50mm
- **모델**: GPT Image 2.6, high, 2k, 16:9, 참조 이미지 REF
- **프롬프트**
  > Cinematic automotive hero photograph of {VEHICLE} (use the reference vehicle exactly: same body, wheels, headlamps), parked on a clean modern urban road, front three-quarter view facing left, car placed in the right 55% of the frame, vertically centered. The left 40% of the frame is calm negative space: [[a smooth dark architectural wall and soft sky gradient]] with minimal detail. {LIGHT_HERO}: [[blue hour, soft side light, a long gentle highlight streak running along the body side and hood]]. {PALETTE}: [[neutral cool tones, low saturation, premium and calm]]. 50mm lens, eye level at headlamp height, shallow depth of field on background, photorealistic.
- **네거티브**: text, logo, emblem, badge, license plate characters, signage text, people, motion blur on car body, spinning wheels, extra wheels, warped reflections, oversaturated colors

### A-video-desktop (히어로 루프)
- **역할**: 첫 화면 배경 영상. 무음, 자동 재생, 반복
- **설정**: Seedance 2.5, mode `omni_reference`, **6초**, 1080p, 16:9, `generate_audio: false`
  - `start_image` = A-still-desktop
  - `end_image` = A-still-desktop (같은 프레임으로 끝내서 자연스럽게 반복되게 함)
  - `image_references` = REF
  - 루프 이음매가 튀면 웹에서 0.4초 크로스페이드로 보정
- **카메라 움직임**: 차량 옆을 따라 **천천히 측면 트래킹**(오른쪽→왼쪽 약간) 후 원위치로 복귀. 줌과 흔들림 없음. 반사광 띠가 보닛에서 도어 쪽으로 한 번 훑고 지나감
- **이동 한계**: 영상 내내 차량이 **오른쪽 55% 밖으로 나오지 않게** 한다. 이동 폭은 화면 폭의 5% 이내. 결과물이 왼쪽 텍스트 영역을 침범하면 반려
- **프롬프트**
  > Slow, smooth lateral tracking shot alongside the stationary reference vehicle, camera glides only slightly to the left along the car's side then eases back to the exact starting position, no zoom, no shake. The car must remain within the right 55% of the frame for the entire clip. A soft band of reflected light sweeps across the hood and down the door panels, suggesting speed through light rather than motion. The car stays still, wheels do not rotate. Background parallax is subtle. Same lighting and color as the first frame throughout. Left side of frame stays calm and empty.
- **네거티브**: car driving, spinning wheels, camera shake, zoom, flicker, text, logo, license plate characters, people, lighting change, morphing body shape

### A-still-mobile / A-video-mobile
- **역할**: 모바일 첫 화면(≤767px)
- **비율**: 9:16 (텍스트가 아래로 내려가는 레이아웃이면 4:5도 검토)
- **구도**
  - 차량은 **가로 중앙**, 세로 위치는 **아래쪽 55~85% 구간**
  - **위쪽 30%는 비워 둔다**: 제목 자리. 하늘이나 벽면 그라데이션
  - 차량은 정면 3/4 각도 유지(데스크톱과 같은 방향), 크기는 가로폭의 약 80%
- **카메라**: 데스크톱과 같은 트래킹. 세로 화면이라 이동 폭은 더 작게 하고, 살짝 내려다보는 각도는 쓰지 않음
- **프롬프트**: A-still-desktop 프롬프트에서 구도 문장만 교체
  > …vertical 9:16 frame, car centered horizontally in the lower half (55–85% of frame height), occupying about 80% of the frame width; the top 30% is calm empty sky / wall gradient for a headline…
- 영상은 A-video-desktop과 같은 설정(9:16, start_image/end_image = A-still-mobile)

---

## 3. B — 본문 이용 상황 이미지 3장

**세트 통일 규칙**: 세 장 모두 같은 `{LIGHT_BODY}`(기본값: 이른 아침의 부드러운 측광), 같은 `{PALETTE}`(기본값: 뉴트럴 쿨톤과 따뜻한 창문빛 포인트 하나), 같은 렌즈 감(35mm), 같은 눈높이, REF 차량을 쓴다. 사람은 넣지 않거나 실루엣으로 아주 작게만. 웹에서는 같은 비율 카드로 배치한다.

- **공통 설정**: GPT Image 2.6, high, 2k, **4:3** (카드용), 참조 이미지 REF
- **모바일 크롭 기준**: 차량과 핵심 소품은 **가운데 60% 안**에 둔다. 모바일에서 1:1이나 4:5로 잘라도 의미가 남게 하기 위함
- **공통 네거티브**: text, logo, emblem, badge, license plate characters, readable signage, brand names on buildings, crowds, faces in focus, distorted wheels

### B1 — 개인 출퇴근
- **장면**: 도심 오피스 빌딩 진입로 혹은 지상 드롭오프 존에 막 들어선 차량. 유리 로비에 비친 아침빛
- **읽혀야 할 것**: '매일 타는 내 차', 깔끔함, 출근길
- **프롬프트**
  > {VEHICLE} (reference vehicle) arriving at the entrance drive of a modern glass office building in the early morning, front three-quarter view, car in the center of the frame. {LIGHT_BODY}: [[soft low morning side light]], {PALETTE}: [[cool neutral tones with warm light glowing from the lobby windows]]. Clean, uncluttered, calm urban commute mood. 35mm lens, eye level, photorealistic, no people or only a tiny distant silhouette.

### B2 — 개인사업자 업무 이동
- **장면**: 소규모 사업장(공방, 카페 창고, 꽃집 뒷문 등) 앞. 트렁크가 열려 있고 정리된 박스 2~3개
- **읽혀야 할 것**: '일에 쓰는 차', 적재, 실용성
- **차량**: A·B1·B3와 **같은 SUV(REF)** 사용 (2026-12-07 확정)
- **프롬프트**
  > {VEHICLE} (reference vehicle) parked in front of a small independent business workshop with a roll-up shutter half open, rear tailgate open, two or three neatly stacked plain cardboard boxes in the cargo area, rear three-quarter view, car centered. {LIGHT_BODY}: [[soft early-morning side light]], {PALETTE}: [[cool neutral palette with one warm accent from the shop interior]]. Practical, tidy, hard-working mood. 35mm lens, eye level, photorealistic, no readable signage.

### B3 — 법인 업무 차량
- **장면**: 정돈된 기업 주차장이나 사옥 지하·지상 주차 구역. 같은 차량 3~4대가 일렬로 정렬
- **읽혀야 할 것**: '회사 차량 운영', 규모, 관리됨
- **프롬프트**
  > A tidy corporate parking area beside a modern headquarters building, three to four identical units of {VEHICLE} (reference vehicle) parked in a neat row at a slight angle, front three-quarter view, the row runs diagonally through the center of the frame. {LIGHT_BODY}: [[soft early-morning side light]], {PALETTE}: [[cool neutral palette, subtle warm light from building windows]], clean painted bay lines. Organized, professional fleet mood. 35mm lens, eye level, photorealistic, no people.

---

## 4. 생성 순서와 예상 크레딧

생성 전에 다시 견적을 받는다. 아래는 2026-12-07 견적 기준이다.

| 순서 | 항목 | 설정 | 단가(견적) | 수량 |
|---|---|---|---|---|
| 1 | REF 시트 | GPT Image 2.6 high 2k | 2 | 2~4장 |
| 2 | A-still 데스크톱·모바일 | 〃 | 2 | 시안 4장씩 |
| 3 | A-video 데스크톱 | Seedance 2.5, 6초, 1080p, 무음 | 96 | 1~2회 |
| 4 | A-video 모바일 | 〃 9:16 | 약 96 | 1~2회 |
| 5 | B1~B3 | GPT Image 2.6 high 2k | 2 | 시안 3장씩 |

- **1차 예상**: 이미지 최대 21장(약 42) + 영상 2~4회(약 192~384) = **약 230~430 크레딧**
- **드래프트 활용**: 6초 480p 드래프트는 18(견적). 통과하면 1080p 확정에 96이 추가로 들어 1회 114가 된다. **반려가 많을 때만 절약**되니, 움직임이 불확실한 첫 시도에만 쓴다.
- 현재 잔액은 767.75, 다음 충전 예상일은 2026-12-23

## 5. 웹 적용 메모 (개발 전달용)

- 히어로: `<video autoplay muted loop playsinline poster="A-still">`. `prefers-reduced-motion: reduce`면 영상 대신 A-still 표시
- `<picture>`나 미디어쿼리로 데스크톱(16:9)과 모바일(9:16) 소스 분리
- 16:10처럼 세로가 긴 데스크톱에서는 cover 크롭으로 좌우가 잘린다. `object-position: 70% center`처럼 오른쪽으로 치우치게 두고, 원본에서도 차량을 오른쪽 끝에서 8% 이상 띄운다
- 영상은 H.264 MP4와 WebM 두 가지, 데스크톱 2~4MB 이하 목표
- 카피, 가격, 로고, 버튼은 전부 HTML로 얹음. 미디어 안에는 넣지 않음

## 6. 확정 대기 항목

- [ ] 주력 차종과 실제 차량 레퍼런스 → REF 교체
- [ ] 디자인 레퍼런스 → `{PALETTE}` `{LIGHT}` `{BG_*}` 확정
- [x] B2 차량 형태 → 같은 SUV
- [ ] 모바일 히어로 비율(9:16 / 4:5)
