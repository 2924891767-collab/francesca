"use strict";

const experiences = {
  shekou: {
    company: "蛇口社区基金会",
    role: "项目运营实习生",
    period: "2026.05 – 2026.08 · 深圳",
    summary: "统筹活动方案、预算与 SOP，搭建数据看板，推动 18 场活动落地。",
    detail: "· 项目全流程统筹：主导撰写系列活动方案、预算表及执行 SOP，统筹场地、嘉宾、物料与人员排期，跟进完成率、预算执行率与单人成本，推动 18 场活动顺利落地。\n· 数据追踪与效率优化：用 Excel 搭建「报名—确认—到场—入群—复参」全链路看板，借助 AI 工具开发定制化统计与排班模板，持续监测报名转化率与到场率。\n· 跨部门协同与社群留存：参与海洋主题青年及亲子项目定位与跨团队对接，设计社群分层、任务认领、作品征集等留存机制。",
    tags: ["项目运营", "SOP", "数据看板", "跨部门协同"]
  },
  nobel: {
    company: "杭州诺贝尔陶瓷有限公司",
    role: "销售助理实习生",
    period: "2024.12 – 2025.01 · 南京",
    summary: "维护渠道台账，核算成交与毛利数据，参与商务对接会议。",
    detail: "· 渠道台账与客户维护：维护设计师、工作室及异业合作等多元渠道，建立并动态更新 Excel 客户管理台账，沉淀有效合作渠道 24 家。\n· 经营数据分析与汇报：定期核算各渠道成交额与毛利数据，协助撰写经营分析简报 5 份。\n· 商务对接与会议支持：承担头部渠道商务洽谈筹备，协助材料整理与进度跟进，参与商务对接会议 11 场，推进战略合作前期沟通。",
    tags: ["渠道管理", "经营分析", "商务对接"]
  },
  bocom: {
    company: "交通银行",
    role: "客户关系经理实习生",
    period: "2024.07 – 2024.10 · 南京",
    summary: "维护高净值客户档案，调研金融产品，完成跨部门业务转介。",
    detail: "· 客户信息与需求管理：依托行内管理系统维护 10 位高净值潜在客户档案，定期跟进资产配置与金融服务需求。\n· 产品调研与沟通支持：协助调研主流金融产品并整理资产配置方案，参与客户面谈 6 场，梳理客户财富管理核心诉求。\n· 跨部门协同转介：识别客户多元化金融需求，协调对公与零售等内部资源，完成跨部门业务转介 4 例。",
    tags: ["客户关系", "金融产品调研", "跨部门协同"]
  }
};

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const dialog = document.querySelector("#project-dialog");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "打开导航菜单");
  siteNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "打开导航菜单" : "关闭导航菜单");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus();
  }
});

const observedSections = document.querySelectorAll("#about, #experience, #skills, #contact");
if ("IntersectionObserver" in window) {
  const navigationObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === visible.target.id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }, { rootMargin: "-25% 0px -55%", threshold: [0, 0.2, 0.5] });
  observedSections.forEach((section) => navigationObserver.observe(section));
}

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const experience = experiences[button.dataset.project];
    if (!experience) return;
    document.querySelector("#dialog-type").textContent = `${experience.company} · ${experience.period}`;
    document.querySelector("#dialog-title").textContent = experience.role;
    document.querySelector("#dialog-description").textContent = experience.summary;
    document.querySelector("#dialog-detail").textContent = experience.detail;
    const tagContainer = document.querySelector("#dialog-tags");
    tagContainer.replaceChildren();
    experience.tags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      tagContainer.append(item);
    });
    dialog.showModal();
  });
});

function closeDialog() {
  dialog.close();
}

document.querySelector("#dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  const bounds = dialog.getBoundingClientRect();
  const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (clickedOutside) closeDialog();
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
