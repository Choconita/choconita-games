// ===============================
// Global Social Links
// ===============================

const socialLinks = {
  itch: "https://choconita.itch.io/",
  instagram: "https://www.instagram.com/choconita608/",
  youtube: "https://www.youtube.com/@YiqiangJian-608",
  bilibili: "https://space.bilibili.com/1507475708",
  x: "https://x.com/Choconita_"
};

function applySocialLinks() {
  document.querySelectorAll("[data-social-link]").forEach((link) => {
    const key = link.dataset.socialLink;
    const url = socialLinks[key];

    if (!url) {
      link.href = "#";
      link.addEventListener("click", (event) => {
        event.preventDefault();
      });
      return;
    }

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

applySocialLinks();


// ===============================
// Mobile Desktop Notice
// ===============================

function createMobileDesktopNotice() {
  if (document.querySelector(".mobile-desktop-notice")) {
    return;
  }

  const notice = document.createElement("div");
  notice.className = "mobile-desktop-notice";

  notice.innerHTML = `
    <div class="mobile-desktop-notice-inner">

      <div class="mobile-desktop-notice-text">
        <div>For the best experience, please view this website on desktop.</div>
        <div>为了获得最佳体验，请使用电脑浏览本网站。</div>
      </div>

      <img
        class="mobile-desktop-notice-logo"
        src="assets/Logo1.png"
        alt="Choconita Logo"
      >

      <div class="mobile-desktop-notice-socials">

        <a
          class="mobile-desktop-notice-social-link"
          href="${socialLinks.itch}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Choconita on itch.io"
        >
          <img src="assets/Icons/Icon-itch.png" alt="Itch">
        </a>

        <a
          class="mobile-desktop-notice-social-link"
          href="${socialLinks.instagram}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Choconita on Instagram"
        >
          <img src="assets/Icons/Icon-ins.png" alt="Instagram">
        </a>

        <a
          class="mobile-desktop-notice-social-link"
          href="${socialLinks.youtube}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Choconita on YouTube"
        >
          <img src="assets/Icons/Icon-youtube.png" alt="YouTube">
        </a>

        <a
          class="mobile-desktop-notice-social-link"
          href="${socialLinks.bilibili}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Choconita on Bilibili"
        >
          <img src="assets/Icons/Icon-billibilli.png" alt="Bilibili">
        </a>

        <a
          class="mobile-desktop-notice-social-link"
          href="${socialLinks.x}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Choconita on X"
        >
          <img src="assets/Icons/Icon-x.png" alt="X">
        </a>

      </div>

    </div>
  `;

  document.body.appendChild(notice);
}

createMobileDesktopNotice();


// ===============================
// Copy Contact Text
// ===============================

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  textArea.style.top = "-9999px";

  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  return new Promise((resolve, reject) => {
    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);

    if (successful) {
      resolve();
    } else {
      reject(new Error("Copy failed"));
    }
  });
}

function setupContactCopyButtons() {
  document.querySelectorAll("[data-copy-value]").forEach((button) => {
    button.addEventListener("click", async () => {
      const copyValue = button.dataset.copyValue;

      if (!copyValue) return;

      try {
        await copyTextToClipboard(copyValue);

        button.classList.add("copied");

        window.setTimeout(() => {
          button.classList.remove("copied");
        }, 180);
      } catch (error) {
        console.warn("Copy failed:", error);
      }
    });
  });
}

setupContactCopyButtons();


// ===============================
// Global Language System
// ===============================

const siteTranslations = {
  en: {
    "moreGames.title": "More Games by Choconita",
    "moreGames.dontBurnItTitle": "Don‘t burn it",
    "moreGames.dontBurnItSubtitle": "A Grilling Simulation Game",
    "moreGames.dontBurnItDescription":
      "A BBQ simulation game built around grilling meat. The player takes on the role of a spy from a Japanese gang, working at a rival gang’s BBQ restaurant. On the surface, your job is to grill meat, but your real mission is to eavesdrop on conversations between rival gang members. And of course, be careful not to burn the meat.",

    "about.choconitaTitle": "About Choconita",
    "about.choconitaBody":
      "Choconita was founded by Yiqiang Jian in 2025 and is based in Chengdu, Sichuan, China. The name Choconita combines “Chocolate” and “Amanita”: Chocolate suggests joy and compactness, while Amanita symbolizes beauty and fantasy. Choconita hopes to create games with a retro atmosphere and modern gameplay. The walls between people, home, and life are lasting themes in Choconita’s games.",
    "about.developerTitle": "About the Developer",
    "about.contactTitle": "Contact",
    "about.contactEmail1": "Email1",
    "about.contactEmail2": "Email2",
    "about.contactWechat": "WeChat",
    "about.contactQQ": "QQ",
    "about.name": "Yiqiang Jian",
    "about.role": "Solo Developer",
    "about.developerBody":
      "Yiqiang Jian is an independent game developer and game designer, mainly using Unity and Aseprite for game creation. He graduated from RMIT’s Master of Animation, Games and Interactivity program. Influenced by the Game Boy era, he enjoys retro, simple, and distinctive game styles. He focuses on independent games, especially puzzle games, simulation games, and roguelite games. He is currently developing a 1-bit pixel art roguelite game that combines extraction gameplay.",
    "about.favoriteGamesTitle": "Favorite games",
    "about.favoriteGamesList": "Machinarium, Papers, Please, and Stardew Valley.",

    "spaceSurvivors.title": "Space Survivors",
    "spaceSurvivors.subtitle": "A Minimalist Colorful Roguelite Extraction Game",
    "spaceSurvivors.description":
      "During a routine mission in outer space, your spaceship crashes on an unknown planet. Separated from your crew and hunted by strange creatures, you must survive, gather resources, repair your ship, find your crew, and uncover the truth behind the crash.",
    "spaceSurvivors.footer":
      "Space Survivors is a 1-bit pixel art top-down roguelite game. Fight, loot, extract, grow stronger, complete missions, and face escalating challenges.",

    "game2008.title": "2008",
    "game2008.subtitle": "A Retro Mini Puzzle Game",
    "game2008.description":
      "Tidy up old toys in a childhood room, and organize computers and desktops in a future room.",
    "game2008.footer":
      "2008 is a pixel art mini puzzle game inspired by Unpacking. Centered on the theme of past and future, players observe different scenes, find patterns, and place objects in the right positions. The project explores a unique form of interactive storytelling.",

    "number.title": "Number?",
    "number.subtitle": "A Life Simulation Game",
    "number.description":
      "Chicken Only is looking for one takeaway packer due to high delivery demand. Your job: check whether each order is correct and hand it to the right delivery rider. Salary negotiable.",
    "number.footer":
      "Number? is a pixel art life simulation game inspired by Papers, Please. Players take on the role of a fried chicken shop worker responsible for packing delivery orders, checking whether each order is correct, and handing the food to the right delivery rider. The game uses simple interactions to explore the fun of repeated tasks, judgment, and everyday work.",

    "copyThat.title": "CopyThat",
    "copyThat.subtitle": "A Language Puzzle Card Game",
    "copyThat.description":
      "Alone at the border of a distant planet, you find yourself surrounded by an unfamiliar language. With doubt and curiosity, you step into one of the queues.",
    "copyThat.footer":
      "CopyThat is a 2D language puzzle card game. Players observe, learn, and decode a new language while waiting in line, then complete card challenges across different scenes. The project was created for Ludum Dare Game Jam under the theme Single by a team of five within 72 hours."
  },

  zh: {
    "moreGames.title": "Choconita的更多游戏",
    "moreGames.dontBurnItTitle": "别烤焦了",
    "moreGames.dontBurnItSubtitle": "烤肉模拟游戏",
    "moreGames.dontBurnItDescription":
      "一款以烤肉为玩法的模拟游戏。玩家扮演一个日本帮派的间谍，在敌对帮派的烤肉店工作。表面烤肉，实际目的则是窃听敌对帮派成员的谈话。当然，注意别把肉烤焦了。",

    "about.choconitaTitle": "关于Choconita",
    "about.choconitaBody":
      "Choconita由简弋强于2025年创立，来自中国四川成都。Choconita这个名字结合了“Chocolate”与“Amanita”：Chocolate代表愉悦与精巧，Amanita则象征美丽与幻想。Choconita希望创作带有复古气质与现代玩法的游戏。“心之壁”、家以及人生，是Choconita游戏中永恒的主题。",
    "about.developerTitle": "关于开发者",
    "about.contactTitle": "联系方式",
    "about.contactEmail1": "邮件1",
    "about.contactEmail2": "邮件2",
    "about.contactWechat": "微信",
    "about.contactQQ": "QQ",
    "about.name": "简弋强",
    "about.role": "独立游戏开发者",
    "about.developerBody":
      "简弋强是一名独立游戏开发者与游戏设计师，主要使用Unity和Aseprite进行游戏创作。他毕业于皇家墨尔本理工大学的动画、游戏与交互硕士专业。受到Gameboy时代的影响，他喜欢复古、简约且具有独特风格的游戏。他关注独立游戏，尤其是解谜、模拟经营、肉鸽等类型。目前，他正在开发一款黑白像素风格的肉鸽游戏，结合搜打撤玩法。",
    "about.favoriteGamesTitle": "最喜欢的游戏",
    "about.favoriteGamesList": "机械迷城、请出示证件、星露谷物语。",

    "spaceSurvivors.title": "太空幸存者",
    "spaceSurvivors.subtitle": "极简风肉鸽撤离游戏",
    "spaceSurvivors.description":
      "外太空，一次任务，你的飞船意外坠毁在一颗陌生星球上。与同伴失散后，你被迫独自展开新的冒险。利用周围资源、修复飞船、寻找伙伴，并挖掘埋藏在事件背后的秘密。",
    "spaceSurvivors.footer":
      "太空幸存者是一款黑白像素风格的俯视角轻度肉鸽游戏。玩家需要在战斗、搜刮与撤离的循环中逐渐变强，完成任务并迎接新的挑战。",

    "game2008.title": "2008",
    "game2008.subtitle": "复古迷你解谜游戏",
    "game2008.description":
      "在童年的房间收拾旧玩具，在未来的房间整理电脑与桌面。",
    "game2008.footer":
      "2008 是一款像素风格的迷你解谜游戏，灵感来源于 Unpacking。游戏以过去与未来为核心主题，玩家需要观察不同场景，找寻规律，并将物品摆放到正确的位置。项目希望探索一种独特的互动叙事方式。",

    "number.title": "Number?",
    "number.subtitle": "生活模拟游戏",
    "number.description":
      "只因炸鸡店外卖生意火爆，诚招外卖配餐员一位。工作内容：检查订单是否正确，并交给对应的外卖员。工资面议。",
    "number.footer":
      "Number? 是一款像素风格的生活模拟游戏，灵感来源于 Papers, Please。玩家将扮演一位在炸鸡店负责外卖打包的店员，检查订单内容是否正确，并将餐品交给对应的外卖员。游戏希望用简单的操作，模拟日常工作中重复、判断等行为的趣味。",

    "copyThat.title": "CopyThat",
    "copyThat.subtitle": "语言解谜游戏",
    "copyThat.description":
      "独自来到遥远星球的入境口，眼前的语言令你感到陌生。带着半猜半疑的心情，你排入了其中一条队列。",
    "copyThat.footer":
      "CopyThat 是一款 2D 语言解谜类卡牌游戏。玩家需要在排队过程中观察、学习并破译一门全新的语言，完成不同场景中的卡牌挑战。该项目源自 Ludum Dare Game Jam，主题为 Single，由 5 名成员在 72 小时内完成。"
  }
};

let currentLanguage = localStorage.getItem("choconita-language") || "en";

function applyLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("choconita-language", currentLanguage);

  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translatedText = siteTranslations[currentLanguage]?.[key];

    if (translatedText) {
      element.textContent = translatedText;
    }
  });

  const titleKey = currentLanguage === "zh" ? "titleZh" : "titleEn";
  const pageTitle = document.body.dataset[titleKey];

  if (pageTitle) {
    document.title = pageTitle;
  }

  document.querySelectorAll(".language-icon-image").forEach((icon) => {
    icon.src =
      currentLanguage === "zh"
        ? "assets/Icons/Icon-language1.png"
        : "assets/Icons/Icon-language.png";
  });
}

