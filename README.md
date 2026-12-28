# 쨉쌤의 과학 수업 (BiologyClass)

고등학교 생명과학 수업 공간입니다. 학생이 직접 누르고 바꿔 보며 세포, 물질대사, 유전, 진화를 탐구하는 시뮬레이션을 중심으로, 수업 게임, 단원별 추천 영상, 자료실, 사진첩, 방명록, 반별 대항전(2학년 1~10반)을 한곳에 모았습니다.

| 페이지 | 내용 |
|---|---|
| [`index.html`](index.html) | 시작 페이지 + 시뮬레이션 목록 |
| [`games.html`](games.html) | 과학 수업 게임, 쉬는 시간 게임 (`games/`) |
| [`videos.html`](videos.html) | 단원·개념별 추천 영상 (목록은 `js/videos.js`) |
| [`materials.html`](materials.html) | 자료실 (선생님이 관리 페이지에서 올린 자료) |
| [`gallery.html`](gallery.html) | 수업 사진첩 |
| [`guestbook.html`](guestbook.html) | 방명록 |
| [`league.html`](league.html) | 반별 대항전 |
| [`admin.html`](admin.html) | 선생님 관리 (점수·사진·자료·영상 올리기) |

방명록·사진첩·자료 업로드·대항전은 무료 Supabase에 저장합니다. 연결하기 전에는 기기 안에만 저장되는 데모 모드로 동작합니다. 설정 방법은 [`SETUP.md`](SETUP.md)에 있습니다.

- 별도 설치나 서버 없이 **HTML 파일만으로 동작**합니다.
- PC와 태블릿 화면에 맞춰 제작되었습니다.
- 수업에서는 자료별 QR 코드로 각 페이지에 접속해 사용합니다.

## 시뮬레이션 목록

### 세포와 구성 물질
| 파일 | 내용 | 확인 문제 |
|---|---|:---:|
| [`Microscope.html`](Microscope.html) | 현미경 사용법, 접안·대물마이크로미터로 세포 크기 측정 | ✅ |
| [`CellStructure.html`](CellStructure.html) | 원핵세포·진핵세포 비교, 세포소기관의 구조와 기능 | ✅ |
| [`Biomolecules.html`](Biomolecules.html) | 탄수화물·지질·단백질·핵산, 3D 구조, 가상 영양소 검출 실험 | ✅ |

### 효소와 물질대사
| 파일 | 내용 | 확인 문제 |
|---|---|:---:|
| [`EnzymeInhibitor.html`](EnzymeInhibitor.html) | 억제제 종류에 따른 기질 농도–반응 속도 그래프 비교 | |
| [`Photosynthesis.html`](Photosynthesis.html) | 세포호흡(해당 과정~산화적 인산화), 발효, 명반응, 캘빈 회로 | ✅ |

### 유전 정보와 세포 분열
| 파일 | 내용 | 확인 문제 |
|---|---|:---:|
| [`GeneticsBasics.html`](GeneticsBasics.html) | 유전 형질과 유전자, 우성과 열성, 가계도, 상염색체·성염색체 유전 개념·퀴즈, 6가지 유전 실험(멘델·모건·그리피스·에이버리·허시와 체이스·메셀슨과 스탈), 나만의 가계도 만들기(형질 조사·유전 방식 분석·이미지 저장) | ✅ |
| [`HumanGenetics.html`](HumanGenetics.html) | 사람의 유전 탐구실: 교배 기초(퍼넷 사각형), 가계도 문제 풀이(교과서·마더텅 기출 두 형질 가계도), 가계도 그리기·확률 계산, 다유전자유전, 염색체 비분리, 유전병 정리 | ✅ |
| [`CentralDogma.html`](CentralDogma.html) | DNA 구조·복제부터 전사, RNA 가공, 번역, 돌연변이, 발현 조절까지 2D·3D 통합 시뮬레이션 | ✅ |
| [`DNARep.html`](DNARep.html) | 반보존적 복제, 선도가닥·지연가닥 합성 | |
| [`RNATrans.html`](RNATrans.html) | mRNA 서열 입력 → 코돈·tRNA·라이보솜으로 폴리펩타이드 합성 | |
| [`CellDivision.html`](CellDivision.html) | 체세포 분열과 감수 분열 비교, 염색체 변화 관찰 | |

### 진화와 분류
| 파일 | 내용 | 확인 문제 |
|---|---|:---:|
| [`RevSim.html`](RevSim.html) | 세대에 따른 대립유전자 빈도 변화 | |
| [`Dis.html`](Dis.html) | 가상 생물 7종을 비교해 계통수 세우기, 새 생물 분류 | |

