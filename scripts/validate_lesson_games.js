const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const browser = { location: { pathname: "/index.html", href: "" }, alert() {} };
const context = { window: browser, console };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "course_data.js"), "utf8"), context, { filename: "course_data.js" });
vm.runInContext(fs.readFileSync(path.join(root, "learning_data.js"), "utf8"), context, { filename: "learning_data.js" });

const learning = browser.HKDSE_ICT_LEARNING;
const platform = browser.HKDSE_ICT;
const errors = [];
const lessonItems = platform.sections
    .filter(section => section.kind === "course")
    .flatMap(section => section.items);

const normaliseFormula = value => String(value || "")
    .trim()
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, "")
    .toUpperCase();
const normaliseSQL = value => String(value || "")
    .replace(/--.*$/gm, " ")
    .replace(/;/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();

const seenTypes = new Set();

lessonItems.forEach(item => {
    const id = item.id;
    const game = learning?.pages?.[id]?.game;
    if (!game) {
        errors.push(`${id} 缺少遊戲資料。`);
        return;
    }
    if (!game.type) {
        errors.push(`${id} 遊戲缺少 type。`);
        return;
    }
    seenTypes.add(game.type);

    const html = fs.readFileSync(path.join(root, item.file), "utf8");
    if (!html.includes("learning_data.js?v=")) errors.push(`${item.file} 未載入 learning_data.js。`);
    if (!html.includes("lesson_companion.js?v=")) errors.push(`${item.file} 未載入 lesson_companion.js。`);

    if (game.type === "formula-detective") {
        game.missions.forEach((mission, index) => {
            if (!mission.acceptable.some(answer => normaliseFormula(answer) === normaliseFormula(mission.answer))) {
                errors.push(`${id} 公式關卡 ${index + 1} 的標準答案無法通過檢查。`);
            }
        });
    } else if (game.type === "network-builder") {
        const ids = game.devices.map(device => device.id);
        if (new Set(ids).size !== ids.length) errors.push(`${id} 有重複硬件識別碼。`);
        game.slots.forEach(slot => {
            if (!ids.includes(slot.answer)) errors.push(`${id} 的位置 ${slot.id} 沒有有效答案。`);
        });
    } else if (game.type === "trace-debugger") {
        game.trace.forEach((step, index) => {
            if (index && step.expectedCount < game.trace[index - 1].expectedCount) {
                errors.push(`${id} 追蹤步驟 ${index + 1} 的 count 倒退。`);
            }
        });
        if (game.trace.at(-1)?.expectedCount !== 2) errors.push(`${id} 的錯誤示例應以 count = 2 結束。`);
    } else if (game.type === "sql-missions") {
        game.missions.forEach((mission, index) => {
            const canonical = normaliseSQL(mission.canonical);
            const missing = mission.requiredTokens.filter(token => !canonical.includes(normaliseSQL(token)));
            if (missing.length) errors.push(`${id} SQL 任務 ${index + 1} 的參考查詢未通過自身檢查：${missing.join("、")}`);
        });
    } else if (game.type === "cpu-cycle-race" || game.type === "algorithm-arena" || game.type === "scenario-quest") {
        if (!Array.isArray(game.rounds) || !game.rounds.length) {
            errors.push(`${id} 缺少遊戲回合。`);
        } else {
            game.rounds.forEach((round, index) => {
                if (!Number.isInteger(round.answerIndex) || round.answerIndex < 0 || round.answerIndex >= round.options.length) {
                    errors.push(`${id} 競技回合 ${index + 1} 的答案索引無效。`);
                }
            });
        }
    } else if (game.type === "cyber-defense") {
        if (!Array.isArray(game.waves) || !game.waves.length) {
            errors.push(`${id} 缺少防禦波次。`);
        } else {
            game.waves.forEach((wave, index) => {
                if (!Number.isInteger(wave.answerIndex) || wave.answerIndex < 0 || wave.answerIndex >= wave.options.length) {
                    errors.push(`${id} 攻擊波 ${index + 1} 的答案索引無效。`);
                }
            });
        }
    } else if (game.type === "sequence-lab") {
        if (!Array.isArray(game.steps) || game.steps.length < 3) {
            errors.push(`${id} 排序實驗室至少需要 3 個步驟。`);
        } else {
            const stepIds = game.steps.map(step => step.id);
            if (new Set(stepIds).size !== stepIds.length) errors.push(`${id} 排序實驗室有重複步驟識別碼。`);
            game.steps.forEach((step, index) => {
                if (!step.label || !step.detail) errors.push(`${id} 排序步驟 ${index + 1} 缺少標題或說明。`);
            });
        }
    } else if (game.type === "concept-match") {
        if (!Array.isArray(game.pairs) || game.pairs.length < 3) {
            errors.push(`${id} 概念配對至少需要 3 組配對。`);
        } else {
            const pairIds = game.pairs.map(pair => pair.id);
            if (new Set(pairIds).size !== pairIds.length) errors.push(`${id} 概念配對有重複識別碼。`);
            game.pairs.forEach((pair, index) => {
                if (!pair.left || !pair.right || !pair.explanation) errors.push(`${id} 概念配對 ${index + 1} 缺少題幹、配對項或解說。`);
            });
        }
    } else {
        errors.push(`${id} 使用未支援的遊戲類型：${game.type}`);
    }
});

const companion = fs.readFileSync(path.join(root, "assets/js/lesson_companion.js"), "utf8");
const gameScript = fs.readFileSync(path.join(root, "assets/js/lesson_games.js"), "utf8");
const gameStyle = fs.readFileSync(path.join(root, "assets/css/lesson-games.css"), "utf8");
[
    ["data-lesson-game-root", "學習助手缺少遊戲掛載點。"],
    ["lesson-games.css?v=3", "學習助手沒有載入遊戲樣式。"],
    ["lesson_games.js?v=3", "學習助手沒有載入遊戲程式。"]
].forEach(([needle, message]) => {
    if (!companion.includes(needle)) errors.push(message);
});
seenTypes.forEach(type => {
    if (!gameScript.includes(`"${type}"`)) errors.push(`遊戲程式缺少 ${type} renderer。`);
});
if (!gameScript.includes("hkdse-ict-lesson-games-v1")) errors.push("遊戲程式缺少本機最佳紀錄鍵。");
if (!gameStyle.includes("@media (max-width: 620px)")) errors.push("遊戲樣式缺少手機版面。");
if (!gameStyle.includes("@media (prefers-reduced-motion: reduce)")) errors.push("遊戲樣式缺少 reduced-motion 支援。");

if (errors.length) {
    console.error(`課題遊戲驗證失敗（${errors.length} 項）：`);
    errors.forEach(error => console.error(`- ${error}`));
    process.exitCode = 1;
} else {
    console.log(`課題遊戲驗證通過：全站 ${lessonItems.length}/${lessonItems.length} 課互動遊戲（${seenTypes.size} 種互動引擎）已接入課題頁，答案索引及參考答案有效，手機及 reduced-motion 樣式齊備。`);
}