document.querySelectorAll(".language-icon-button").forEach((button) => {
  button.addEventListener("click", () => {
    const nextLanguage = currentLanguage === "en" ? "zh" : "en";
    applyLanguage(nextLanguage);
  });
});

applyLanguage(currentLanguage);


// ===============================
// Console Mouse Follow Effect
// ===============================

const consoleWrapper = document.querySelector(".console-wrapper");

const maxMoveDistance = 16;

if (consoleWrapper) {
  window.addEventListener("mousemove", (event) => {
    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const offsetX = (mouseX - centerX) / centerX;
    const offsetY = (mouseY - centerY) / centerY;

    const moveX = Math.round(offsetX * maxMoveDistance);
    const moveY = Math.round(offsetY * maxMoveDistance);

    consoleWrapper.style.setProperty("--move-x", `${moveX}px`);
    consoleWrapper.style.setProperty("--move-y", `${moveY}px`);
  });

  window.addEventListener("mouseleave", () => {
    consoleWrapper.style.setProperty("--move-x", "0px");
    consoleWrapper.style.setProperty("--move-y", "0px");
  });
}


// ===============================
// Cartridge Smooth Floating Effect
// ===============================

const cartridgeFloatItems = [
  {
    element: document.querySelector(".left-games .game-card:nth-child(1) .game-card-float"),
    startDelay: 0
  },
  {
    element: document.querySelector(".left-games .game-card:nth-child(2) .game-card-float"),
    startDelay: 0
  },
  {
    element: document.querySelector(".right-games .game-card:nth-child(1) .game-card-float"),
    startDelay: 0
  },
  {
    element: document.querySelector(".right-games .game-card:nth-child(2) .game-card-float"),
    startDelay: 0
  }
];

