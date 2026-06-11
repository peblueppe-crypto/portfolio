const workCases = [
  {
    title: "舞台空间设计改造",
    detailTitle: "舞台空间设计改造方案",
    description: "“洗韵承薪 星耀舞台”舞台空间设计改造方案",
    tags: "Stage design / Culture / Public space",
    ratio: "1.48",
    mobileRatio: "0.82",
    image: "assets/zongci/p12_01_Image260.jpg",
    secondaryImage: "assets/zongci/p13_01_Image263.jpg",
    pdf: "assets/zongci/zongci-xinghai-case.pdf",
    pdfPages: Array.from({ length: 18 }, (_, index) => `assets/zongci/pdf-pages/page-${String(index + 1).padStart(2, "0")}.jpg`),
    editorialTitle: "以轻介入方式延续地方文化，以开放空间承载公共活动。",
    editorialBody:
      "方案保留原有平房的基本体量关系，以白色轻质界面包裹建筑立面，并在右侧设置白色金属框架廊架，形成舞台主体、展示界面与休憩廊架的复合公共空间。",
    systemTitle: "宗祠文脉、星海精神与社区日常共同构成舞台界面",
    notes: [
      {
        title: "设计理念",
        body: "传统宗祠文化不被直接复制为仿古建筑，而是通过台阶、文化展墙、文字界面、半透明墙面和空间轴线进行现代转译。",
      },
      {
        title: "主题呈现",
        body: "空间采用左宗祠、中心舞台、右星海的逻辑。主舞台背景结合主题文字、五线谱、音符与人物剪影，使星海音乐精神与宗族文脉在同一界面中融合。",
      },
      {
        title: "空间功能",
        body: "中心木质平台承担演出、合唱、朗诵、村民会议与儿童表演等活动；右侧廊架作为候场、休息、观展和遮阳空间，非演出时也可转化为日常公共活动节点。",
      },
      {
        title: "材料与落地",
        body: "平台建议采用防腐木或木塑地板；背景墙采用轻钢龙骨结合半透明阳光板、磨砂亚克力或 PC 板；灯光以低功率 LED、线性灯和局部洗墙灯满足夜间活动。",
      },
    ],
  },
  {
    title: "稚拙风格设计",
    description: "搭建风格设计 SKILL",
    tags: "AIGC / STYLISTIC DESIGN / SKILL",
    ratio: "1.5",
    mobileRatio: "0.78",
    image: "assets/fenggehua-cover.png",
    hideDetailAfterEditorial: true,
    compactImages: Array.from({ length: 20 }, (_, index) => ({
      caption: String(index + 1).padStart(2, "0"),
      image: `assets/naive-style-${String(index + 1).padStart(2, "0")}.png`,
    })),
  },
  {
    title: "北线机能",
    description: "技术型户外品牌数字体验",
    tags: "Sport / Campaign / Commerce",
    ratio: "1.5",
    mobileRatio: "0.78",
    image: "assets/beixian-jineng.jpeg",
    video: "assets/beixian-cover.mp4",
    detailImage: "assets/beixian-detail-main.png",
    blankMedia: [
      { caption: "01", video: "assets/beixian-motion-01.mp4" },
      { caption: "02", video: "assets/beixian-motion-02.mp4" },
      { caption: "03", video: "assets/beixian-motion-03.mp4" },
      { caption: "04", video: "assets/beixian-motion-04.mp4" },
      { caption: "05", video: "assets/beixian-motion-05.mp4" },
      { caption: "06", video: "assets/beixian-motion-06.mp4" },
      { caption: "07", video: "assets/beixian-motion-07.mp4" },
      { caption: "08", video: "assets/beixian-motion-08.mp4" },
      { caption: "09", video: "assets/beixian-motion-09.mp4" },
    ],
  },
  {
    title: "线性生活",
    description: "收藏级家具的编辑化展厅",
    tags: "Furniture / Retail / Editorial",
    ratio: "1.5",
    mobileRatio: "0.78",
    image: "assets/xianxing-shenghuo.jpeg",
    blankCompactGallery: true,
    emptyCompactItems: Array.from({ length: 10 }, (_, index) => ({
      caption: String(index + 1).padStart(2, "0"),
      variant: ["wide", "tall", "square", "small"][index % 4],
      video: index === 1 ? "assets/xianxing-02-v2.mp4" : index === 2 ? "assets/xianxing-03.mp4" : "",
      removeBlack: false,
    })),
  },
];
const defaultWorkCases = JSON.parse(JSON.stringify(workCases));
const editorStorageKey = "premiumPortfolioWorkCases";
const homeStorageKey = "premiumPortfolioHomeCopyV2";
const workIntroStorageKey = "premiumPortfolioWorkIntroV1";
const infoStorageKey = "premiumPortfolioInfoContentV1";
const sharedStateEndpoint = "editor-state.json";
let sharedEditorState = null;

