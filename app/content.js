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
    }
  ]
};