const activeCartridgeFloatItems = cartridgeFloatItems.filter((item) => item.element);

const cartridgeFloatAmplitude = 8;
const cartridgeFloatDuration = 3.2;
const pageStartTime = performance.now();

function updateCartridgeFloating(time) {
  const elapsedSeconds = (time - pageStartTime) / 1000;

  activeCartridgeFloatItems.forEach((item) => {
    if (elapsedSeconds < item.startDelay) {
      item.element.style.transform = "translateY(0px)";
      return;
    }

    const localTime = elapsedSeconds - item.startDelay;
    const wave = Math.sin((localTime / cartridgeFloatDuration) * Math.PI * 2);
    const y = Math.round(wave * cartridgeFloatAmplitude);

    item.element.style.transform = `translateY(${y}px)`;
  });

  requestAnimationFrame(updateCartridgeFloating);
}

if (activeCartridgeFloatItems.length > 0) {
  requestAnimationFrame(updateCartridgeFloating);
}


// ===============================
// Homepage Intro Animation
// ===============================

const homepageImage = document.querySelector("#homepageImage");

const homepageFrames = [
  "assets/Homepage/Homepage1.png",
  "assets/Homepage/Homepage2.png",
  "assets/Homepage/Homepage3.png",
  "assets/Homepage/Homepage4.png",
  "assets/Homepage/Homepage5.png"
];