const homeButton = document.querySelector("#homeButton");
const workButton = document.querySelector("#workButton");
const infoButton = document.querySelector("#infoButton");
const editorButton = document.querySelector("#editorButton");
const homeWorkLink = document.querySelector("#homeWorkLink");
const homeEyebrow = document.querySelector("#homeEyebrow");
const homeTitle = document.querySelector("#homeTitle");
const homeLede = document.querySelector("#homeLede");
const workEyebrow = document.querySelector("#workEyebrow");
const workTitle = document.querySelector("#workTitle");
const workLede = document.querySelector("#workLede");
const infoImage = document.querySelector("#infoImage");
const infoEyebrow = document.querySelector("#infoEyebrow");
const infoTitle = document.querySelector("#infoTitle");
const infoMarqueeA = document.querySelector("#infoMarqueeA");
const infoMarqueeB = document.querySelector("#infoMarqueeB");
const infoLedeTitle = document.querySelector("#infoLedeTitle");
const infoLede = document.querySelector("#infoLede");
const infoEmail = document.querySelector("#infoEmail");
const infoPhone = document.querySelector("#infoPhone");
const infoLocation = document.querySelector("#infoLocation");
const infoStoryEyebrow = document.querySelector("#infoStoryEyebrow");
const infoStoryTitle = document.querySelector("#infoStoryTitle");
const homePage = document.querySelector("#homePage");
const workPage = document.querySelector("#workPage");
const infoPage = document.querySelector("#infoPage");
const detailPage = document.querySelector("#detailPage");
const siteShell = document.querySelector("#siteShell");
const homeStage = document.querySelector("#homeStage");
const workGrid = document.querySelector("#workGrid");
const backButton = document.querySelector("#backButton");
const detailEditorButton = document.querySelector("#detailEditorButton");
const detailVideo = document.querySelector("#detailVideo");
const detailImage = document.querySelector("#detailImage");
const detailImageSecondary = document.querySelector("#detailImageSecondary");
const detailTitle = document.querySelector("#detailTitle");
const detailDescription = document.querySelector("#detailDescription");
const detailTags = document.querySelector("#detailTags");
const detailEditorial = document.querySelector(".detail-editorial");
const detailSystemTitle = document.querySelector("#detailSystemTitle");
const detailNotes = document.querySelector("#detailNotes");
const editorPanel = document.querySelector("#editorPanel");
const editorCloseButton = document.querySelector("#editorCloseButton");
const editorTitle = document.querySelector("#editorTitle");
const editorDescription = document.querySelector("#editorDescription");
const editorTags = document.querySelector("#editorTags");
const editorRatio = document.querySelector("#editorRatio");
const editorImage = document.querySelector("#editorImage");
const editorResetButton = document.querySelector("#editorResetButton");
const editorClearButton = document.querySelector("#editorClearButton");
const homeEditor = document.querySelector("#homeEditor");
const homeEyebrowInput = document.querySelector("#homeEyebrowInput");
const homeTitleInput = document.querySelector("#homeTitleInput");
const homeLedeInput = document.querySelector("#homeLedeInput");
const homeButtonInput = document.querySelector("#homeButtonInput");
const homeResetButton = document.querySelector("#homeResetButton");
const workIntroEditor = document.querySelector("#workIntroEditor");
const workEyebrowInput = document.querySelector("#workEyebrowInput");
const workTitleInput = document.querySelector("#workTitleInput");
const workLedeInput = document.querySelector("#workLedeInput");
const workIntroResetButton = document.querySelector("#workIntroResetButton");
const infoEditor = document.querySelector("#infoEditor");
const infoImageInput = document.querySelector("#infoImageInput");
const infoEyebrowInput = document.querySelector("#infoEyebrowInput");
const infoTitleInput = document.querySelector("#infoTitleInput");
const infoMarqueeInput = document.querySelector("#infoMarqueeInput");
const infoLedeTitleInput = document.querySelector("#infoLedeTitleInput");
const infoLedeInput = document.querySelector("#infoLedeInput");
const infoEmailInput = document.querySelector("#infoEmailInput");
const infoPhoneInput = document.querySelector("#infoPhoneInput");
const infoLocationInput = document.querySelector("#infoLocationInput");
const infoStoryEyebrowInput = document.querySelector("#infoStoryEyebrowInput");
const infoStoryTitleInput = document.querySelector("#infoStoryTitleInput");
const infoResetButton = document.querySelector("#infoResetButton");
const compactEditor = document.querySelector("#compactEditor");
const compactCaption = document.querySelector("#compactCaption");
const compactVariantLabel = document.querySelector("#compactVariantLabel");
const compactVariant = document.querySelector("#compactVariant");
const compactSizeEditor = document.querySelector("#compactSizeEditor");
const compactWidth = document.querySelector("#compactWidth");
const compactHeight = document.querySelector("#compactHeight");
const compactImageInput = document.querySelector("#compactImageInput");
const compactResetButton = document.querySelector("#compactResetButton");
let workScrollY = 0;
let activeView = "home";
let isViewTransitioning = false;
let isEditorOpen = false;
let selectedEditorIndex = 0;
let currentDetailIndex = 0;
let selectedCompactIndex = 0;
let editorMode = "work";
let workVideoObserver = null;
let emptyCompactVideoObserver = null;
let emptyCompactScrollPauseTimer = null;
let isEmptyCompactScrolling = false;
let currentPdfObjectUrl = "";

const defaultHomeCopy = {
  eyebrow: homeEyebrow.textContent.trim(),
  title: homeTitle.textContent.trim(),
  lede: homeLede.textContent.trim(),
  button: homeWorkLink.textContent.trim(),
};

const defaultWorkIntro = {
  eyebrow: workEyebrow.textContent.trim(),
  title: workTitle.textContent.trim(),
  lede: workLede.textContent.trim(),
};

const defaultInfoContent = {
  image: infoImage.getAttribute("src"),
  eyebrow: infoEyebrow.textContent.trim(),
  title: infoTitle.textContent.trim(),
  marquee: infoMarqueeA.textContent.trim(),
  ledeTitle: infoLedeTitle.textContent.trim(),
  lede: infoLede.textContent.trim(),
  email: infoEmail.textContent.trim(),
  phone: infoPhone.textContent.trim(),
  location: infoLocation.textContent.trim(),
  storyEyebrow: infoStoryEyebrow.textContent.trim(),
  storyTitle: infoStoryTitle.textContent.trim(),
};

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const views = {
  home: homePage,
  work: workPage,
  info: infoPage,
  detail: detailPage,
};

const navButtons = {
  home: homeButton,
  work: workButton,
  info: infoButton,
};

function renderWork() {
  workGrid.innerHTML = workCases
    .map(
      (item, index) => {
        return `
        <a class="work-card reveal${isEditorOpen && selectedEditorIndex === index ? " is-selected" : ""}" href="#" style="--ratio:${item.ratio};--mobile-ratio:${item.mobileRatio}" data-index="${index}">
          <figure>
            ${item.video ? `<video data-src="${item.video}" poster="${item.image}" muted loop playsinline preload="none" aria-label="${item.title}动态作品图"></video>` : ""}
            <img src="${item.image}" alt="${item.title}案例图片" loading="lazy" />
          </figure>
          <div class="work-copy">
            <h2>${item.title}</h2>
            <p>${item.description}</p>
            <span>${item.tags}</span>
          </div>
        </a>
      `;
      }
    )
    .join("");
  setupWorkVideoLazyLoad();
}

function loadWorkVideo(video) {
  if (!video || video.dataset.loaded === "true") return;
  const src = video.dataset.src;
  if (!src) return;
  video.dataset.loaded = "true";
  video.src = src;
  video.preload = "metadata";
  video.load();
  video.play().catch(() => {});
}

function setupWorkVideoLazyLoad() {
  if (workVideoObserver) {
    workVideoObserver.disconnect();
    workVideoObserver = null;
  }

  const videos = Array.from(workGrid.querySelectorAll("video[data-src]"));
  if (!videos.length) return;

  videos.forEach((video) => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.pause();
  });

  if (!("IntersectionObserver" in window)) {
    videos.forEach(loadWorkVideo);
    return;
  }

  workVideoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          loadWorkVideo(video);
          if (video.dataset.loaded === "true") video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: "180px 0px", threshold: 0.01 }
  );

  videos.forEach((video) => workVideoObserver.observe(video));
}

function getHomeCopySnapshot() {
  return {
    eyebrow: homeEyebrow.textContent,
    title: homeTitle.textContent,
    lede: homeLede.textContent,
    button: homeWorkLink.textContent,
  };
}

function getWorkIntroSnapshot() {
  return {
    eyebrow: workEyebrow.textContent,
    title: workTitle.textContent,
    lede: workLede.textContent,
  };
}

function getInfoContentSnapshot() {
  return {
    image: infoImage.getAttribute("src"),
    eyebrow: infoEyebrow.textContent,
    title: infoTitle.textContent,
    marquee: infoMarqueeA.textContent,
    ledeTitle: infoLedeTitle.textContent,
    lede: infoLede.textContent,
    email: infoEmail.textContent,
    phone: infoPhone.textContent,
    location: infoLocation.textContent,
    storyEyebrow: infoStoryEyebrow.textContent,
    storyTitle: infoStoryTitle.textContent,
  };
}

function applySavedWorkCases(saved) {
  if (!Array.isArray(saved)) return false;
  saved.forEach((item, index) => {
    if (!workCases[index]) return;
    const compactImages = workCases[index].compactImages;
    const video = workCases[index].video;
    const detailImage = workCases[index].detailImage;
    const blankMedia = workCases[index].blankMedia;
    const fixedImage = workCases[index].hideDetailAfterEditorial ? workCases[index].image : null;
    Object.assign(workCases[index], item);
    if (compactImages) workCases[index].compactImages = compactImages;
    if (video) workCases[index].video = video;
    if (detailImage) workCases[index].detailImage = detailImage;
    if (blankMedia) workCases[index].blankMedia = blankMedia;
    if (fixedImage) workCases[index].image = fixedImage;
  });
  return true;
}

