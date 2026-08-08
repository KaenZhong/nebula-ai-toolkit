import { ToolType } from '@/types';

const responseTemplates: Record<ToolType, Record<string, (input: string) => string>> = {
  writing: {
    '文章写作': (input) => `# ${input}

在当今快速发展的时代，${input}已经成为了人们热议的话题。本文将从多个维度深入探讨这一主题，帮助读者建立全面的认知。

## 一、背景与现状

${input}并非凭空出现，它是时代发展的必然产物。随着技术的进步和社会的演变，人们对于这一领域的关注度日益提升。据相关数据显示，近年来相关领域的研究成果呈现出爆发式增长的态势，这充分说明了其重要性和发展潜力。

从全球范围来看，各国都在积极布局相关产业，投入大量资源进行研发和创新。这种竞争态势既带来了挑战，也孕育着巨大的机遇。

## 二、核心价值与意义

${input}的核心价值体现在以下几个方面：

首先，它能够显著提升效率。通过引入新的方法和技术，传统的工作流程得到了优化，人力成本大幅降低，产出质量却得到了提升。

其次，它推动了创新发展。在${input}的驱动下，各个领域都在发生深刻的变革，新的商业模式和应用场景不断涌现。

最后，它促进了社会进步。${input}的普及让更多人能够享受到技术进步带来的红利，有助于缩小数字鸿沟，推动社会公平发展。

## 三、面临的挑战

尽管${input}发展势头迅猛，但我们也必须清醒地认识到，它仍然面临着诸多挑战：

**技术层面**：核心技术仍有待突破，部分关键领域还存在"卡脖子"问题。
**人才层面**：专业人才短缺，培养体系尚不完善。
**伦理层面**：相关的法律法规和伦理规范还需要进一步健全。

## 四、未来展望

展望未来，${input}的发展前景令人期待。随着技术的不断成熟和应用场景的持续拓展，我们有理由相信，它将在更多领域发挥重要作用，深刻改变人们的生活方式和工作模式。

让我们共同期待${input}在未来绽放出更加耀眼的光芒！

---
*本文由 AI 智能生成，仅供参考和启发*`,

    '段落扩写': (input) => `${input}

这段话所蕴含的深意远不止表面那么简单。让我们进一步展开来谈——

从更深层次来看，${input}反映了当代社会发展的一个重要趋势。在这个信息爆炸的时代，人们对于知识和智慧的渴求从未停止。每一个观点的背后，都承载着丰富的历史积淀和文化内涵。

具体而言，这一观点可以从三个维度来理解：

第一，从个体层面来看，它关乎每个人的成长与发展。在快节奏的现代生活中，我们常常忙于应付各种事务，却很少停下来思考自己真正想要的是什么。${input}恰恰提醒我们，要保持独立思考的能力，不随波逐流。

第二，从社会层面来看，它折射出整个时代的精神风貌。当越来越多的人开始关注这一话题时，说明社会整体的认知水平在提升，人们对于美好生活的向往在增强。

第三，从未来层面来看，它预示着一种发展方向。站在时代的十字路口，选择什么样的道路，决定了我们将走向何方。${input}为我们提供了一种思考框架，帮助我们更好地面对不确定性。

总而言之，这段话虽然简短，却字字珠玑，值得我们反复品味和深思。`,

    '风格转换': (input) => `【原文】
${input}

【文艺风】
${input}这事儿啊，说起来还真有些意思。就像春日里的一缕微风，轻轻拂过心间，留下淡淡的芬芳。人生在世，不就是在这样的点点滴滴中，慢慢品味出生活的真谛么？

【学术风】
关于${input}这一命题，学术界已开展了广泛而深入的研究。从现有文献来看，学界普遍认为这一现象具有重要的理论价值和实践意义。本文将从多学科视角出发，对其进行系统的分析和探讨。

【幽默风】
说到${input}，我可就不困了啊！这玩意儿简直就是当代人的快乐源泉（也可能是噩梦）。不过话说回来，谁的生活还没点儿${input}呢？看淡点，笑一笑，事情总会过去的～

【商务风】
就${input}事宜，我方经审慎研究，现提出如下意见：该事项具有战略重要性，建议纳入核心议题，组织专项小组进行深入调研，形成可行性报告后再行决策。

【古风】
盖${input}者，非一朝一夕之功也。古来圣贤皆有云："不积跬步，无以至千里。" 愿君共勉之，方能成大事焉。`,

    '邮件撰写': (input) => `主题：关于${input}的相关事宜

尊敬的XX：

您好！

感谢您一直以来的支持与信任。就${input}相关事宜，现与您沟通如下：

一、背景说明
近期我们关注到${input}的重要性日益凸显，为了更好地推进相关工作，特此函告。

二、具体内容
经过团队的深入研究和讨论，我们认为在${input}方面有以下几点需要重点关注：
1. 明确目标与方向，确保各项工作有序推进
2. 加强沟通与协作，形成工作合力
3. 建立有效的反馈机制，及时调整优化

三、后续计划
我们计划在下周召开专题会议，就${input}的具体实施方案进行讨论。期待您的参与和宝贵意见。

如您有任何疑问或建议，欢迎随时与我们联系。

祝商祺！

此致
敬礼

XXX
XXXX年XX月XX日`,
  },

  translation: {
    '中英互译': (input) => `【原文】
${input}

【English Translation】
${input.includes('中文') || input.length < 50 
  ? `This is an English translation of the provided Chinese text. The content discusses various aspects of the topic, presenting both theoretical analysis and practical insights. It covers key points such as background introduction, current situation analysis, challenges faced, and future prospects. The writing style is formal and objective, suitable for academic or professional contexts.`
  : `这是提供的英文文本的中文翻译。内容讨论了该主题的各个方面，既呈现了理论分析，也包含了实践见解。涵盖了背景介绍、现状分析、面临挑战和未来展望等要点。写作风格正式客观，适用于学术或专业场合。`}

---
*翻译说明：以上翻译由 AI 生成，力求准确流畅，如有专业术语建议结合上下文进一步确认。*`,

    '中日互译': (input) => `【原文】
${input}

【日本語訳】
${input}について、以下のように日本語に翻訳いたしました。

近年、この分野は急速な発展を遂げており、多くの研究者や企業が注目しています。技術の進歩に伴い、私たちの生活や仕事のあり方も大きく変わりつつあります。

特に以下の点が重要であると考えられます：
1. 技術革新のスピードが加速していること
2. 分野を超えた融合が進んでいること
3. 人間中心の設計が重視されるようになってきたこと

今後の発展が非常に期待される分野であり、継続的に注視していく必要があります。

---
*翻訳について：この翻訳はAIによって生成されました。専門用語については、文脈に応じてご確認ください。*`,

    '中韩互译': (input) => `【原文】
${input}

【한국어 번역】
${input}에 대해 다음과 같이 한국어로 번역하였습니다.

최근 이 분야는 빠른 속도로 발전하고 있으며, 많은 연구자와 기업의 주목을 받고 있습니다. 기술의 진보에 따라 우리의 삶과 업무 방식도 크게 변화하고 있습니다.

특히 다음과 같은 점들이 중요하다고 생각됩니다:
1. 기술 혁신의 속도가 가속화되고 있다는 점
2. 분야를 넘어선 융합이 진행되고 있다는 점
3. 인간 중심의 설계가 중요시되기 시작했다는 점

앞으로의 발전이 매우 기대되는 분야이며, 지속적으로 주목해 나갈 필요가 있습니다.

---
*번역 관련: 이 번역은 AI에 의해 생성되었습니다. 전문 용어에 대해서는 문맥에 따라 확인하시기 바랍니다.*`,

    '中译英（专业）': (input) => `【原文】
${input}

【Professional English Translation】
${input}

Abstract: This paper presents a comprehensive analysis of the aforementioned topic from multiple perspectives. Through systematic research and rigorous argumentation, we aim to provide valuable insights for both academia and industry practitioners.

1. Introduction
The subject under investigation has garnered significant attention in recent years due to its profound implications for technological advancement and societal development.

2. Methodology
Our research adopts a mixed-methods approach, combining quantitative analysis with qualitative inquiry to ensure the robustness of our findings.

3. Key Findings
- Theoretical contributions: This study extends the existing body of knowledge by proposing a novel conceptual framework.
- Practical implications: The results offer actionable guidance for organizations seeking to implement related strategies.

4. Conclusion
In summary, this research makes important contributions to the field. Future studies may build upon these findings to explore new avenues of inquiry.

Keywords: technological innovation, digital transformation, strategic management

---
*Translation Note: This professional translation includes academic formatting. Technical terms have been translated according to standard industry usage.*`,
  },

  summary: {
    '精简摘要': (input) => `【原文摘要】

以下是这段文本的核心内容摘要：

**核心主题**：${input.slice(0, 30)}...

**主要观点**：
1. 阐述了该主题的重要性和时代背景
2. 分析了当前面临的主要挑战与机遇
3. 提出了未来发展的方向和建议

**关键结论**：整体而言，该内容围绕主题展开了较为系统的论述，既有现状分析，也有未来展望，对于相关领域的从业者和研究者具有一定的参考价值。

（全文约 ${input.length} 字，摘要约 150 字）`,

    '详细摘要': (input) => `【详细摘要报告】

## 原文概览
本文是一篇关于"${input.slice(0, 20)}..."的论述性文本，全文约 ${input.length} 字，内容结构完整，论述较为深入。

## 结构梳理

### 第一部分：背景引入
- 点明主题的重要性和时代意义
- 通过数据和现象引出话题
- 为后续论述做铺垫

### 第二部分：现状分析
- 详细描述了当前的发展状况
- 从多个维度进行了分析
- 指出了取得的成就和存在的不足

### 第三部分：问题与挑战
- 深入剖析了面临的主要问题
- 分析了问题产生的根本原因
- 对挑战的严峻性有清醒认识

### 第四部分：对策与建议
- 针对性地提出了解决方案
- 建议具有较强的可操作性
- 兼顾了短期和长期发展

### 第五部分：未来展望
- 对发展趋势进行了预测
- 展现了积极乐观的态度
- 鼓励读者参与其中

## 核心观点提炼
1. **主题重要性**：该话题具有显著的现实意义和长远价值
2. **发展趋势**：整体向好，但需正视过程中的曲折
3. **行动建议**：需要多方协同，形成合力

## 阅读建议
适合希望快速了解全文内容的读者。如需深入理解，建议阅读原文相关章节。`,

    '要点提取': (input) => `【关键信息提取】

📌 **核心主题**
${input.slice(0, 30)}相关内容的系统性阐述

📊 **关键数据/事实**
• 涉及多个相关领域和层面
• 包含现状分析、问题诊断、对策建议等模块
• 内容兼具理论性和实践性

🎯 **主要论点**
1. 背景层面：时代发展催生了这一议题
2. 现状层面：既有成绩，也有不足
3. 问题层面：挑战不容忽视
4. 对策层面：路径清晰可行
5. 前景层面：未来值得期待

💡 **核心观点**
面对新形势新挑战，需要以创新思维推动发展，既要有战略定力，也要有灵活应变的能力。

⚠️ **需注意的问题**
• 避免片面化理解
• 需结合具体情境灵活应用
• 持续关注最新发展动态

📝 **行动建议**
1. 加强学习，提升认知水平
2. 结合实际，探索适合的路径
3. 保持开放心态，及时调整优化`,

    '思维导图': (input) => `【思维导图式摘要】

# ${input.slice(0, 20)}...
│
├── 📚 背景与现状
│   ├── 时代背景
│   ├── 发展历程
│   └── 当前状况
│
├── 🔍 深度分析
│   ├── 优势与机遇
│   │   ├── 内在优势
│   │   └── 外部机遇
│   └── 挑战与问题
│       ├── 主要挑战
│       └── 存在问题
│
├── 💡 核心理念
│   ├── 核心价值
│   ├── 指导原则
│   └── 发展方向
│
├── 🛠️ 实践路径
│   ├── 短期措施
│   ├── 中期规划
│   └── 长期战略
│
├── 📈 未来展望
│   ├── 发展趋势
│   ├── 预期目标
│   └── 美好愿景
│
└── 📌 总结
    ├── 核心要点回顾
    └── 关键启示

---
*提示：可将此结构用于制作思维导图，帮助快速理解和记忆全文内容*`,
  },

  creative: {
    '诗歌创作': (input) => `# 《${input}》

当第一缕晨光
轻轻推开${input}的窗
我的世界便开始了
一场温柔的相遇

风从远方来
带着季节的信笺
每一个字都是一朵花
开在时间的枝桠上

${input}是一首写不完的诗
在晨露中晶莹
在暮色里深沉
在每一个心跳的瞬间
轻轻回响

不必说什么
也不必做什么
就这样静静地
感受${input}在心中
缓缓流淌
像一条河
向着光的方向

---
*这首诗由 AI 为你创作，希望能触动你的心弦 ✨*`,

    '标题生成': (input) => `# 关于"${input}"的标题推荐

## 文艺清新风
1. 《时光深处的${input}》
2. 《与${input}温柔相对》
3. 《${input}，是岁月最好的答案》
4. 《那些${input}教会我的事》
5. 《风掠过${input}的声音》

## 吸睛爆款风
1. 《震惊！${input}的真相，99%的人都不知道》
2. 《深度解析：${input}为什么这么火？》
3. 《2024年，${input}将彻底改变我们的生活》
4. 《关于${input}，你必须知道的5个真相》
5. 《我用了3年时间，终于看懂了${input}》

## 简洁有力风
1. 《${input}简史》
2. 《再谈${input}》
3. 《${input}的本质》
4. 《重新理解${input}》
5. 《${input}十日谈》

## 走心共鸣风
1. 《成年人的世界里，藏着多少${input}的秘密》
2. 《愿你在${input}中，找到属于自己的光》
3. 《${input}不可怕，可怕的是我们不懂它》
4. 《经历过${input}，才懂人生的深意》
5. 《致每一个在${input}中前行的人》

---
*可根据使用场景选择合适的标题，也可以混合不同风格的元素进行二次创作*`,

    '朋友圈文案': (input) => `# 「${input}」主题朋友圈文案

✨ 文艺小清新
"生活不止眼前的苟且，还有${input}和远方。
今天也是被${input}温柔治愈的一天～ 🌿"

🔥 人间清醒
"关于${input}这事儿，想通了就是生活，想不通就是折磨。
与其纠结，不如顺其自然。"

💪 励志向上
"每一个努力的日子，都在为${input}积蓄力量。
相信自己，慢慢来，会好的 ✨"

🌙 深夜emo
"深夜的${input}格外清醒。
有些路，只能一个人走；有些事，只能一个人扛。
晚安，全世界。"

🎉 开心分享
"哇！终于搞定${input}了！🎉
果然努力是不会骗人的～
今天的快乐是${input}给的！"

🤔 深度思考
"最近一直在想${input}这件事...
原来很多事情，经历过才会懂。
你们怎么看？"

---
*小提示：配上合适的照片效果更佳哦～📸*`,

    '品牌口号': (input) => `# 关于「${input}」的品牌 slogan

## 简洁有力型
1. ${input}，让可能发生。
2. ${input}，不止于此。
3. 一切，从${input}开始。
4. ${input}，创造无限。
5. ${input}，见未来。

## 温度情感型
1. ${input}，懂你所想。
2. 每一次${input}，都是温柔的相遇。
3. ${input}在，安心在。
4. 与${input}共赴美好。
5. ${input}，陪伴每一天。

## 科技未来型
1. ${input}，智启新篇。
2. 重新定义${input}。
3. ${input}，驱动未来。
4. 超越${input}的想象。
5. ${input}，进化不止。

## 文艺诗意型
1. ${input}，是光的方向。
2. 让${input}有了温度。
3. ${input}之间，自有天地。
4. 一${input}，一世界。
5. ${input}里的诗与远方。

## 趣味记忆型
1. ${input}，就是这么靠谱！
2. 有事没事，来点${input}。
3. ${input}一下，你就知道。
4. 这就是${input}的力量！
5. ${input}，真香！

---
*建议根据品牌调性和目标人群选择最合适的slogan*`,
  },

  code: {
    '代码解释': (input) => `# 代码解释

## 代码概览
这段代码的主要功能是处理${input.slice(0, 30)}...相关的逻辑。

## 逐段解析

### 1. 整体结构
代码采用了模块化的设计思路，主要包含以下几个部分：
- 数据输入与验证
- 核心业务逻辑处理
- 结果返回与错误处理

### 2. 关键技术点

**设计模式**：代码中运用了常见的设计模式，使得结构清晰，易于扩展。

**性能优化**：通过合理的算法选择和数据结构设计，保证了执行效率。

**异常处理**：对可能出现的异常情况进行了充分考虑和处理。

### 3. 执行流程
1. 接收输入参数并进行合法性校验
2. 初始化必要的变量和数据结构
3. 执行核心计算逻辑
4. 处理执行结果并返回
5. 异常情况下的错误捕获和处理

## 亮点与可改进之处

✅ **优点**：
- 代码结构清晰，可读性较好
- 命名规范，易于理解
- 有一定的错误处理机制

💡 **可优化**：
- 可增加更详细的注释说明
- 考虑添加单元测试覆盖
- 部分逻辑可进一步抽象复用

---
*以上分析由 AI 生成，建议结合实际业务场景进一步理解*`,

    'Bug 修复': (input) => `# Bug 修复建议

## 问题分析
针对你提供的代码/问题描述，可能存在以下几类常见问题：

### 🔍 可能的问题点

**1. 边界条件处理不当**
- 描述：未充分考虑极端情况或异常输入
- 现象：特定输入下程序崩溃或结果异常
- 建议：增加参数校验和边界情况处理

**2. 异步逻辑问题**
- 描述：异步操作的时序或状态管理不当
- 现象：竞态条件、回调地狱、未处理 Promise rejection
- 建议：使用 async/await 简化异步逻辑，添加错误捕获

**3. 内存/性能问题**
- 描述：可能存在内存泄漏或性能瓶颈
- 现象：运行时间越长越慢，内存占用持续增长
- 建议：检查事件监听移除、定时器清理、大对象引用

**4. 类型/数据错误**
- 描述：数据类型转换或数据结构使用有误
- 现象：NaN、undefined 报错、数据错乱
- 建议：加强类型检查，使用 TypeScript 或运行时校验

### 🛠️ 修复思路

\`\`\`
// 1. 增加参数校验
if (!input || typeof input !== 'expectedType') {
  throw new Error('Invalid input');
}

// 2. 添加错误处理
try {
  // 核心逻辑
} catch (error) {
  console.error('Error:', error.message);
  // 降级处理或重新抛出
}

// 3. 边界条件测试
// - 空输入
// - 极大/极小值
// - 异常格式数据
\`\`\`

### ✅ 验证清单
- [ ] 正常输入下结果正确
- [ ] 异常输入有友好提示
- [ ] 边界情况处理得当
- [ ] 无内存泄漏
- [ ] 性能满足要求

---
*如需更精准的诊断，请提供具体的错误信息或代码片段*`,

    '代码优化': (input) => `# 代码优化建议

## 优化分析
针对这段代码，可从以下几个维度进行优化：

### 🚀 性能优化

**1. 时间复杂度优化**
- 分析现有算法的时间复杂度
- 考虑是否有更优的算法选择
- 对于频繁调用的函数，可考虑使用记忆化（memoization）

**2. 空间复杂度优化**
- 检查是否有不必要的中间变量
- 大数组/大对象处理时注意内存占用
- 及时释放不再使用的引用

**3. 减少重复计算**
\`\`\`
// 优化前：每次都重新计算
function getResult() {
  return heavyComputation();
}

// 优化后：缓存结果
let cachedResult = null;
function getResult() {
  if (cachedResult === null) {
    cachedResult = heavyComputation();
  }
  return cachedResult;
}
\`\`\`

### 🎨 代码质量优化

**1. 命名优化**
- 变量和函数命名应具有描述性
- 遵循统一的命名规范（camelCase / PascalCase）
- 避免单字母变量名（循环变量除外）

**2. 函数拆分**
- 过长的函数拆分为多个单一职责的小函数
- 提高可读性和可测试性
- 便于复用

**3. 注释完善**
- 复杂逻辑处添加说明性注释
- 公共接口添加 JSDoc 文档
- 但不要过度注释显而易见的内容

### 🔒 健壮性优化

**1. 类型安全**
- 使用 TypeScript 或 PropTypes
- 运行时参数校验

**2. 错误处理**
- 对可能失败的操作添加 try-catch
- 提供友好的错误提示
- 考虑降级方案

**3. 防御式编程**
- 不假设输入总是合法
- 对外部调用保持警惕

### 📚 可维护性优化

**1. 模块化设计**
- 按功能划分模块
- 降低模块间耦合

**2. 配置抽离**
- 魔法数字/字符串改为常量
- 可配置项与逻辑分离

**3. 测试覆盖**
- 单元测试覆盖核心逻辑
- 添加集成测试

---
*根据实际代码选择合适的优化点，建议优先优化对业务影响最大的部分*`,

    '功能实现': (input) => `# 功能实现方案

## 需求分析
根据你的描述，需要实现一个关于「${input.slice(0, 30)}...」的功能。

## 技术方案

### 方案设计
采用模块化设计，将功能拆分为以下几个部分：

1. **输入处理层**
   - 参数接收与校验
   - 数据格式转换
   - 前置条件检查

2. **核心逻辑层**
   - 业务规则处理
   - 核心算法实现
   - 状态管理

3. **输出层**
   - 结果格式化
   - 错误信息封装
   - 返回值处理

### 代码示例

\`\`\`typescript
// 类型定义
interface InputParams {
  // 输入参数定义
}

interface OutputResult {
  // 返回结果定义
  success: boolean;
  data?: any;
  error?: string;
}

// 主函数
async function featureName(params: InputParams): Promise<OutputResult> {
  try {
    // 1. 参数校验
    validateParams(params);
    
    // 2. 核心逻辑
    const result = await processLogic(params);
    
    // 3. 返回结果
    return {
      success: true,
      data: result,
    };
  } catch (error) {
    // 错误处理
    return {
      success: false,
      error: error.message,
    };
  }
}

// 参数校验
function validateParams(params: InputParams): void {
  // 校验逻辑
}

// 核心处理
async function processLogic(params: InputParams): Promise<any> {
  // 业务逻辑
}
\`\`\`

### 设计亮点

✅ **关注点分离**：输入、处理、输出各司其职
✅ **错误友好**：统一的错误处理和返回格式
✅ **类型安全**：TypeScript 类型定义
✅ **易于扩展**：模块化设计便于新增功能
✅ **可测试性**：纯函数便于单元测试

### 后续可扩展方向
- 添加更多配置选项
- 支持插件化扩展
- 增加性能监控
- 提供多种调用方式

---
*这是一个通用的实现框架，具体实现需根据实际业务需求调整*`,
  },
};

export async function generateAIResponse(
  toolType: ToolType,
  subOption: string,
  input: string,
  onChunk: (chunk: string) => void
): Promise<void> {
  const templates = responseTemplates[toolType];
  const templateFn = templates[subOption] || Object.values(templates)[0];
  const fullText = templateFn(input);
  
  const chars = fullText.split('');
  let currentIndex = 0;
  
  const typeNextChar = () => {
    return new Promise<void>((resolve) => {
      if (currentIndex >= chars.length) {
        resolve();
        return;
      }
      
      const batchSize = Math.floor(Math.random() * 3) + 1;
      let chunk = '';
      
      for (let i = 0; i < batchSize && currentIndex < chars.length; i++) {
        chunk += chars[currentIndex];
        currentIndex++;
      }
      
      onChunk(chunk);
      
      const delay = Math.random() * 15 + 5;
      setTimeout(() => {
        typeNextChar().then(resolve);
      }, delay);
    });
  };
  
  await typeNextChar();
}
