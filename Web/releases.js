const lightwardReleases = [
  {
    version: 21, title: "iPhone 横竖屏适配", date: "2.1",
    caption: "外屏查看富士山详情，内屏浏览南非样片点位",
    changes: [
      "为 iPhone 12 系列以来的直板机型调整布局。竖屏时搜索框利用整行空间，半展开时点位卡片与右侧按钮并排。",
      "完全展开列表或详情时，面板占满可用宽度，暂时隐藏快捷按钮。下滑收起后，按钮恢复。",
      "横屏时地图和信息栏左右并排，缩短列表和底部操作栏，避开摄像头及底部手势区域。",
      "电脑预览新增九组直板 iPhone 尺寸，可切换横竖屏。更新 iPhone Duo 内外屏比例，并在日志中并排展示两种形态。"
    ]
  },
  {
    version: 20, title: "Lightward 与内屏布局", date: "2026.12.31",
    caption: "内屏展开 · 搜索「2025年度样片」后的地图和点位列表",
    changes: [
      "应用更名为 Lightward。iOS 默认使用苹果地图，保留原有地图，并加入苹果原生卫星图层。",
      "顶部改用豆包搜索地点。单个明确结果可直接定位，多个候选可逐一选择。点位「问一问」继续使用 Muse。",
      "内外屏面板都能收起、半展开或完全展开。内屏拖动右栏边缘时显示宽度占比，松手后隐藏，双击可复位。",
      "修复调整栏宽时地图移动、左侧控件跳动和路线自动缩放的问题。横竖屏分别记忆栏宽，中断拖动不会覆盖上次确认的设置。",
      "路线可导出至苹果地图、Google 地图或高德地图，也可分享快照和链接。设置中新增可展开的图文更新日志。"
    ]
  },
  {
    version: 19, title: "Muse 联网搜索", date: "2026.12.18",
    caption: "搜索「南非样片日记」时的本地点位和 Muse 入口",
    changes: [
      "顶部 AI 搜索和点位「问一问」接入 Muse，支持按需联网查询。",
      "回答中区分联网状态，并在服务返回来源时提供可打开的参考链接。",
      "可在设置中添加、更换或删除密钥。未配置时仍能搜索本地点位、手动规划路线。"
    ]
  },
  {
    version: 18, title: "首个 iOS 测试版", date: "2026.12.18",
    caption: "内屏双栏 · 地图与 That Wānaka Tree 点位详情",
    changes: [
      "推出可通过 Xcode 安装的 iOS 测试工程，内置点位目录，不再需要电脑运行网页服务。",
      "外屏用底部面板查看详情，内屏并排显示地图与信息栏。半折时按折痕方向调整布局。",
      "支持通过系统分享面板保存路线图片，并提供多种屏幕形态的电脑预览。"
    ]
  },
  {
    version: 17, title: "官方空域查询", date: "2026.10.12",
    caption: "Tunnel View · FAA 数据查询及 NOTAM / TFR 入口",
    changes: [
      "美国点位可按坐标查询 FAA 无人机设施地图，查看与机场周边受控空域相关的提示。",
      "增加官方空域地图、航行通告（NOTAM）及临时飞行限制（TFR）查询入口。",
      "历史画面仅展示查询流程，不代表当前空域状态或飞行许可。"
    ]
  },
  {
    version: 16, title: "点位评分与补充", date: "2026.10.08",
    caption: "点位详情底部 · 四项评分与现场补充表单",
    changes: [
      "开放成片潜力、到达便利、人流友好、拍摄可执行四项评分，每项满分 5 分。",
      "可以单独评分、只写现场说明，或将两者一起提交。",
      "提交后更新综合分和评分数量，记录保存在当前浏览器。"
    ]
  },
  {
    version: 15, title: "无人机航拍信息", date: "2026.10.08",
    caption: "Tunnel View · 早期航拍信息卡，仅展示历史界面",
    changes: [
      "在点位详情中增加航拍卡片，列出限制区域、管理机构和许可说明。",
      "加入 DJI FlySafe、OpenAIP、当地空域图及许可申请入口。",
      "本版依据已有点位资料提供规划提示，未接入实时空域核验。"
    ]
  },
  {
    version: 14, title: "路线规划与收藏夹", date: "2026.08 至 10 月",
    caption: "南非海岸拍摄规划 · 前两站与分段直线距离",
    changes: [
      "可以多选点位生成路线，保存到「我的路线」，在地图上切换路线并查看连线。",
      "路线详情按站展示实景图、拍摄时间、地址和分段直线距离，支持导出 PNG 图片。",
      "可修改头像和昵称，新建收藏列表，或让地图只显示某个收藏夹内的点位。",
      "后续修订更换街道底图来源，修复本地打开时出现的密钥提示和 403 错误。"
    ]
  },
  {
    version: 13, title: "天气与影视飓风点位", date: "2026.08",
    caption: "Mount Fuji · 实景封面、拍摄日期与影视飓风标识",
    changes: [
      "地图加入当前位置标记。点位详情增加当地天气、未来七天预报、日出日落时间及天气网页入口。",
      "将星级改为紧凑的五分制数字评分，逐步加入「问一问」和顶部 AI 搜索。",
      "整理影视飓风巴西、南非和年度精选样片中的拍摄地点，补充实景封面、来源标识和对应视频链接。"
    ]
  },
  {
    version: 12, title: "不透明地球视图", date: "2026.08.06",
    caption: "卫星图层 · 地球正面的拍摄点位",
    changes: [
      "缩小地图后可旋转地球浏览不同地区，地球边缘采用蓝色天空与浅色过渡。",
      "修复地球背面的点位透过球体显示的问题，减少标记重叠。",
      "可在常规地图和卫星图层之间切换，使用缩放与回正按钮调整视角。"
    ]
  }
];

function releaseHistory(imageRoot = "assets/releases/") {
  return lightwardReleases.map(({version, title, date, caption, changes}) => `
    <details class="release-entry">
      <summary><b>V${version}</b><span>${title}<small>${version >= 18 ? "iOS 测试版" : "网页版"} · ${date}</small></span></summary>
      <div class="release-content">
        <figure>
          <div class="release-images">
            ${(version >= 18 ? [["frame"+version+"out", "外屏"], ["frame"+version+"in", "内屏"]] : [["v"+version, ""]]).map(([file,screen]) => `
              <button type="button" class="release-preview" aria-label="放大 V${version} ${screen}预览图" aria-haspopup="dialog">
                <img src="${imageRoot}${file}.jpg" alt="${screen} ${caption}" loading="lazy">
              </button>`).join("")}
          </div>
          <figcaption>${version >= 18 ? "Duo 内外屏模拟 · " : ""}${caption}</figcaption>
        </figure>
        <ul>${changes.map(text => `<li>${text}</li>`).join("")}</ul>
      </div>
    </details>`).join("");
}

document.addEventListener("click", event => {
  const preview = event.target.closest(".release-preview");
  if (!preview) return;
  const dialog = document.createElement("dialog");
  dialog.className = "release-viewer";
  dialog.setAttribute("aria-label", preview.getAttribute("aria-label"));
  dialog.innerHTML = '<form method="dialog"><button type="submit" aria-label="关闭预览">×</button></form>';
  const image = preview.querySelector("img").cloneNode();
  image.loading = "eager";
  dialog.append(image);
  dialog.addEventListener("close", () => dialog.remove(), {once:true});
  dialog.addEventListener("click", e => {
    if (e.target === dialog || e.target === image) dialog.close();
  });
  document.body.append(dialog);
  dialog.showModal();
});