async function readSharedEditorState() {
  if (sharedEditorState) return sharedEditorState;
  try {
    const response = await fetch(sharedStateEndpoint, { cache: "no-store" });
    sharedEditorState = response.ok ? await response.json() : {};
  } catch (error) {
    sharedEditorState = {};
  }
  return sharedEditorState;
}

function saveSharedEditorState() {
  const payload = {
    workCases,
    homeCopy: getHomeCopySnapshot(),
    workIntro: getWorkIntroSnapshot(),
    infoContent: getInfoContentSnapshot(),
    savedAt: new Date().toISOString(),
  };
  sharedEditorState = payload;
}

function saveEditorState() {
  try {
    localStorage.setItem(editorStorageKey, JSON.stringify(workCases));
  } catch (error) {
    window.alert("图片文件太大，浏览器本地空间不足。请换一张压缩后的图片。");
  }
  saveSharedEditorState();
}

async function loadEditorState() {
  const shared = await readSharedEditorState();
  if (applySavedWorkCases(shared.workCases)) return;

  try {
    const saved = JSON.parse(localStorage.getItem(editorStorageKey) || "null");
    if (applySavedWorkCases(saved)) saveSharedEditorState();
  } catch (error) {
    localStorage.removeItem(editorStorageKey);
  }
}

function applyHomeCopy(copy) {
  homeEyebrow.textContent = copy.eyebrow;
  homeTitle.textContent = copy.title;
  homeLede.textContent = copy.lede;
  homeWorkLink.textContent = copy.button;
}

function applyWorkIntro(copy) {
  workEyebrow.textContent = copy.eyebrow;
  workTitle.textContent = copy.title;
  workLede.textContent = copy.lede;
}

function applyInfoContent(content) {
  infoImage.src = content.image;
  infoEyebrow.textContent = content.eyebrow;
  infoTitle.textContent = content.title;
  infoMarqueeA.textContent = content.marquee;
  infoMarqueeB.textContent = content.marquee;
  infoLedeTitle.textContent = content.ledeTitle;
  infoLede.textContent = content.lede;
  infoEmail.textContent = content.email;
  infoEmail.href = `mailto:${content.email}`;
  infoPhone.textContent = content.phone;
  infoPhone.href = `tel:${content.phone.replace(/[^\d+]/g, "")}`;
  infoLocation.textContent = content.location;
  infoStoryEyebrow.textContent = content.storyEyebrow;
  infoStoryTitle.textContent = content.storyTitle;
}

function saveHomeCopy() {
  localStorage.setItem(homeStorageKey, JSON.stringify(getHomeCopySnapshot()));
  saveSharedEditorState();
}

function saveWorkIntro() {
  localStorage.setItem(workIntroStorageKey, JSON.stringify(getWorkIntroSnapshot()));
  saveSharedEditorState();
}

function saveInfoContent() {
  try {
    localStorage.setItem(infoStorageKey, JSON.stringify(getInfoContentSnapshot()));
  } catch (error) {
    window.alert("图片文件太大，浏览器本地空间不足。请换一张压缩后的图片。");
  }
  saveSharedEditorState();
}

async function loadHomeCopy() {
  const shared = await readSharedEditorState();
  if (shared.homeCopy) {
    applyHomeCopy({ ...defaultHomeCopy, ...shared.homeCopy });
    return;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(homeStorageKey) || "null");
    if (saved) {
      applyHomeCopy({ ...defaultHomeCopy, ...saved });
      saveSharedEditorState();
    }
  } catch (error) {
    localStorage.removeItem(homeStorageKey);
  }
}

async function loadWorkIntro() {
  const shared = await readSharedEditorState();
  if (shared.workIntro) {
    applyWorkIntro({ ...defaultWorkIntro, ...shared.workIntro });
    return;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(workIntroStorageKey) || "null");
    if (saved) {
      applyWorkIntro({ ...defaultWorkIntro, ...saved });
      saveSharedEditorState();
    }
  } catch (error) {
    localStorage.removeItem(workIntroStorageKey);
  }
}

async function loadInfoContent() {
  const shared = await readSharedEditorState();
  if (shared.infoContent) {
    applyInfoContent({ ...defaultInfoContent, ...shared.infoContent });
    return;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(infoStorageKey) || "null");
    if (saved) {
      applyInfoContent({ ...defaultInfoContent, ...saved });
      saveSharedEditorState();
    }
  } catch (error) {
    localStorage.removeItem(infoStorageKey);
  }
}

function setWorkEditorVisible(isVisible) {
  [
    editorTitle.closest("label"),
    editorDescription.closest("label"),
    editorTags.closest("label"),
    editorRatio.closest("label"),
    editorImage.closest("label"),
    editorResetButton.parentElement,
  ].forEach((element) => {
    element.hidden = !isVisible;
  });
}

function fillHomeEditorFields() {
  homeEyebrowInput.value = homeEyebrow.textContent.trim();
  homeTitleInput.value = homeTitle.textContent.trim();
  homeLedeInput.value = homeLede.textContent.trim();
  homeButtonInput.value = homeWorkLink.textContent.trim();
}

function hideSectionEditors() {
  homeEditor.hidden = true;
  workIntroEditor.hidden = true;
  infoEditor.hidden = true;
}

function showHomeEditor() {
  editorMode = "home";
  setWorkEditorVisible(false);
  compactEditor.hidden = true;
  workIntroEditor.hidden = true;
  infoEditor.hidden = true;
  homeEditor.hidden = false;
  fillHomeEditorFields();
}

function fillWorkIntroEditorFields() {
  workEyebrowInput.value = workEyebrow.textContent.trim();
  workTitleInput.value = workTitle.textContent.trim();
  workLedeInput.value = workLede.textContent.trim();
}

function showWorkIntroEditor() {
  editorMode = "workIntro";
  setWorkEditorVisible(false);
  compactEditor.hidden = true;
  homeEditor.hidden = true;
  infoEditor.hidden = true;
  workIntroEditor.hidden = false;
  fillWorkIntroEditorFields();
}

function fillInfoEditorFields() {
  infoImageInput.value = "";
  infoEyebrowInput.value = infoEyebrow.textContent.trim();
  infoTitleInput.value = infoTitle.textContent.trim();
  infoMarqueeInput.value = infoMarqueeA.textContent.trim();
  infoLedeTitleInput.value = infoLedeTitle.textContent.trim();
  infoLedeInput.value = infoLede.textContent.trim();
  infoEmailInput.value = infoEmail.textContent.trim();
  infoPhoneInput.value = infoPhone.textContent.trim();
  infoLocationInput.value = infoLocation.textContent.trim();
  infoStoryEyebrowInput.value = infoStoryEyebrow.textContent.trim();
  infoStoryTitleInput.value = infoStoryTitle.textContent.trim();
}

function showInfoEditor() {
  editorMode = "info";
  setWorkEditorVisible(false);
  compactEditor.hidden = true;
  homeEditor.hidden = true;
  workIntroEditor.hidden = true;
  infoEditor.hidden = false;
  fillInfoEditorFields();
}

function showWorkEditor() {
  editorMode = "work";
  setWorkEditorVisible(true);
  hideSectionEditors();
}

function refreshWorkCards() {
  renderWork();
  workGrid.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  updateEditorSelection();
}