homepageFrames.forEach((src) => {
  const image = new Image();
  image.src = src;
});

function wait(seconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, seconds * 1000);
  });
}

async function playHomepageIntroAnimation() {
  if (!homepageImage) return;

  homepageImage.src = homepageFrames[0];
  await wait(1.0);

  homepageImage.src = homepageFrames[1];
  await wait(0.25);

  homepageImage.src = homepageFrames[2];
  await wait(0.25);

  homepageImage.src = homepageFrames[3];
  await wait(0.25);

  homepageImage.src = homepageFrames[4];
}

window.addEventListener("load", () => {
  playHomepageIntroAnimation();
});


// ===============================
// Reusable Pixel Button Animation
// ===============================

function createPixelButtonAnimation(options) {
  const button = document.querySelector(options.buttonSelector);
  const image = document.querySelector(options.imageSelector);
  const frames = options.frames;
  const totalAnimationTime = options.totalAnimationTime;

  if (!button || !image || !frames || frames.length === 0) {
    return;
  }

  frames.forEach((src) => {
    const preloadImage = new Image();
    preloadImage.src = src;
  });

  let currentFrame = 0;
  let targetFrame = 0;
  let lastTime = null;
  let animationId = null;

  const frameSteps = frames.length - 1;
  const normalFramesPerSecond = frameSteps / totalAnimationTime;

  const fastSectionEndIndex = 5;
  const fastSpeedMultiplier = 2;

  function getCurrentSpeed() {
    if (currentFrame <= fastSectionEndIndex) {
      return normalFramesPerSecond * fastSpeedMultiplier;
    }

    return normalFramesPerSecond;
  }

  function setFrame(frameIndex) {
    const clampedFrame = Math.max(0, Math.min(frames.length - 1, frameIndex));
    image.src = frames[clampedFrame];
  }

  function animate(time) {
    if (lastTime === null) {
      lastTime = time;
    }

    const deltaTime = (time - lastTime) / 1000;
    lastTime = time;

    const currentSpeed = getCurrentSpeed();

    if (currentFrame < targetFrame) {
      currentFrame += currentSpeed * deltaTime;

      if (currentFrame > targetFrame) {
        currentFrame = targetFrame;
      }
    } else if (currentFrame > targetFrame) {
      currentFrame -= currentSpeed * deltaTime;

      if (currentFrame < targetFrame) {
        currentFrame = targetFrame;
      }
    }

    setFrame(Math.round(currentFrame));

    if (currentFrame !== targetFrame) {
      animationId = requestAnimationFrame(animate);
    } else {
      animationId = null;
      lastTime = null;
    }
  }

  function playToFrame(frameIndex) {
    targetFrame = frameIndex;

    if (animationId === null) {
      lastTime = null;
      animationId = requestAnimationFrame(animate);
    }
  }

  button.addEventListener("mouseenter", () => {
    playToFrame(frames.length - 1);
  });

  button.addEventListener("mouseleave", () => {
    playToFrame(0);
  });

  button.addEventListener("click", () => {
    if (typeof options.onClick === "function") {
      options.onClick();
    }
  });
}


