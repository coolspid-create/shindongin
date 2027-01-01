(() => {
  const channels = [
    {
      name: "ShinDI 생활연구소",
      handle: "shindi_daily",
      platforms: [
        ["유튜브", "https://www.youtube.com/@shindi_daily"],
        ["네이버 클립", "https://clip.naver.com/@shindi_daily"],
        ["인스타그램", "https://www.instagram.com/shindi_daily/"],
      ],
      about: "지역마다 다른 돌봄과 교육 소식. 부모님이 놓치기 쉬운 신청 기간과 대상을 공식 안내에서 확인해 짧은 영상으로 전합니다.",
      format: "shorts",
      videos: [
        { id: "ipRos6-veP0", title: "시흥 아이누리 돌봄", cover: "daily-siheung" },
        { id: "nm2g3jN3ef8", title: "제주 초등 방과후 이용권", cover: "daily-jeju" },
        { id: "hD3CV9G7Pfk", title: "김해 초등 겨울방학 강좌", cover: "daily-gimhae" },
      ],
    },
    {
      name: "ShinDI Lab",
      handle: "ShinDILab",
      platforms: [["유튜브", "https://www.youtube.com/@ShinDILab"]],
      about: "오늘은 게임을 딱 하나만 더 만들고 자려고 합니다. 잘 수 있을까요...?",
      format: "wide",
      // 공개된 영상과 표지를 등록하면 게임 제작기 채널을 표시합니다.
      videos: [],
    },
  ];
  const section = document.querySelector("#Media");
  const screen = document.querySelector("#screen");
  const slot = screen.querySelector(".screen-video");
  const play = (channel, video) => {
    screen.dataset.format = channel.format;
    screen.querySelector("h3").textContent = video.title;
    screen.querySelector("a").href = "https://www.youtube.com/" +
      (channel.format === "shorts" ? "shorts/" : "watch?v=") + video.id;
    const player = document.createElement("iframe");
    player.title = video.title;
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.src = "https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&rel=0";
    slot.replaceChildren(player);
    document.documentElement.classList.add("locked");
    screen.showModal();
  };
  screen.querySelector("button").onclick = () => screen.close();
  screen.addEventListener("click", event => {
    if (event.target === screen) screen.close();
  });
  screen.addEventListener("close", () => {
    slot.replaceChildren();
    document.documentElement.classList.remove("locked");
    queue();
  });

  for (const channel of channels) {
    if (!channel.videos.length) continue;
    const show = document.createElement("div");
    show.className = "show";
    show.dataset.format = channel.format;
    show.innerHTML = `
      <div class="show-info">
        <h3>${channel.name}</h3>
        <span class="show-handle">@${channel.handle}</span>
        <p>${channel.about}</p>
        <div class="show-links">
          ${channel.platforms.map(([name, href]) => `
            <a href="${href}" target="_blank" rel="noopener">
              ${name} ${ico("arrow-up-right", 18)}
            </a>`).join("")}
        </div>
      </div>
      <div class="show-strip"></div>`;
    const strip = show.querySelector(".show-strip");
    channel.videos.forEach((video, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", video.title + " 재생");
      button.style.setProperty("--order", index);
      button.innerHTML = `<div class="show-cover">
        <img loading="lazy" decoding="async" src="media/${video.cover}.webp" alt="${video.title}">
        <span>${ico("play", 20)}</span>
      </div>`;
      button.onclick = () => play(channel, video);
      strip.append(button);
    });
    document.querySelector("#shows").append(show);
  }
  drawIcons(section);
  // 표지 세 장의 디코딩을 Media 진입 프레임과 분리합니다.
  if (!navigator.connection?.saveData) {
    const prepare = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      prepare.disconnect();
      for (const img of section.querySelectorAll(".show-cover img")) {
        img.loading = "eager";
        await img.decode().catch(() => {});
        await new Promise(requestAnimationFrame);
      }
    }, {rootMargin: "250% 0px"});
    prepare.observe(section);
  }
  const mark = section.querySelector(".media-play");
  for (let x = 0; x < 9; x++) {
    for (let y = x; y <= 16 - x; y += 2) {
      const dot = document.createElement("i");
      dot.style.left = x * 10 + "%";
      dot.style.top = y * 5 + "%";
      dot.style.setProperty("--dx", (Math.random() - .5) * 340 + "px");
      dot.style.setProperty("--dy", (Math.random() - .5) * 200 + "px");
      mark.append(dot);
    }
  }
  if (!reduced.matches) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.add("on-air");
      observer.disconnect();
    }, {rootMargin:"0px 0px -12% 0px"});
    observer.observe(section);
  }
})();