function updateEditorSelection() {
  workGrid.querySelectorAll(".work-card").forEach((card) => {
    card.classList.toggle("is-selected", Number(card.dataset.index) === selectedEditorIndex && isEditorOpen);
  });
  detailEditorial.querySelectorAll(".compact-image").forEach((figure) => {
    const compactIndex = figure.dataset.compactIndex ?? figure.dataset.emptyIndex;
    figure.classList.toggle(
      "is-selected",
      Number(compactIndex) === selectedCompactIndex && isEditorOpen
    );
  });
}

function fillEditorFields() {
  const item = workCases[selectedEditorIndex];
  if (!item) return;
  showWorkEditor();
  editorTitle.value = item.title || "";
  editorDescription.value = item.description || "";
  editorTags.value = item.tags || "";
  editorRatio.value = item.ratio || "1.5";
  editorImage.value = "";
  compactEditor.hidden = !(activeView === "detail" && (item.hideDetailAfterEditorial || item.blankCompactGallery));
  if (activeView === "detail" && item.blankCompactGallery) renderEmptyCompactGallery(item);
  if (!compactEditor.hidden) fillCompactEditorFields();
  updateEditorSelection();
}

function getCompactImages(item) {
  if (!item.compactImages) {
    item.compactImages = Array.from({ length: 20 }, (_, index) => ({
      caption: String(index + 1).padStart(2, "0"),
      image: "",
    }));
  }
  return item.compactImages;
}

function renderCompactGallery(item) {
  const images = getCompactImages(item);
  detailEditorial.innerHTML = images
    .map((media, index) => {
      const variants = ["wide", "tall", "square", "small"];
      const variant = variants[index % variants.length];
      const selected = isEditorOpen && selectedCompactIndex === index ? " is-selected" : "";
      const imageMarkup = media.image
        ? `<img src="${media.image}" alt="${media.caption || `图片 ${index + 1}`}" loading="lazy" />`
        : "";
      return `
        <figure class="compact-image compact-image--${variant}${selected}" data-compact-index="${index}">
          <div class="compact-image__media" aria-label="图片占位 ${index + 1}">${imageMarkup}</div>
          <figcaption>${media.caption || String(index + 1).padStart(2, "0")}</figcaption>
        </figure>
      `;
    })
    .join("");
}

function getEmptyCompactItems(item) {
  if (!item.emptyCompactItems) {
    item.emptyCompactItems = Array.from({ length: 10 }, (_, index) => ({
      caption: String(index + 1).padStart(2, "0"),
      variant: ["wide", "tall", "square", "small"][index % 4],
    }));
  }
  item.emptyCompactItems = item.emptyCompactItems.slice(0, 10);
  item.emptyCompactItems.forEach((media, index) => {
    const position = getDefaultEmptyCompactPosition(index);
    if (media.positionMode !== "free-v1") {
      media.x = position.x;
      media.y = position.y;
      media.positionMode = "free-v1";
    }
    if (!media.variant) media.variant = ["wide", "tall", "square", "small"][index % 4];
    if (media.customWidth === undefined) media.customWidth = "";
    if (media.customHeight === undefined) media.customHeight = "";
    const assignedVideos = {
      0: "assets/xianxing-01-video.mp4",
      3: "assets/xianxing-04-video.mp4",
      4: "assets/xianxing-05-video.mp4",
      7: "assets/xianxing-08-video.mp4",
      8: "assets/xianxing-09-video.mp4",
      9: "assets/xianxing-10-video.mp4",
    };
    if (assignedVideos[index]) {
      media.video = assignedVideos[index];
      media.removeBlack = false;
      media.bg = "transparent";
    }
    if (index === 1) {
      media.video = "assets/xianxing-02-v2.mp4";
      media.removeBlack = false;
      media.bg = "#f7f7f5";
    }
    if (index === 2) {
      media.video = "assets/xianxing-03.mp4";
      media.removeBlack = false;
      media.bg = "#f7f7f5";
    }
    if (index === 5) {
      media.video = "assets/xianxing-06-houyunai-cake-loop.mp4";
      media.removeBlack = false;
      media.bg = "transparent";
    }
    if (index === 6) {
      media.video = "assets/xianxing-07-kekedou-gaoerfu.mp4";
      media.removeBlack = false;
      media.bg = "transparent";
    }
  });
  return item.emptyCompactItems;
}

function getDefaultEmptyCompactPosition(index) {
  const positions = [
    { x: 3, y: 40 },
    { x: 53, y: 120 },
    { x: 8, y: 360 },
    { x: 56, y: 430 },
    { x: 32, y: 650 },
    { x: 4, y: 890 },
    { x: 52, y: 960 },
    { x: 10, y: 1190 },
    { x: 58, y: 1250 },
    { x: 34, y: 1460 },
    { x: 4, y: 1690 },
    { x: 55, y: 1760 },
    { x: 10, y: 1980 },
    { x: 58, y: 2050 },
    { x: 34, y: 2260 },
    { x: 3, y: 2490 },
    { x: 53, y: 2560 },
    { x: 9, y: 2780 },
    { x: 57, y: 2850 },
    { x: 35, y: 3060 },
  ];
  return positions[index] || { x: 6 + (index % 3) * 30, y: 60 + Math.floor(index / 3) * 360 };
}

function renderEmptyCompactGallery(item, loadVideos = true) {
  detailEditorial.innerHTML = getEmptyCompactItems(item).map((media, index) => {
    const variant = media.variant || "square";
    const selected = isEditorOpen && selectedCompactIndex === index ? " is-selected" : "";
    const videoMarkup = loadVideos && media.video
      ? `<video class="${media.removeBlack ? "remove-black" : ""}" data-src="${media.video}" muted loop playsinline preload="none" aria-label="线性生活视频 ${media.caption}"></video>`
      : "";
    const widthValue = Number.parseFloat(media.customWidth);
    const heightValue = Number.parseFloat(media.customHeight);
    const customWidth = Number.isFinite(widthValue) ? `--custom-width:${widthValue}%;` : "";
    const customHeight = Number.isFinite(heightValue) ? `--custom-height:${Math.max(1, heightValue)}px;` : "";
    const mediaStyle = `--x:${media.x};--y:${media.y};--media-bg:${media.bg || "#ffffff"};${customWidth}${customHeight}`;
    const hasVideo = media.video ? " compact-image--has-video" : "";
    return `
      <figure class="compact-image compact-image--${variant}${hasVideo}${selected}" data-empty-index="${index}" draggable="false" style="${mediaStyle}">
        <div class="compact-image__media" aria-label="空白图片占位 ${media.caption}">${videoMarkup}</div>
        <figcaption>${media.caption}</figcaption>
      </figure>
    `;
  }).join("");
  if (loadVideos) setupEmptyCompactVideoLazyLoad();
}

function loadEmptyCompactVideo(video) {
  if (!video || video.dataset.loaded === "true") return;
  const src = video.dataset.src;
  if (!src) return;
  video.dataset.loaded = "true";
  video.src = src;
  video.preload = "metadata";
  video.load();
  if (!isEmptyCompactScrolling) video.play().catch(() => {});
}

function getLoadedEmptyCompactVideos() {
  if (activeView !== "detail" || !workCases[currentDetailIndex]?.blankCompactGallery) return [];
  return Array.from(detailEditorial.querySelectorAll(".compact-image__media video[data-loaded='true']"));
}

function isElementInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

function pauseEmptyCompactVideosForScroll() {
  const videos = getLoadedEmptyCompactVideos();
  if (!videos.length) return;
  videos.forEach((video) => video.pause());
}

