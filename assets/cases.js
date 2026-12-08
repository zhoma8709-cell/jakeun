/* 스페이스랩 시공사례 모듈 — assets/cases.js
   사용: <div class="cases" data-cases="full"></div> (컴팩트: data-cases="compact")
   필터 탭 + 2열 그리드 + 더보기. 이미지 lazy-load. */
(function () {
  "use strict";

  var CASES = [
    /* ---- 미용 · 뷰티 (8) ---- */
    { f: "c01", cat: "beauty", tag: "BEAUTY", loc: "성수", py: 18, finish: "스텐+그레이 도장 부분공사", days: 3, price: "680만", title: "브러시드 스텐 경대", sub: "헤어살롱", alt: "브러시드 스텐 경대와 그레이 도장 벽, 간접조명으로 마감한 미용실" },
    { f: "c02", cat: "beauty", tag: "BEAUTY", loc: "연남", py: 12, finish: "스텐+그레이 도장", days: 9, price: "1,180만", title: "클래식 바버샵", sub: "바버샵", alt: "스텐 바버 스테이션과 그레이 도장 벽의 바버샵" },
    { f: "c03", cat: "beauty", tag: "BEAUTY", loc: "망원", py: 9, finish: "유럽미장+스텐", days: 7, price: "780만", title: "네일 스튜디오", sub: "네일", alt: "유럽미장 벽과 스텐 선반을 넣은 네일 스튜디오" },
    { f: "c04", cat: "beauty", tag: "BEAUTY", loc: "청담", py: 14, finish: "유럽미장 도장+스텐", days: 12, price: "1,640만", title: "피부관리실", sub: "에스테틱", alt: "마이크로시멘트 벽과 스텐 콘솔을 쓴 피부관리실" },
    { f: "c05", cat: "beauty", tag: "BEAUTY", loc: "강남", py: 22, finish: "타공 스텐+타일", days: 10, price: "1,320만", title: "샴푸룸 부분공사", sub: "헤어살롱", alt: "타일 벽과 스텐 샴푸대를 시공한 살롱 샴푸룸" },
    { f: "c06", cat: "beauty", tag: "BEAUTY", loc: "한남", py: 16, finish: "스텐+유럽미장", days: 11, price: "1,480만", title: "살롱 리셉션", sub: "헤어살롱", alt: "커브 스텐 카운터와 유럽미장 벽의 살롱 리셉션" },
    { f: "c07", cat: "beauty", tag: "BEAUTY", loc: "상수", py: 10, finish: "스텐+월넛 우드", days: 6, price: "690만", title: "속눈썹·브로우", sub: "뷰티", alt: "스텐 프레임 베드와 월넛 선반의 속눈썹 스튜디오" },
    { f: "c08", cat: "beauty", tag: "BEAUTY", loc: "신사", py: 20, finish: "월넛 슬랫+스텐", days: 14, price: "2,250만", title: "헤어살롱 리모델링", sub: "헤어살롱", alt: "월넛 슬랫 파티션과 스텐으로 나눈 헤어살롱" },

    /* ---- 카페 · 식당 (8) ---- */
    { f: "c09", cat: "fnb", tag: "F&B", loc: "을지로", py: 25, finish: "스텐 벽체+월넛 우드", days: 16, price: "2,480만", title: "스텐 벽체 카페·다이닝", sub: "카페", alt: "골판 스텐 벽체와 월넛 우드 바 테이블의 카페·다이닝" },
    { f: "c10", cat: "fnb", tag: "F&B", loc: "성수", py: 15, finish: "스텐 오픈키친+월넛", days: 13, price: "1,850만", title: "베이커리 오픈키친", sub: "베이커리", alt: "스텐 오픈키친과 월넛 진열대의 베이커리" },
    { f: "c11", cat: "fnb", tag: "F&B", loc: "삼청", py: 12, finish: "스텐+유럽미장", days: 12, price: "1,560만", title: "와인바", sub: "와인·다이닝", alt: "스텐 바 상판과 유럽미장 벽의 와인바" },
    { f: "c12", cat: "fnb", tag: "F&B", loc: "합정", py: 20, finish: "골판 스텐+월넛", days: 14, price: "2,100만", title: "브런치 카페", sub: "카페", alt: "골판 스텐 벽체와 월넛 공용 테이블의 브런치 카페" },
    { f: "c13", cat: "fnb", tag: "F&B", loc: "연희", py: 6, finish: "스텐+그레이 도장 부분공사", days: 4, price: "460만", title: "에스프레소 바", sub: "카페", alt: "스텐 카운터와 그레이 도장 벽의 좁은 에스프레소 바" },
    { f: "c14", cat: "fnb", tag: "F&B", loc: "서촌", py: 22, finish: "타공 스텐+노출천장", days: 15, price: "2,320만", title: "다이닝 레스토랑", sub: "식당", alt: "타공 스텐 파티션과 노출천장의 다이닝 레스토랑" },
    { f: "c15", cat: "fnb", tag: "F&B", loc: "망원", py: 18, finish: "스텐+유럽미장", days: 13, price: "1,780만", title: "디저트 카페", sub: "카페", alt: "스텐 진열장과 월넛 카운터의 디저트 카페" },
    { f: "c16", cat: "fnb", tag: "F&B", loc: "이태원", py: 24, finish: "노출천장+스텐 패스", days: 17, price: "2,640만", title: "파스타 다이닝", sub: "식당", alt: "노출천장 배관과 스텐 패스를 살린 파스타 다이닝" },

    /* ---- 오피스 · 스튜디오 (7) ---- */
    { f: "c17", cat: "office", tag: "OFFICE", loc: "문래", py: 40, finish: "타공 스텐+노출천장", days: 18, price: "3,120만", title: "상업공간 전체공사", sub: "복합", alt: "타공 스텐 벽체와 노출천장 레일조명의 상업공간" },
    { f: "c18", cat: "office", tag: "OFFICE", loc: "역삼", py: 30, finish: "스텐 프레임 유리 파티션", days: 12, price: "2,280만", title: "오피스 파티션", sub: "오피스", alt: "스텐 프레임 유리 파티션의 오피스" },
    { f: "c19", cat: "office", tag: "OFFICE", loc: "성수", py: 26, finish: "노출천장+스텐 테이블", days: 11, price: "1,940만", title: "디자인 스튜디오", sub: "스튜디오", alt: "노출천장과 스텐·월넛 공용 테이블의 디자인 스튜디오" },
    { f: "c20", cat: "office", tag: "OFFICE", loc: "대치", py: 35, finish: "그레이 도장+스텐 트림", days: 13, price: "2,150만", title: "보습학원", sub: "학원", alt: "그레이 도장 벽과 스텐 트림의 학원 강의실" },
    { f: "c21", cat: "office", tag: "OFFICE", loc: "압구정", py: 24, finish: "유럽미장+스텐 리셉션", days: 14, price: "2,460만", title: "의원 대기실", sub: "클리닉", alt: "유럽미장 벽과 스텐 리셉션의 의원 대기실" },
    { f: "c22", cat: "office", tag: "OFFICE", loc: "광화문", py: 18, finish: "월넛+스텐 캐비닛", days: 8, price: "1,260만", title: "회의실 부분공사", sub: "오피스", alt: "월넛 테이블과 스텐 캐비닛의 회의실" },
    { f: "c23", cat: "office", tag: "OFFICE", loc: "판교", py: 28, finish: "스텐 키친+월넛", days: 10, price: "1,720만", title: "코워킹 라운지", sub: "오피스", alt: "스텐 키친 카운터와 월넛 하이테이블의 코워킹 라운지" },

    /* ---- 소매 · 부티크 · 파사드 (9) ---- */
    { f: "c24", cat: "retail", tag: "RETAIL", loc: "압구정", py: 8, finish: "유럽미장+스텐 리셉션", days: 5, price: "540만", title: "부티크 리셉션", sub: "부티크", alt: "유럽미장 벽과 스텐 선반, 커브 리셉션 데스크" },
    { f: "c25", cat: "retail", tag: "RETAIL", loc: "성수", py: 15, finish: "타공 스텐 마감", days: 6, price: "620만", title: "타공 스텐 디테일", sub: "파사드", alt: "타공 스텐 벽체 마감 디테일 컷" },
    { f: "c26", cat: "retail", tag: "RETAIL", loc: "한남", py: 14, finish: "스텐 행거+유럽미장", days: 10, price: "1,380만", title: "패션 부티크", sub: "부티크", alt: "스텐 행거와 유럽미장 벽의 패션 부티크" },
    { f: "c27", cat: "retail", tag: "RETAIL", loc: "삼성", py: 20, finish: "타공 스텐 피처월", days: 12, price: "1,690만", title: "쇼룸", sub: "쇼룸", alt: "타공 스텐 피처월과 월넛 벤치의 쇼룸" },
    { f: "c28", cat: "retail", tag: "RETAIL", loc: "대구 동성로", py: 10, finish: "스텐 모듈 집기+도장", days: 7, price: "780만", title: "팝업스토어", sub: "팝업", alt: "스텐 모듈 집기와 마이크로시멘트 벽의 팝업스토어" },
    { f: "c29", cat: "retail", tag: "RETAIL", loc: "부산 서면", py: 12, finish: "스텐 파사드+간판", days: 4, price: "520만", title: "파사드·간판", sub: "파사드", alt: "스텐 프레임과 유리로 마감한 매장 파사드" },
    { f: "c30", cat: "retail", tag: "RETAIL", loc: "도산", py: 9, finish: "스텐+유럽미장", days: 8, price: "880만", title: "피팅룸·시착실", sub: "부티크", alt: "스텐 프레임 거울과 유럽미장 벽의 피팅룸 복도" },
    { f: "c31", cat: "retail", tag: "RETAIL", loc: "청담", py: 7, finish: "월넛+타공 스텐 진열", days: 5, price: "560만", title: "진열 디테일", sub: "소매", alt: "월넛 선반과 타공 스텐 지지대의 진열 디테일" },
    { f: "c32", cat: "retail", tag: "RETAIL", loc: "수원 인계동", py: 11, finish: "스텐 카운터+타공 패널", days: 6, price: "640만", title: "매장 카운터", sub: "소매", alt: "스텐 카운터와 타공 패널의 소형 매장" }
  ];

  var CATS = [
    { k: "all", label: "전체" },
    { k: "beauty", label: "미용·뷰티" },
    { k: "fnb", label: "카페·식당" },
    { k: "office", label: "오피스·스튜디오" },
    { k: "retail", label: "부분·파사드" }
  ];
  var INITIAL = 6;

  function count(k) {
    if (k === "all") return CASES.length;
    var n = 0;
    for (var i = 0; i < CASES.length; i++) if (CASES[i].cat === k) n++;
    return n;
  }

  function card(c) {
    var art = document.createElement("article");
    art.className = "cc";
    var img = document.createElement("img");
    img.src = "assets/cases/" + c.f + ".jpg";
    img.alt = c.alt;
    img.width = 760; img.height = 507;
    img.loading = "lazy";
    img.decoding = "async";
    art.appendChild(img);

    var body = document.createElement("div");
    body.className = "cc-b";

    var tag = document.createElement("span");
    tag.className = "cc-tag";
    tag.textContent = c.tag + " · " + c.py + "PY";
    body.appendChild(tag);

    var h = document.createElement("h4");
    h.textContent = c.title;
    body.appendChild(h);

    var meta = document.createElement("p");
    meta.className = "cc-meta";
    meta.innerHTML = c.loc + " " + c.py + "평 · " + c.finish + "<br><b>" + c.days + "일 · " + c.price + "</b>";
    body.appendChild(meta);

    art.appendChild(body);
    return art;
  }

  function mount(box) {
    var compact = box.getAttribute("data-cases") === "compact";
    var cat = "all", expanded = false;

    var tabs = document.createElement("div");
    tabs.className = "cc-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "시공사례 업종 필터");

    var grid = document.createElement("div");
    grid.className = "cc-grid";

    var more = document.createElement("button");
    more.type = "button";
    more.className = "cc-more";

    box.appendChild(tabs);
    box.appendChild(grid);
    box.appendChild(more);

    function labelOf(k) {
      for (var i = 0; i < CATS.length; i++) if (CATS[i].k === k) return CATS[i].label;
      return "";
    }

    function paintTabs() {
      tabs.innerHTML = "";
      CATS.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cc-tab" + (c.k === cat ? " on" : "");
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", c.k === cat ? "true" : "false");
        b.innerHTML = c.label + ' <em>' + count(c.k) + "</em>";
        b.addEventListener("click", function () {
          if (cat === c.k) return;
          cat = c.k; expanded = false;
          paintTabs(); paintGrid();
          var top = box.getBoundingClientRect().top + window.pageYOffset - 66;
          if (window.pageYOffset > top + 120) window.scrollTo({ top: top, behavior: "smooth" });
        });
        tabs.appendChild(b);
      });
    }

    function paintGrid() {
      var list = CASES.filter(function (c) { return cat === "all" || c.cat === cat; });
      var shown = expanded ? list.length : Math.min(INITIAL, list.length);
      grid.innerHTML = "";
      for (var i = 0; i < shown; i++) grid.appendChild(card(list[i]));

      if (list.length <= INITIAL) {
        more.style.display = "none";
      } else {
        more.style.display = "";
        if (expanded) {
          more.innerHTML = "시공사례 접기 ▲";
        } else {
          more.innerHTML = (cat === "all" ? "+ 시공사례 전체 " + list.length + "건 더보기" : "+ " + labelOf(cat) + " " + list.length + "건 더보기") + " ▾";
        }
      }
      if (compact) grid.classList.add("compact");
    }

    more.addEventListener("click", function () {
      expanded = !expanded;
      paintGrid();
    });

    paintTabs();
    paintGrid();
  }

  function init() {
    var boxes = document.querySelectorAll("[data-cases]");
    for (var i = 0; i < boxes.length; i++) mount(boxes[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
