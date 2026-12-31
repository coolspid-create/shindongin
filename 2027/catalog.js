const ico = (n, size = 20) =>
  '<i data-lucide="' + n + '" width="' + size + '" height="' + size + '"></i>';
const projects = {
  0: {
    title: "고요정원",
    desc: "집중한 시간이 쌓일수록 나만의 정원이 자랍니다.",
    story: "집중한 시간을 숫자로만 남기기 아쉬워서 정원을 키우는 타이머를 만들었습니다. 책을 읽거나 일에 몰입한 시간이 쌓이면 정원에 변화가 생깁니다.",
    image: "garden-still.jpg",
    clip: "garden",
  },
  2: {
    title: "그냥쉴게요",
    desc: "음악과 자연음을 골라 잠시 쉬어가는 휴식 앱.",
    story: "잠깐 쉬는 동안에도 화면에서 눈을 떼기 어려울 때가 있습니다. 그냥쉴게요에서는 음악과 자연음을 고른 뒤 화면을 내려놓고 귀로만 쉴 수 있습니다.",
    image: "rest-still.jpg",
    clip: "rest",
  },
  3: {
    title: "가족일정",
    desc: "온 가족의 일정과 교육비를 한곳에서 관리하는 앱.",
    story: "아이 학원 시간은 달력에, 교육비는 가계부에 따로 적다 보면 가족끼리 같은 내용을 여러 번 확인하게 됩니다. 가족일정은 온 가족의 일정과 교육비를 한곳에 모아 함께 보는 앱입니다.",
    image: "family-still.jpg",
    clip: "family",
  },
  4: {
    title: "THIRTY FLOORS",
    desc: "30층에 남은 딸을 찾아 올라가는 잠입 생존 게임.",
    story: "30층에 남은 딸 하은이를 찾아 어두운 빌딩을 오르는 탑다운 잠입 공포 게임입니다. 한 번만 물려도 끝나는 상황에서, 헤드랜턴에 의지해 다음 계단을 찾습니다. 필요한 물건을 더 찾을지, 들키기 전에 떠날지 매 층에서 망설이게 만들고 싶었습니다.",
    image: "floors-still.jpg",
    clip: "floors",
  },
  6: {
    title: "OTT FAIR",
    desc: "한국어와 영어로 전하는 OTT 뉴스와 리뷰.",
    story: "여러 OTT를 오가며 볼 작품을 고르는 시간을 줄이려고 만들었습니다. OTT FAIR는 신작 소식과 작품별 리뷰를 한국어와 영어로 전합니다.",
    image: "ott.jpg",
    clip: "ott",
  },
  5: {
    title: "Insight Briefing",
    desc: "하루의 주요 뉴스를 추려 전하는 아침 브리핑.",
    story: "매일 여러 매체를 돌며 업계 뉴스를 찾는 시간을 줄이고 싶었습니다. 매일 오전 9시, AI가 지난 24시간 동안 나온 5개 산업의 주요 뉴스를 선별해 요약합니다. ‘브리핑 구독하기’에서 관심 업종을 고르면 텔레그램으로도 받아볼 수 있습니다.",
    image: "brief.jpg",
    clip: "brief",
  },
  7: {
    title: "오늘의 공공리포트",
    desc: "매일 만나는 공공 부문 리포트.",
    story: "기관마다 흩어진 정책 자료를 한곳에서 읽으려고 만들었습니다. 정부·국회·공공 연구기관의 보고서와 보도자료를 주제별로 살펴보고, 지난 발행본도 날짜별로 찾아볼 수 있습니다. 매일 발행되는 리포트는 텔레그램으로도 받아볼 수 있습니다.",
    image: "report.jpg",
    clip: "report",
  },
  8: {
    title: "Now KC",
    desc: "KC 인증 현황을 한눈에 보는 데이터 서비스.",
    story: "KC 인증 현황을 파악하려고 여러 자료에서 숫자를 옮겨 적는 수고를 줄이고 싶었습니다. Now KC는 제품안전과 태양광 분야의 데이터를 모아 통계로 보여주는 서비스입니다.",
    image: "kc.jpg",
    clip: "kc",
  },
  11: {
    title: "WRECKLING",
    desc: "도시를 부수며 전진하는 3D 액션 게임.",
    story: "건물이 길을 막으면 돌아가는 대신 통째로 부수며 전진할 수 있는 액션을 만들고 싶었습니다. 변신한 레클링으로 외계 병력을 뚫고 나가며 서로 다른 분파의 기술을 연달아 쓰고, 적이 몰려들면 칼날 필살기로 길을 엽니다.",
    image: "wreck-v4-still.jpg",
    clip: "wreck-v4",
  },
  1: {
    title: "DEADFALL MOON",
    desc: "달이 깨진 뒤 살아남은 사람들의 이야기를 담은 액션 게임.",
    story: "달이 깨진 뒤, 오언은 빨간 목도리를 두른 목양견과 함께 감염자 사이를 헤쳐 나갑니다. 동료가 적의 시선을 끄는 짧은 순간을 어떻게 쓸지가 중요합니다. 조용히 지나갈지, 장작도끼를 들고 맞설지 직접 결정합니다.",
    image: "dead.jpg",
    clip: "dead",
  },
  12: {
    title: "픽셀 틸트로터",
    desc: "틸트로터를 조종하고 지상 분대를 지휘하는 게임.",
    story: "하늘에서 내려다본 전황과 땅 위 분대의 위기를 한 화면에서 느끼도록 만든 픽셀 액션 게임입니다. 틸트로터를 직접 몰며 지상 분대를 지휘하고, 몰려오는 적의 방향을 읽어 폭격할 지점과 타이밍을 고릅니다.",
    image: "tilt-v2-still.jpg",
    clip: "tilt-v2",
  },
  13: {
    title: "알쓸여지도",
    desc: "지역별 여행 정보와 혜택을 모은 지도.",
    story: "여행 계획을 세울 때 주변 혜택까지 미리 챙길 수 있도록 만들었습니다. 알쓸여지도는 가고 싶은 지역의 여행 정보와 혜택을 지도에서 함께 찾아보는 서비스입니다.",
    image: "map-still.jpg",
    clip: "map",
  },
  14: {
    title: "포켓몬 태그스타",
    desc: "태그스타 1탄의 상성 및 능력치 추천 도구.",
    story: "보스가 나타났을 때 가진 카드 중 어떤 카드가 유리한지 바로 알고 싶었습니다. 태그스타 1탄 73장 중 보유 카드를 등록하고 상대를 지정하면 타입 상성과 능력치를 비교해 추천 순위와 이유를 보여줍니다.",
    image: "tagstar-v2-still.jpg",
    clip: "tagstar-v2",
  },
  16: {
    title: "Dancing With Zombies",
    desc: "17번 국도에서 보급품을 찾고 거점을 지키는 생존 게임.",
    story: "17번 국도를 따라 보급품을 찾고 거점을 지키는 생존 게임입니다. 더 멀리 나가면 필요한 물자를 찾을 기회가 늘지만, 그만큼 돌아올 길도 길어집니다. 언제 수색을 멈추고 돌아설지가 중요한 선택입니다.",
    image: "38b.jpg",
  },
  17: {
    title: "RESCUE",
    desc: "딸의 무전을 따라 건물을 한 층씩 오르는 잠입 구조 게임.",
    story: "무전기 너머 딸의 목소리를 따라 건물을 수색하는 구조 게임입니다. 복도에서 들리는 발소리와 유리 깨지는 소리로 위험을 가늠하고, 숨어 지나갈지 직접 싸울지 결정합니다. 소리만으로도 다음 방을 열기 전 긴장감을 느끼도록 만들었습니다.",
    image: "42f9.jpg",
    clip: "rescue",
  },
  18: {
    title: "동네콕",
    desc: "다시 가고 싶은 곳을 모아두는 장소 다이어리.",
    story: "마음에 들었던 가게를 다시 찾으려고 사진첩과 대화 기록을 뒤질 필요가 없도록 만들었습니다. 다시 찾고 싶은 장소를 모아두는 나만의 장소 다이어리입니다.",
    image: "5list.jpg",
  },
  19: {
    title: "RunningPass",
    desc: "러너가 직접 달려 본 길을 공유하는 지도.",
    story: "지도만 보고는 처음 가는 길이 달리기 좋은지 알기 어렵습니다. 러너들이 직접 달려 본 길을 지도에 공유해 다른 사람의 경험을 바탕으로 코스를 고를 수 있게 했습니다.",
    image: "6list.jpg",
  },
  20: {
    title: "사진책갈피",
    desc: "가족사진을 엮어 인쇄용 앨범을 만드는 앱.",
    story: "휴대폰에 쌓여만 가는 가족사진을 함께 펼쳐 보고 싶었습니다. 사진책갈피는 간직하고 싶은 사진을 골라 인쇄용 앨범으로 엮는 앱입니다.",
    image: "7.png",
  },
  21: {
    title: "청소해요",
    desc: "사진으로 청소할 곳을 진단하고 오염과 재질에 맞는 청소법을 찾는 앱.",
    story: "같은 얼룩도 바닥에 생겼을 때와 옷에 묻었을 때 청소법이 다릅니다. 어디서부터 찾아볼지 막막할 때 사진으로 오염과 재질을 살펴보고 알맞은 청소법을 찾도록 만들었습니다.",
    image: "clean-still.jpg",
    clip: "clean",
  },
  22: {
    title: "태양광 안전 저널",
    desc: "태양광 정책과 안전 기준을 다루는 저널.",
    story: "태양광 정책과 안전 기준을 따로 찾아봐야 하는 번거로움을 줄이기 위해 두 주제를 한곳에서 다루는 저널을 만들었습니다.",
    image: "13a.jpg",
  },
  24: {
    title: "AutoShorts",
    desc: "쇼츠 기획부터 영상 제작까지 이어지는 자동화 도구.",
    story: "짧은 영상 하나에도 기획부터 제작까지 여러 도구가 필요합니다. AutoShorts는 쇼츠 기획에서 영상 제작까지의 작업을 연결해 반복 단계를 자동화하는 도구입니다.",
    image: "15a.jpg",
  },
};
const groups = [
  { id: "Apps", title: "Apps", ids: [0, 2, 3], archive: [21, 18, 19, 20] },
  { id: "Web", title: "Web", ids: [6, 5, 7, 8, 13, 14], archive: [22, 24] },
  { id: "Lab", title: "Games", ids: [11, 1, 12, 4], archive: [16, 17] },
];
const developing = new Set([11, 1, 12, 13, 14]);
function media(i) {
  const { title, image, clip } = projects[i];
  const layout = portrait.has(i) ? "portrait" : "";
  return `<div class="frame img${i} ${layout}" data-clip="${clip || ""}"><img alt="${title}" src="media/${image}"></div>`;
}
const arrow = ico("arrow-up-right");
const storePage = "https://play.google.com/store/apps/details?id=";
const links = {
  0: storePage + "dev.chagok.garden",
  2: storePage + "dev.takearest.app",
  3: storePage + "com.coolspid.familyxscheduler",
  5: "https://www.ibrief.kr",
  6: "https://www.ottfair.com",
  7: "https://daily-report-web-silk.vercel.app",
  8: "https://now-kc.vercel.app",
  4: "https://blog.naver.com/coolspid/224534498641",
  14: "https://pocket-ivory.vercel.app",
};
const portrait = new Set([0, 2, 3, 21]);
function detailMedia(i) {
  const { title, clip } = projects[i];
  if (!clip) return media(i);
  return `<div class="frame video ${portrait.has(i) ? "portrait" : ""}"><video aria-label="${title}" muted playsinline loop preload="auto" poster="media/${clip}-still.jpg" data-src="media/${clip}.mp4"></video></div>`;
}
const slugs = {
  0:"garden", 2:"rest", 3:"family", 4:"thirty-floors", 6:"ottfair",
  5:"insight-briefing", 7:"public-report", 8:"now-kc", 11:"wreckling",
  1:"deadfall-moon", 12:"pixel-tiltrotor", 13:"map", 14:"tagstar",
  16:"dancing-with-zombies", 17:"rescue", 18:"dongnekok", 19:"runningpass",
  20:"photo-bookmark", 21:"clean", 22:"solar-safety", 24:"autoshorts"
};
const paths = {};
for (const group of groups) {
  for (const id of [...group.ids, ...group.archive]) {
    paths[id] = "/" + group.title.toLowerCase() + "/" + slugs[id] + "/";
  }
}
if (typeof module !== "undefined") {
  module.exports = {projects, groups, developing, links, paths, detailMedia, ico, arrow};
}