function resumeEmptyCompactVideosAfterScroll() {
  const videos = getLoadedEmptyCompactVideos();
  if (!videos.length) return;
  requestAnimationFrame(() => {
    videos.forEach((video) => {
      if (isElementInViewport(video)) video.play().catch(() => {});
    });
  });
}

function handleEmptyCompactScrollPlayback() {
  if (activeView !== "detail" || !workCases[currentDetailIndex]?.blankCompactGallery) return;
  isEmptyCompactScrolling = true;
  pauseEmptyCompactVideosForScroll();
  window.clearTimeout(emptyCompactScrollPauseTimer);
  emptyCompactScrollPauseTimer = window.setTimeout(() => {
    isEmptyCompactScrolling = false;
    resumeEmptyCompactVideosAfterScroll();
  }, 180);
}

function setupEmptyCompactVideoLazyLoad() {
  if (emptyCompactVideoObserver) {
    emptyCompactVideoObserver.disconnect();
    emptyCompactVideoObserver = null;
  }
  const videos = Array.from(detailEditorial.querySelectorAll(".compact-image__media video[data-src]"));
  if (!videos.length) return;

  videos.forEach((video) => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.pause();
  });

  if (!("IntersectionObserver" in window)) {
    videos.forEach(loadEmptyCompactVideo);
    return;
  }

  emptyCompactVideoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const video = entry.target;
        loadEmptyCompactVideo(video);
        emptyCompactVideoObserver.unobserve(video);
      });
    },
    { rootMargin: "220px 0px", threshold: 0.01 }
  );
  videos.forEach((video) => emptyCompactVideoObserver.observe(video));
}

function renderBlankEditorialPlaceholders(item, loadVideos = false) {
  detailEditorial.innerHTML = Array.from({ length: 9 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    const media = item.blankMedia?.find((entry) => entry.caption === number);
    const variants = [
      "square",
      "soft-square",
      "square",
      "soft-square",
      "square",
      "square",
      "soft-square",
      "square",
      "soft-square",
      "square",
      "square",
      "soft-square",
      "square",
      "soft-square",
      "square",
      "square",
      "soft-square",
      "square",
      "soft-square",
      "square",
    ];
    const variant = variants[index % variants.length];
    const mediaMarkup = loadVideos && media?.video
      ? `<video src="${media.video}" muted loop playsinline preload="metadata" aria-label="动态图 ${number}"></video>`
      : "";
    return `
      <figure class="blank-image blank-image--${variant}">
        <div class="blank-image__media" aria-label="图片占位 ${number}">${mediaMarkup}</div>
        <figcaption>${number}</figcaption>
      </figure>
    `;
  }).join("");
}

function releaseDetailPdfObjectUrl() {
  if (!currentPdfObjectUrl) return;
  URL.revokeObjectURL(currentPdfObjectUrl);
  currentPdfObjectUrl = "";
}

async function hydrateDetailPdf() {
  const iframe = detailEditorial.querySelector(".detail-pdf-shell iframe[data-pdf]");
  if (!iframe) return;
  const pdfUrl = iframe.dataset.pdf;
  try {
    const response = await fetch(pdfUrl, { cache: "no-store" });
    const buffer = await response.arrayBuffer();
    releaseDetailPdfObjectUrl();
    currentPdfObjectUrl = URL.createObjectURL(new Blob([buffer], { type: "application/pdf" }));
    iframe.src = `${currentPdfObjectUrl}#view=FitH`;
  } catch (error) {
    iframe.src = `${pdfUrl}#view=FitH`;
  }
}

function loadDeferredDetailMedia(item) {
  if (item.video === "assets/beixian-cover.mp4") {
    renderBlankEditorialPlaceholders(item, true);
  }
  if (item.blankCompactGallery) {
    renderEmptyCompactGallery(item, true);
  }
}

function fillCompactEditorFields() {
  const item = workCases[selectedEditorIndex];
  if (!item || (!item.hideDetailAfterEditorial && !item.blankCompactGallery)) return;
  const isEmptyGallery = Boolean(item.blankCompactGallery);
  const media = isEmptyGallery
    ? getEmptyCompactItems(item)[selectedCompactIndex]
    : getCompactImages(item)[selectedCompactIndex];
  compactCaption.value = media.caption || String(selectedCompactIndex + 1).padStart(2, "0");
  compactVariantLabel.hidden = !isEmptyGallery;
  compactVariant.value = media.variant || "square";
  compactSizeEditor.hidden = !isEmptyGallery;
  compactWidth.value = media.customWidth || "";
  compactHeight.value = media.customHeight || "";
  compactImageInput.closest("label").hidden = isEmptyGallery;
  compactResetButton.textContent = isEmptyGallery ? "恢复当前色块比例" : "恢复当前色块";
  compactImageInput.value = "";
}

function applyEditorField(key, value) {
  const item = workCases[selectedEditorIndex];
  if (!item) return;
  item[key] = value;
  if (key === "title") item.detailTitle = value;
  saveEditorState();
  refreshWorkCards();
}

function openEditor(index = selectedEditorIndex) {
  isEditorOpen = true;
  editorPanel.hidden = false;
  editorButton.classList.add("is-editing");
  siteShell.classList.add("is-editing");
  if (activeView === "home") {
    showHomeEditor();
    return;
  }
  if (activeView === "work") {
    showWorkIntroEditor();
    return;
  }
  if (activeView === "info") {
    showInfoEditor();
    return;
  }
  selectedEditorIndex = index;
  if (activeView !== "detail") showView("work");
  fillEditorFields();
}

function closeEditor() {
  isEditorOpen = false;
  editorPanel.hidden = true;
  hideSectionEditors();
  compactEditor.hidden = true;
  setWorkEditorVisible(true);
  editorButton.classList.remove("is-editing");
  siteShell.classList.remove("is-editing");
  const item = workCases[currentDetailIndex];
  if (activeView === "detail" && item?.blankCompactGallery) renderEmptyCompactGallery(item);
  updateEditorSelection();
}

function resetSelectedCase() {
  if (!workCases[selectedEditorIndex] || !defaultWorkCases[selectedEditorIndex]) return;
  Object.assign(workCases[selectedEditorIndex], JSON.parse(JSON.stringify(defaultWorkCases[selectedEditorIndex])));
  saveEditorState();
  refreshWorkCards();
  if (activeView === "detail" && selectedEditorIndex === currentDetailIndex) setDetailContent(workCases[selectedEditorIndex]);
}

function clearAllEditorChanges() {
  localStorage.removeItem(editorStorageKey);
  defaultWorkCases.forEach((item, index) => {
    if (workCases[index]) Object.assign(workCases[index], JSON.parse(JSON.stringify(item)));
  });
  saveEditorState();
  refreshWorkCards();
  if (activeView === "detail") setDetailContent(workCases[currentDetailIndex]);
}

function setupReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.14 }
  );

  targets.forEach((target) => observer.observe(target));
}

function setActiveView(name) {
  Object.entries(views).forEach(([key, view]) => {
    const isCurrent = key === name;
    view.hidden = !isCurrent;
    view.classList.toggle("is-active", isCurrent);
    if (navButtons[key]) navButtons[key].classList.toggle("is-active", isCurrent);
  });

  siteShell.classList.toggle("is-detail-open", name === "detail");
  activeView = name;
}

function jumpToTopWithoutAnimation() {
  document.documentElement.style.scrollBehavior = "auto";
  document.body.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
}

