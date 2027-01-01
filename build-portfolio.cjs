const {cpSync, mkdirSync, writeFileSync} = require("node:fs");
const {projects, groups, paths, links, developing, detailMedia, ico, arrow} = require("./2027/catalog.js");

cpSync("2027","dist",{recursive:true});
cpSync("admin","dist/admin",{recursive:true});
const pad = n => String(n).padStart(2,"0");
const escape = text => text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
const seen = new Set();
for (const group of groups) {
  for (const ids of [group.ids, group.archive]) {
    ids.forEach((id, index) => {
      const project = projects[id];
      const path = paths[id];
      if (seen.has(path) || path.includes("undefined")) throw Error(path);
      seen.add(path);
      const next = ids[(index+1)%ids.length];
      const prev = ids[(index+ids.length-1)%ids.length];
      const status = ids === group.archive ? "아카이브" : developing.has(id) ? "개발 중" : "";
      const label = id===4 ? "네이버 블로그" : id<4 ? "Google Play" : "사이트 방문";
      const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(project.title)} | ShinDI</title>
<meta name="description" content="${escape(project.desc)}">
<link rel="preload" href="/media/geist.woff2" as="font" crossorigin>
<link rel="preload" href="/media/kr.woff2" as="font" crossorigin>
<link rel="preload" href="/project.js" as="script">
<link rel="preload" href="/media/mono.woff2" as="font" crossorigin>
<link rel="stylesheet" href="/style.css">
</head>
<body>
<div role="main" class="project-page" data-type="${group.id}">
  <a id="close" href="/#${group.id}" aria-label="닫기" title="닫기">${ico("x")}</a>
  <div id="detail">
    <div class="detailTop" style="--progress:${100*(index+1)/ids.length}%">
      <strong><span class="mark" aria-hidden="true"></span>ShinDI</strong>
      <span>/ ${group.title}</span><span class="position">${pad(index+1)} / ${pad(ids.length)}</span>
    </div>
    <article>
      <div class="exhibit">${detailMedia(id).replaceAll('="media/','="/media/')}</div>
      <div class="copy">
        ${status ? '<small>'+status+'</small>' : ''}
        <h2 id="project">${escape(project.title)}</h2>
        <p>${escape(project.story || project.desc)}</p>
        ${links[id] ? '<a class="visit" target="_blank" rel="noopener" href="'+links[id]+'">'+label+arrow+'</a>' : ''}
      </div>
    </article>
    <div class="pager">
      <a id="previous" href="${paths[prev]}" aria-label="이전 작품" title="이전 작품">${ico("arrow-left")}</a>
      <a id="more" href="${paths[next]}">다음 작품 <b>${escape(projects[next].title)}</b> ${ico("arrow-right")}</a>
    </div>
  </div>
</div>
<script src="/media/icons.js"></script>
<script src="/project.js"></script>
</body></html>`;
      mkdirSync("dist"+path, {recursive:true});
      writeFileSync("dist"+path+"index.html",html);
    });
  }
}
if (seen.size !== Object.keys(projects).length) throw Error("작품 경로 누락");
