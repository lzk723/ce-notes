// 网页唯一数据源。规则：中文在前、一句话说清、覆盖日常多场景。
// 词块角色 r：main 主干 / part 修饰或降级 / add 英文新增 / drop 中文多出、英文去掉
window.CONTENT = {
  stages: [
    { id: "G1", name: "第一关 · 主语" },
    { id: "G2", name: "第二关 · 骨架与语序" },
    { id: "G3", name: "第三关 · 选词" },
    { id: "G4", name: "第四关 · 时态与语气" },
    { id: "G5", name: "第五关 · 逻辑与分寸" }
  ],

  express: [
    {
      id: "S1",
      source: "你的原话 · 指令与选词",
      cn: "按照这个来。",
      en: "Let's go with this.",
      spine: "别翻“按照”和“来”，说出实际动作：我们就选定它往前走。",
      trap: "According to this come.",
      why: {
        cn: "“来”是万能词，靠语境理解具体动作。",
        en: "according to 只表示“据……所说”；平级沟通补上 Let's 更自然。",
        key: "卡在“来、搞、弄”时，想实际动作。"
      },
      more: [
        { cn: "你先忙，剩下的交给我来弄。", en: "You go ahead — I'll take care of the rest." },
        { cn: "严格按原定计划走，别临时改了。", en: "Let's stick to the original plan." }
      ],
      rules: ["P09", "P18"],
      cnBlocks: [
        { k: "p", t: "按照", r: "drop", n: "不译成 according to，它只表示信息来源。" },
        { k: "o", t: "这个", r: "part", n: "this。" },
        { k: "v", t: "来", r: "drop", n: "不是 come。实际意思是“选定这个方案走”。" }
      ],
      enBlocks: [
        { k: "s", t: "Let's", r: "add", n: "补上共同主语“咱们”，避免命令感。" },
        { k: "g", t: "go with", r: "main", n: "选定、采纳某个方案。" },
        { k: "o", t: "this.", r: "part", n: "宾语。" }
      ]
    },
    {
      id: "S2",
      source: "你的原话 · 形式主语",
      cn: "外面天气在下雨。",
      en: "It's raining outside.",
      spine: "没人做这个动作，就派 it 占住主语位。",
      trap: "The weather outside is raining.",
      why: {
        cn: "中文可以无主语，或把“外面、天气”摆在前面当背景。",
        en: "英文谓语前必须有主语；rain 已经包含“天气”。",
        key: "天气、时间、距离，开口先说 It。"
      },
      more: [
        { cn: "说来话长，晚点慢慢跟你说。", en: "It's a long story — I'll fill you in later." },
        { cn: "坐地铁过去大概要四十分钟。", en: "It takes about 40 minutes to get there by subway." }
      ],
      rules: ["P01"],
      cnBlocks: [
        { k: "pl", t: "外面", r: "part", n: "地点放到句尾：outside。" },
        { k: "w", t: "天气", r: "drop", n: "不译。rain 本身已含天气义。" },
        { k: "v", t: "在下雨", r: "main", n: "核心动作：is raining。" }
      ],
      enBlocks: [
        { k: "it", t: "It", r: "add", n: "空占位符，纯粹为了填满主语槽位。" },
        { k: "v", t: "is raining", r: "main", n: "核心谓语。" },
        { k: "pl", t: "outside.", r: "part", n: "地点挂句尾。" }
      ]
    },
    {
      id: "S3",
      source: "你的原话 · 让事情当主语",
      cn: "我们刚开始的这部分讨论，很大概率会决定这个项目未来长久的发展。",
      en: "These early discussions will largely shape where this project goes in the long run.",
      spine: "不必绕成“当我们讨论时，我们会决定……”，直接拿“讨论”本身当主语。",
      trap: "When we have this discussion at the beginning, it will probably decide this project's future development.",
      why: {
        cn: "中文习惯以“我们”起手，句尾叠一串名词“未来长久的发展”。",
        en: "英文直接让事件（These early discussions）坐主语位，用动词 shape 带出走向。",
        key: "谁真正引发了结果，就让谁当主语。"
      },
      more: [
        { cn: "我今天突然有点急事，去不了了。", en: "Something urgent came up, so I can't make it today." },
        { cn: "昨晚那杯咖啡害得我一宿没睡着。", en: "Last night's coffee kept me awake all night." }
      ],
      rules: ["P02", "P11"],
      cnBlocks: [
        { k: "ev", t: "我们刚开始的这部分讨论", r: "main", n: "直接作为全句主语：These early discussions。" },
        { k: "adv", t: "很大概率", r: "part", n: "用副词 largely 紧贴动词。" },
        { k: "v", t: "会决定", r: "main", n: "影响未来走向，用 shape 比 decide 更地道。" },
        { k: "o", t: "这个项目未来长久的发展", r: "part", n: "拆掉静态名词，改用动态从句 where this project goes in the long run。" }
      ],
      enBlocks: [
        { k: "ev", t: "These early discussions", r: "main", n: "事件直接作主语。" },
        { k: "v", t: "will largely shape", r: "main", n: "唯一谓语动词。" },
        { k: "o", t: "where this project goes", r: "part", n: "动态宾语从句，自然简洁。" },
        { k: "adv", t: "in the long run.", r: "part", n: "“长远来看”固定短语挂句尾。" }
      ]
    },
    {
      id: "S4",
      source: "你的原话 · 形式宾语与去外壳",
      cn: "这样反而会增大我拆解你意思的难度。",
      en: "Doing so actually makes it harder for me to unpack what you mean.",
      spine: "剥掉“增大……难度”外壳改成 make it harder，长动作甩到句尾。",
      trap: "Doing so will increase the difficulty of my unpacking your meaning.",
      why: {
        cn: "中文爱套“增大……的难度”这类名词说法。",
        en: "日常英文直接说“让它更难”，并用 it 占住宾语位把长内容后置。",
        key: "遇到“增大/降低……难度”，直接套 make it harder / easier to …。"
      },
      more: [
        { cn: "提前定好日程，大家都会省心很多。", en: "Setting the schedule early makes it much easier for everyone." },
        { cn: "周围太吵了，我很难集中注意力。", en: "The noise makes it hard for me to focus." }
      ],
      rules: ["P01", "P11", "P17"],
      cnBlocks: [
        { k: "s", t: "这样", r: "main", n: "接住上一句的做法：Doing so。" },
        { k: "a", t: "反而", r: "part", n: "actually。" },
        { k: "v", t: "会增大…的难度", r: "drop", n: "拆掉名词外壳，变成 makes … harder。" },
        { k: "o", t: "我拆解你意思", r: "part", n: "内容太长，甩到句尾。" }
      ],
      enBlocks: [
        { k: "s", t: "Doing so", r: "main", n: "动名词作主语，衔接上文。" },
        { k: "a", t: "actually", r: "part", n: "反而、实际上。" },
        { k: "v", t: "makes", r: "main", n: "唯一谓语。" },
        { k: "it", t: "it", r: "add", n: "形式宾语占位，让 harder 立刻出场。" },
        { k: "c", t: "harder", r: "main", n: "核心结果。" },
        { k: "o", t: "for me to unpack what you mean.", r: "part", n: "真正的宾语，放在句尾。" }
      ]
    },
    {
      id: "S5",
      source: "你的原话 · 只留一个谓语",
      cn: "我想用来重点对比学习归纳总结中英文的语言表达差异，帮助我更好的学习英语。",
      en: "I want to use this project to compare and sum up how Chinese and English differ, helping me learn English better.",
      spine: "九个动词词素只留一个 want 当谓语，其余合并后改成 to do 和 -ing。",
      trap: "I want use to compare learn summarize differences, help me learn English better.",
      why: {
        cn: "中文可以连排多个动词造势，且“用来”后自然省掉了宾语。",
        en: "英文单句只准留一个带时态的谓语，及物动词 use 后必须补上宾语。",
        key: "先选一个核心谓语，目的加 to，结果变 -ing。"
      },
      more: [
        { cn: "我下班顺路去趟超市买点水果。", en: "I'll stop by the supermarket on my way home to pick up some fruit." },
        { cn: "你可以发封邮件确认一下时间吗？", en: "Could you send an email to confirm the time?" }
      ],
      rules: ["P05", "P08"],
      cnBlocks: [
        { k: "r", t: "我想", r: "main", n: "唯一谓语：I want。" },
        { k: "u", t: "用来", r: "part", n: "补齐省略的宾语：to use this project。" },
        { k: "c", t: "重点对比学习归纳总结", r: "part", n: "四个同向动词浓缩为两个：to compare and sum up。" },
        { k: "o", t: "中英文的语言表达差异", r: "part", n: "动态从句：how Chinese and English differ。" },
        { k: "h", t: "帮助我更好的学习英语", r: "part", n: "降级为分词伴随结果：helping me…" }
      ],
      enBlocks: [
        { k: "r", t: "I want", r: "main", n: "全句唯一带时态的谓语。" },
        { k: "u", t: "to use this project", r: "part", n: "不定式 + 补全宾语。" },
        { k: "c", t: "to compare and sum up", r: "part", n: "目的状语。" },
        { k: "o", t: "how Chinese and English differ,", r: "part", n: "宾语从句。" },
        { k: "h", t: "helping me learn English better.", r: "part", n: "现在分词表自然结果。" }
      ]
    },
    {
      id: "S6",
      source: "你的原话 · 长修饰语后置",
      cn: "我对你所有对话内说的话都是一份非常丰富的材料。",
      en: "Everything I say to you in our chats is rich raw material.",
      spine: "看到长串“……的话”，先抓末尾的“话”放句首，修饰语倒着往后挂。",
      trap: "I to you in all chats said words are a very rich material.",
      why: {
        cn: "三层修饰全压在“话”前面，核心词第 11 个字才露面。",
        en: "核心词必须先亮出来（Everything），修饰语依次排在它右边。",
        key: "一见“……的 X”，先说 X，别先翻前面。"
      },
      more: [
        { cn: "昨天开会讨论的那个方案通过了吗？", en: "Did the proposal we discussed yesterday go through?" },
        { cn: "我想找个安静点、能专心看书的地方。", en: "I'm looking for a quiet place where I can focus on reading." }
      ],
      rules: ["P06", "P12"],
      cnBlocks: [
        { k: "a", t: "我对你", r: "part", n: "对象，后挂为 to you。" },
        { k: "b", t: "所有对话内", r: "part", n: "范围，后挂为 in our chats。" },
        { k: "c", t: "说的", r: "part", n: "紧贴核心词后：I say。" },
        { k: "h", t: "话", r: "main", n: "真正的主语靶心，英文第一个词就要说出来。" },
        { k: "p", t: "都是一份非常丰富的材料", r: "main", n: "material 作素材不可数，不加 a。" }
      ],
      enBlocks: [
        { k: "h", t: "Everything", r: "main", n: "核心词一步到位放句首。" },
        { k: "c", t: "I say", r: "part", n: "紧贴修饰（省略 that）。" },
        { k: "a", t: "to you", r: "part", n: "对象介词短语。" },
        { k: "b", t: "in our chats", r: "part", n: "范围介词短语。" },
        { k: "p", t: "is rich raw material.", r: "main", n: "系表谓语，不可数名词零冠词。" }
      ]
    },
    {
      id: "S7",
      source: "你的原话 · 结论先说",
      cn: "如果你严格按照我的要求来的话，我们只会陷入一个死胡同。",
      en: "We'll only hit a dead end if you strictly stick to what I ask.",
      spine: "先把主句结论“陷入死胡同”砸出来，条件 if 顺手挂句尾；“按照…来”换成 stick to。",
      trap: "If you strictly according to my requirement come, we only will fall into a dead alley.",
      why: {
        cn: "中文习惯先铺垫“如果……的话”，再用万能词“按照……来”。",
        en: "主干结论先行更不容易卡壳；用 stick to（紧贴）和 hit a dead end 表达空间路径。",
        key: "先说主句结果，再接 if / because。"
      },
      more: [
        { cn: "由于系统临时维护，下午两点的演示改到明天了。", en: "The 2 p.m. demo has been moved to tomorrow due to scheduled maintenance." },
        { cn: "我需要你帮我拓宽思路，因为我没有明确的计划。", en: "I need you to help me broaden my thinking, since I don't have a clear plan." }
      ],
      rules: ["P07", "P09", "P14"],
      cnBlocks: [
        { k: "if", t: "如果你…的话", r: "part", n: "条件框，可连同从句移到主句后面。" },
        { k: "st", t: "严格按照我的要求来", r: "part", n: "撕掉字面，用空间动作 strictly stick to what I ask。" },
        { k: "m", t: "我们只会陷入一个死胡同", r: "main", n: "核心后果先说：We'll only hit a dead end。" }
      ],
      enBlocks: [
        { k: "m", t: "We'll only hit a dead end", r: "main", n: "主句结论先行，干脆有力。" },
        { k: "if", t: "if you", r: "add", n: "条件引导词，从句用一般现在时表真实警示。" },
        { k: "st", t: "strictly stick to what I ask.", r: "part", n: "stick to 替代“按照…来”。" }
      ]
    },
    {
      id: "S8",
      source: "你的原话 · 补全宾语与单连词",
      cn: "我虽然明明认识这些单词，但是无法组成一句话。",
      en: "Even though I know the words, I still can't put them together into a sentence.",
      spine: "用了 Even though 就去掉 but；及物动词 put 后必须把省掉的 them 补上。",
      trap: "Although I know these words, but I can't put together into a sentence.",
      why: {
        cn: "中文“虽然……但是”成对出现，且“组成一句话”自然省略了“它们”。",
        en: "双连词会毁掉主句；及物动词后缺宾语 them 直接语法违法。",
        key: "少说一个 but，补上一个 them。"
      },
      more: [
        { cn: "你发的文件我看过了，写得挺清楚。", en: "I read the file you sent — it's super clear.（或 I've read it.）" },
        { cn: "这双鞋有点紧，我想换大一码。", en: "These shoes are a bit tight — I'd like to exchange them for a larger size." }
      ],
      rules: ["P08", "P16"],
      cnBlocks: [
        { k: "c1", t: "虽然明明", r: "part", n: "Even though。" },
        { k: "w", t: "我认识这些单词", r: "part", n: "I know the words。" },
        { k: "c2", t: "但是", r: "drop", n: "必须去掉 but！可用副词 still 保住语气。" },
        { k: "p", t: "无法组成一句话", r: "main", n: "中文省了“把它们”，英文必须补齐 put them together。" }
      ],
      enBlocks: [
        { k: "c1", t: "Even though", r: "part", n: "全句唯一连词。" },
        { k: "w", t: "I know the words,", r: "part", n: "让步从句。" },
        { k: "p", t: "I still can't put", r: "main", n: "主句谓语，不加 but。" },
        { k: "th", t: "them", r: "add", n: "强制补全的宾语，指代前面的 the words。" },
        { k: "in", t: "together into a sentence.", r: "part", n: "组合结果。" }
      ]
    },
    {
      id: "S9",
      source: "你的原话 · 小动词加介词",
      cn: "我并不希望太快地落在具体的事情上。",
      en: "I don't want us to jump into concrete details too early.",
      spine: "“落在……上”不是 fall on，换成跳进细节的空间动作 jump into。",
      trap: "I don't hope to too fast fall on specific things.",
      why: {
        cn: "中文“落在、把握、开展”偏抽象范畴，字面直译生硬甚至错意。",
        en: "英文用简单动作词加方向介词（jump into / dive into）把抽象意思画面化；且英文不说 want sb. do，用 want sb. to do。",
        key: "想画面方向，别查字面。"
      },
      more: [
        { cn: "我把资料发你了，顺便把她也拉进了群聊。", en: "I sent you the files and looped her in on the group chat." },
        { cn: "好文章能把核心意思清晰传达给读者。", en: "Good writing gets the main point across to the reader." }
      ],
      rules: ["P10", "P09"],
      cnBlocks: [
        { k: "r", t: "我并不希望", r: "main", n: "英文不说 hope sb. to do，而说 want sb. to do。" },
        { k: "t", t: "太快地", r: "part", n: "时间状语放句尾：too early。" },
        { k: "v", t: "落在", r: "drop", n: "换成空间进入动作：to jump into。" },
        { k: "d", t: "具体的事情上", r: "part", n: "concrete details。" }
      ],
      enBlocks: [
        { k: "r", t: "I don't want us", r: "main", n: "核心主干，补出共同宾语 us。" },
        { k: "v", t: "to jump into", r: "part", n: "简单动词 + 方向介词。" },
        { k: "d", t: "concrete details", r: "part", n: "核心名词。" },
        { k: "t", t: "too early.", r: "part", n: "程度时间挂句尾。" }
      ]
    },
    {
      id: "S10",
      source: "你的原话 · 完成时镜头",
      cn: "现在命名问题解决了，我们重点来探讨一下内容方面。",
      en: "Now that we've sorted out the name, let's focus on the content.",
      spine: "重点是“此刻名字已经定好、可以往下走了”，用现在完成时拍当前就绪状态。",
      trap: "Now naming problem solved, we focus discuss about content aspect.",
      why: {
        cn: "前半句不提谁解决的、也不提具体哪一秒，只强调“现在搞定了”；后半句多了“方面”外壳。",
        en: "现在完成时（we've sorted out）专门表达过去动作留存至今的状态；剥掉“方面”直接说 the content。",
        key: "强调“现在已经搞定了”，用 have / has done。"
      },
      more: [
        { cn: "我吃过午饭了，不用给我点。", en: "I've already had lunch — no need to order for me." },
        { cn: "我中午十二点跟同事吃的面。（带过去时间点）", en: "I had noodles with a coworker at noon." }
      ],
      rules: ["P13", "P03"],
      cnBlocks: [
        { k: "n", t: "现在命名问题解决了", r: "part", n: "Now that（既然已经）+ 现在完成时 we've sorted out the name。" },
        { k: "f", t: "我们重点来探讨一下", r: "main", n: "平级提议主干：let's focus on…" },
        { k: "c", t: "内容方面", r: "part", n: "删掉中文冗余词“方面”，直接说 the content。" }
      ],
      enBlocks: [
        { k: "n", t: "Now that we've sorted out the name,", r: "part", n: "完成时标明当下已就绪。" },
        { k: "f", t: "let's focus on", r: "main", n: "主句核心提议。" },
        { k: "c", t: "the content.", r: "part", n: "去掉“方面”外壳后的干净宾语。" }
      ]
    },
    {
      id: "S11",
      source: "你的原话 · 过去时客气与语用分寸",
      cn: "可以再提个小建议，以后我们重点先做网页版，独立窗口软件最后再考虑。",
      en: "I just wanted to throw in a quick suggestion: let's focus on the web version first and save the standalone app for last.",
      spine: "现在提建议却用过去时 wanted 缓和语气；用 let's 把生硬要求变成共同推进。",
      trap: "Can give a small suggestion, later we focus first do web version, app last consider.",
      why: {
        cn: "中文省略主语“我”，靠“可以……小建议”放低姿态。",
        en: "英文补上主语并用过去时 wanted 留出礼貌余地；“最后再考虑”地道说法是 save … for last。",
        key: "提建议用 I wanted to…；定节奏用 let's focus on A and save B for last。"
      },
      more: [
        { cn: "打扰一下，不知道你现在方不方便？", en: "Sorry to bother you — I was wondering if now is a good time?" },
        { cn: "你方便的时候能帮我看一眼这份文档吗？", en: "Could you take a quick look at this doc when you get a chance?" }
      ],
      rules: ["P15", "P18"],
      cnBlocks: [
        { k: "w", t: "可以再提个小建议", r: "part", n: "补齐主语并用过去时软化：I just wanted to throw in a quick suggestion。" },
        { k: "a", t: "以后我们重点先做网页版", r: "main", n: "let's focus on the web version first。" },
        { k: "b", t: "独立窗口软件最后再考虑", r: "main", n: "“留到最后”：save the standalone app for last。" }
      ],
      enBlocks: [
        { k: "w", t: "I just wanted to throw in a quick suggestion:", r: "part", n: "过去时 wanted 表当下的温和提议。" },
        { k: "a", t: "let's focus on the web version first", r: "main", n: "前半并列主干。" },
        { k: "and", t: "and", r: "add", n: "并列连词。" },
        { k: "b", t: "save the standalone app for last.", r: "main", n: "save … for last 地道简洁。" }
      ]
    },
    {
      id: "S12",
      source: "你的原话 · 去静态名词排比",
      cn: "整个项目是个生长的形式，是树木的生长，而不是房子地基的搭建。",
      en: "This whole project is meant to grow like a living tree, rather than be locked down like a house foundation.",
      spine: "剥掉中文连串“是……的生长、是……的搭建”名词外壳，还原成鲜活的动词对比。",
      trap: "The whole project is a growing form, is tree's growth, not house foundation's building.",
      why: {
        cn: "中文总结判断爱用“是……的 X，而不是……的 Y”静态名词排比。",
        en: "英文直接让主语做动作（grow like … rather than be locked down like …），画面感立刻活过来。",
        key: "遇到连串“是……的 XX”，把名词打回动词。"
      },
      more: [
        { cn: "要是手头时间充裕，我就把整个界面重做一遍了。", en: "If I had more time on my hands, I'd redesign the whole interface." },
        { cn: "与其把所有功能堆在一页上，不如把次要内容折叠起来。", en: "Rather than cramming everything onto one page, it's better to fold away secondary details." }
      ],
      rules: ["P11", "P16"],
      cnBlocks: [
        { k: "s", t: "整个项目", r: "main", n: "This whole project。" },
        { k: "g", t: "是个生长的形式，是树木的生长", r: "main", n: "合并去壳，直接用动词 grow like a living tree。" },
        { k: "r", t: "而不是", r: "part", n: "显性对比连词 rather than。" },
        { k: "f", t: "房子地基的搭建", r: "part", n: "还原“打死不变”的动作含义：be locked down like a house foundation。" }
      ],
      enBlocks: [
        { k: "s", t: "This whole project", r: "main", n: "核心主语。" },
        { k: "g", t: "is meant to grow like a living tree,", r: "main", n: "动态谓语主干。" },
        { k: "r", t: "rather than", r: "add", n: "取舍对比路标。" },
        { k: "f", t: "be locked down like a house foundation.", r: "part", n: "平行对比分支。" }
      ]
    },
    {
      id: "S13",
      source: "微信原话 · “把”字句翻转",
      cn: "我先把这个改好。",
      en: "Let me get this fixed first.",
      spine: "扔掉“把”字，用 get + 宾语 + 过去分词（fixed）表达“把某物弄好”。",
      trap: "I first take this change good.",
      why: {
        cn: "中文靠“把”把宾语提到前面，句尾加结果字“好”。",
        en: "英文恢复动宾顺序，用 get sth. done / fixed 精准表达处置完成的状态。",
        key: "“把……弄好/改好”，直接套 get this fixed / sorted。"
      },
      more: [
        { cn: "我把桌子收拾干净了。", en: "I got the desk cleaned up." },
        { cn: "可以把梯子连上。", en: "You can turn the VPN on." }
      ],
      rules: ["P19", "P09"],
      cnBlocks: [
        { k: "me", t: "我先", r: "main", n: "主动揽活的自然起手：Let me … first。" },
        { k: "ba", t: "把这个", r: "drop", n: "扔掉“把”字，this 挪回动词后面。" },
        { k: "v", t: "改好", r: "main", n: "get + this + fixed（使它处于改好的状态）。" }
      ],
      enBlocks: [
        { k: "me", t: "Let me", r: "main", n: "“我来……”最自然的口语起手。" },
        { k: "v", t: "get this fixed", r: "main", n: "get + 宾语 + 过去分词，专治中文“把……弄好”。" },
        { k: "f", t: "first.", r: "part", n: "“先”放在句尾。" }
      ]
    },
    {
      id: "S14",
      source: "微信原话 · “把”字句加介词",
      cn: "把秋裤穿上了，真暖和。",
      en: "I put my thermal pants on — so warm.",
      spine: "补上省掉的“我”，扔掉“把”字，结果字“上”变成空间介词 on。",
      trap: "Put on thermal pants, very warm.",
      why: {
        cn: "省掉主语“我”，用“把……穿上了”强调已经穿在身上的结果。",
        en: "补齐主语 I，动词 put + 衣物 + 接触介词 on。",
        key: "穿戴用 put … on，脱下用 take … off。"
      },
      more: [
        { cn: "这次把你那个手机带上。", en: "Bring your other phone along this time." },
        { cn: "出门前记得把空调关掉。", en: "Remember to turn the AC off before leaving." }
      ],
      rules: ["P19", "P04", "P10"],
      cnBlocks: [
        { k: "ba", t: "把秋裤", r: "part", n: "去掉“把”，放到 put 后面：my thermal pants。" },
        { k: "v", t: "穿上了", r: "main", n: "补齐主语 I，用 put … on。" },
        { k: "w", t: "真暖和", r: "part", n: "口语感叹直接接 — so warm / nice and warm。" }
      ],
      enBlocks: [
        { k: "s", t: "I", r: "add", n: "补全中文省略的主语（否则像祈使句命令别人穿）。" },
        { k: "v", t: "put my thermal pants on", r: "main", n: "动词 + 宾语 + 介词 on。" },
        { k: "w", t: "— so warm.", r: "part", n: "简洁口语评价。" }
      ]
    },
    {
      id: "S15",
      source: "微信原话 · 连动加“把”字句",
      cn: "你先进去把语言改了。",
      en: "Go inside first and switch the language.",
      spine: "两个连贯指令用 and 并列；“把语言改了”直接恢复动宾 switch the language。",
      trap: "You first go in take language change.",
      why: {
        cn: "“进去”和“把语言改了”两个动作紧挨着连说。",
        en: "祈使句省掉 you，用 and 连接两个动作，去掉“把”字。",
        key: "切换语言/模式用 switch，比 change 更贴切。"
      },
      more: [
        { cn: "你把那一碗都吃完了？", en: "Did you finish that whole bowl?" },
        { cn: "这把打完就不打了。", en: "I'm calling it quits after this round." }
      ],
      rules: ["P19", "P05"],
      cnBlocks: [
        { k: "in", t: "你先进去", r: "main", n: "祈使句：Go inside first。" },
        { k: "sw", t: "把语言改了", r: "main", n: "去掉“把”，恢复动宾：switch the language。" }
      ],
      enBlocks: [
        { k: "in", t: "Go inside first", r: "main", n: "第一个动作。" },
        { k: "and", t: "and", r: "add", n: "连接先后两个动作。" },
        { k: "sw", t: "switch the language.", r: "main", n: "动宾结构替代“把”字句。" }
      ]
    },
    {
      id: "S16",
      source: "微信原话 · 程度补语与单连词",
      cn: "因为我在改代码，所以额度耗得快。",
      en: "My quota drains fast because I'm editing code.",
      spine: "结论“额度耗得快”先说，“耗得快”直接用动词加副词 drains fast，去掉多余的“所以”。",
      trap: "Because I am changing code, so the quota consumes fast.",
      why: {
        cn: "“因为……所以”成对出现，且用“耗得快”带出程度。",
        en: "结论先行，保留一个 because；电量/额度消耗快地道词是 drain fast。",
        key: "电量、精力、额度消耗快，首选 drain fast。"
      },
      more: [
        { cn: "开着导航手机掉电特别快。", en: "Running GPS drains my battery super fast." },
        { cn: "最近任务多，时间过得真快。", en: "Time flies lately with so much going on." }
      ],
      rules: ["P20", "P07", "P16"],
      cnBlocks: [
        { k: "why", t: "因为我在改代码", r: "part", n: "原因从句挪到句尾：because I'm editing code。" },
        { k: "so", t: "所以", r: "drop", n: "有了 because 绝不再加 so。" },
        { k: "m", t: "额度耗得快", r: "main", n: "主句结论先说：My quota drains fast。" }
      ],
      enBlocks: [
        { k: "m", t: "My quota drains fast", r: "main", n: "主干结论先行，fast 直接跟在动词后。" },
        { k: "why", t: "because I'm editing code.", r: "part", n: "唯一连词 because 引导原因。" }
      ]
    },
    {
      id: "S17",
      source: "微信原话 · “得”字结果补语",
      cn: "吓得我不敢拍了。",
      en: "It scared me so much I didn't dare take another shot.",
      spine: "补上主语 It；中文“吓得……”是结果补语，转英文用 so much (that) 引出结果。",
      trap: "Scared me don't dare shoot.",
      why: {
        cn: "无主语起手，动词“吓”后直接用“得”挂出整句结果。",
        en: "补上指代那件事的 It，用 scared me so much 搭桥引出结果分句。",
        key: "“……得（引发某结果）”，用 so … (that) …。"
      },
      more: [
        { cn: "刚才最严重的时候也给我吓一跳。", en: "It gave me quite a scare at its worst just now." },
        { cn: "昨晚困得我睁不开眼。", en: "I was so sleepy last night I could barely keep my eyes open." }
      ],
      rules: ["P20", "P01"],
      cnBlocks: [
        { k: "sc", t: "吓得我", r: "main", n: "补齐主语 It，用 so much 连接结果：It scared me so much。" },
        { k: "da", t: "不敢拍了", r: "part", n: "结果从句（口语省掉 that）：I didn't dare take another shot。" }
      ],
      enBlocks: [
        { k: "it", t: "It", r: "add", n: "补齐主语，指代刚才发生的那一幕。" },
        { k: "sc", t: "scared me so much", r: "main", n: "核心谓语 + 程度。" },
        { k: "da", t: "I didn't dare take another shot.", r: "part", n: "引发的结果分句。" }
      ]
    },
    {
      id: "S18",
      source: "微信原话 · 比较补语与补宾语",
      cn: "你记得比我都清楚。",
      en: "You remember it even better than I do.",
      spine: "补上漏掉的宾语 it；“记得更清楚”不必硬翻 clearly，直接用 better than I do。",
      trap: "You remember more clear than me.",
      why: {
        cn: "省掉宾语“这件事”，用“得……清楚”表程度比较。",
        en: "remember 后补 it；英文里理解更深、记得更牢直接配副词比较级 better。",
        key: "记得更清楚 / 懂的更多：remember / know it better than I do。"
      },
      more: [
        { cn: "比我刚染的时候好看多了。", en: "It looks way better than right after I dyed it." },
        { cn: "感觉一直躺床上不如坐椅子舒服。", en: "Lying in bed all day doesn't feel as comfortable as sitting in a chair." }
      ],
      rules: ["P20", "P08"],
      cnBlocks: [
        { k: "rem", t: "你记得", r: "main", n: "补上宾语 it：You remember it。" },
        { k: "cmp", t: "比我都清楚", r: "part", n: "even better than I do（“都”对应递进词 even）。" }
      ],
      enBlocks: [
        { k: "rem", t: "You remember", r: "main", n: "主谓。" },
        { k: "it", t: "it", r: "add", n: "补全中文省略的宾语。" },
        { k: "cmp", t: "even better than I do.", r: "part", n: "副词比较级 + 助动词 do 对齐。" }
      ]
    },
    {
      id: "S19",
      source: "微信原话 · “让”字委托结构",
      cn: "让gpt帮我弄了个合并版的课表。",
      en: "I had ChatGPT put together a merged schedule for me.",
      spine: "请 AI 或别人办事绝不用 let，用 have sb. do；万能词“弄”还原成组装 put together。",
      trap: "Let GPT help me make a merged schedule.",
      why: {
        cn: "无主语起手，“让……帮我弄”连用三个高频口语词。",
        en: "let 只表“允许放行”；委托安排干活用 have it do 或 get it to do，省掉多余的 help。",
        key: "让 AI / 别人干活：I had … do … / I got … to do …。"
      },
      more: [
        { cn: "刚才让gpt给我又改了一下报告。", en: "I just got ChatGPT to revise my report again." },
        { cn: "我现在都用codex帮我做软件了。", en: "I use Codex to build software for me now." }
      ],
      rules: ["P21", "P09", "P04"],
      cnBlocks: [
        { k: "let", t: "让gpt帮我", r: "main", n: "补主语 I，用委托使役动词 had ChatGPT …（不用 let）。" },
        { k: "do", t: "弄了个合并版的课表", r: "part", n: "“弄/拼合”还原为具体动作 put together a merged schedule。" }
      ],
      enBlocks: [
        { k: "s", t: "I", r: "add", n: "补全主语。" },
        { k: "let", t: "had ChatGPT", r: "main", n: "have + 对象 + 动词原形，表安排执行。" },
        { k: "do", t: "put together a merged schedule for me.", r: "part", n: "put together 替代万能词“弄”。" }
      ]
    },
    {
      id: "S20",
      source: "微信原话 · “把”加“让”组合",
      cn: "只要你把要求给到位让它去做就行。",
      en: "All you need to do is spell out your requirements clearly and have it run with them.",
      spine: "“只要……就行”用 All you need to do is…；“给到位”是讲清楚，“让它做”用 have it run with them。",
      trap: "As long as you give requirements in place let it go do is ok.",
      why: {
        cn: "“把要求给到位”“让它去做”“就行”全是纯正中文口语套话。",
        en: "还原真实动作：把要求逐条讲明（spell out clearly），再安排它执行（have it run with them）。",
        key: "“只要做 X 就行”：All you need to do is X。"
      },
      more: [
        { cn: "我直接全权让codex帮我处理了。", en: "I just handed the whole thing over to Codex." },
        { cn: "那你记得把安装的文件夹自己命名好。", en: "Just remember to name the install folder properly yourself." }
      ],
      rules: ["P21", "P19", "P09"],
      cnBlocks: [
        { k: "frame", t: "只要你…就行", r: "main", n: "地道壳结构：All you need to do is …" },
        { k: "req", t: "把要求给到位", r: "part", n: "还原实际动作：把需求讲透 spell out your requirements clearly。" },
        { k: "run", t: "让它去做", r: "part", n: "委托执行：have it run with them（补齐复数指代 them）。" }
      ],
      enBlocks: [
        { k: "frame", t: "All you need to do is", r: "main", n: "“你只需要……”立住主干。" },
        { k: "req", t: "spell out your requirements clearly", r: "part", n: "spell out 精准表达“讲清楚、给到位”。" },
        { k: "and", t: "and", r: "add", n: "连接第二步动作。" },
        { k: "run", t: "have it run with them.", r: "part", n: "have it do 表交办，run with them 表顺着往下推进。" }
      ]
    },
    {
      id: "S21",
      source: "微信原话 · 口语推测刻度",
      cn: "看来不是网的问题，说不定是地区的问题。",
      en: "Looks like it's not a network issue — it might be a region lock.",
      spine: "“看来”用 Looks like 起手，“说不定”用 might be 表突发想到的另一种可能。",
      trap: "See not net problem, maybe is area problem.",
      why: {
        cn: "两半句都省略了主语“这件事”，靠“看来”和“说不定”区分语气。",
        en: "口语用 Looks like 直接领起判断，后半句补齐主语 it + might be。",
        key: "凭迹象判断说 Looks like…；突发奇想说 it might be…。"
      },
      more: [
        { cn: "剩下的几个估计都有事。", en: "The rest of them are probably busy." },
        { cn: "那个游戏打折明天好像就结束了。", en: "I think the sale on that game ends tomorrow." }
      ],
      rules: ["P22", "P01"],
      cnBlocks: [
        { k: "lk", t: "看来", r: "part", n: "口语高频起手：(It) looks like…" },
        { k: "n1", t: "不是网的问题", r: "main", n: "补齐主语 it：it's not a network issue。" },
        { k: "n2", t: "说不定是地区的问题", r: "main", n: "用 might be 表达“说不定是”：it might be a region lock。" }
      ],
      enBlocks: [
        { k: "lk", t: "Looks like", r: "part", n: "口语常省掉句首 It，直接说 Looks like。" },
        { k: "n1", t: "it's not a network issue —", r: "main", n: "前半判断。" },
        { k: "n2", t: "it might be a region lock.", r: "main", n: "后半推测，补齐主语 it。" }
      ]
    },
    {
      id: "S22",
      source: "微信原话 · “应该差不多”",
      cn: "半小时应该差不多。",
      en: "Half an hour should be about right.",
      spine: "中文万能评价“应该差不多”，英文用 should be about right 或 should do it。",
      trap: "Half hour should almost same.",
      why: {
        cn: "“差不多”既能指长得像，也能指时间、数量够用恰当。",
        en: "表示时间或分量“够用、合适”，用 about right 或 should do it 最地道。",
        key: "时间/数量差不多够了：should be about right / should do it。"
      },
      more: [
        { cn: "不过也差不多，就隔了两公里。", en: "It's pretty close though — only two kilometers apart." },
        { cn: "这次玩得差不多了，咱们撤吧。", en: "We've pretty much had our fill — let's head back." }
      ],
      rules: ["P22"],
      cnBlocks: [
        { k: "t", t: "半小时", r: "main", n: "主语：Half an hour。" },
        { k: "sh", t: "应该", r: "main", n: "合理推测：should be。" },
        { k: "ok", t: "差不多", r: "main", n: "不是 almost same，而是“大致合适”：about right。" }
      ],
      enBlocks: [
        { k: "t", t: "Half an hour", r: "main", n: "时间名词作主语。" },
        { k: "sh", t: "should be", r: "main", n: "温和推断。" },
        { k: "ok", t: "about right.", r: "main", n: "地道表达“差不多正好”。" }
      ]
    },
    {
      id: "S23",
      source: "微信原话 · “大不了”兜底语气",
      cn: "就算我没带，大不了也就是在超市再买一把伞。",
      en: "Even if I forget to bring it, worst case I'll just grab another umbrella at the store.",
      spine: "“就算”用 Even if；口语高频词“大不了”对应固定短语 worst case。",
      trap: "Even if I didn't bring, big deal buy another umbrella in supermarket.",
      why: {
        cn: "前半句省掉“带它”，后半句用“大不了也就是……”给最坏情况兜底。",
        en: "补上宾语 it，用 worst case + I'll just … 轻松表达“最坏也不过如此”。",
        key: "“大不了……”张嘴就说：Worst case, I'll just …。"
      },
      more: [
        { cn: "大不了明天早起半小时把它弄完。", en: "Worst case, I'll just get up half an hour early tomorrow to finish it." },
        { cn: "根本没耽误多少时间。", en: "It barely took any extra time at all." }
      ],
      rules: ["P23", "P08", "P16"],
      cnBlocks: [
        { k: "ei", t: "就算我没带", r: "part", n: "Even if I forget to bring it（补上宾语 it，真实条件用现在时）。" },
        { k: "wc", t: "大不了也就是", r: "add", n: "地道口语兜底词：worst case (+ just)。" },
        { k: "buy", t: "在超市再买一把伞", r: "main", n: "主干动作先买伞，地点 at the store 放最后。" }
      ],
      enBlocks: [
        { k: "ei", t: "Even if I forget to bring it,", r: "part", n: "让步条件从句，补齐 it。" },
        { k: "wc", t: "worst case", r: "add", n: "对应“大不了”。" },
        { k: "buy", t: "I'll just grab another umbrella at the store.", r: "main", n: "grab 比 buy 更有随手买一把的口语感，地点挂尾。" }
      ]
    },
    {
      id: "S24",
      source: "微信原话 · “……算了”妥协提议",
      cn: "不然你重新注册一个账号算了。",
      en: "Otherwise, you might as well just sign up for a new account.",
      spine: "中文句末的“……算了”表图省事的妥协建议，英文固定用 might as well just …。",
      trap: "Otherwise you re-register an account forget it.",
      why: {
        cn: "“算了”放在句尾不是放弃（forget it），而是“索性就这么办吧”。",
        en: "might as well 专门表达“既然别的方法麻烦，倒不如干脆做某事”。",
        key: "“干脆……算了” = might as well just …。"
      },
      more: [
        { cn: "算了，看网上视频感觉不太感兴趣。", en: "Never mind — judging from the videos online, I'm not really into it." },
        { cn: "反正都到这儿了，进去看看算了。", en: "Since we're already here, we might as well go in and take a look." }
      ],
      rules: ["P23", "P18"],
      cnBlocks: [
        { k: "ow", t: "不然", r: "part", n: "Otherwise, …" },
        { k: "you", t: "你重新注册一个账号", r: "main", n: "sign up for a new account。" },
        { k: "sl", t: "算了", r: "add", n: "移到动词前面变成情态短语 might as well just。" }
      ],
      enBlocks: [
        { k: "ow", t: "Otherwise,", r: "part", n: "承接上文。" },
        { k: "sl", t: "you might as well just", r: "add", n: "精准传达“干脆……算了”的语气。" },
        { k: "you", t: "sign up for a new account.", r: "main", n: "核心动作。" }
      ]
    },
    {
      id: "S25",
      source: "微信原话 · “本来……”原计划反差",
      cn: "本来不想起来，但是想上个厕所。",
      en: "I wasn't going to get up, but I had to use the bathroom.",
      spine: "中文的“本来（打算/不想）”，英文不用找副词，直接用 was / were going to 自带反差。",
      trap: "Originally don't want get up, but want go toilet.",
      why: {
        cn: "省掉主语“我”，靠“本来”标明原定想法被打断。",
        en: "过去将来时 I wasn't going to do 天生自带“原本不打算（结果还是起来了）”的含义。",
        key: "“我本来想……” = I was going to … / I meant to …。"
      },
      more: [
        { cn: "本来定的那个十点的。", en: "I originally booked the 10 o'clock one." },
        { cn: "本来还在生气，看到照片就严肃不起来了。", en: "I was still mad at first, but seeing that photo cracked me up." }
      ],
      rules: ["P23", "P04"],
      cnBlocks: [
        { k: "og", t: "本来不想起来", r: "main", n: "补齐主语 I，用 I wasn't going to get up 一步到位表达“本来不打算起来”。" },
        { k: "bt", t: "但是想上个厕所", r: "main", n: "生理需要用 had to use the bathroom 比 want 更地道。" }
      ],
      enBlocks: [
        { k: "og", t: "I wasn't going to get up,", r: "main", n: "wasn't going to 自带“本来不想”的含义。" },
        { k: "bt", t: "but I had to use the bathroom.", r: "main", n: "转折说明实际原因。" }
      ]
    },
    {
      id: "S26",
      source: "微信原话 · “要不是……”事后庆幸",
      cn: "要不是我订了一点的闹钟，课都赶不上。",
      en: "If I hadn't set an alarm for 1 p.m., I would've missed class.",
      spine: "事情已经过去且庆幸没迟到，用过去完成时虚拟（hadn't set … would've missed）。",
      trap: "If not I set 1 o'clock alarm, class can't catch.",
      why: {
        cn: "中文靠“要不是……都……”表达后怕与庆幸，动词无变形。",
        en: "对已发生事实做反向假设，必须退两格：If + had done, would have done。",
        key: "庆幸过去某事：“要不是……” = If I hadn't … / If it weren't for …。"
      },
      more: [
        { cn: "要是没有标点符号影响，打字速度绝对上100了。", en: "Without punctuation slowing me down, my typing speed would easily top 100 WPM." },
        { cn: "要是我自己吃的话，大概率点烤盘饭。", en: "If I were eating alone, I'd probably just get a sizzling rice plate." }
      ],
      rules: ["P14", "P23"],
      cnBlocks: [
        { k: "if", t: "要不是我订了一点的闹钟", r: "part", n: "过去反事实条件：If I hadn't set an alarm for 1 p.m.。" },
        { k: "ms", t: "课都赶不上", r: "main", n: "补齐主语 I，结果用 would've missed class。" }
      ],
      enBlocks: [
        { k: "if", t: "If I hadn't set an alarm for 1 p.m.,", r: "part", n: "hadn't set 标明“实际上订了”。" },
        { k: "ms", t: "I would've missed class.", r: "main", n: "would've missed 标明“差点就迟到了”。" }
      ]
    },
    {
      id: "S27",
      source: "微信原话 · 日常连动去买东西",
      cn: "我的手柄电池没电了，现在去超市买个电池。",
      en: "My controller battery is dead, so I'm heading to the store to grab a new one.",
      spine: "两个分句中间补齐连词 so；后半句“去超市”是主干，“买电池”用 to grab 降级表目的。",
      trap: "My controller battery no power, now go supermarket buy a battery.",
      why: {
        cn: "“没电”中文像动词，英文是形容词状态 dead；后半句省主语且连排“去、买”双动词。",
        en: "补齐系动词 is dead、连词 so 和主语 I'm；第二个动词变不定式 to grab a new one（用 one 避免重复 battery）。",
        key: "电子设备没电了 = is dead / died；正在去某地 = I'm heading to …。"
      },
      more: [
        { cn: "用的久的话，我先吃个饭再过去。", en: "If it takes a while, I'll grab a bite first before heading over." },
        { cn: "明天咱俩去附近看看。", en: "Let's go check out the area nearby tomorrow." }
      ],
      rules: ["P05", "P10", "P04"],
      cnBlocks: [
        { k: "dd", t: "我的手柄电池没电了", r: "main", n: "英文用形容词状态：My controller battery is dead。" },
        { k: "go", t: "现在去超市", r: "main", n: "补齐连词 so 与主语：so I'm heading to the store。" },
        { k: "by", t: "买个电池", r: "part", n: "目的降级为 to grab a new one（用 one 代指前面的 battery）。" }
      ],
      enBlocks: [
        { k: "dd", t: "My controller battery is dead,", r: "main", n: "前半状态主干。" },
        { k: "so", t: "so", r: "add", n: "连接因果分句不可少。" },
        { k: "go", t: "I'm heading to the store", r: "main", n: "后半唯一谓语（正在动身去）。" },
        { k: "by", t: "to grab a new one.", r: "part", n: "不定式表目的，one 避免重复名词。" }
      ]
    },
    {
      id: "S28",
      source: "微信原话 · 双话题句与补宾语",
      cn: "我这座位我找了半天没看到。",
      en: "I looked all over for my seat and still couldn't spot it.",
      spine: "剥掉中文双主语话题“我这座位我……”，恢复动宾顺序，句尾补上指代座位的 it。",
      trap: "My this seat I looked half day didn't see.",
      why: {
        cn: "先把话题“我这座位”拎到最前头，后面“没看到”又省掉了宾语“它”；“半天”是夸张虚指，不是 12 小时。",
        en: "主语只留 I；“找了半天”意译为 looked all over / for ages；spot 后必带宾语 it。",
        key: "中文的“半天”不是 half a day，是 for ages / all over。"
      },
      more: [
        { cn: "刚才那个邮件还没发过来吗？", en: "Hasn't that email come through yet?" },
        { cn: "我一旦离开家就忘记家里还有只猫了。", en: "The second I leave home, I completely forget we even have a cat." }
      ],
      rules: ["P03", "P08", "P10"],
      cnBlocks: [
        { k: "st", t: "我这座位", r: "part", n: "受事话题挪回 look for 后面：my seat。" },
        { k: "lk", t: "我找了半天", r: "main", n: "“半天”是到处找了很久：I looked all over for…" },
        { k: "no", t: "没看到", r: "main", n: "用 spot（在一堆座位里认出）并补齐宾语 it：couldn't spot it。" }
      ],
      enBlocks: [
        { k: "lk", t: "I looked all over", r: "main", n: "主干动作 1，all over 传神译出“找半天”。" },
        { k: "st", t: "for my seat", r: "part", n: "look 不及物，加 for 引出目标。" },
        { k: "no", t: "and still couldn't spot", r: "main", n: "并列动作 2。" },
        { k: "it", t: "it.", r: "add", n: "强制补全及物宾语。" }
      ]
    },
    {
      id: "S29",
      source: "微信原话 · 委婉反问句",
      cn: "临时过来是不是太赶了？",
      en: "Wouldn't coming over on such short notice be a bit too rushed?",
      spine: "动名词“临时过来”直接当主语；用过去情态否定问句 Wouldn't … 温和征询对方感受。",
      trap: "Temporary come over is or not too hurry?",
      why: {
        cn: "无主语，用“是不是……”提问，“临时”不是 temporary（短期临时工），而是通知太仓促。",
        en: "“临时通知/决定”地道短语是 on short notice；Wouldn't … be … 完美还原“是不是有点太……了”。",
        key: "“临时（决定/通知）” = last-minute / on short notice。"
      },
      more: [
        { cn: "但是你时间太赶了，吃完饭还要着急忙慌赶回去。", en: "You're way too tight on time though — you'd have to rush right back after eating." },
        { cn: "搭不搭无所谓吧，穿着舒服就行。", en: "Who cares if it matches, as long as it's comfy." }
      ],
      rules: ["P02", "P15", "P10"],
      cnBlocks: [
        { k: "cm", t: "临时过来", r: "main", n: "动名词短语直接做主语：coming over on such short notice。" },
        { k: "ask", t: "是不是", r: "add", n: "英文不用 is or not，用委婉反问 Wouldn't … be …?" },
        { k: "rs", t: "太赶了", r: "main", n: "形容词表语：a bit too rushed。" }
      ],
      enBlocks: [
        { k: "ask", t: "Wouldn't", r: "add", n: "句首温和反问，体贴不生硬。" },
        { k: "cm", t: "coming over on such short notice", r: "main", n: "动作短语作主语，on short notice 对应“临时”。" },
        { k: "rs", t: "be a bit too rushed?", r: "main", n: "系表核心。" }
      ]
    },
    {
      id: "S30",
      source: "微信原话 · 深度观点表达",
      cn: "代价就是它会偷走你的很多精力，投入和回报根本不成正比。",
      en: "The catch is that it drains your energy — the payoff just isn't worth the effort.",
      spine: "“代价/隐患是”用 The catch is that…；“投入和回报不成正比”去外壳还原为“回报配不上精力”。",
      trap: "The price is it steals your many energy, input and output totally not proportional.",
      why: {
        cn: "后半句“投入和回报不成正比”是典型的中文成语式评价，字面直译 proportional 像数学题。",
        en: "the catch 专指“暗藏的代价/坑”；日常英语用 the payoff isn't worth the effort 说人话。",
        key: "遇到中文四字套话（不成正比），拆回最朴素的得失对比。"
      },
      more: [
        { cn: "只要能连上外网，就有用不完的资源和方法。", en: "Once you have open internet access, the resources and solutions are endless." },
        { cn: "不把知识理清楚我就浑身不得劲。", en: "It bugs me to no end if I don't sort the concepts out clearly." }
      ],
      rules: ["P11", "P17", "P12"],
      cnBlocks: [
        { k: "ct", t: "代价就是", r: "main", n: "口语说隐藏的代价/坏处，用 The catch is that… 最地道。" },
        { k: "dr", t: "它会偷走你的很多精力", r: "main", n: "energy 不可数不加 many，用 drains your energy。" },
        { k: "pr", t: "投入和回报根本不成正比", r: "part", n: "破除数学字面，直接说回报不值当：the payoff just isn't worth the effort。" }
      ],
      enBlocks: [
        { k: "ct", t: "The catch is that", r: "main", n: "表语从句框。" },
        { k: "dr", t: "it drains your energy —", r: "main", n: "精练地道。" },
        { k: "pr", t: "the payoff just isn't worth the effort.", r: "part", n: "脱掉成语外壳，母语者一听就懂。" }
      ]
    }
  ],

  read: [
    {
      id: "R1",
      tokens: [
        { t: "Many learners", lv: 1, r: "main" },
        { t: "take", lv: 1, r: "main" },
        { t: "it", lv: 1, r: "add" },
        { t: "for granted", lv: 1, r: "main" },
        { t: "that memorizing words alone will make them fluent,", lv: 2 },
        { t: "overlooking how much grammar shapes expression.", lv: 3 }
      ],
      levels: [
        { label: "主干", cn: "许多学习者想当然地认为（某件事）。" },
        { label: "+ 真宾语", cn: "许多学习者想当然地认为，光背单词就能说得流利。" },
        { label: "完整", cn: "许多学习者想当然地认为，光背单词就能说得流利，却忽视了语法对表达的影响有多大。" }
      ],
      tip: "it 不指前面的词，而是指后面的 that 从句；句尾 overlooking 的逻辑主语仍是 learners。",
      misread: "把 it 当成“它”往前面找，找不到就开始凭感觉猜。"
    },
    {
      id: "R2",
      tokens: [
        { t: "While memorizing vocabulary is often seen as the foundation of language learning,", lv: 3 },
        { t: "a large vocabulary", lv: 1, r: "main" },
        { t: "can no more guarantee", lv: 1, r: "main" },
        { t: "fluency", lv: 1, r: "main" },
        { t: "than", lv: 2, r: "add" },
        { t: "a pile of bricks can turn itself into a house.", lv: 2 }
      ],
      levels: [
        { label: "主干", cn: "大词汇量并不能保证流利。" },
        { label: "+ 类比", cn: "大词汇量不能保证流利，正如一堆砖不能自己变成房子。" },
        { label: "完整", cn: "尽管背单词常被看作学语言的基础，但大词汇量不能保证流利，正如一堆砖不能自己变成房子。" }
      ],
      tip: "no more A than B 表示“A 和 B 一样不可能”；句首 While 表示“尽管”。",
      misread: "看到 more … than 猜成“比……更能保证”，意思彻底读反。"
    },
    {
      id: "R3",
      tokens: [
        { t: "Used to putting words together loosely,", lv: 4 },
        { t: "many speakers", lv: 1, r: "main" },
        { t: "lack", lv: 1, r: "main" },
        { t: "practice", lv: 1, r: "main" },
        { t: "in fitting their thoughts into a strict structure", lv: 2 },
        { t: "that requires a clear hierarchy.", lv: 3 }
      ],
      levels: [
        { label: "主干", cn: "许多人缺少练习。" },
        { label: "+ 介词", cn: "许多人缺少把想法放进严格结构的练习。" },
        { label: "+ 从句", cn: "许多人缺少把想法放进严格、层次分明的结构中的练习。" },
        { label: "完整", cn: "由于习惯了随意拼词，许多人缺少把想法放进严格、层次分明的结构中的练习。" }
      ],
      tip: "句首 Used to … 是过去分词作原因状语，主干从逗号后才开始；后置修饰顺着往右断开读。",
      misread: "把句首 Used 当成谓语动词“使用了”，整句结构读乱。"
    },
    {
      id: "R4",
      tokens: [
        { t: "The real bottleneck", lv: 1, r: "main" },
        { t: "lies", lv: 1, r: "main" },
        { t: "not so much in", lv: 2, r: "add" },
        { t: "a shortage of advanced words", lv: 2 },
        { t: "as in", lv: 1, r: "add" },
        { t: "the absence of", lv: 3 },
        { t: "a clear thread connecting each clause.", lv: 1, r: "main" }
      ],
      levels: [
        { label: "主干", cn: "真正的瓶颈在于缺少一条串联各分句的清晰主线。" },
        { label: "+ 取舍对比", cn: "真正的瓶颈与其说在于缺高级词汇，不如说在于缺清晰主线。" },
        { label: "完整", cn: "真正的瓶颈与其说在于缺乏高级词汇，不如说在于没有一条串联各分句的清晰主线。" }
      ],
      tip: "not so much A as B = 与其说是 A，不如说是 B（作者真正肯定的是 as 后面的 B）；absence of 名词还原成“没有”。",
      misread: "不认识 not so much … as 骨架，误以为“没有高级词那么多”。"
    },
    {
      id: "R5",
      tokens: [
        { t: "Had the team trimmed the cluttered interface earlier,", lv: 2 },
        { t: "new users", lv: 1, r: "main" },
        { t: "would not have struggled", lv: 1, r: "main" },
        { t: "to spot the core workflow", lv: 1, r: "main" },
        { t: "on their very first visit.", lv: 3 }
      ],
      levels: [
        { label: "主干", cn: "新用户本来不会那么费劲才看懂核心流程。（实际很费劲）" },
        { label: "+ 倒装假设", cn: "要是团队早点精简杂乱界面的话，新用户本来不会那么费劲才看懂核心流程。" },
        { label: "完整", cn: "要是团队早点精简杂乱界面的话，新用户第一次打开时本来就不会那么费劲才看懂核心流程了。" }
      ],
      tip: "句首 Had the team … 等于 If the team had …（省略 if 的虚拟倒装），配主句 would not have done 表“当初本不会，可惜没做到”。",
      misread: "看到句首 Had 以为是疑问句，看到 would not 以为真的没费劲，把遗憾批评读成了表扬。"
    },
    {
      id: "R6",
      tokens: [
        { t: "While many engineers focus on writing clever code,", lv: 3 },
        { t: "the ability", lv: 1, r: "main" },
        { t: "to explain complex ideas clearly", lv: 2 },
        { t: "often determines", lv: 1, r: "main" },
        { t: "how far their projects can go.", lv: 1, r: "main" }
      ],
      levels: [
        { label: "主干", cn: "这种能力往往决定了他们的项目能走多远。" },
        { label: "+ 后置定语", cn: "清晰解释复杂想法的能力，往往决定了他们的项目能走多远。" },
        { label: "完整", cn: "尽管许多工程师只专注于写巧妙的代码，但把复杂想法讲清楚的能力往往才决定项目能走多远。" }
      ],
      tip: "主语 the ability 和谓语 determines 中间插了一串 to explain … 作后置定语；先越过定语让主谓接上。",
      misread: "把 ideas 当成 determines 的主语，或者句首 While 读成“当……的时候”。"
    },
    {
      id: "R7",
      tokens: [
        { t: "The rapid shift toward digital notes,", lv: 1, r: "main" },
        { t: "which frees writers from fixed layouts,", lv: 3 },
        { t: "makes", lv: 1, r: "main" },
        { t: "it", lv: 1, r: "add" },
        { t: "possible", lv: 1, r: "main" },
        { t: "to reshape an entire framework as new insights emerge.", lv: 2 }
      ],
      levels: [
        { label: "主干", cn: "向数字笔记的快速转变，让（某件事）成为可能。" },
        { label: "+ 真宾语", cn: "向数字笔记的转变，让我们能随着新认知的出现随时重塑整个框架。" },
        { label: "完整", cn: "向数字笔记的快速转变把写作者从固定版式中解放出来，让我们能随着新认知的出现随时重塑整个框架。" }
      ],
      tip: "双逗号中间的 which … 是补充说明，先跳过它，让主语 The rapid shift 直接连上谓语 makes it possible。",
      misread: "被中间的 which 从句打断后找不到 makes 的主语，也不认识 it 指代后面的 to reshape …。"
    },
    {
      id: "R8",
      tokens: [
        { t: "Far from simplifying daily communication,", lv: 3 },
        { t: "relying solely on context", lv: 1, r: "main" },
        { t: "leaves", lv: 1, r: "main" },
        { t: "critical details", lv: 1, r: "main" },
        { t: "open to guesswork", lv: 2 },
        { t: "whenever a topic grows complex.", lv: 4 }
      ],
      levels: [
        { label: "主干", cn: "单靠语境会让关键细节悬而未决。" },
        { label: "+ 补语", cn: "单靠语境会让关键细节只能靠猜。" },
        { label: "+ 句首反转", cn: "单靠语境非但没有简化日常沟通，反而让关键细节只能靠猜。" },
        { label: "完整", cn: "每当话题变得复杂，单靠语境非但不能简化沟通，反而会让关键细节只能靠猜。" }
      ],
      tip: "句首 Far from doing 表示“非但没有……（反而完全相反）”；主语是动名词短语 relying solely on context。",
      misread: "漏看 Far from 的强否定含义，以为是在夸“靠语境能简化沟通”。"
    },
    {
      id: "R9",
      tokens: [
        { t: "It was not until", lv: 2, r: "add" },
        { t: "he tried to express his own raw thoughts in English", lv: 2 },
        { t: "that", lv: 1, r: "add" },
        { t: "he realized", lv: 1, r: "main" },
        { t: "how little isolated word lists actually helped.", lv: 1, r: "main" }
      ],
      levels: [
        { label: "主干", cn: "他这才意识到，孤立的单词表其实帮不上什么忙。" },
        { label: "完整（强调时间点）", cn: "直到他试着用英文表达自己的原生态想法时，他才意识到孤立的单词表其实帮不上什么忙。" }
      ],
      tip: "It was not until A that B 是固定强调骨架，真正的主句核心在 that 后面的 B（直到 A 发生，才有了 B）。",
      misread: "被开头的 not 误导，以为整句话在说“他没有意识到”。"
    },
    {
      id: "R10",
      tokens: [
        { t: "The widespread assumption", lv: 1, r: "main" },
        { t: "that reading comprehension automatically translates into speaking ability", lv: 2 },
        { t: "ignores", lv: 1, r: "main" },
        { t: "the gap", lv: 1, r: "main" },
        { t: "between passive recognition and active sentence building.", lv: 3 }
      ],
      levels: [
        { label: "主干", cn: "这种普遍假设忽视了差距。" },
        { label: "+ 假设内容", cn: "“阅读能看懂就自然能开口说”这一普遍假设，忽视了差距。" },
        { label: "完整", cn: "“阅读能看懂就自然能转化成口语能力”这一普遍假设，忽视了被动认词与主动造句之间的鸿沟。" }
      ],
      tip: "that … 紧跟在抽象名词 assumption 后解释其具体内容（同位语从句），先跳过它让 assumption 直接连上唯一谓语 ignores。",
      misread: "把从句里的 translates 当成全句谓语，读到后面的 ignores 时卡住。"
    },
    {
      id: "R11",
      tokens: [
        { t: "Much as", lv: 3, r: "add" },
        { t: "modern translation tools can handle routine messages,", lv: 3 },
        { t: "internalizing core structural patterns", lv: 1, r: "main" },
        { t: "remains", lv: 1, r: "main" },
        { t: "essential", lv: 1, r: "main" },
        { t: "for anyone hoping to think directly in another language.", lv: 2 }
      ],
      levels: [
        { label: "主干", cn: "内化核心结构规律依然至关重要。" },
        { label: "+ 适用对象", cn: "对于任何希望用另一门语言直接思考的人来说，内化核心结构规律依然至关重要。" },
        { label: "完整", cn: "尽管现代翻译工具已经能应付日常消息，但对于希望用外语直接思考的人来说，内化核心结构规律依然至关重要。" }
      ],
      tip: "句首 Much as … 等于 Although …（表让步“尽管非常……”），主句主语是动名词短语 internalizing …。",
      misread: "把句首 Much as 读成“像……一样多”，完全抓反前半句的退让语气。"
    },
    {
      id: "R12",
      tokens: [
        { t: "How effortlessly a reader follows a long article", lv: 1, r: "main" },
        { t: "depends", lv: 1, r: "main" },
        { t: "less on", lv: 2, r: "add" },
        { t: "bolded keywords scattered across the page", lv: 2 },
        { t: "than on", lv: 1, r: "add" },
        { t: "a single clear thread verified from start to finish.", lv: 1, r: "main" }
      ],
      levels: [
        { label: "主干", cn: "读者读长文有多轻松，主要取决于一条从头印证到底的清晰主线。" },
        { label: "完整（取舍对比）", cn: "读者跟读一篇长文有多轻松，与其说取决于满页零散加粗的关键词，不如说取决于一条从头印证到底的清晰主线。" }
      ],
      tip: "句首 How … 整句打包作单数主语（配 depends）；less on A than on B 表示“不那么取决于 A，而更取决于 B”。",
      misread: "看到 How 以为是问句，看到 less … than 以为后面的主线更不重要（其实肯定的是后面！）。"
    }
  ],

  rules: [
    {
      id: "P01", num: "01", stage: "G1", short: "形式主语 it", note: "主语槽位契约与形式占位机制",
      spine: "主语和宾语槽位不能空。没人做动作，或内容太长时，先用 it 占位。",
      why: "中文可以无主语，也能把长主语直接放句首；英文谓语前必须有词占座，又嫌长内容挡在前面头重脚轻。",
      how: "讲天气、时间、距离、难易时，先说 It's …；遇到“让做某事更难/更容易”，直接套 make it harder / easier to …。",
      examples: [
        { cn: "外面天气在下雨。（你的原话）", en: "It's raining outside." },
        { cn: "这样反而会增大我拆解你意思的难度。（你的原话）", en: "Doing so actually makes it harder for me to unpack what you mean." },
        { cn: "坐地铁去机场大概要四十分钟。", en: "It takes about 40 minutes to get to the airport by subway." },
        { cn: "光靠死记硬背很难真正掌握一门语言。", en: "It's hard to truly master a language through rote memorization alone." }
      ]
    },
    {
      id: "P02", num: "02", stage: "G1", short: "让事情当主语", note: "人称视角与无灵主语转换",
      spine: "不必句句拿“我、我们”开头，直接让事件、动作或原因本身当主语。",
      why: "中文习惯从人说起；英文里任何事件或动名词都能直接坐主语位驱动结果，省掉一层从句。",
      how: "想说“因为某事，让我……”时，直接拿那件事当主语（X came up / hit me / shaped / kept me from …）。",
      examples: [
        { cn: "刚开始的这部分讨论，很大概率会决定项目未来的发展。（你的原话）", en: "These early discussions will largely shape where this project goes." },
        { cn: "我今天突然有事，去不了了。", en: "Something came up today, so I can't make it." },
        { cn: "我一上台紧张得话都说不出来。", en: "Nervousness left me speechless on stage." },
        { cn: "昨晚那杯浓茶害得我一直没睡着。", en: "That strong tea last night kept me awake." }
      ]
    },
    {
      id: "P03", num: "03", stage: "G1", short: "去掉话题外壳", note: "话题评论结构与主谓锁定",
      spine: "中文爱先抛话题框再评论；转英文先剥掉外壳，直接锁定真主语和真谓语。",
      why: "中文“关于…… / 出现一种情况就是……”直译会出现双谓语或主谓搭配错误。",
      how: "删掉开头的“……方面 / 有一种情况是”，直接找出谁发出了什么动作或处于什么状态。",
      examples: [
        { cn: "我常常会出现一种尴尬就是，认识词却组不成句。（你的原话）", en: "I often find myself knowing all the words, yet unable to form a sentence." },
        { cn: "这家餐厅服务特别周到。", en: "The service at this restaurant is great." },
        { cn: "价格方面我们还可以再商量。", en: "The price is still negotiable." },
        { cn: "明天开会的事，我已经通知大家了。", en: "I've already told everyone about tomorrow's meeting." }
      ]
    },
    {
      id: "P04", num: "04", stage: "G1", short: "补全省掉的主语", note: "隐身主语补全与语态视角切换",
      spine: "中文连续分句能省的主语，英文每个带时态的分句都必须补齐。",
      why: "中文靠语境共享主语或暗含被动；英文每个有限从句都要求主语显式在场，且严禁逗号后裸接 is because。",
      how: "泛指经验补 you 或 we；不提施动者时（“饭做好了”）用状态或被动；事物自身特性用主动表被动（sells well）。",
      examples: [
        { cn: "中文说多了，就不知道怎么转成英语。（你的原话）", en: "When you speak Chinese all the time, you get stuck switching to English." },
        { cn: "要是不喜欢，七天内随时可以退。", en: "If you don't like it, you can return it within seven days." },
        { cn: "饭做好了，趁热吃吧。", en: "Dinner is ready — eat while it's hot!" },
        { cn: "这件衬衫机洗也不会缩水。", en: "This shirt washes well and won't shrink." }
      ]
    },

    {
      id: "P05", num: "05", stage: "G2", short: "只留一个谓语", note: "单核谓语铁律与多动词降级术",
      spine: "一个简单句只留一个带时态的谓语动词，其余动作全部降级。",
      why: "中文动词不变形，可连排成流水句；英文靠唯一谓语锚定全句时态，多出一个原形动词直接报错。",
      how: "先选核心动词当谓语；目的改成 to do，伴随或结果改成 -ing，进出路径改成介词（into / across）。",
      examples: [
        { cn: "我想用来对比总结中英文差异，帮助我学好英语。（你的原话）", en: "I want to use this to compare how Chinese and English differ, helping me learn English." },
        { cn: "我下班顺路去趟超市买点水果。", en: "I'll stop by the supermarket on my way home to pick up some fruit." },
        { cn: "她推门走进了会议室。", en: "She walked into the meeting room." },
        { cn: "你可以发封邮件确认一下时间吗？", en: "Could you send an email to confirm the time?" }
      ]
    },
    {
      id: "P06", num: "06", stage: "G2", short: "修饰语放后面", note: "核心前置与修饰语后置悬挂",
      spine: "先说核心名词，超过两个词的修饰语一律排到它后面。",
      why: "中文把修饰语全憋在“的”字前面；英文先把靶心名词亮出来，再往右边挂介词、分词或从句。",
      how: "一听到“［一长串］的 X”，先别翻前面，直接先说 X，再接介词 / to do / -ing / -ed / that。",
      examples: [
        { cn: "我对你所有对话内说的话都是丰富的材料。（你的原话）", en: "Everything I say to you in our chats is rich raw material." },
        { cn: "更为重要的是隐藏在文档背后的逻辑主线。（你的原话）", en: "What matters more is the logic hidden behind the document." },
        { cn: "昨天开会讨论的那个方案通过了吗？", en: "Did the proposal we discussed at yesterday's meeting go through?" },
        { cn: "今天下午还有三封急需回复的邮件。", en: "I still have three urgent emails to reply to this afternoon." }
      ]
    },
    {
      id: "P07", num: "07", stage: "G2", short: "结论先说", note: "主干先行与状语挂尾",
      spine: "开口先砸主句结论，把原因、条件、时间地点顺手挂在后面。",
      why: "按中文先铺垫一堆原因再说结论，开口算从句时极易卡壳；主句先行能让骨架立刻站稳。",
      how: "先把核心结果说出来，后面自然跟上 because / since / if / 地点 + 时间。",
      examples: [
        { cn: "因为没有明确计划，我需要你帮我拓宽思路。（你的原话）", en: "I need you to help me think more broadly, since I don't have a clear plan." },
        { cn: "由于系统临时维护，下午两点的演示改到明天了。", en: "The 2 p.m. demo has been moved to tomorrow due to scheduled maintenance." },
        { cn: "昨天晚上在地铁站口，我偶遇了老同学。", en: "I bumped into an old classmate outside the subway station last night." },
        { cn: "只要大方向没错，细节边走边调就行。", en: "We can tweak the details as we go, as long as the direction is right." }
      ]
    },
    {
      id: "P08", num: "08", stage: "G2", short: "补全宾语", note: "及物边界与强制宾语补全",
      spine: "中文只要懂就能省的“它、它们”，英文及物动词后必须显式补上。",
      why: "英文严格校验动词右侧参数：及物动词缺宾语报错，不及物动词漏介词也报错。",
      how: "说完动词停顿前自问一句“把谁/它们？”，补上 it / them；记动词时连后面的介词一起记。",
      examples: [
        { cn: "我明明认识这些单词，但组不成一句话。（你的原话）", en: "I know the words, yet I can't put them together into a sentence." },
        { cn: "你发给我的那篇文章我读完了，很有启发。", en: "I finished reading the article you sent — loved it." },
        { cn: "这双鞋有点挤脚，我想换大一码。", en: "These shoes are a bit tight — I'd like to exchange them for a bigger size." },
        { cn: "我已经联系过客服了，在等他们回复我。", en: "I already contacted support and am waiting for them to reply to me." }
      ]
    },

    {
      id: "P09", num: "09", stage: "G3", short: "万能动词", note: "中文万能泛动词与范畴词的拆解",
      spine: "遇到“来、搞、弄、按照、处理”别查字面，直接说出具体的动作。",
      why: "中文这类词靠场景脑补意思；英文没有对应的万能胶水词，硬查字典必错（如把“按照”翻成 according to）。",
      how: "停下别查那个汉字，问自己实际动作是什么：选定用 go with，负责用 take care of，理顺用 sort out。",
      examples: [
        { cn: "按照这个来。（你的原话）", en: "Let's go with this." },
        { cn: "服务员，来两杯冰美式。", en: "Could I get two iced Americanos, please?" },
        { cn: "你先忙，剩下的事交给我来弄就行。", en: "You go ahead — I'll take care of the rest." },
        { cn: "我花了一上午才把网络故障搞定。", en: "It took me all morning to sort out the network issue." }
      ]
    },
    {
      id: "P10", num: "10", stage: "G3", short: "小动词加介词", note: "弱动词加空间介词",
      spine: "用基础小动词加空间介词画出轨迹，代替难想的具体动词。",
      why: "中文靠大量具体动词描摹细节；英文日常表达靠十几个基础动词 + 方位介词（through / across / off / into）组合画面。",
      how: "想不出精准大词时，抓一个基础动词，把核心意思交给介词方向。",
      examples: [
        { cn: "我并不希望太快地落在具体的事情上。（你的原话）", en: "I don't want us to jump into details too early." },
        { cn: "我顺便把她也拉进了群聊。", en: "I looped her in on the group chat as well." },
        { cn: "好文章能把核心逻辑清晰传达给读者。", en: "Good writing gets the core logic cleanly across to the reader." },
        { cn: "我们已经把最难的那一关熬过去了。", en: "We've already pulled through the hardest part." }
      ]
    },
    {
      id: "P11", num: "11", stage: "G3", short: "去掉名词外壳", note: "名词化压缩与去外壳化",
      spine: "日常说话剥掉“进行探讨、增大难度”外壳；阅读外刊则把抽象名词还原成动作。",
      why: "中文书面语爱套“进行/实现/难度”空壳，直译成英文极其笨重；而英文正式文章爱用名词化打包动作。",
      how: "开口删掉“进行、实现、作出、的难度”，直接用动词或形容词；阅读遇到 the + 抽象名词 + of，当动词顺读。",
      examples: [
        { cn: "我们先进行初步的探索吧。（你的原话）", en: "Let's explore a bit first." },
        { cn: "下午开会主要是为了确定最终方案。", en: "We're meeting this afternoon to finalize the plan." },
        { cn: "睡眠不足会严重影响第二天的状态。", en: "Lack of sleep really hurts your focus the next day." },
        { cn: "我们对页面布局作出了一些微调。", en: "We tweaked the page layout a bit." }
      ]
    },
    {
      id: "P12", num: "12", stage: "G3", short: "冠词与单复数", note: "冠词与单复数的边界感",
      spine: "有清晰个体外壳的词绝不裸奔（必选 a / the / -s）；无界物质或概念不加 a。",
      why: "中文名词不分单复数；英文每个名词出口前都必须标明“是不是一个个的”以及“双方知不知道是哪个”。",
      how: "第一次提单个个体用 a；双方已锁定用 the；泛指一类用复数 -s；抽象与不可数词（information / advice / material）零冠词。",
      examples: [
        { cn: "这是一份非常丰富的材料。（你的原话）", en: "This is rich raw material.（不可数，不加 a）" },
        { cn: "我刚想到一个好点子，跟你说说。", en: "I just had a great idea — let me run it by you." },
        { cn: "你刚才给的那条建议非常管用。", en: "The tip you just gave me worked like a charm." },
        { cn: "那是一次特别难忘的经历 vs 他很有经验。", en: "That was an unforgettable experience. vs He has tons of experience." }
      ]
    },

    {
      id: "P13", num: "13", stage: "G4", short: "时态是镜头", note: "时态的镜头本质",
      spine: "过去时（did）拍过去那一刻的快照；现在完成时（have done）拍留存至今的当前状态。",
      why: "中文用“了”通吃过去与现状；英文一旦带昨天/刚才等过去时间点只能用 did，重在当下结果才用 have done。",
      how: "有具体过去时间词（yesterday / at noon / ago）闭眼用 did；只想说“现在已经搞定了”用 have done。",
      examples: [
        { cn: "现在命名问题解决了，咱们往下聊内容。（你的原话）", en: "Now that we've sorted out the name, let's focus on the content." },
        { cn: "我吃过午饭了，不用给我点。", en: "I've already had lunch — no need to order for me." },
        { cn: "我中午十二点跟同事一起吃的面。", en: "I had noodles with my coworker at noon." },
        { cn: "我到车站的时候，末班车已经开走了。", en: "The last bus had already left by the time I got to the station." }
      ]
    },
    {
      id: "P14", num: "14", stage: "G4", short: "真假设与假假设", note: "真假假设与条件时态",
      spine: "中文一个“如果”不分真假；英文把动词往过去退一格，标明“这只是假想或遗憾”。",
      why: "中文靠语境猜真假；英文用真实时态表可能发生的条件，用过去时配 would 表违背事实的推演。",
      how: "真有可能发生：if + 现在时，will；纯属假想：if + 过去时，would；事后追悔过去：if + had done，would have done。",
      examples: [
        { cn: "如果你严格按我的要求来，只会陷入死胡同。（你的原话）", en: "If you strictly followed my instructions, we'd just hit a dead end." },
        { cn: "如果明天不下雨，我们就去露营。（真实可能）", en: "If it doesn't rain tomorrow, we'll go camping." },
        { cn: "要是我现在手头有空，马上就帮你改了。（实际没空）", en: "If I were free right now, I'd fix it for you right away." },
        { cn: "要是早点备份，数据就不会丢了。（追悔过去）", en: "If we had backed it up earlier, we wouldn't have lost the data." }
      ]
    },
    {
      id: "P15", num: "15", stage: "G4", short: "过去时更客气", note: "时态后退与礼貌距离",
      spine: "明明是现在的请求却说 could、would、wanted——用时间退后换取礼貌留白。",
      why: "中文靠“吧、一下、麻烦”软化语气；英文没有句末语气词，通过把现在时退成过去时来降低压迫感。",
      how: "请人帮忙或提建议时，把 can / will / want 顺手退成 could / would / wanted / was wondering。",
      examples: [
        { cn: "可以再提个小建议。（你的原话）", en: "I just wanted to throw in one quick suggestion." },
        { cn: "你方便的时候能帮我核对一下数字吗？", en: "Could you double-check the numbers when you get a chance?" },
        { cn: "不知道你这周五中午有没有空？", en: "I was wondering if you might be free this Friday at noon?" },
        { cn: "把字号稍微调大一点会不会更好看？", en: "Would it look cleaner if we bumped up the font size a bit?" }
      ]
    },

    {
      id: "P16", num: "16", stage: "G5", short: "连词只用一个", note: "显性逻辑路标与双连词排斥铁律",
      spine: "“虽然……但是”“因为……所以”只能留一个连词；读复杂句先盯紧逻辑路标。",
      why: "英文一个从属连词已分出主句和从句，再加 but 或 so 会让全句失去合法主干。",
      how: "说了 Although / While / Because，到逗号处强行咽下 but / so；阅读先看 While / no more…than / not so much…as。",
      examples: [
        { cn: "虽然不知道怎么获得，但我知道我需要什么。（你的原话）", en: "While I don't know how to get them, I know what I'm looking for." },
        { cn: "尽管这家店位置有点偏，但生意一直很好。", en: "Even though the place is a bit out of the way, it's always packed." },
        { cn: "因为刚下过雨，路很滑，慢点开。", en: "The roads are slippery since it just rained — drive safe." },
        { cn: "与其堆砌功能，不如先把核心体验做顺。", en: "Rather than piling on features, it's better to nail the core experience." }
      ]
    },
    {
      id: "P17", num: "17", stage: "G5", short: "句子之间的衔接", note: "句间衔接与指代钩子",
      spine: "第二句开头用 this、doing so 或 that's why 接住上一句的尾巴，告别散沙感。",
      why: "中文句间靠意会；地道英文靠“旧信息放句首（咬住上句句尾）→ 新信息放句尾”形成推理链。",
      how: "说完第一句后，顺手拿 Doing so / This + 名词 / That's why / Instead 开启下一句。",
      examples: [
        { cn: "别顺着比喻往下说。这样反而更难懂。（你的原话）", en: "Don't extend my metaphor. Doing so only makes it harder to follow." },
        { cn: "上一版塞了太多入口。这种杂乱感把重点全淹没了。", en: "The last version crammed in too many tabs. That clutter buried the main point." },
        { cn: "中文说话常省掉主语。所以我们一开口说英文就容易卡。", en: "Spoken Chinese often drops the subject. That's why we freeze up in English." },
        { cn: "别把所有解释全摊在桌面上。相反，把次要信息折叠起来。", en: "Don't lay everything out flat. Instead, fold away secondary details." }
      ]
    },
    {
      id: "P18", num: "18", stage: "G5", short: "语气分寸", note: "语用分寸与指令软化",
      spine: "平级沟通少用裸命令句，多用 Let's 或征询句；同时听懂英语委婉潜台词。",
      why: "中文加个“吧”就很客气；直译成英文祈使句易显生硬，而老外说 interesting / I'm afraid 常是委婉保留或拒绝。",
      how: "把“你做 X”换成 Let's X / How about we X / You might want to X；说坏消息前先垫 I'm afraid。",
      examples: [
        { cn: "以后我们重点先做网页版，软件最后再考虑。（你的原话）", en: "Let's focus on the web version first and save the standalone app for last." },
        { cn: "发出去之前你最好再检查一遍附件。", en: "You might want to double-check the attachment before hitting send." },
        { cn: "抱歉今天实在排不开，改明天行吗？", en: "I'm afraid today is completely booked — would tomorrow work instead?" },
        { cn: "我懂你的意思，不过放这儿可能不太合适。", en: "I see where you're coming from, though I'm not sure it fits right here." }
      ]
    },
    {
      id: "P19", num: "19", stage: "G2", short: "“把”字句翻转", note: "把字句翻转",
      spine: "扔掉“把”字，恢复“动词 + 宾语 + 结果小词或过去分词”。",
      why: "中文靠“把”把宾语提前，句尾加好、完、上、掉；英文没有“把”字，必须先说动词再接宾语。",
      how: "遇到“把 X 穿上/关掉”用 put/turn X on/off；遇到“把 X 改好/弄完”直接套 get X fixed/done。",
      examples: [
        { cn: "我先把这个改好。（微信原话）", en: "Let me get this fixed first." },
        { cn: "把秋裤穿上了，真暖和。（微信原话）", en: "I put my thermal pants on — so warm." },
        { cn: "你先进去把语言改了。（微信原话）", en: "Go inside first and switch the language." },
        { cn: "出门前记得把空调关掉。", en: "Remember to turn the AC off before leaving." }
      ]
    },
    {
      id: "P20", num: "20", stage: "G2", short: "程度与结果补语", note: "程度与结果补语",
      spine: "动词后不直接挂“得……”，表程度变副词，表结果用 so … that …。",
      why: "中文一个“得”既能接快慢好坏，也能接整句后果；英文动词后不能直接粘结果句。",
      how: "动作快慢直接在后面放 fast / well / better；引发结果用 so … (that) … 或 too … to …。",
      examples: [
        { cn: "因为我在改代码，所以额度耗得快。（微信原话）", en: "My quota drains fast because I'm editing code." },
        { cn: "吓得我不敢拍了。（微信原话）", en: "It scared me so much I didn't dare take another shot." },
        { cn: "你记得比我都清楚。（微信原话）", en: "You remember it even better than I do." },
        { cn: "昨晚困得我睁不开眼。", en: "I was so sleepy last night I could barely keep my eyes open." }
      ]
    },
    {
      id: "P21", num: "21", stage: "G3", short: "“让”字怎么分", note: "使役与让字结构",
      spine: "安排帮忙用 have / get，允许放行才用 let，引发情绪用 make。",
      why: "中文一个“让”包揽委托、允许和迫使；英文里 let 只有“恩准允许”的意思，乱用会显得奇怪。",
      how: "让 AI、店员或同事处理某事，说 have it do … 或 get sb. to do …，不用 let。",
      examples: [
        { cn: "让gpt帮我弄了个合并版的课表。（微信原话）", en: "I had ChatGPT put together a merged schedule for me." },
        { cn: "刚才让gpt给我又改了一下报告。（微信原话）", en: "I just got ChatGPT to revise my report again." },
        { cn: "我昨天去把头发剪了。", en: "I got my hair cut yesterday." },
        { cn: "这首歌每次听都让我想起大学。", en: "This song always makes me think of college." }
      ]
    },
    {
      id: "P22", num: "22", stage: "G4", short: "口语推测刻度", note: "口语推测刻度",
      spine: "告别只会说 maybe：按把握度区分 probably、I think、looks like 和 should。",
      why: "日常聊天满嘴都是“估计、好像、看来、应该差不多”，只用一个 maybe 表达不出细腻度。",
      how: "估计用 probably；凭印象“好像”在句首轻说 I think；看迹象说 Looks like；差不多够用说 should be about right。",
      examples: [
        { cn: "看来不是网的问题，说不定是地区问题。（微信原话）", en: "Looks like it's not a network issue — it might be a region lock." },
        { cn: "半小时应该差不多。（微信原话）", en: "Half an hour should be about right." },
        { cn: "剩下的几个估计都有事。（微信原话）", en: "The rest of them are probably busy." },
        { cn: "那个打折活动明天好像就结束了。（微信原话）", en: "I think that sale ends tomorrow." }
      ]
    },
    {
      id: "P23", num: "23", stage: "G5", short: "口语退路与转折词", note: "口语退路与转折词",
      spine: "掌握大不了（worst case）、算了（might as well）、本来（was going to）。",
      why: "教科书只教书面连词，不教中文口语里最高频的兜底、妥协与原计划反差词。",
      how: "大不了说 Worst case；干脆…算了说 might as well just；本来想做却没做成直接用 was going to。",
      examples: [
        { cn: "就算没带，大不了在超市再买一把伞。（微信原话）", en: "Even if I forget it, worst case I'll just grab another umbrella at the store." },
        { cn: "不然你重新注册一个账号算了。（微信原话）", en: "Otherwise, you might as well just sign up for a new account." },
        { cn: "本来不想起来，但是想上个厕所。（微信原话）", en: "I wasn't going to get up, but I had to use the bathroom." },
        { cn: "要不是我订了一点的闹钟，课都赶不上。（微信原话）", en: "If I hadn't set an alarm for 1 p.m., I would've missed class." }
      ]
    }
  ]
};