function showView(name) {
  if (name === activeView || isViewTransitioning) return;
  const currentView = views[activeView];
  const nextView = views[name];

  isViewTransitioning = true;
  currentView.classList.add("is-leaving");

  window.setTimeout(() => {
    currentView.hidden = true;
    currentView.classList.remove("is-active", "is-leaving");

    nextView.hidden = false;
    nextView.classList.add("is-active", "is-entering");
    Object.entries(navButtons).forEach(([key, button]) => {
      button.classList.toggle("is-active", key === name);
    });
    siteShell.classList.toggle("is-detail-open", name === "detail");
    activeView = name;
    if (isEditorOpen) {
      if (name === "home") showHomeEditor();
      if (name === "work") showWorkIntroEditor();
      if (name === "info") showInfoEditor();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    nextView.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));

    window.setTimeout(() => {
      nextView.classList.remove("is-entering");
      isViewTransitioning = false;
    }, 520);
  }, 260);
}

function getDetailMainImage(item) {
  if (item.hideDetailAfterEditorial) return item.image || "assets/spatial-cover-tea.png";
  if (item.video === "assets/beixian-cover.mp4") return "assets/beixian-detail-main.png";
  return item.detailImage || item.image;
}

function setDetailContent(item) {
  if (!item.pdf) releaseDetailPdfObjectUrl();
  detailPage.classList.toggle("is-compact-detail", Boolean(item.hideDetailAfterEditorial || item.blankCompactGallery));
  detailPage.classList.toggle("is-empty-compact", Boolean(item.blankCompactGallery));
  detailPage.classList.toggle("is-blank-editorial", item.video === "assets/beixian-cover.mp4");
  detailPage.classList.toggle("is-pdf-detail", Boolean(item.pdf));
  const mainImage = getDetailMainImage(item);
  const shouldUseDetailVideo = item.video && mainImage === item.image;
  if (shouldUseDetailVideo) {
    detailVideo.src = item.video;
    detailVideo.poster = mainImage;
    detailVideo.hidden = false;
    detailImage.hidden = true;
  } else {
    detailVideo.removeAttribute("src");
    detailVideo.hidden = true;
    detailImage.hidden = false;
  }
  detailImage.src = mainImage;
  detailImage.alt = `${item.title}详情主图`;
  detailImageSecondary.src = item.secondaryImage || mainImage;
  detailImageSecondary.alt = `${item.title}详情延展图`;
  detailTitle.textContent = item.detailTitle || item.title;
  detailDescription.textContent = item.description;
  detailTags.textContent = item.tags;
  if (item.pdfPages?.length) {
    detailEditorial.innerHTML = `
      <div class="detail-pdf-pages" aria-label="${item.title} PDF 页面">
        ${item.pdfPages
          .map(
            (page, index) => `
              <figure class="detail-pdf-page">
                <img src="${page}" alt="${item.title} PDF 第 ${index + 1} 页" loading="lazy" />
              </figure>
            `
          )
          .join("")}
      </div>
    `;
  } else if (!item.hideDetailAfterEditorial || !detailEditorial.querySelector("h2")) {
    detailEditorial.innerHTML = `
      <p class="eyebrow">Case Study</p>
      <h2></h2>
      <p></p>
    `;
  }
  if (!item.pdf) {
    document.querySelector(".detail-editorial h2").textContent =
      item.editorialTitle || "以图像建立第一印象，再用克制的信息组织项目叙事。";
    document.querySelector(".detail-editorial p:last-child").textContent =
      item.editorialBody ||
      "详情页保留作品索引的极简节奏，让大幅图像成为页面中心。标题、标签与说明放置在下方，形成类似高端案例页的阅读顺序。";
  }
  detailSystemTitle.textContent = item.systemTitle || `${item.title}的视觉语言`;
  if (item.video === "assets/beixian-cover.mp4") {
    renderBlankEditorialPlaceholders(item, false);
  }
  if (item.hideDetailAfterEditorial) {
    renderCompactGallery(item);
    /*
    detailEditorial.innerHTML = Array.from({ length: 20 }, (_, index) => {
      const number = String(index + 1).padStart(2, "0");
      const variants = ["wide", "tall", "square", "small"];
      const variant = variants[index % variants.length];
      return `
        <figure class="compact-image compact-image--${variant}">
          <div class="compact-image__media" aria-label="图片占位 ${number}"></div>
          <figcaption>${number}</figcaption>
        </figure>
      `;
    }).join("");
    */
  }
  if (item.blankCompactGallery) {
    renderEmptyCompactGallery(item, false);
  }
  const notes =
    item.notes ||
    [
      {
        title: "设计叙事",
        body: "以图像、文字与空间节奏组织项目内容，形成可阅读的案例体验。",
      },
      {
        title: "视觉系统",
        body: "通过统一的比例、留白和文字层级，让品牌内容在页面中保持清晰秩序。",
      },
    ];
  detailNotes.innerHTML = item.pdf ? "" : notes
    .map(
      (note) => `
        <article>
          <p class="eyebrow">${note.title}</p>
          <p>${note.body}</p>
        </article>
      `
    )
    .join("");
}

function animateImageToDetail(card, item) {
  const image = card.querySelector("video, img");
  const start = image.getBoundingClientRect();
  jumpToTopWithoutAnimation();
  const previousActiveView = activeView;
  const previousHidden = detailPage.hidden;
  const previousDetailClass = detailPage.className;
  const previousSiteClass = siteShell.className;

  detailPage.hidden = false;
  detailPage.classList.add("is-measuring", "is-active");
  siteShell.classList.add("is-detail-open");
  const target = detailPage.querySelector(".detail-hero figure").getBoundingClientRect();

  detailPage.hidden = previousHidden;
  detailPage.className = previousDetailClass;
  siteShell.className = previousSiteClass;
  activeView = previousActiveView;

  const overlay = document.createElement("div");
  overlay.className = "case-transition";
  if (item.video === "assets/beixian-cover.mp4") {
    overlay.innerHTML = `<img src="${getDetailMainImage(item)}" alt="" />`;
    overlay.classList.add("is-contain");
  } else if (image.tagName === "VIDEO") {
    overlay.innerHTML = `<video src="${image.currentSrc || image.src}" poster="${image.poster}" autoplay muted loop playsinline></video>`;
  } else {
    overlay.innerHTML = `<img src="${image.currentSrc || image.src}" alt="" />`;
  }

  const whiteBackdrop = document.createElement("div");
  whiteBackdrop.className = "transition-backdrop";
  document.body.appendChild(whiteBackdrop);
  document.body.appendChild(overlay);
  Object.assign(overlay.style, {
    left: `${start.left}px`,
    top: `${start.top}px`,
    width: `${start.width}px`,
    height: `${start.height}px`,
  });

  siteShell.classList.add("is-detail-launching");
  requestAnimationFrame(() => {
    overlay.classList.add("is-expanding");
    Object.assign(overlay.style, {
      left: `${target.left}px`,
      top: `${target.top}px`,
      width: `${target.width}px`,
      height: `${target.height}px`,
    });
  });

  window.setTimeout(() => {
    detailPage.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
    jumpToTopWithoutAnimation();
    setActiveView("detail");
    loadDeferredDetailMedia(item);
    siteShell.classList.remove("is-detail-launching");
    overlay.classList.add("is-done");
    whiteBackdrop.classList.add("is-done");
    window.setTimeout(() => {
      overlay.remove();
      whiteBackdrop.remove();
    }, 260);
  }, 680);
}