// ===============================
// More Games Button
// ===============================

createPixelButtonAnimation({
  buttonSelector: ".moregames-button",
  imageSelector: "#moregamesButtonImage",
  totalAnimationTime: 0.8,
  frames: [
    "assets/Moregames-button/Moregames-button1.png",
    "assets/Moregames-button/Moregames-button2.png",
    "assets/Moregames-button/Moregames-button3.png",
    "assets/Moregames-button/Moregames-button4.png",
    "assets/Moregames-button/Moregames-button5.png",
    "assets/Moregames-button/Moregames-button6.png",
    "assets/Moregames-button/Moregames-button7.png",
    "assets/Moregames-button/Moregames-button8.png",
    "assets/Moregames-button/Moregames-button9.png",
    "assets/Moregames-button/Moregames-button10.png"
  ],
  onClick: () => {
    window.location.href = "moregames.html";
  }
});


// ===============================
// About Button
// ===============================

createPixelButtonAnimation({
  buttonSelector: ".about-button",
  imageSelector: "#aboutButtonImage",
  totalAnimationTime: 0.8,
  frames: [
    "assets/About-button/About-button1.png",
    "assets/About-button/About-button2.png",
    "assets/About-button/About-button3.png",
    "assets/About-button/About-button4.png",
    "assets/About-button/About-button5.png",
    "assets/About-button/About-button6.png",
    "assets/About-button/About-button7.png",
    "assets/About-button/About-button8.png",
    "assets/About-button/About-button9.png",
    "assets/About-button/About-button10.png"
  ],
  onClick: () => {
    window.location.href = "about.html";
  }
});