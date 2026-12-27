/* =====================================================================
   추천 영상 목록 (초안)
   - 개념마다 유튜브 검색어를 정해 두었습니다. 검색 결과에서 좋은 영상을 고른 뒤
     '선생님 관리' 페이지에서 등록하면 '선생님이 고른 영상'에 바로 나타납니다.
   - PICKS에는 영상 ID까지 확인한 것만 넣습니다.
   - sim: 같은 개념의 시뮬레이션 파일 (있으면 카드에 바로가기가 생깁니다)
   ===================================================================== */
window.VIDEO_UNITS = [
  {
    id: "basic", name: "생명과학의 기초", t: "t1",
    items: [
      { title: "생명 현상의 특성", desc: "물질대사, 항상성, 생식과 유전, 적응과 진화. 바이러스는 생물일까?", ko: "생명 현상의 특성 바이러스 생물 무생물", en: "characteristics of life amoeba sisters" },
      { title: "광학 현미경 사용법과 세포 크기 측정", desc: "재물대·조동나사·미동나사 순서, 접안·대물 마이크로미터로 크기 재기.", ko: "광학 현미경 사용법 마이크로미터 세포 크기 측정", en: "how to use a light microscope ocular micrometer", sim: "Microscope.html" }
    ]
  },
  {
    id: "cellmeta", name: "세포와 물질대사", t: "t2",
    items: [
      { title: "생명체를 구성하는 물질", desc: "탄수화물·지질·단백질·핵산의 구조와 기능, 영양소 검출 반응.", ko: "탄수화물 지질 단백질 핵산 생명과학 개념", en: "biomolecules amoeba sisters", sim: "Biomolecules.html" },
      { title: "세포의 구조와 세포소기관", desc: "원핵세포와 진핵세포, 핵·마이토콘드리아·엽록체·소포체·골지체.", ko: "세포소기관 구조와 기능 원핵세포 진핵세포", en: "cell organelles crash course biology", sim: "CellStructure.html" },
      { title: "세포막과 물질 수송", desc: "인지질 이중층, 확산·삼투·촉진 확산·능동 수송, 세포내 섭취와 세포외 배출.", ko: "세포막 물질 수송 확산 삼투 능동 수송", en: "cell transport amoeba sisters" },
      { title: "효소의 작용과 저해제", desc: "활성화 에너지, 기질 특이성, 경쟁적·비경쟁적 저해제와 반응 속도 그래프.", ko: "효소 활성화 에너지 경쟁적 저해제 비경쟁적 저해제", en: "enzymes competitive noncompetitive inhibition", sim: "EnzymeInhibitor.html" },
      { title: "세포호흡", desc: "해당 과정 → 피루브산 산화 → TCA 회로(시트르산 회로) → 산화적 인산화(전자 전달계·화학 삼투).", ko: "세포호흡 해당과정 시트르산 회로 전자 전달계", en: "cellular respiration amoeba sisters", sim: "Photosynthesis.html" },
      { title: "발효", desc: "산소가 없을 때 NAD⁺를 재생하는 방법: 알코올 발효와 젖산 발효.", ko: "알코올 발효 젖산 발효 NAD 재생", en: "fermentation alcoholic lactic acid NAD regeneration" },
      { title: "광합성", desc: "엽록체의 구조, 명반응(광계·물의 광분해·광인산화)과 탄소 고정 반응(캘빈 회로).", ko: "광합성 명반응 캘빈 회로 엽록체", en: "photosynthesis light reactions calvin cycle", sim: "Photosynthesis.html" },
      { title: "에너지 대사의 균형", desc: "기초 대사량·활동 대사량, 에너지 섭취와 소비의 균형, 대사성 질환.", ko: "기초 대사량 활동 대사량 에너지 균형 대사성 질환", en: "basal metabolic rate energy balance" }
    ]
  },
  {
    id: "genetics", name: "생물의 유전", t: "t3",
    items: [
      { title: "염색체와 유전자", desc: "DNA·뉴클레오솜·염색사·염색체, 상동 염색체와 대립유전자, 핵형.", ko: "염색체 유전자 DNA 상동 염색체 대립유전자 핵형", en: "chromosomes genes alleles amoeba sisters" },
      { title: "체세포 분열과 감수 분열", desc: "세포 주기, 분열 시기별 염색체 수와 DNA 양 변화, 감수 1분열과 2분열.", ko: "체세포 분열 감수 분열 DNA 양 변화 세포 주기", en: "mitosis vs meiosis amoeba sisters", sim: "CellDivision.html" },
      { title: "멘델 유전과 사람의 유전", desc: "우열·분리·독립의 법칙, 가계도 분석, 반성 유전, 다인자 유전.", ko: "멘델 유전 가계도 분석 반성 유전 생명과학", en: "pedigree sex-linked inheritance amoeba sisters" },
      { title: "DNA 구조와 복제", desc: "이중 나선, 반보존적 복제, 선도 가닥·지연 가닥, 프라이머와 오카자키 절편.", ko: "DNA 복제 선도 가닥 지연 가닥 오카자키 절편", en: "DNA replication amoeba sisters", sim: "DNARep.html" },
      { title: "유전자 발현: 전사와 번역", desc: "중심 원리, RNA 가공(스플라이싱), 코돈과 안티코돈, 라이보솜에서의 번역.", ko: "전사 번역 중심 원리 코돈 tRNA 라이보솜", en: "protein synthesis transcription translation", sim: "CentralDogma.html" },
      { title: "유전자 발현 조절", desc: "젖당 오페론, 진핵생물의 전사 조절, 세포 분화.", ko: "젖당 오페론 유전자 발현 조절 전사 인자", en: "lac operon gene regulation" },
      { title: "돌연변이", desc: "유전자 돌연변이(치환·삽입·결실), 염색체 이상, 낫 모양 적혈구 빈혈증.", ko: "유전자 돌연변이 염색체 돌연변이 생명과학", en: "mutations amoeba sisters", sim: "RNATrans.html" },
      { title: "생명공학 기술", desc: "유전자 재조합, PCR, 유전자 가위(CRISPR), 생명 윤리.", ko: "PCR 유전자 재조합 유전자 가위 크리스퍼 원리", en: "PCR CRISPR explained" }
    ]
  },
  {
    id: "evo", name: "진화와 분류", t: "t4",
    items: [
      { title: "집단의 진화", desc: "유전자풀, 하디·바인베르크 평형, 유전적 부동과 자연 선택.", ko: "하디 바인베르크 평형 유전자풀 유전적 부동", en: "hardy weinberg amoeba sisters", sim: "RevSim.html" },
      { title: "생물의 분류와 계통수", desc: "3역 6계, 계통수 읽는 법, 공통 조상.", ko: "계통수 읽는 법 3역 6계 생물 분류", en: "cladograms phylogenetic trees amoeba sisters", sim: "Dis.html" }
    ]
  }
];

/* 영상 ID까지 확인한 추천 영상 */
window.VIDEO_PICKS = [
  { unit: "genetics", title: "DNA Replication: The Cell's Extreme Team Sport (Amoeba Sisters, 영어·자막)", url: "https://www.youtube.com/watch?v=5qSrmeiWsuc", note: "선도·지연 가닥을 팀 경기에 빗대어 설명. 유튜브 자막 설정에서 한국어 자동 번역을 켤 수 있어요." }
];