### 게임 (`games/`)
| 파일 | 내용 |
|---|---|
| [`games/celldoku.html`](games/celldoku.html) | 세포도쿠: 세포소기관 스도쿠 |
| [`games/mito-escape.html`](games/mito-escape.html) | 마이토콘드리아 탈출: 피루브산 산화·TCA 회로(시트르산 회로) 방탈출 (`#room1`~`#room5`로 방 하나만 열기 가능) |
| [`games/enzyme-trick.html`](games/enzyme-trick.html) | 저해제 트릭: 효소·저해제 카드 트릭 게임 (봇 3명) |
| [`games/codon-tiles.html`](games/codon-tiles.html) | 코돈 타일: 염기 타일로 코돈을 놓아 단백질 주문서 채우기 (봇 1명) |
| [`games/pair-cards.html`](games/pair-cards.html) | 짝꿍 카드: 주형 DNA–mRNA, DNA 두 가닥, 항원–항체 모양 짝 찾기 |
| [`games/sabotage.html`](games/sabotage.html) | 생명과학 사보타주: 면역·세포호흡·광합성 맵 숨은 역할 추리 게임 (혼자 하기, 함께 하기 방 코드) |
| [`games/homeostasis-bluff.html`](games/homeostasis-bluff.html) | 항상성 눈치 게임: 호르몬·자율 신경 카드 블러핑 게임 (혼자: 봇 2~4명, 친구와 방: 3~5자리) |
| [`games/life-pyramid.html`](games/life-pyramid.html) | 생명 피라미드: 원자~생물권 구성 단계 계급 카드 게임 (혼자: 봇 3~5명, 친구와 방: 4~6자리) |

#### 친구와 방 만들기 (생명과학 사보타주, 항상성 눈치 게임, 생명 피라미드)
학생 한 명이 **친구와 방 만들기**를 누르면 4자리 방 코드가 뜨고, 친구들은 각자 기기에서 **방 코드로 들어가기**로 들어온다. 빈자리는 컴퓨터 친구가 채우고, 방장 기기가 게임을 진행한다(방장이 화면을 닫으면 그 방은 멈춘다).
각자 기기로 연결하려면 [`js/firebase-config.js`](js/firebase-config.js)에 Firebase 값을 한 번 넣는다. 비어 있으면 같은 브라우저의 탭끼리만 연결되는 연습 모드로 동작한다. Firebase Realtime Database 규칙에는 `sab-rooms`, `bluff-rooms`, `pyramid-rooms` 칸을 열어 둔다.
| [`games/chosung.html`](games/chosung.html) | 초성퀴즈 |
| [`games/doodle.html`](games/doodle.html) | 낙서 퀴즈 |
| [`games/baseball.html`](games/baseball.html) | 숫자야구 |
| [`games/detective.html`](games/detective.html) | 교실 탐정단 |
| [`games/balance.html`](games/balance.html) | 밸런스 게임 |

### 기타
| 파일 | 내용 |
|---|---|
| [`metabolism_simulation_scaffold.html`](metabolism_simulation_scaffold.html) | 세포와 물질대사 시뮬레이션 (현재 `index.html`에는 연결되어 있지 않음) |

## 사용 방법

1. 브라우저로 `index.html`을 열거나, 원하는 시뮬레이션 HTML 파일을 바로 엽니다.
2. 수업에서는 각 파일 주소를 QR 코드로 만들어 학생 태블릿으로 접속합니다.

로컬에서 확인할 때는 파일을 더블클릭해서 열어도 되고, 간단한 정적 서버를 띄워도 됩니다.

```bash
# 예: Python이 설치되어 있다면
python -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

## 앞으로의 계획: 퀴즈 결과 수집 (개발 중)

수업 시간에 학생들의 확인 문제 결과를 모아 선생님 화면에서 볼 수 있도록 백엔드를 붙이는 작업을 준비하고 있습니다.

- **학생 개인정보(실명·학번 등)는 받지 않는 구조**를 원칙으로 합니다.
- 기존 시뮬레이션은 서버 없이도 지금처럼 그대로 동작하도록 유지합니다.
- 실제 수업 도입 전에 학교의 확인을 거칠 예정입니다.

설계 내용은 [`BACKEND_PLAN.md`](BACKEND_PLAN.md)에 정리되어 있습니다.

## 제작

ⓒ 이재빈, 광덕고등학교 · 도움: 용용
