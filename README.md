<p align="center">
  <a href="https://ovo-pwp.github.io/campus-dashboard/"><img width="100%" src="docs/brand/cover.jpg" alt="双校区校园看板 · 校园生活与资源使用"></a>
</p>

<p align="center">
  <strong>双校区校园看板</strong>　·　HTML · CSS · JavaScript · SVG
</p>
<p align="center">
  <a href="https://ovo-pwp.github.io/campus-dashboard/"><strong>打开交互看板 ↗</strong></a>　·　
  <a href="docs/mobile.png">手机预览</a>　·　
  <a href="docs/analysis.md">分析说明</a>　·　
  <a href="#本地运行">本地运行</a>
</p>

以广西金融职业技术学院为场景，比较东、西两校区的食堂、图书馆、实训室、宿舍报修与系部人数。数据来自项目内置的估算与模拟样例，非校方发布。

| 学生总数 | 日均用餐 | 图书馆座位 | 学期报修 |
| :---: | :---: | :---: | :---: |
| **12,441 人** | **9,230 人次** | **800 座** | **661 次** |

[![双校区校园看板桌面看板，点击进入互动页面](docs/dashboard.png)](https://ovo-pwp.github.io/campus-dashboard/)

## 学期末，两边的图书馆有多忙？

第 18 个教学周，东校区自习上座率为 **92%**，西校区为 **88%**。切换到周末，两校区分别为 50% 和 42%。日均与单周数据的统计范围不同。

| 学期样例 | 东校区 | 西校区 |
| --- | ---: | ---: |
| 在校学生 | 7,162 人 | 5,279 人 |
| 食堂日均用餐 | 5,420 人次 | 3,810 人次 |
| 图书馆座位 | 500 座 | 300 座 |
| 图书馆日均上座率 | 72% | 58% |
| 宿舍报修 | 350 次 | 311 次 |
| 平均报修响应 | 5.2 小时 | 6.5 小时 |

## 校区大小会影响判断吗？

按工单总数看，东校区更多。切到「每千人」后，东校区每千名学生约有 **48.9 次**报修，西校区为 **58.9 次**。同一名学生可能多次报修，因此这个指标描述的是相对工单量。总览页可以下载包含三种口径的 CSV 对照表。

## 数据与方法

[双校区总览](https://ovo-pwp.github.io/campus-dashboard/)　·　[东校区详情](https://ovo-pwp.github.io/campus-dashboard/dong.html)　·　[西校区详情](https://ovo-pwp.github.io/campus-dashboard/xi.html)

分校区页面保留每日 14 个时段、18 个教学周、实训室利用率、报修分类、系部人数和食堂窗口等候表。图表支持触摸选点、左右方向键与表格读数。

## 本地运行

下载完整仓库，保留 `assets/` 和 `docs/brand/`，双击 [index.html](index.html) 即可浏览。页面使用原生 JavaScript 和 SVG，无需安装依赖。

也可在仓库根目录启动仅本机可访问的静态服务。

```bash
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本机看板](http://127.0.0.1:8000/)，通过顶部导航在三个页面之间切换。

如需核对人数、18 周序列和导出值，安装 Node.js 20 或以上版本后运行 `node --test`。

[数据样例](assets/data.js) · [换算公式](assets/indicators.js) · [图表与交互](assets/campus.js) · [页面样式](assets/campus.css) · [数据说明](docs/analysis.md)

---

**数据分析作品**　·　[共享单车](https://github.com/ovo-pwp/bike-share-analysis)　/　[销售预测](https://github.com/ovo-pwp/sales-forecasting)　/　[客户分层](https://github.com/ovo-pwp/ecommerce-analytics)　/　**校园看板**

[![自动测试](https://github.com/ovo-pwp/campus-dashboard/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/ovo-pwp/campus-dashboard/actions/workflows/verify.yml)

<sub>MIT · OVO-PWP</sub>
