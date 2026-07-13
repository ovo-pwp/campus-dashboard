// 校园数据看板 - 图表初始化

document.addEventListener("DOMContentLoaded", function () {
    // 食堂满意度月度趋势
    const canteenCtx = document.getElementById("canteenChart");
    if (canteenCtx) {
        new Chart(canteenCtx.getContext("2d"), {
            type: "line",
            data: {
                labels: ["3月", "4月", "5月", "6月", "9月", "10月", "11月", "12月"],
                datasets: [{
                    label: "满意度评分",
                    data: [4.2, 4.0, 4.3, 3.8, 4.1, 4.5, 4.4, 4.6],
                    borderColor: "#4a1942",
                    tension: 0.3,
                    fill: false,
                }],
            },
            options: {
                responsive: true,
                scales: { y: { min: 3, max: 5 } },
            },
        });
    }

    // 图书馆周使用率
    const libraryCtx = document.getElementById("libraryChart");
    if (libraryCtx) {
        new Chart(libraryCtx.getContext("2d"), {
            type: "bar",
            data: {
                labels: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
                datasets: [{
                    label: "使用率 (%)",
                    data: [65, 72, 78, 80, 70, 55, 45],
                    backgroundColor: "rgba(74, 25, 66, 0.6)",
                }],
            },
            options: {
                responsive: true,
                scales: { y: { max: 100 } },
            },
        });
    }

    // 校园活动参与分布
    const activityCtx = document.getElementById("activityChart");
    if (activityCtx) {
        new Chart(activityCtx.getContext("2d"), {
            type: "doughnut",
            data: {
                labels: ["学术讲座", "体育运动", "文艺活动", "志愿服务", "其他"],
                datasets: [{
                    data: [35, 25, 20, 12, 8],
                    backgroundColor: [
                        "#4a1942", "#6b2d5b", "#8b4585", "#ab6db0", "#cbaedc",
                    ],
                }],
            },
            options: {
                responsive: true,
            },
        });
    }
});