function showDetailImmediately() {
  detailPage.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  jumpToTopWithoutAnimation();
  setActiveView("detail");
  loadDeferredDetailMedia(workCases[currentDetailIndex]);
}

function openWorkDetail(index) {
  const item = workCases[index];
  const card = workGrid.querySelector(`.work-card[data-index="${index}"]`);
  workScrollY = window.scrollY;
  currentDetailIndex = index;
  selectedEditorIndex = index;
  setDetailContent(item);
  if (card && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animateImageToDetail(card, item);
  } else {
    showDetailImmediately();
  }
}

function closeWorkDetail() {
  const savedScrollY = workScrollY;
  document.documentElement.style.scrollBehavior = "auto";
  document.body.style.scrollBehavior = "auto";

  Object.entries(views).forEach(([key, view]) => {
    const isWork = key === "work";
    view.hidden = !isWork;
    view.classList.toggle("is-active", isWork);
  });
  siteShell.classList.remove("is-detail-open");
  activeView = "work";
  homeButton.classList.remove("is-active");
  infoButton.classList.remove("is-active");
  workButton.classList.add("is-active");
  window.scrollTo({ top: savedScrollY, behavior: "auto" });
  requestAnimationFrame(() => {
    window.scrollTo({ top: savedScrollY, behavior: "auto" });
  });
}

function setupNavigation() {
  homeButton.addEventListener("click", () => showView("home"));
  workButton.addEventListener("click", () => showView("work"));
  infoButton.addEventListener("click", () => showView("info"));
  editorButton.addEventListener("click", () => {
    if (isEditorOpen) closeEditor();
    else openEditor();
  });
  editorCloseButton.addEventListener("click", closeEditor);
  detailEditorButton.addEventListener("click", () => openEditor(currentDetailIndex));
  homeWorkLink.addEventListener("click", () => showView("work"));
  backButton.addEventListener("click", closeWorkDetail);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isEditorOpen) closeEditor();
    else if (event.key === "Escape" && !detailPage.hidden) closeWorkDetail();
  });
  window.addEventListener("scroll", handleEmptyCompactScrollPlayback, { passive: true });
  window.addEventListener("wheel", handleEmptyCompactScrollPlayback, { passive: true });
}

function setupWorkCards() {
  workGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".work-card");
    if (!card) return;
    event.preventDefault();
    const index = Number(card.dataset.index);
    if (isEditorOpen) {
      selectedEditorIndex = index;
      showWorkEditor();
      fillEditorFields();
      return;
    }
    openWorkDetail(index);
  });
}

function setupCompactDetailEditor() {
  detailEditorial.addEventListener("click", (event) => {
    const figure = event.target.closest(".compact-image");
    if (!figure || !detailPage.classList.contains("is-compact-detail")) return;
    selectedEditorIndex = currentDetailIndex;
    selectedCompactIndex = Number(figure.dataset.compactIndex ?? figure.dataset.emptyIndex);
    if (!isEditorOpen) openEditor(currentDetailIndex);
    fillCompactEditorFields();
    updateEditorSelection();
  });
}

function setupBlankVideoHover() {
  detailEditorial.addEventListener("pointerover", (event) => {
    const media = event.target.closest(".blank-image__media");
    if (!media || media.contains(event.relatedTarget)) return;
    const video = media.querySelector("video");
    if (!video) return;
    video.play().catch(() => {});
  });

  detailEditorial.addEventListener("pointerout", (event) => {
    const media = event.target.closest(".blank-image__media");
    if (!media || media.contains(event.relatedTarget)) return;
    const video = media.querySelector("video");
    if (!video) return;
    video.pause();
  });
}

function setupEmptyCompactDrag() {
  let dragState = null;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  detailEditorial.addEventListener("pointerdown", (event) => {
    const figure = event.target.closest(".compact-image");
    if (!isEditorOpen || !detailPage.classList.contains("is-empty-compact") || !figure) {
      return;
    }
    event.preventDefault();
    const index = Number(figure.dataset.emptyIndex);
    const item = workCases[currentDetailIndex];
    if (!item?.blankCompactGallery || Number.isNaN(index)) return;

    selectedEditorIndex = currentDetailIndex;
    selectedCompactIndex = index;
    fillCompactEditorFields();
    updateEditorSelection();

    const parentRect = detailEditorial.getBoundingClientRect();
    const figureRect = figure.getBoundingClientRect();
    dragState = {
      figure,
      item,
      index,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: figureRect.left - parentRect.left,
      startTop: figureRect.top - parentRect.top,
      moved: false,
    };
    figure.classList.add("is-dragging");
    siteShell.classList.add("is-compact-dragging");
    figure.setPointerCapture(event.pointerId);
  });

  detailEditorial.addEventListener("pointermove", (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    event.preventDefault();

    const nextLeft = dragState.startLeft + event.clientX - dragState.startX;
    const nextTop = dragState.startTop + event.clientY - dragState.startY;
    const parentWidth = detailEditorial.clientWidth;
    const parentHeight = detailEditorial.clientHeight;
    const maxLeft = Math.max(0, parentWidth - dragState.figure.offsetWidth);
    const maxTop = Math.max(0, parentHeight - dragState.figure.offsetHeight);
    const left = clamp(nextLeft, 0, maxLeft);
    const top = clamp(nextTop, 0, maxTop);
    const media = getEmptyCompactItems(dragState.item)[dragState.index];

    media.x = Number(((left / parentWidth) * 100).toFixed(2));
    media.y = Math.round(top);
    media.positionMode = "free-v1";
    dragState.figure.style.setProperty("--x", media.x);
    dragState.figure.style.setProperty("--y", media.y);
    dragState.moved = true;
  });

  const finishDrag = (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    dragState.figure.classList.remove("is-dragging");
    siteShell.classList.remove("is-compact-dragging");
    if (dragState.figure.hasPointerCapture(event.pointerId)) {
      dragState.figure.releasePointerCapture(event.pointerId);
    }
    if (dragState.moved) saveEditorState();
    dragState = null;
  };

  detailEditorial.addEventListener("pointerup", finishDrag);
  detailEditorial.addEventListener("pointercancel", finishDrag);
}

