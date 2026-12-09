# 数学（三）模拟试卷

这是一个由题库数据驱动的模拟试卷页面。页面本身保持不变；新增题目后，只需运行组卷脚本。

## 目录

```text
exam/
├── index.html                 # 固定展示页面
├── styles.css                # 页面与打印样式
├── app.js                    # 试卷渲染与交互
├── data/
│   ├── question-bank.mjs     # 汇总所有每日批次
│   └── question-bank-YYYY-MM-DD.mjs # 每日新增题库批次
├── papers/
│   ├── YYYY-MM-DD.json       # 生成后的试卷快照
│   ├── index.json            # 自动生成的试卷索引
│   └── all-papers.js         # 自动生成的浏览器数据包
└── scripts/
    └── generate-paper.mjs    # 自动组卷脚本
```

## 每日扩充流程

1. 新建或更新当天批次文件，例如 `data/question-bank-2026-12-09.mjs`，保证 `id` 唯一。
2. 在 `data/question-bank.mjs` 中导入该批次并加入汇总数组。
3. 运行：

   ```bash
   node scripts/generate-paper.mjs --date YYYY-MM-DD
   ```

4. 打开 `index.html` 查看、切换和打印试卷。

需要覆盖同日旧试卷时：

```bash
node scripts/generate-paper.mjs --date YYYY-MM-DD --force
```

## 组卷规则

- 总分 150 分，考试时间 180 分钟。
- 单项选择题 10 题，每题 5 分，共 50 分。
- 填空题 6 题，每题 5 分，共 30 分。
- 解答题 6 题，共 70 分。
- 微积分 90 分、线性代数 30 分、概率论与数理统计 30 分。
- 组卷脚本会读取现有试卷，排除已经使用过的题目 ID。
- 组卷脚本还会对题干生成规范化指纹，阻止同一题干换 ID 后再次进入试卷。
- 如果某个板块的可用题量不足，脚本会停止并报告还需要补充的题数。

## 页面输出

- 试卷不设封面，正文固定为 4 张 A4 页面。
- 第 1 页为选择题 1-5；第 2 页为选择题 6-10 和填空题 11；第 3 页为填空题 12-16 和解答题 17-18；第 4 页为解答题 19-22。
- 答案与试卷内容分离，显示和打印时不限制页数。

## 难度校准

- `/Users/dolbydot/dot-mono/math/target/instructions.md` 用于确定考试范围、题型和分值结构，不单独作为难度基准。
- `/Users/dolbydot/dot-mono/math/target/` 中用户提供的全部 PDF 都是难度样本。
- 扩充题库前应先查看参考 PDF 的题目分布、运算深度、综合程度和解答题长度。
- 后续新增 PDF 时，默认继续保留旧参考卷，以整个参考集共同校准难度并避免题目重复。

## 题目格式

每题至少包含：

```js
{
  id: "唯一 ID",
  subject: "calculus | linear-algebra | probability",
  topic: "考点",
  difficulty: "难度",
  type: "choice | fill | solution",
  stem: String.raw`题干 TeX/HTML`,
  answer: String.raw`标准答案`,
  solution: {
    general: [String.raw`通用解法`],
    quick: String.raw`可选的快捷方法`
  }
}
```

选择题另需 `options`（恰好四项）和 `answerIndex`（0 到 3）。

## 当前答案校验要求

- 每个计算题至少核对一种通用解法。
- 如存在更快的特殊方法，同时写入 `solution.quick`。
- 新题加入后，应检查函数定义域、积分奇点、级数收敛域和方程通解范围。
- 生成后的 `papers/*.json` 是历史快照，不应手工修改。
