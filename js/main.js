// 广西金融职业技术学院（GFVC）· 校园数据看板
// 图表类型：折线图(line) / 柱状图(bar) / 饼图(pie) / 雷达图(radar) / 环形图(doughnut) / 极区图(polarArea)
// 数据来源：参考学校 2025 年度职业教育质量报告、百科公开信息（学生规模 1.2 万余人 / 6 大教学系 / 45 个专业方向）
//       —— 本看板为模拟展示用途，数据比例做合理估算，不代表真实统计值。

const PALETTE = {
    primary: "#6b2e5f",       // 深紫金（广西金职院校色氛围）
    secondary: "#8c3d7a",
    tertiary: "#a85596",
    accent: "#c97db8",
    light: "#e6b6da",
    pale: "#f6e3f0",
    gold:  "#c99a3b",         // 金融-金色
    green: "#4a8d6c",         // 会计-墨绿
    blue:  "#3a6ea5",         // 投资/保险-商务蓝
    teal:  "#2f8f8c",         // 信息技术-青
    orange:"#d77a3b",         // 经济管理-活力橙
    red:   "#c14c4c",         // 旅游/服务-朱红
};

const BASE_OPTIONS = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            labels: { font: { size: 12 }, color: "#333", padding: 10, usePointStyle: true },
        },
        tooltip: {
            backgroundColor: "rgba(107, 46, 95, 0.92)",
            titleFont: { size: 13, weight: "bold" },
            bodyFont: { size: 12 },
            padding: 10,
            cornerRadius: 6,
            borderColor: "#fff",
            borderWidth: 1,
        },
    },
    animation: { duration: 900, easing: "easeOutQuart" },
};

