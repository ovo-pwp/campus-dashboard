// 校园数据看板 - 基于 Chart.js 的 6 种图表类型
// 图表类型：折线图(line) / 柱状图(bar) / 饼图(pie) / 雷达图(radar) / 环形图(doughnut) / 极区图(polarArea)

const PALETTE = {
    primary: "#4a1942",
    secondary: "#6b2d5b",
    tertiary: "#8b4585",
    accent: "#ab6db0",
    light: "#cbaedc",
    pale: "#e8d5f0",
    blue: "#4e79a7",
    green: "#59a14f",
    orange: "#f28e2b",
    red: "#e15759",
    teal: "#76b7b2",
    yellow: "#edc948",
};

const BASE_OPTIONS = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            labels: { font: { size: 12 }, color: "#333", padding: 10 },
        },
        tooltip: {
            backgroundColor: "rgba(74, 25, 66, 0.9)",
            titleFont: { size: 13 },
            bodyFont: { size: 12 },
            padding: 10,
            cornerRadius: 6,
        },
    },
};

document.addEventListener("DOMContentLoaded", function () {
    // ============================================================
    // 1. 折线图 (line) - 食堂满意度月度趋势
    // ============================================================
    const canteenCtx = document.getElementById("canteenChart");
    if (canteenCtx) {
        new Chart(canteenCtx.getContext("2d"), {
            type: "line",
            data: {
                labels: ["1月", "2月", "3月", "4月", "5月", "6月", "9月", "10月", "11月", "12月"],
                datasets: [
                    {
                        label: "一食堂",
                        data: [4.1, 4.0, 4.2, 4.0, 4.3, 3.8, 4.1, 4.2, 4.4, 4.3],
                        borderColor: PALETTE.primary,
                        backgroundColor: `${PALETTE.primary}33`,
                        tension: 0.4,
                        fill: true,
                        pointRadius: 4,
                        pointBackgroundColor: PALETTE.primary,
                        borderWidth: 2,
                    },
                    {
                        label: "二食堂",
                        data: [3.9, 3.8, 4.0, 4.1, 3.9, 4.0, 4.2, 4.3, 4.2, 4.4],
                        borderColor: PALETTE.blue,
                        backgroundColor: `${PALETTE.blue}33`,
                        tension: 0.4,
                        fill: true,
                        pointRadius: 4,
                        pointBackgroundColor: PALETTE.blue,
                        borderWidth: 2,
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                scales: {
                    y: { min: 3, max: 5, title: { display: true, text: "满意度（满分5分）" } },
                    x: { title: { display: true, text: "月份" } },
                },
            },
        });
    }

    // ============================================================
    // 2. 柱状图 (bar) - 图书馆周使用率
    // ============================================================
    const libraryCtx = document.getElementById("libraryChart");
    if (libraryCtx) {
        new Chart(libraryCtx.getContext("2d"), {
            type: "bar",
            data: {
                labels: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
                datasets: [
                    {
                        label: "自习区",
                        data: [65, 72, 78, 80, 70, 55, 45],
                        backgroundColor: `${PALETTE.primary}cc`,
                        borderRadius: 4,
                        borderSkipped: false,
                    },
                    {
                        label: "借阅区",
                        data: [50, 55, 62, 65, 58, 40, 35],
                        backgroundColor: `${PALETTE.blue}cc`,
                        borderRadius: 4,
                        borderSkipped: false,
                    },
                    {
                        label: "电子阅览区",
                        data: [40, 48, 55, 60, 52, 65, 70],
                        backgroundColor: `${PALETTE.teal}cc`,
                        borderRadius: 4,
                        borderSkipped: false,
                    },
                ],
            },
            options: {
                ...BASE_OPTIONS,
                scales: {
                    y: { max: 100, title: { display: true, text: "使用率 (%)" } },
                    x: { title: { display: true, text: "星期" } },
                },
            },
        });
    }

    // ============================================================
    // 3. 饼图 (pie) - 各学院学生占比
    // ============================================================
    const collegePieCtx = document.getElementById("collegePieChart");
    if (collegePieCtx) {
        new Chart(collegePieCtx.getContext("2d"), {
            type: "pie",
            data: {
                labels: ["计算机学院", "经济管理学院", "外国语学院", "机械工程学院", "艺术设计学院", "其他"],
                datasets: [
                    {
                        label: "学生人数占比 (%)",
                        data: [28, 22, 15, 18, 10, 7],
                        backgroundColor: [
                            PALETTE.primary,
                            PALETTE.blue,
                            PALETTE.green,
                            PALETTE.orange,
                            PALETTE.red,
                            PALETTE.tertiary,
                        ],
                        borderColor: "#fff",
                        borderWidth: 2,
                        hoverOffset: 10,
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
    // 4. 雷达图 (radar) - 学生综合素质评分
    // ============================================================
    const radarCtx = document.getElementById("radarChart");
    if (radarCtx) {
        new Chart(radarCtx.getContext("2d"), {
            type: "radar",
            data: {
                labels: ["学业成绩", "社会实践", "科研创新", "文体活动", "志愿服务", "团队协作"],
                datasets: [
                    {
                        label: "大三学生（平均）",
                        data: [85, 72, 68, 75, 60, 82],
                        borderColor: PALETTE.primary,
                        backgroundColor: `${PALETTE.primary}33`,
                        pointBackgroundColor: PALETTE.primary,
                        pointRadius: 4,
                        borderWidth: 2,
                    },
                    {
                        label: "优秀学生代表",
                        data: [95, 88, 90, 85, 82, 92],
                        borderColor: PALETTE.orange,
                        backgroundColor: `${PALETTE.orange}33`,
                        pointBackgroundColor: PALETTE.orange,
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
                        ticks: { stepSize: 20, backdropColor: "transparent" },
                    },
                },
            },
        });
    }

    // ============================================================
    // 5. 环形图 (doughnut) - 校园活动参与分布
    // ============================================================
    const activityCtx = document.getElementById("activityChart");
    if (activityCtx) {
        new Chart(activityCtx.getContext("2d"), {
            type: "doughnut",
            data: {
                labels: ["学术讲座", "体育运动", "文艺活动", "志愿服务", "竞赛培训", "社团活动"],
                datasets: [
                    {
                        label: "参与人数占比",
                        data: [30, 22, 18, 12, 10, 8],
                        backgroundColor: [
                            PALETTE.primary,
                            PALETTE.green,
                            PALETTE.tertiary,
                            PALETTE.orange,
                            PALETTE.red,
                            PALETTE.teal,
                        ],
                        borderColor: "#fff",
                        borderWidth: 2,
                        hoverOffset: 8,
                        cutout: "55%",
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
    // 6. 极区图 (polarArea) - 专业方向选修人数
    // ============================================================
    const polarCtx = document.getElementById("polarChart");
    if (polarCtx) {
        new Chart(polarCtx.getContext("2d"), {
            type: "polarArea",
            data: {
                labels: ["人工智能", "数据科学", "网络安全", "软件工程", "物联网", "数字媒体"],
                datasets: [
                    {
                        label: "选修人数",
                        data: [320, 280, 210, 260, 180, 150],
                        backgroundColor: [
                            `${PALETTE.primary}cc`,
                            `${PALETTE.blue}cc`,
                            `${PALETTE.green}cc`,
                            `${PALETTE.tertiary}cc`,
                            `${PALETTE.orange}cc`,
                            `${PALETTE.red}cc`,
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
                        ticks: { backdropColor: "transparent" },
                    },
                },
            },
        });
    }
});