function setupEditor() {
  homeEyebrowInput.addEventListener("input", () => {
    homeEyebrow.textContent = homeEyebrowInput.value;
    saveHomeCopy();
  });
  homeTitleInput.addEventListener("input", () => {
    homeTitle.textContent = homeTitleInput.value;
    saveHomeCopy();
  });
  homeLedeInput.addEventListener("input", () => {
    homeLede.textContent = homeLedeInput.value;
    saveHomeCopy();
  });
  homeButtonInput.addEventListener("input", () => {
    homeWorkLink.textContent = homeButtonInput.value;
    saveHomeCopy();
  });
  homeResetButton.addEventListener("click", () => {
    localStorage.removeItem(homeStorageKey);
    applyHomeCopy(defaultHomeCopy);
    saveHomeCopy();
    fillHomeEditorFields();
  });
  workEyebrowInput.addEventListener("input", () => {
    workEyebrow.textContent = workEyebrowInput.value;
    saveWorkIntro();
  });
  workTitleInput.addEventListener("input", () => {
    workTitle.textContent = workTitleInput.value;
    saveWorkIntro();
  });
  workLedeInput.addEventListener("input", () => {
    workLede.textContent = workLedeInput.value;
    saveWorkIntro();
  });
  workIntroResetButton.addEventListener("click", () => {
    localStorage.removeItem(workIntroStorageKey);
    applyWorkIntro(defaultWorkIntro);
    saveWorkIntro();
    fillWorkIntroEditorFields();
  });
  infoImageInput.addEventListener("change", () => {
    const file = infoImageInput.files && infoImageInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      infoImage.src = reader.result;
      saveInfoContent();
      infoImageInput.value = "";
    });
    reader.readAsDataURL(file);
  });
  infoEyebrowInput.addEventListener("input", () => {
    infoEyebrow.textContent = infoEyebrowInput.value;
    saveInfoContent();
  });
  infoTitleInput.addEventListener("input", () => {
    infoTitle.textContent = infoTitleInput.value;
    saveInfoContent();
  });
  infoMarqueeInput.addEventListener("input", () => {
    infoMarqueeA.textContent = infoMarqueeInput.value;
    infoMarqueeB.textContent = infoMarqueeInput.value;
    saveInfoContent();
  });
  infoLedeTitleInput.addEventListener("input", () => {
    infoLedeTitle.textContent = infoLedeTitleInput.value;
    saveInfoContent();
  });
  infoLedeInput.addEventListener("input", () => {
    infoLede.textContent = infoLedeInput.value;
    saveInfoContent();
  });
  infoEmailInput.addEventListener("input", () => {
    infoEmail.textContent = infoEmailInput.value;
    infoEmail.href = `mailto:${infoEmailInput.value}`;
    saveInfoContent();
  });
  infoPhoneInput.addEventListener("input", () => {
    infoPhone.textContent = infoPhoneInput.value;
    infoPhone.href = `tel:${infoPhoneInput.value.replace(/[^\d+]/g, "")}`;
    saveInfoContent();
  });
  infoLocationInput.addEventListener("input", () => {
    infoLocation.textContent = infoLocationInput.value;
    saveInfoContent();
  });
  infoStoryEyebrowInput.addEventListener("input", () => {
    infoStoryEyebrow.textContent = infoStoryEyebrowInput.value;
    saveInfoContent();
  });
  infoStoryTitleInput.addEventListener("input", () => {
    infoStoryTitle.textContent = infoStoryTitleInput.value;
    saveInfoContent();
  });
  infoResetButton.addEventListener("click", () => {
    localStorage.removeItem(infoStorageKey);
    applyInfoContent(defaultInfoContent);
    saveInfoContent();
    fillInfoEditorFields();
  });
  editorTitle.addEventListener("input", () => applyEditorField("title", editorTitle.value));
  editorDescription.addEventListener("input", () => applyEditorField("description", editorDescription.value));
  editorTags.addEventListener("input", () => applyEditorField("tags", editorTags.value));
  editorRatio.addEventListener("change", () => {
    const item = workCases[selectedEditorIndex];
    if (!item) return;
    item.ratio = editorRatio.value;
    item.mobileRatio = editorRatio.value === "0.82" ? "0.72" : "0.78";
    saveEditorState();
    refreshWorkCards();
  });
  editorImage.addEventListener("change", () => {
    const file = editorImage.files && editorImage.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const item = workCases[selectedEditorIndex];
      if (!item) return;
      item.image = reader.result;
      if (!item.secondaryImage) item.secondaryImage = reader.result;
      saveEditorState();
      refreshWorkCards();
    });
    reader.readAsDataURL(file);
  });
  compactCaption.addEventListener("input", () => {
    const item = workCases[selectedEditorIndex];
    if (!item || (!item.hideDetailAfterEditorial && !item.blankCompactGallery)) return;
    if (item.blankCompactGallery) {
      getEmptyCompactItems(item)[selectedCompactIndex].caption = compactCaption.value;
      saveEditorState();
      renderEmptyCompactGallery(item);
      updateEditorSelection();
      return;
    }
    getCompactImages(item)[selectedCompactIndex].caption = compactCaption.value;
    saveEditorState();
    renderCompactGallery(item);
    updateEditorSelection();
  });
  compactVariant.addEventListener("change", () => {
    const item = workCases[selectedEditorIndex];
    if (!item?.blankCompactGallery) return;
    getEmptyCompactItems(item)[selectedCompactIndex].variant = compactVariant.value;
    saveEditorState();
    renderEmptyCompactGallery(item);
    updateEditorSelection();
  });
  const updateCompactSize = () => {
    const item = workCases[selectedEditorIndex];
    if (!item?.blankCompactGallery) return;
    const media = getEmptyCompactItems(item)[selectedCompactIndex];
    media.customWidth = compactWidth.value;
    media.customHeight = compactHeight.value;
    saveEditorState();
    renderEmptyCompactGallery(item);
    updateEditorSelection();
  };
  compactWidth.addEventListener("input", updateCompactSize);
  compactHeight.addEventListener("input", updateCompactSize);
  compactImageInput.addEventListener("change", () => {
    const file = compactImageInput.files && compactImageInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const item = workCases[selectedEditorIndex];
      if (!item || !item.hideDetailAfterEditorial) return;
      getCompactImages(item)[selectedCompactIndex].image = reader.result;
      saveEditorState();
      renderCompactGallery(item);
      fillCompactEditorFields();
      updateEditorSelection();
    });
    reader.readAsDataURL(file);
  });
  compactResetButton.addEventListener("click", () => {
    const item = workCases[selectedEditorIndex];
    if (!item || (!item.hideDetailAfterEditorial && !item.blankCompactGallery)) return;
    if (item.blankCompactGallery) {
      getEmptyCompactItems(item)[selectedCompactIndex] = {
        caption: String(selectedCompactIndex + 1).padStart(2, "0"),
        variant: ["wide", "tall", "square", "small"][selectedCompactIndex % 4],
      };
      saveEditorState();
      renderEmptyCompactGallery(item);
      fillCompactEditorFields();
      updateEditorSelection();
      return;
    }
    getCompactImages(item)[selectedCompactIndex] = {
      caption: String(selectedCompactIndex + 1).padStart(2, "0"),
      image: "",
    };
    saveEditorState();
    renderCompactGallery(item);
    fillCompactEditorFields();
    updateEditorSelection();
  });
  editorResetButton.addEventListener("click", resetSelectedCase);
  editorClearButton.addEventListener("click", clearAllEditorChanges);
}

function setupHomeInteraction() {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;

  const animate = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    homePage.style.setProperty("--spot-x", `${50 + currentX * 34}%`);
    homePage.style.setProperty("--spot-y", `${50 + currentY * 34}%`);
    homePage.style.setProperty("--shift-x", `${currentX * -24}px`);
    homePage.style.setProperty("--shift-y", `${currentY * -24}px`);
    homePage.style.setProperty("--float-x", `${currentX * 52}px`);
    homePage.style.setProperty("--float-y", `${currentY * 52}px`);
    rafId = requestAnimationFrame(animate);
  };

  homeStage.addEventListener("pointermove", (event) => {
    const rect = homeStage.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width - 0.5;
    targetY = (event.clientY - rect.top) / rect.height - 0.5;
    if (!rafId) animate();
  });

  homeStage.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
  });
}

async function initApp() {
  await loadEditorState();
  await loadHomeCopy();
  await loadWorkIntro();
  await loadInfoContent();
  renderWork();
  setupReveal();
  setupNavigation();
  setupWorkCards();
  setupCompactDetailEditor();
  setupBlankVideoHover();
  setupEmptyCompactDrag();
  setupEditor();
  setupHomeInteraction();
}

initApp();