document.addEventListener("DOMContentLoaded", function () {

    // ============================================================
    // 1. 折线图 (line) —— 东西校区食堂月度满意度
    //    东校区：大学东路 91 号 / 西校区：大学西路 168 号
    // ============================================================
    const canteenCtx = document.getElementById("canteenChart");
    if (canteenCtx) {
        new Chart(canteenCtx.getContext("2d"), {
            type: "line",
            data: {
                labels: ["3月", "4月", "5月", "6月", "9月", "10月", "11月", "12月"],
                datasets: [
                    {
                        label: "东校区食堂",
                        data: [4.1, 4.0, 4.2, 3.9, 4.0, 4.3, 4.2, 4.4],
                        borderColor: PALETTE.primary,
                        backgroundColor: `${PALETTE.primary}33`,
                        tension: 0.4,
                        fill: true,
                        pointRadius: 4,
                        pointBackgroundColor: PALETTE.primary,
                        pointHoverRadius: 6,
                        borderWidth: 2.2,
                    },
                    {
                        label: "西校区食堂",
                        data: [3.9, 3.9, 4.0, 4.1, 4.2, 4.4, 4.3, 4.5],
                        borderColor: PALETTE.gold,
                        backgroundColor: `${PALETTE.gold}33`,
                        tension: 0.4,
                        fill: true,
                        pointRadius: 4,
                        pointBackgroundColor: PALETTE.gold,
                        pointHoverRadius: 6,
                        borderWidth: 2.2,
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                scales: {
                    y: { min: 3.5, max: 5, title: { display: true, text: "满意度（满分 5 分）" } },
                    x: { title: { display: true, text: "月份（学年内）" } },
                },
            },
        });
    }

    // ============================================================
    // 2. 柱状图 (bar) —— 图书馆周度使用率（三大功能区）
    //    馆藏：纸质图书 26.44 万册 / 电子图书 14.85 万册
    // ============================================================
    const libraryCtx = document.getElementById("libraryChart");
    if (libraryCtx) {
        new Chart(libraryCtx.getContext("2d"), {
            type: "bar",
            data: {
                labels: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
                datasets: [
                    {
                        label: "自习阅览区",
                        data: [72, 78, 82, 85, 76, 58, 48],
                        backgroundColor: `${PALETTE.primary}cc`,
                        borderRadius: 4,
                        borderSkipped: false,
                    },
                    {
                        label: "纸质图书借阅",
                        data: [45, 52, 55, 60, 50, 40, 32],
                        backgroundColor: `${PALETTE.gold}cc`,
                        borderRadius: 4,
                        borderSkipped: false,
                    },
                    {
                        label: "电子资源 / 数字阅览",
                        data: [58, 62, 68, 70, 65, 72, 78],
                        backgroundColor: `${PALETTE.blue}cc`,
                        borderRadius: 4,
                        borderSkipped: false,
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                scales: {
                    y: { max: 100, title: { display: true, text: "使用率 / 活跃度 (%)" } },
                    x: { title: { display: true, text: "星期" } },
                },
            },
        });
    }

    // ============================================================
    // 3. 饼图 (pie) —— 六大教学系学生占比
    //    学校 12000+ 人，按金融/会计龙头 → 信息技术、经管次之 → 投保、旅游 合理估算
    // ============================================================
    const collegePieCtx = document.getElementById("collegePieChart");
    if (collegePieCtx) {
        new Chart(collegePieCtx.getContext("2d"), {
            type: "pie",
            data: {
                labels: [
                    "金融系",
                    "会计系",
                    "经济管理系",
                    "信息技术系",
                    "投资与保险系",
                    "旅游管理系",
                ],
                datasets: [
                    {
                        label: "在校生人数占比",
                        data: [26, 24, 17, 15, 11, 7],
                        backgroundColor: [
                            PALETTE.primary,
                            PALETTE.green,
                            PALETTE.orange,
                            PALETTE.teal,
                            PALETTE.blue,
                            PALETTE.red,
                        ],
                        borderColor: "#fff",
                        borderWidth: 2.5,
                        hoverOffset: 14,
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                plugins: {
                    ...BASE_OPTIONS.plugins,
                    tooltip: {
                        ...BASE_OPTIONS.plugins.tooltip,
                        callbacks: {
                            label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%（约 ${Math.round(ctx.parsed * 120)} 人）`,
                        },
                    },
                },
            },
        });
    }

    // ============================================================
    // 4. 雷达图 (radar) —— 金融类学生核心能力画像
    //    对比：全校高职生平均 vs 技能大赛获奖 / 优秀毕业生代表
    // ============================================================
    const radarCtx = document.getElementById("radarChart");
    if (radarCtx) {
        new Chart(radarCtx.getContext("2d"), {
            type: "radar",
            data: {
                labels: [
                    "学业成绩",
                    "专业技能（点钞/传票/做账）",
                    "财经金融素养",
                    "实训实操表现",
                    "职业资格证书",
                    "团队协作沟通",
                ],
                datasets: [
                    {
                        label: "全校学生平均",
                        data: [80, 72, 70, 68, 65, 78],
                        borderColor: PALETTE.primary,
                        backgroundColor: `${PALETTE.primary}33`,
                        pointBackgroundColor: PALETTE.primary,
                        pointRadius: 4,
                        borderWidth: 2,
                    },
                    {
                        label: "金融/会计技能大赛获奖生",
                        data: [92, 95, 88, 96, 90, 86],
                        borderColor: PALETTE.gold,
                        backgroundColor: `${PALETTE.gold}33`,
                        pointBackgroundColor: PALETTE.gold,
                        pointRadius: 4,
                        borderWidth: 2,
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        beginAtZero: true,
                        pointLabels: { font: { size: 11 } },
                        ticks: { stepSize: 20, backdropColor: "transparent", showLabelBackdrop: false },
                        grid: { color: "#00000018" },
                    },
                },
            },
        });
    }

    // ============================================================
    // 5. 环形图 (doughnut) —— 校园文化 & 职业活动参与分布
    //    结合校训与学校金融特色：技能大赛、银行实训、红色金融、文体艺术、志愿、社团
    // ============================================================
    const activityCtx = document.getElementById("activityChart");
    if (activityCtx) {
        new Chart(activityCtx.getContext("2d"), {
            type: "doughnut",
            data: {
                labels: [
                    "金融/会计技能大赛",
                    "银行/证券订单班实训",
                    "红色金融 / 征信文化讲座",
                    "校园文体艺术节",
                    "志愿服务 & 社会实践",
                    "社团 & 兴趣活动",
                ],
                datasets: [
                    {
                        label: "活动参与人次占比",
                        data: [22, 20, 14, 18, 13, 13],
                        backgroundColor: [
                            PALETTE.primary,
                            PALETTE.green,
                            PALETTE.red,
                            PALETTE.teal,
                            PALETTE.orange,
                            PALETTE.blue,
                        ],
                        borderColor: "#fff",
                        borderWidth: 2.5,
                        hoverOffset: 10,
                        cutout: "58%",
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                plugins: {
                    ...BASE_OPTIONS.plugins,
                    tooltip: {
                        ...BASE_OPTIONS.plugins.tooltip,
                        callbacks: {
                            label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%`,
                        },
                    },
                },
            },
        });
    }

    // ============================================================
    // 6. 极区图 (polarArea) —— 热门专业在校生规模
    //    选取 6 个学校官方高频提及的骨干专业（金融/会计龙头，金融科技/大数据热门方向）
    // ============================================================
    const polarCtx = document.getElementById("polarChart");
    if (polarCtx) {
        new Chart(polarCtx.getContext("2d"), {
            type: "polarArea",
            data: {
                labels: [
                    "金融服务与管理",
                    "大数据与会计",
                    "金融科技应用",
                    "财富管理",
                    "电子商务（跨境）",
                    "大数据技术",
                ],
                datasets: [
                    {
                        label: "在校生规模估算（人）",
                        data: [1680, 1560, 1080, 980, 920, 860],
                        backgroundColor: [
                            `${PALETTE.primary}cc`,
                            `${PALETTE.green}cc`,
                            `${PALETTE.teal}cc`,
                            `${PALETTE.blue}cc`,
                            `${PALETTE.orange}cc`,
                            `${PALETTE.tertiary}cc`,
                        ],
                        borderColor: "#fff",
                        borderWidth: 2,
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                scales: {
                    r: {
                        beginAtZero: true,
                        ticks: { backdropColor: "transparent", showLabelBackdrop: false },
                    },
                },
                plugins: {
                    ...BASE_OPTIONS.plugins,
                    tooltip: {
                        ...BASE_OPTIONS.plugins.tooltip,
                        callbacks: {
                            label: (ctx) => ` ${ctx.label}: 约 ${ctx.parsed.r} 人`,
                        },
                    },
                },
            },
        });
    }
});
