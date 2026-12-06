// 网页数据源（表达与阅读）；23 篇完整规律笔记见同目录 rules-data.js
// 铁律：表达例句 100% 取自本人语料库原话；词块角色 r：main 主干 / part 修饰或降级 / add 英文新增 / drop 中文去掉
window.CONTENT = {
  "stages": [
    {
      "id": "G1",
      "name": "第一关 · 主语"
    },
    {
      "id": "G2",
      "name": "第二关 · 骨架与语序"
    },
    {
      "id": "G3",
      "name": "第三关 · 选词"
    },
    {
      "id": "G4",
      "name": "第四关 · 时态与语气"
    },
    {
      "id": "G5",
      "name": "第五关 · 逻辑与分寸"
    }
  ],
  "express": [
    {
      "id": "S1",
      "source": "你的原话 · 指令与选词",
      "cn": "按照这个来。",
      "en": "Let's go with this.",
      "spine": "别翻“按照”和“来”，说出实际动作：我们就选定它往前走。",
      "trap": "According to this come.",
      "why": {
        "cn": "“来”是万能词，靠语境理解具体动作。",
        "en": "according to 只表示“据……所说”；平级沟通补上 Let's 更自然。",
        "key": "卡在“来、搞、弄”时，想实际动作。"
      },
      "rules": [
        "P09",
        "P18"
      ],
      "cnBlocks": [
        {
          "k": "p",
          "t": "按照",
          "r": "drop",
          "n": "不译成 according to，它只表示信息来源。"
        },
        {
          "k": "o",
          "t": "这个",
          "r": "part",
          "n": "this。"
        },
        {
          "k": "v",
          "t": "来",
          "r": "drop",
          "n": "不是 come。实际意思是“选定这个方案走”。"
        }
      ],
      "enBlocks": [
        {
          "k": "s",
          "t": "Let's",
          "r": "add",
          "n": "补上共同主语“咱们”，避免命令感。"
        },
        {
          "k": "g",
          "t": "go with",
          "r": "main",
          "n": "选定、采纳某个方案。"
        },
        {
          "k": "o",
          "t": "this.",
          "r": "part",
          "n": "宾语。"
        }
      ]
    },
    {
      "id": "S2",
      "source": "你的原话 · 形式主语",
      "cn": "外面天气在下雨。",
      "en": "It's raining outside.",
      "spine": "没人做这个动作，就派 it 占住主语位。",
      "trap": "The weather outside is raining.",
      "why": {
        "cn": "中文可以无主语，或把“外面、天气”摆在前面当背景。",
        "en": "英文谓语前必须有主语；rain 已经包含“天气”。",
        "key": "天气、时间、距离，开口先说 It。"
      },
      "rules": [
        "P01"
      ],
      "cnBlocks": [
        {
          "k": "pl",
          "t": "外面",
          "r": "part",
          "n": "地点放到句尾：outside。"
        },
        {
          "k": "w",
          "t": "天气",
          "r": "drop",
          "n": "不译。rain 本身已含天气义。"
        },
        {
          "k": "v",
          "t": "在下雨",
          "r": "main",
          "n": "核心动作：is raining。"
        }
      ],
      "enBlocks": [
        {
          "k": "it",
          "t": "It",
          "r": "add",
          "n": "空占位符，纯粹为了填满主语槽位。"
        },
        {
          "k": "v",
          "t": "is raining",
          "r": "main",
          "n": "核心谓语。"
        },
        {
          "k": "pl",
          "t": "outside.",
          "r": "part",
          "n": "地点挂句尾。"
        }
      ]
    },
    {
      "id": "S3",
      "source": "你的原话 · 让事情当主语",
      "cn": "我们刚开始的这部分讨论，很大概率会决定这个项目未来长久的发展。",
      "en": "These early discussions will largely shape where this project goes in the long run.",
      "spine": "不必绕成“当我们讨论时，我们会决定……”，直接拿“讨论”本身当主语。",
      "trap": "When we have this discussion at the beginning, it will probably decide this project's future development.",
      "why": {
        "cn": "中文习惯以“我们”起手，句尾叠一串名词“未来长久的发展”。",
        "en": "英文直接让事件（These early discussions）坐主语位，用动词 shape 带出走向。",
        "key": "谁真正引发了结果，就让谁当主语。"
      },
      "rules": [
        "P02",
        "P11"
      ],
      "cnBlocks": [
        {
          "k": "ev",
          "t": "我们刚开始的这部分讨论",
          "r": "main",
          "n": "直接作为全句主语：These early discussions。"
        },
        {
          "k": "adv",
          "t": "很大概率",
          "r": "part",
          "n": "用副词 largely 紧贴动词。"
        },
        {
          "k": "v",
          "t": "会决定",
          "r": "main",
          "n": "影响未来走向，用 shape 比 decide 更地道。"
        },
        {
          "k": "o",
          "t": "这个项目未来长久的发展",
          "r": "part",
          "n": "拆掉静态名词，改用动态从句 where this project goes in the long run。"
        }
      ],
      "enBlocks": [
        {
          "k": "ev",
          "t": "These early discussions",
          "r": "main",
          "n": "事件直接作主语。"
        },
        {
          "k": "v",
          "t": "will largely shape",
          "r": "main",
          "n": "唯一谓语动词。"
        },
        {
          "k": "o",
          "t": "where this project goes",
          "r": "part",
          "n": "动态宾语从句，自然简洁。"
        },
        {
          "k": "adv",
          "t": "in the long run.",
          "r": "part",
          "n": "“长远来看”固定短语挂句尾。"
        }
      ]
    },
    {
      "id": "S4",
      "source": "你的原话 · 形式宾语与去外壳",
      "cn": "这样反而会增大我拆解你意思的难度。",
      "en": "Doing so actually makes it harder for me to unpack what you mean.",
      "spine": "剥掉“增大……难度”外壳改成 make it harder，长动作甩到句尾。",
      "trap": "Doing so will increase the difficulty of my unpacking your meaning.",
      "why": {
        "cn": "中文爱套“增大……的难度”这类名词说法。",
        "en": "日常英文直接说“让它更难”，并用 it 占住宾语位把长内容后置。",
        "key": "遇到“增大/降低……难度”，直接套 make it harder / easier to …。"
      },
      "rules": [
        "P01",
        "P11",
        "P17"
      ],
      "cnBlocks": [
        {
          "k": "s",
          "t": "这样",
          "r": "main",
          "n": "接住上一句的做法：Doing so。"
        },
        {
          "k": "a",
          "t": "反而",
          "r": "part",
          "n": "actually。"
        },
        {
          "k": "v",
          "t": "会增大…的难度",
          "r": "drop",
          "n": "拆掉名词外壳，变成 makes … harder。"
        },
        {
          "k": "o",
          "t": "我拆解你意思",
          "r": "part",
          "n": "内容太长，甩到句尾。"
        }
      ],
      "enBlocks": [
        {
          "k": "s",
          "t": "Doing so",
          "r": "main",
          "n": "动名词作主语，衔接上文。"
        },
        {
          "k": "a",
          "t": "actually",
          "r": "part",
          "n": "反而、实际上。"
        },
        {
          "k": "v",
          "t": "makes",
          "r": "main",
          "n": "唯一谓语。"
        },
        {
          "k": "it",
          "t": "it",
          "r": "add",
          "n": "形式宾语占位，让 harder 立刻出场。"
        },
        {
          "k": "c",
          "t": "harder",
          "r": "main",
          "n": "核心结果。"
        },
        {
          "k": "o",
          "t": "for me to unpack what you mean.",
          "r": "part",
          "n": "真正的宾语，放在句尾。"
        }
      ]
    },
    {
      "id": "S5",
      "source": "你的原话 · 只留一个谓语",
      "cn": "我想用来重点对比学习归纳总结中英文的语言表达差异，帮助我更好的学习英语。",
      "en": "I want to use this project to compare and sum up how Chinese and English differ, helping me learn English better.",
      "spine": "九个动词词素只留一个 want 当谓语，其余合并后改成 to do 和 -ing。",
      "trap": "I want use to compare learn summarize differences, help me learn English better.",
      "why": {
        "cn": "中文可以连排多个动词造势，且“用来”后自然省掉了宾语。",
        "en": "英文单句只准留一个带时态的谓语，及物动词 use 后必须补上宾语。",
        "key": "先选一个核心谓语，目的加 to，结果变 -ing。"
      },
      "rules": [
        "P05",
        "P08"
      ],
      "cnBlocks": [
        {
          "k": "r",
          "t": "我想",
          "r": "main",
          "n": "唯一谓语：I want。"
        },
        {
          "k": "u",
          "t": "用来",
          "r": "part",
          "n": "补齐省略的宾语：to use this project。"
        },
        {
          "k": "c",
          "t": "重点对比学习归纳总结",
          "r": "part",
          "n": "四个同向动词浓缩为两个：to compare and sum up。"
        },
        {
          "k": "o",
          "t": "中英文的语言表达差异",
          "r": "part",
          "n": "动态从句：how Chinese and English differ。"
        },
        {
          "k": "h",
          "t": "帮助我更好的学习英语",
          "r": "part",
          "n": "降级为分词伴随结果：helping me…"
        }
      ],
      "enBlocks": [
        {
          "k": "r",
          "t": "I want",
          "r": "main",
          "n": "全句唯一带时态的谓语。"
        },
        {
          "k": "u",
          "t": "to use this project",
          "r": "part",
          "n": "不定式 + 补全宾语。"
        },
        {
          "k": "c",
          "t": "to compare and sum up",
          "r": "part",
          "n": "目的状语。"
        },
        {
          "k": "o",
          "t": "how Chinese and English differ,",
          "r": "part",
          "n": "宾语从句。"
        },
        {
          "k": "h",
          "t": "helping me learn English better.",
          "r": "part",
          "n": "现在分词表自然结果。"
        }
      ]
    },
    {
      "id": "S6",
      "source": "你的原话 · 长修饰语后置",
      "cn": "我对你所有对话内说的话都是一份非常丰富的材料。",
      "en": "Everything I say to you in our chats is rich raw material.",
      "spine": "看到长串“……的话”，先抓末尾的“话”放句首，修饰语倒着往后挂。",
      "trap": "I to you in all chats said words are a very rich material.",
      "why": {
        "cn": "三层修饰全压在“话”前面，核心词第 11 个字才露面。",
        "en": "核心词必须先亮出来（Everything），修饰语依次排在它右边。",
        "key": "一见“……的 X”，先说 X，别先翻前面。"
      },
      "rules": [
        "P06",
        "P12"
      ],
      "cnBlocks": [
        {
          "k": "a",
          "t": "我对你",
          "r": "part",
          "n": "对象，后挂为 to you。"
        },
        {
          "k": "b",
          "t": "所有对话内",
          "r": "part",
          "n": "范围，后挂为 in our chats。"
        },
        {
          "k": "c",
          "t": "说的",
          "r": "part",
          "n": "紧贴核心词后：I say。"
        },
        {
          "k": "h",
          "t": "话",
          "r": "main",
          "n": "真正的主语靶心，英文第一个词就要说出来。"
        },
        {
          "k": "p",
          "t": "都是一份非常丰富的材料",
          "r": "main",
          "n": "material 作素材不可数，不加 a。"
        }
      ],
      "enBlocks": [
        {
          "k": "h",
          "t": "Everything",
          "r": "main",
          "n": "核心词一步到位放句首。"
        },
        {
          "k": "c",
          "t": "I say",
          "r": "part",
          "n": "紧贴修饰（省略 that）。"
        },
        {
          "k": "a",
          "t": "to you",
          "r": "part",
          "n": "对象介词短语。"
        },
        {
          "k": "b",
          "t": "in our chats",
          "r": "part",
          "n": "范围介词短语。"
        },
        {
          "k": "p",
          "t": "is rich raw material.",
          "r": "main",
          "n": "系表谓语，不可数名词零冠词。"
        }
      ]
    },
    {
      "id": "S7",
      "source": "你的原话 · 结论先说",
      "cn": "如果你严格按照我的要求来的话，我们只会陷入一个死胡同。",
      "en": "We'll only hit a dead end if you strictly stick to what I ask.",
      "spine": "先把主句结论“陷入死胡同”砸出来，条件 if 顺手挂句尾；“按照…来”换成 stick to。",
      "trap": "If you strictly according to my requirement come, we only will fall into a dead alley.",
      "why": {
        "cn": "中文习惯先铺垫“如果……的话”，再用万能词“按照……来”。",
        "en": "主干结论先行更不容易卡壳；用 stick to（紧贴）和 hit a dead end 表达空间路径。",
        "key": "先说主句结果，再接 if / because。"
      },
      "rules": [
        "P07",
        "P09",
        "P14"
      ],
      "cnBlocks": [
        {
          "k": "if",
          "t": "如果你…的话",
          "r": "part",
          "n": "条件框，可连同从句移到主句后面。"
        },
        {
          "k": "st",
          "t": "严格按照我的要求来",
          "r": "part",
          "n": "撕掉字面，用空间动作 strictly stick to what I ask。"
        },
        {
          "k": "m",
          "t": "我们只会陷入一个死胡同",
          "r": "main",
          "n": "核心后果先说：We'll only hit a dead end。"
        }
      ],
      "enBlocks": [
        {
          "k": "m",
          "t": "We'll only hit a dead end",
          "r": "main",
          "n": "主句结论先行，干脆有力。"
        },
        {
          "k": "if",
          "t": "if you",
          "r": "add",
          "n": "条件引导词，从句用一般现在时表真实警示。"
        },
        {
          "k": "st",
          "t": "strictly stick to what I ask.",
          "r": "part",
          "n": "stick to 替代“按照…来”。"
        }
      ]
    },
    {
      "id": "S8",
      "source": "你的原话 · 补全宾语与单连词",
      "cn": "我虽然明明认识这些单词，但是无法组成一句话。",
      "en": "Even though I know the words, I still can't put them together into a sentence.",
      "spine": "用了 Even though 就去掉 but；及物动词 put 后必须把省掉的 them 补上。",
      "trap": "Although I know these words, but I can't put together into a sentence.",
      "why": {
        "cn": "中文“虽然……但是”成对出现，且“组成一句话”自然省略了“它们”。",
        "en": "双连词会毁掉主句；及物动词后缺宾语 them 直接语法违法。",
        "key": "少说一个 but，补上一个 them。"
      },
      "rules": [
        "P08",
        "P16"
      ],
      "cnBlocks": [
        {
          "k": "c1",
          "t": "虽然明明",
          "r": "part",
          "n": "Even though。"
        },
        {
          "k": "w",
          "t": "我认识这些单词",
          "r": "part",
          "n": "I know the words。"
        },
        {
          "k": "c2",
          "t": "但是",
          "r": "drop",
          "n": "必须去掉 but！可用副词 still 保住语气。"
        },
        {
          "k": "p",
          "t": "无法组成一句话",
          "r": "main",
          "n": "中文省了“把它们”，英文必须补齐 put them together。"
        }
      ],
      "enBlocks": [
        {
          "k": "c1",
          "t": "Even though",
          "r": "part",
          "n": "全句唯一连词。"
        },
        {
          "k": "w",
          "t": "I know the words,",
          "r": "part",
          "n": "让步从句。"
        },
        {
          "k": "p",
          "t": "I still can't put",
          "r": "main",
          "n": "主句谓语，不加 but。"
        },
        {
          "k": "th",
          "t": "them",
          "r": "add",
          "n": "强制补全的宾语，指代前面的 the words。"
        },
        {
          "k": "in",
          "t": "together into a sentence.",
          "r": "part",
          "n": "组合结果。"
        }
      ]
    },
    {
      "id": "S9",
      "source": "你的原话 · 小动词加介词",
      "cn": "我并不希望太快地落在具体的事情上。",
      "en": "I don't want us to jump into concrete details too early.",
      "spine": "“落在……上”不是 fall on，换成跳进细节的空间动作 jump into。",
      "trap": "I don't hope to too fast fall on specific things.",
      "why": {
        "cn": "中文“落在、把握、开展”偏抽象范畴，字面直译生硬甚至错意。",
        "en": "英文用简单动作词加方向介词（jump into / dive into）把抽象意思画面化；且英文不说 want sb. do，用 want sb. to do。",
        "key": "想画面方向，别查字面。"
      },
      "rules": [
        "P10",
        "P09"
      ],
      "cnBlocks": [
        {
          "k": "r",
          "t": "我并不希望",
          "r": "main",
          "n": "英文不说 hope sb. to do，而说 want sb. to do。"
        },
        {
          "k": "t",
          "t": "太快地",
          "r": "part",
          "n": "时间状语放句尾：too early。"
        },
        {
          "k": "v",
          "t": "落在",
          "r": "drop",
          "n": "换成空间进入动作：to jump into。"
        },
        {
          "k": "d",
          "t": "具体的事情上",
          "r": "part",
          "n": "concrete details。"
        }
      ],
      "enBlocks": [
        {
          "k": "r",
          "t": "I don't want us",
          "r": "main",
          "n": "核心主干，补出共同宾语 us。"
        },
        {
          "k": "v",
          "t": "to jump into",
          "r": "part",
          "n": "简单动词 + 方向介词。"
        },
        {
          "k": "d",
          "t": "concrete details",
          "r": "part",
          "n": "核心名词。"
        },
        {
          "k": "t",
          "t": "too early.",
          "r": "part",
          "n": "程度时间挂句尾。"
        }
      ]
    },
    {
      "id": "S10",
      "source": "你的原话 · 完成时镜头",
      "cn": "现在命名问题解决了，我们重点来探讨一下内容方面。",
      "en": "Now that we've sorted out the name, let's focus on the content.",
      "spine": "重点是“此刻名字已经定好、可以往下走了”，用现在完成时拍当前就绪状态。",
      "trap": "Now naming problem solved, we focus discuss about content aspect.",
      "why": {
        "cn": "前半句不提谁解决的、也不提具体哪一秒，只强调“现在搞定了”；后半句多了“方面”外壳。",
        "en": "现在完成时（we've sorted out）专门表达过去动作留存至今的状态；剥掉“方面”直接说 the content。",
        "key": "强调“现在已经搞定了”，用 have / has done。"
      },
      "rules": [
        "P13",
        "P03"
      ],
      "cnBlocks": [
        {
          "k": "n",
          "t": "现在命名问题解决了",
          "r": "part",
          "n": "Now that（既然已经）+ 现在完成时 we've sorted out the name。"
        },
        {
          "k": "f",
          "t": "我们重点来探讨一下",
          "r": "main",
          "n": "平级提议主干：let's focus on…"
        },
        {
          "k": "c",
          "t": "内容方面",
          "r": "part",
          "n": "删掉中文冗余词“方面”，直接说 the content。"
        }
      ],
      "enBlocks": [
        {
          "k": "n",
          "t": "Now that we've sorted out the name,",
          "r": "part",
          "n": "完成时标明当下已就绪。"
        },
        {
          "k": "f",
          "t": "let's focus on",
          "r": "main",
          "n": "主句核心提议。"
        },
        {
          "k": "c",
          "t": "the content.",
          "r": "part",
          "n": "去掉“方面”外壳后的干净宾语。"
        }
      ]
    },
    {
      "id": "S11",
      "source": "你的原话 · 过去时客气与语用分寸",
      "cn": "可以再提个小建议，以后我们重点先做网页版，独立窗口软件最后再考虑。",
      "en": "I just wanted to throw in a quick suggestion: let's focus on the web version first and save the standalone app for last.",
      "spine": "现在提建议却用过去时 wanted 缓和语气；用 let's 把生硬要求变成共同推进。",
      "trap": "Can give a small suggestion, later we focus first do web version, app last consider.",
      "why": {
        "cn": "中文省略主语“我”，靠“可以……小建议”放低姿态。",
        "en": "英文补上主语并用过去时 wanted 留出礼貌余地；“最后再考虑”地道说法是 save … for last。",
        "key": "提建议用 I wanted to…；定节奏用 let's focus on A and save B for last。"
      },
      "rules": [
        "P15",
        "P18"
      ],
      "cnBlocks": [
        {
          "k": "w",
          "t": "可以再提个小建议",
          "r": "part",
          "n": "补齐主语并用过去时软化：I just wanted to throw in a quick suggestion。"
        },
        {
          "k": "a",
          "t": "以后我们重点先做网页版",
          "r": "main",
          "n": "let's focus on the web version first。"
        },
        {
          "k": "b",
          "t": "独立窗口软件最后再考虑",
          "r": "main",
          "n": "“留到最后”：save the standalone app for last。"
        }
      ],
      "enBlocks": [
        {
          "k": "w",
          "t": "I just wanted to throw in a quick suggestion:",
          "r": "part",
          "n": "过去时 wanted 表当下的温和提议。"
        },
        {
          "k": "a",
          "t": "let's focus on the web version first",
          "r": "main",
          "n": "前半并列主干。"
        },
        {
          "k": "and",
          "t": "and",
          "r": "add",
          "n": "并列连词。"
        },
        {
          "k": "b",
          "t": "save the standalone app for last.",
          "r": "main",
          "n": "save … for last 地道简洁。"
        }
      ]
    },
    {
      "id": "S12",
      "source": "你的原话 · 去静态名词排比",
      "cn": "整个项目是个生长的形式，是树木的生长，而不是房子地基的搭建。",
      "en": "This whole project is meant to grow like a living tree, rather than be locked down like a house foundation.",
      "spine": "剥掉中文连串“是……的生长、是……的搭建”名词外壳，还原成鲜活的动词对比。",
      "trap": "The whole project is a growing form, is tree's growth, not house foundation's building.",
      "why": {
        "cn": "中文总结判断爱用“是……的 X，而不是……的 Y”静态名词排比。",
        "en": "英文直接让主语做动作（grow like … rather than be locked down like …），画面感立刻活过来。",
        "key": "遇到连串“是……的 XX”，把名词打回动词。"
      },
      "rules": [
        "P11",
        "P16"
      ],
      "cnBlocks": [
        {
          "k": "s",
          "t": "整个项目",
          "r": "main",
          "n": "This whole project。"
        },
        {
          "k": "g",
          "t": "是个生长的形式，是树木的生长",
          "r": "main",
          "n": "合并去壳，直接用动词 grow like a living tree。"
        },
        {
          "k": "r",
          "t": "而不是",
          "r": "part",
          "n": "显性对比连词 rather than。"
        },
        {
          "k": "f",
          "t": "房子地基的搭建",
          "r": "part",
          "n": "还原“打死不变”的动作含义：be locked down like a house foundation。"
        }
      ],
      "enBlocks": [
        {
          "k": "s",
          "t": "This whole project",
          "r": "main",
          "n": "核心主语。"
        },
        {
          "k": "g",
          "t": "is meant to grow like a living tree,",
          "r": "main",
          "n": "动态谓语主干。"
        },
        {
          "k": "r",
          "t": "rather than",
          "r": "add",
          "n": "取舍对比路标。"
        },
        {
          "k": "f",
          "t": "be locked down like a house foundation.",
          "r": "part",
          "n": "平行对比分支。"
        }
      ]
    },
    {
      "id": "S13",
      "source": "微信原话 · “把”字句翻转",
      "cn": "我先把这个改好。",
      "en": "Let me get this fixed first.",
      "spine": "扔掉“把”字，用 get + 宾语 + 过去分词（fixed）表达“把某物弄好”。",
      "trap": "I first take this change good.",
      "why": {
        "cn": "中文靠“把”把宾语提到前面，句尾加结果字“好”。",
        "en": "英文恢复动宾顺序，用 get sth. done / fixed 精准表达处置完成的状态。",
        "key": "“把……弄好/改好”，直接套 get this fixed / sorted。"
      },
      "rules": [
        "P19",
        "P09"
      ],
      "cnBlocks": [
        {
          "k": "me",
          "t": "我先",
          "r": "main",
          "n": "主动揽活的自然起手：Let me … first。"
        },
        {
          "k": "ba",
          "t": "把这个",
          "r": "drop",
          "n": "扔掉“把”字，this 挪回动词后面。"
        },
        {
          "k": "v",
          "t": "改好",
          "r": "main",
          "n": "get + this + fixed（使它处于改好的状态）。"
        }
      ],
      "enBlocks": [
        {
          "k": "me",
          "t": "Let me",
          "r": "main",
          "n": "“我来……”最自然的口语起手。"
        },
        {
          "k": "v",
          "t": "get this fixed",
          "r": "main",
          "n": "get + 宾语 + 过去分词，专治中文“把……弄好”。"
        },
        {
          "k": "f",
          "t": "first.",
          "r": "part",
          "n": "“先”放在句尾。"
        }
      ]
    },
    {
      "id": "S14",
      "source": "微信原话 · “把”字句加介词",
      "cn": "把秋裤穿上了，真暖和。",
      "en": "I put my thermal pants on — so warm.",
      "spine": "补上省掉的“我”，扔掉“把”字，结果字“上”变成空间介词 on。",
      "trap": "Put on thermal pants, very warm.",
      "why": {
        "cn": "省掉主语“我”，用“把……穿上了”强调已经穿在身上的结果。",
        "en": "补齐主语 I，动词 put + 衣物 + 接触介词 on。",
        "key": "穿戴用 put … on，脱下用 take … off。"
      },
      "rules": [
        "P19",
        "P04",
        "P10"
      ],
      "cnBlocks": [
        {
          "k": "ba",
          "t": "把秋裤",
          "r": "part",
          "n": "去掉“把”，放到 put 后面：my thermal pants。"
        },
        {
          "k": "v",
          "t": "穿上了",
          "r": "main",
          "n": "补齐主语 I，用 put … on。"
        },
        {
          "k": "w",
          "t": "真暖和",
          "r": "part",
          "n": "口语感叹直接接 — so warm / nice and warm。"
        }
      ],
      "enBlocks": [
        {
          "k": "s",
          "t": "I",
          "r": "add",
          "n": "补全中文省略的主语（否则像祈使句命令别人穿）。"
        },
        {
          "k": "v",
          "t": "put my thermal pants on",
          "r": "main",
          "n": "动词 + 宾语 + 介词 on。"
        },
        {
          "k": "w",
          "t": "— so warm.",
          "r": "part",
          "n": "简洁口语评价。"
        }
      ]
    },
    {
      "id": "S15",
      "source": "微信原话 · 连动加“把”字句",
      "cn": "你先进去把语言改了。",
      "en": "Go inside first and switch the language.",
      "spine": "两个连贯指令用 and 并列；“把语言改了”直接恢复动宾 switch the language。",
      "trap": "You first go in take language change.",
      "why": {
        "cn": "“进去”和“把语言改了”两个动作紧挨着连说。",
        "en": "祈使句省掉 you，用 and 连接两个动作，去掉“把”字。",
        "key": "切换语言/模式用 switch，比 change 更贴切。"
      },
      "rules": [
        "P19",
        "P05"
      ],
      "cnBlocks": [
        {
          "k": "in",
          "t": "你先进去",
          "r": "main",
          "n": "祈使句：Go inside first。"
        },
        {
          "k": "sw",
          "t": "把语言改了",
          "r": "main",
          "n": "去掉“把”，恢复动宾：switch the language。"
        }
      ],
      "enBlocks": [
        {
          "k": "in",
          "t": "Go inside first",
          "r": "main",
          "n": "第一个动作。"
        },
        {
          "k": "and",
          "t": "and",
          "r": "add",
          "n": "连接先后两个动作。"
        },
        {
          "k": "sw",
          "t": "switch the language.",
          "r": "main",
          "n": "动宾结构替代“把”字句。"
        }
      ]
    },
    {
      "id": "S16",
      "source": "微信原话 · 程度补语与单连词",
      "cn": "因为我在改代码，所以额度耗得快。",
      "en": "My quota drains fast because I'm editing code.",
      "spine": "结论“额度耗得快”先说，“耗得快”直接用动词加副词 drains fast，去掉多余的“所以”。",
      "trap": "Because I am changing code, so the quota consumes fast.",
      "why": {
        "cn": "“因为……所以”成对出现，且用“耗得快”带出程度。",
        "en": "结论先行，保留一个 because；电量/额度消耗快地道词是 drain fast。",
        "key": "电量、精力、额度消耗快，首选 drain fast。"
      },
      "rules": [
        "P20",
        "P07",
        "P16"
      ],
      "cnBlocks": [
        {
          "k": "why",
          "t": "因为我在改代码",
          "r": "part",
          "n": "原因从句挪到句尾：because I'm editing code。"
        },
        {
          "k": "so",
          "t": "所以",
          "r": "drop",
          "n": "有了 because 绝不再加 so。"
        },
        {
          "k": "m",
          "t": "额度耗得快",
          "r": "main",
          "n": "主句结论先说：My quota drains fast。"
        }
      ],
      "enBlocks": [
        {
          "k": "m",
          "t": "My quota drains fast",
          "r": "main",
          "n": "主干结论先行，fast 直接跟在动词后。"
        },
        {
          "k": "why",
          "t": "because I'm editing code.",
          "r": "part",
          "n": "唯一连词 because 引导原因。"
        }
      ]
    },
    {
      "id": "S17",
      "source": "微信原话 · “得”字结果补语",
      "cn": "吓得我不敢拍了。",
      "en": "It scared me so much I didn't dare take another shot.",
      "spine": "补上主语 It；中文“吓得……”是结果补语，转英文用 so much (that) 引出结果。",
      "trap": "Scared me don't dare shoot.",
      "why": {
        "cn": "无主语起手，动词“吓”后直接用“得”挂出整句结果。",
        "en": "补上指代那件事的 It，用 scared me so much 搭桥引出结果分句。",
        "key": "“……得（引发某结果）”，用 so … (that) …。"
      },
      "rules": [
        "P20",
        "P01"
      ],
      "cnBlocks": [
        {
          "k": "sc",
          "t": "吓得我",
          "r": "main",
          "n": "补齐主语 It，用 so much 连接结果：It scared me so much。"
        },
        {
          "k": "da",
          "t": "不敢拍了",
          "r": "part",
          "n": "结果从句（口语省掉 that）：I didn't dare take another shot。"
        }
      ],
      "enBlocks": [
        {
          "k": "it",
          "t": "It",
          "r": "add",
          "n": "补齐主语，指代刚才发生的那一幕。"
        },
        {
          "k": "sc",
          "t": "scared me so much",
          "r": "main",
          "n": "核心谓语 + 程度。"
        },
        {
          "k": "da",
          "t": "I didn't dare take another shot.",
          "r": "part",
          "n": "引发的结果分句。"
        }
      ]
    },
    {
      "id": "S18",
      "source": "微信原话 · 比较补语与补宾语",
      "cn": "你记得比我都清楚。",
      "en": "You remember it even better than I do.",
      "spine": "补上漏掉的宾语 it；“记得更清楚”不必硬翻 clearly，直接用 better than I do。",
      "trap": "You remember more clear than me.",
      "why": {
        "cn": "省掉宾语“这件事”，用“得……清楚”表程度比较。",
        "en": "remember 后补 it；英文里理解更深、记得更牢直接配副词比较级 better。",
        "key": "记得更清楚 / 懂的更多：remember / know it better than I do。"
      },
      "rules": [
        "P20",
        "P08"
      ],
      "cnBlocks": [
        {
          "k": "rem",
          "t": "你记得",
          "r": "main",
          "n": "补上宾语 it：You remember it。"
        },
        {
          "k": "cmp",
          "t": "比我都清楚",
          "r": "part",
          "n": "even better than I do（“都”对应递进词 even）。"
        }
      ],
      "enBlocks": [
        {
          "k": "rem",
          "t": "You remember",
          "r": "main",
          "n": "主谓。"
        },
        {
          "k": "it",
          "t": "it",
          "r": "add",
          "n": "补全中文省略的宾语。"
        },
        {
          "k": "cmp",
          "t": "even better than I do.",
          "r": "part",
          "n": "副词比较级 + 助动词 do 对齐。"
        }
      ]
    },
    {
      "id": "S19",
      "source": "微信原话 · “让”字委托结构",
      "cn": "让gpt帮我弄了个合并版的课表。",
      "en": "I had ChatGPT put together a merged schedule for me.",
      "spine": "请 AI 或别人办事绝不用 let，用 have sb. do；万能词“弄”还原成组装 put together。",
      "trap": "Let GPT help me make a merged schedule.",
      "why": {
        "cn": "无主语起手，“让……帮我弄”连用三个高频口语词。",
        "en": "let 只表“允许放行”；委托安排干活用 have it do 或 get it to do，省掉多余的 help。",
        "key": "让 AI / 别人干活：I had … do … / I got … to do …。"
      },
      "rules": [
        "P21",
        "P09",
        "P04"
      ],
      "cnBlocks": [
        {
          "k": "let",
          "t": "让gpt帮我",
          "r": "main",
          "n": "补主语 I，用委托使役动词 had ChatGPT …（不用 let）。"
        },
        {
          "k": "do",
          "t": "弄了个合并版的课表",
          "r": "part",
          "n": "“弄/拼合”还原为具体动作 put together a merged schedule。"
        }
      ],
      "enBlocks": [
        {
          "k": "s",
          "t": "I",
          "r": "add",
          "n": "补全主语。"
        },
        {
          "k": "let",
          "t": "had ChatGPT",
          "r": "main",
          "n": "have + 对象 + 动词原形，表安排执行。"
        },
        {
          "k": "do",
          "t": "put together a merged schedule for me.",
          "r": "part",
          "n": "put together 替代万能词“弄”。"
        }
      ]
    },
    {
      "id": "S20",
      "source": "微信原话 · “把”加“让”组合",
      "cn": "只要你把要求给到位让它去做就行。",
      "en": "All you need to do is spell out your requirements clearly and have it run with them.",
      "spine": "“只要……就行”用 All you need to do is…；“给到位”是讲清楚，“让它做”用 have it run with them。",
      "trap": "As long as you give requirements in place let it go do is ok.",
      "why": {
        "cn": "“把要求给到位”“让它去做”“就行”全是纯正中文口语套话。",
        "en": "还原真实动作：把要求逐条讲明（spell out clearly），再安排它执行（have it run with them）。",
        "key": "“只要做 X 就行”：All you need to do is X。"
      },
      "rules": [
        "P21",
        "P19",
        "P09"
      ],
      "cnBlocks": [
        {
          "k": "frame",
          "t": "只要你…就行",
          "r": "main",
          "n": "地道壳结构：All you need to do is …"
        },
        {
          "k": "req",
          "t": "把要求给到位",
          "r": "part",
          "n": "还原实际动作：把需求讲透 spell out your requirements clearly。"
        },
        {
          "k": "run",
          "t": "让它去做",
          "r": "part",
          "n": "委托执行：have it run with them（补齐复数指代 them）。"
        }
      ],
      "enBlocks": [
        {
          "k": "frame",
          "t": "All you need to do is",
          "r": "main",
          "n": "“你只需要……”立住主干。"
        },
        {
          "k": "req",
          "t": "spell out your requirements clearly",
          "r": "part",
          "n": "spell out 精准表达“讲清楚、给到位”。"
        },
        {
          "k": "and",
          "t": "and",
          "r": "add",
          "n": "连接第二步动作。"
        },
        {
          "k": "run",
          "t": "have it run with them.",
          "r": "part",
          "n": "have it do 表交办，run with them 表顺着往下推进。"
        }
      ]
    },
    {
      "id": "S21",
      "source": "微信原话 · 口语推测刻度",
      "cn": "看来不是网的问题，说不定是地区的问题。",
      "en": "Looks like it's not a network issue — it might be a region lock.",
      "spine": "“看来”用 Looks like 起手，“说不定”用 might be 表突发想到的另一种可能。",
      "trap": "See not net problem, maybe is area problem.",
      "why": {
        "cn": "两半句都省略了主语“这件事”，靠“看来”和“说不定”区分语气。",
        "en": "口语用 Looks like 直接领起判断，后半句补齐主语 it + might be。",
        "key": "凭迹象判断说 Looks like…；突发奇想说 it might be…。"
      },
      "rules": [
        "P22",
        "P01"
      ],
      "cnBlocks": [
        {
          "k": "lk",
          "t": "看来",
          "r": "part",
          "n": "口语高频起手：(It) looks like…"
        },
        {
          "k": "n1",
          "t": "不是网的问题",
          "r": "main",
          "n": "补齐主语 it：it's not a network issue。"
        },
        {
          "k": "n2",
          "t": "说不定是地区的问题",
          "r": "main",
          "n": "用 might be 表达“说不定是”：it might be a region lock。"
        }
      ],
      "enBlocks": [
        {
          "k": "lk",
          "t": "Looks like",
          "r": "part",
          "n": "口语常省掉句首 It，直接说 Looks like。"
        },
        {
          "k": "n1",
          "t": "it's not a network issue —",
          "r": "main",
          "n": "前半判断。"
        },
        {
          "k": "n2",
          "t": "it might be a region lock.",
          "r": "main",
          "n": "后半推测，补齐主语 it。"
        }
      ]
    },
    {
      "id": "S22",
      "source": "微信原话 · “应该差不多”",
      "cn": "半小时应该差不多。",
      "en": "Half an hour should be about right.",
      "spine": "中文万能评价“应该差不多”，英文用 should be about right 或 should do it。",
      "trap": "Half hour should almost same.",
      "why": {
        "cn": "“差不多”既能指长得像，也能指时间、数量够用恰当。",
        "en": "表示时间或分量“够用、合适”，用 about right 或 should do it 最地道。",
        "key": "时间/数量差不多够了：should be about right / should do it。"
      },
      "rules": [
        "P22"
      ],
      "cnBlocks": [
        {
          "k": "t",
          "t": "半小时",
          "r": "main",
          "n": "主语：Half an hour。"
        },
        {
          "k": "sh",
          "t": "应该",
          "r": "main",
          "n": "合理推测：should be。"
        },
        {
          "k": "ok",
          "t": "差不多",
          "r": "main",
          "n": "不是 almost same，而是“大致合适”：about right。"
        }
      ],
      "enBlocks": [
        {
          "k": "t",
          "t": "Half an hour",
          "r": "main",
          "n": "时间名词作主语。"
        },
        {
          "k": "sh",
          "t": "should be",
          "r": "main",
          "n": "温和推断。"
        },
        {
          "k": "ok",
          "t": "about right.",
          "r": "main",
          "n": "地道表达“差不多正好”。"
        }
      ]
    },
    {
      "id": "S23",
      "source": "微信原话 · “大不了”兜底语气",
      "cn": "就算我没带，大不了也就是在超市再买一把伞。",
      "en": "Even if I forget to bring it, worst case I'll just grab another umbrella at the store.",
      "spine": "“就算”用 Even if；口语高频词“大不了”对应固定短语 worst case。",
      "trap": "Even if I didn't bring, big deal buy another umbrella in supermarket.",
      "why": {
        "cn": "前半句省掉“带它”，后半句用“大不了也就是……”给最坏情况兜底。",
        "en": "补上宾语 it，用 worst case + I'll just … 轻松表达“最坏也不过如此”。",
        "key": "“大不了……”张嘴就说：Worst case, I'll just …。"
      },
      "rules": [
        "P23",
        "P08",
        "P16"
      ],
      "cnBlocks": [
        {
          "k": "ei",
          "t": "就算我没带",
          "r": "part",
          "n": "Even if I forget to bring it（补上宾语 it，真实条件用现在时）。"
        },
        {
          "k": "wc",
          "t": "大不了也就是",
          "r": "add",
          "n": "地道口语兜底词：worst case (+ just)。"
        },
        {
          "k": "buy",
          "t": "在超市再买一把伞",
          "r": "main",
          "n": "主干动作先买伞，地点 at the store 放最后。"
        }
      ],
      "enBlocks": [
        {
          "k": "ei",
          "t": "Even if I forget to bring it,",
          "r": "part",
          "n": "让步条件从句，补齐 it。"
        },
        {
          "k": "wc",
          "t": "worst case",
          "r": "add",
          "n": "对应“大不了”。"
        },
        {
          "k": "buy",
          "t": "I'll just grab another umbrella at the store.",
          "r": "main",
          "n": "grab 比 buy 更有随手买一把的口语感，地点挂尾。"
        }
      ]
    },
    {
      "id": "S24",
      "source": "微信原话 · “……算了”妥协提议",
      "cn": "不然你重新注册一个账号算了。",
      "en": "Otherwise, you might as well just sign up for a new account.",
      "spine": "中文句末的“……算了”表图省事的妥协建议，英文固定用 might as well just …。",
      "trap": "Otherwise you re-register an account forget it.",
      "why": {
        "cn": "“算了”放在句尾不是放弃（forget it），而是“索性就这么办吧”。",
        "en": "might as well 专门表达“既然别的方法麻烦，倒不如干脆做某事”。",
        "key": "“干脆……算了” = might as well just …。"
      },
      "rules": [
        "P23",
        "P18"
      ],
      "cnBlocks": [
        {
          "k": "ow",
          "t": "不然",
          "r": "part",
          "n": "Otherwise, …"
        },
        {
          "k": "you",
          "t": "你重新注册一个账号",
          "r": "main",
          "n": "sign up for a new account。"
        },
        {
          "k": "sl",
          "t": "算了",
          "r": "add",
          "n": "移到动词前面变成情态短语 might as well just。"
        }
      ],
      "enBlocks": [
        {
          "k": "ow",
          "t": "Otherwise,",
          "r": "part",
          "n": "承接上文。"
        },
        {
          "k": "sl",
          "t": "you might as well just",
          "r": "add",
          "n": "精准传达“干脆……算了”的语气。"
        },
        {
          "k": "you",
          "t": "sign up for a new account.",
          "r": "main",
          "n": "核心动作。"
        }
      ]
    },
    {
      "id": "S25",
      "source": "微信原话 · “本来……”原计划反差",
      "cn": "本来不想起来，但是想上个厕所。",
      "en": "I wasn't going to get up, but I had to use the bathroom.",
      "spine": "中文的“本来（打算/不想）”，英文不用找副词，直接用 was / were going to 自带反差。",
      "trap": "Originally don't want get up, but want go toilet.",
      "why": {
        "cn": "省掉主语“我”，靠“本来”标明原定想法被打断。",
        "en": "过去将来时 I wasn't going to do 天生自带“原本不打算（结果还是起来了）”的含义。",
        "key": "“我本来想……” = I was going to … / I meant to …。"
      },
      "rules": [
        "P23",
        "P04"
      ],
      "cnBlocks": [
        {
          "k": "og",
          "t": "本来不想起来",
          "r": "main",
          "n": "补齐主语 I，用 I wasn't going to get up 一步到位表达“本来不打算起来”。"
        },
        {
          "k": "bt",
          "t": "但是想上个厕所",
          "r": "main",
          "n": "生理需要用 had to use the bathroom 比 want 更地道。"
        }
      ],
      "enBlocks": [
        {
          "k": "og",
          "t": "I wasn't going to get up,",
          "r": "main",
          "n": "wasn't going to 自带“本来不想”的含义。"
        },
        {
          "k": "bt",
          "t": "but I had to use the bathroom.",
          "r": "main",
          "n": "转折说明实际原因。"
        }
      ]
    },
    {
      "id": "S26",
      "source": "微信原话 · “要不是……”事后庆幸",
      "cn": "要不是我订了一点的闹钟，课都赶不上。",
      "en": "If I hadn't set an alarm for 1 p.m., I would've missed class.",
      "spine": "事情已经过去且庆幸没迟到，用过去完成时虚拟（hadn't set … would've missed）。",
      "trap": "If not I set 1 o'clock alarm, class can't catch.",
      "why": {
        "cn": "中文靠“要不是……都……”表达后怕与庆幸，动词无变形。",
        "en": "对已发生事实做反向假设，必须退两格：If + had done, would have done。",
        "key": "庆幸过去某事：“要不是……” = If I hadn't … / If it weren't for …。"
      },
      "rules": [
        "P14",
        "P23"
      ],
      "cnBlocks": [
        {
          "k": "if",
          "t": "要不是我订了一点的闹钟",
          "r": "part",
          "n": "过去反事实条件：If I hadn't set an alarm for 1 p.m.。"
        },
        {
          "k": "ms",
          "t": "课都赶不上",
          "r": "main",
          "n": "补齐主语 I，结果用 would've missed class。"
        }
      ],
      "enBlocks": [
        {
          "k": "if",
          "t": "If I hadn't set an alarm for 1 p.m.,",
          "r": "part",
          "n": "hadn't set 标明“实际上订了”。"
        },
        {
          "k": "ms",
          "t": "I would've missed class.",
          "r": "main",
          "n": "would've missed 标明“差点就迟到了”。"
        }
      ]
    },
    {
      "id": "S27",
      "source": "微信原话 · 日常连动去买东西",
      "cn": "我的手柄电池没电了，现在去超市买个电池。",
      "en": "My controller battery is dead, so I'm heading to the store to grab a new one.",
      "spine": "两个分句中间补齐连词 so；后半句“去超市”是主干，“买电池”用 to grab 降级表目的。",
      "trap": "My controller battery no power, now go supermarket buy a battery.",
      "why": {
        "cn": "“没电”中文像动词，英文是形容词状态 dead；后半句省主语且连排“去、买”双动词。",
        "en": "补齐系动词 is dead、连词 so 和主语 I'm；第二个动词变不定式 to grab a new one（用 one 避免重复 battery）。",
        "key": "电子设备没电了 = is dead / died；正在去某地 = I'm heading to …。"
      },
      "rules": [
        "P05",
        "P10",
        "P04"
      ],
      "cnBlocks": [
        {
          "k": "dd",
          "t": "我的手柄电池没电了",
          "r": "main",
          "n": "英文用形容词状态：My controller battery is dead。"
        },
        {
          "k": "go",
          "t": "现在去超市",
          "r": "main",
          "n": "补齐连词 so 与主语：so I'm heading to the store。"
        },
        {
          "k": "by",
          "t": "买个电池",
          "r": "part",
          "n": "目的降级为 to grab a new one（用 one 代指前面的 battery）。"
        }
      ],
      "enBlocks": [
        {
          "k": "dd",
          "t": "My controller battery is dead,",
          "r": "main",
          "n": "前半状态主干。"
        },
        {
          "k": "so",
          "t": "so",
          "r": "add",
          "n": "连接因果分句不可少。"
        },
        {
          "k": "go",
          "t": "I'm heading to the store",
          "r": "main",
          "n": "后半唯一谓语（正在动身去）。"
        },
        {
          "k": "by",
          "t": "to grab a new one.",
          "r": "part",
          "n": "不定式表目的，one 避免重复名词。"
        }
      ]
    },
    {
      "id": "S28",
      "source": "微信原话 · 双话题句与补宾语",
      "cn": "我这座位我找了半天没看到。",
      "en": "I looked all over for my seat and still couldn't spot it.",
      "spine": "剥掉中文双主语话题“我这座位我……”，恢复动宾顺序，句尾补上指代座位的 it。",
      "trap": "My this seat I looked half day didn't see.",
      "why": {
        "cn": "先把话题“我这座位”拎到最前头，后面“没看到”又省掉了宾语“它”；“半天”是夸张虚指，不是 12 小时。",
        "en": "主语只留 I；“找了半天”意译为 looked all over / for ages；spot 后必带宾语 it。",
        "key": "中文的“半天”不是 half a day，是 for ages / all over。"
      },
      "rules": [
        "P03",
        "P08",
        "P10"
      ],
      "cnBlocks": [
        {
          "k": "st",
          "t": "我这座位",
          "r": "part",
          "n": "受事话题挪回 look for 后面：my seat。"
        },
        {
          "k": "lk",
          "t": "我找了半天",
          "r": "main",
          "n": "“半天”是到处找了很久：I looked all over for…"
        },
        {
          "k": "no",
          "t": "没看到",
          "r": "main",
          "n": "用 spot（在一堆座位里认出）并补齐宾语 it：couldn't spot it。"
        }
      ],
      "enBlocks": [
        {
          "k": "lk",
          "t": "I looked all over",
          "r": "main",
          "n": "主干动作 1，all over 传神译出“找半天”。"
        },
        {
          "k": "st",
          "t": "for my seat",
          "r": "part",
          "n": "look 不及物，加 for 引出目标。"
        },
        {
          "k": "no",
          "t": "and still couldn't spot",
          "r": "main",
          "n": "并列动作 2。"
        },
        {
          "k": "it",
          "t": "it.",
          "r": "add",
          "n": "强制补全及物宾语。"
        }
      ]
    },
    {
      "id": "S29",
      "source": "微信原话 · 委婉反问句",
      "cn": "临时过来是不是太赶了？",
      "en": "Wouldn't coming over on such short notice be a bit too rushed?",
      "spine": "动名词“临时过来”直接当主语；用过去情态否定问句 Wouldn't … 温和征询对方感受。",
      "trap": "Temporary come over is or not too hurry?",
      "why": {
        "cn": "无主语，用“是不是……”提问，“临时”不是 temporary（短期临时工），而是通知太仓促。",
        "en": "“临时通知/决定”地道短语是 on short notice；Wouldn't … be … 完美还原“是不是有点太……了”。",
        "key": "“临时（决定/通知）” = last-minute / on short notice。"
      },
      "rules": [
        "P02",
        "P15",
        "P10"
      ],
      "cnBlocks": [
        {
          "k": "cm",
          "t": "临时过来",
          "r": "main",
          "n": "动名词短语直接做主语：coming over on such short notice。"
        },
        {
          "k": "ask",
          "t": "是不是",
          "r": "add",
          "n": "英文不用 is or not，用委婉反问 Wouldn't … be …?"
        },
        {
          "k": "rs",
          "t": "太赶了",
          "r": "main",
          "n": "形容词表语：a bit too rushed。"
        }
      ],
      "enBlocks": [
        {
          "k": "ask",
          "t": "Wouldn't",
          "r": "add",
          "n": "句首温和反问，体贴不生硬。"
        },
        {
          "k": "cm",
          "t": "coming over on such short notice",
          "r": "main",
          "n": "动作短语作主语，on short notice 对应“临时”。"
        },
        {
          "k": "rs",
          "t": "be a bit too rushed?",
          "r": "main",
          "n": "系表核心。"
        }
      ]
    },
    {
      "id": "S30",
      "source": "微信原话 · 深度观点表达",
      "cn": "代价就是它会偷走你的很多精力，投入和回报根本不成正比。",
      "en": "The catch is that it drains your energy — the payoff just isn't worth the effort.",
      "spine": "“代价/隐患是”用 The catch is that…；“投入和回报不成正比”去外壳还原为“回报配不上精力”。",
      "trap": "The price is it steals your many energy, input and output totally not proportional.",
      "why": {
        "cn": "后半句“投入和回报不成正比”是典型的中文成语式评价，字面直译 proportional 像数学题。",
        "en": "the catch 专指“暗藏的代价/坑”；日常英语用 the payoff isn't worth the effort 说人话。",
        "key": "遇到中文四字套话（不成正比），拆回最朴素的得失对比。"
      },
      "rules": [
        "P11",
        "P17",
        "P12"
      ],
      "cnBlocks": [
        {
          "k": "ct",
          "t": "代价就是",
          "r": "main",
          "n": "口语说隐藏的代价/坏处，用 The catch is that… 最地道。"
        },
        {
          "k": "dr",
          "t": "它会偷走你的很多精力",
          "r": "main",
          "n": "energy 不可数不加 many，用 drains your energy。"
        },
        {
          "k": "pr",
          "t": "投入和回报根本不成正比",
          "r": "part",
          "n": "破除数学字面，直接说回报不值当：the payoff just isn't worth the effort。"
        }
      ],
      "enBlocks": [
        {
          "k": "ct",
          "t": "The catch is that",
          "r": "main",
          "n": "表语从句框。"
        },
        {
          "k": "dr",
          "t": "it drains your energy —",
          "r": "main",
          "n": "精练地道。"
        },
        {
          "k": "pr",
          "t": "the payoff just isn't worth the effort.",
          "r": "part",
          "n": "脱掉成语外壳，母语者一听就懂。"
        }
      ]
    }
  ],
  "read": [
    {
      "id": "R1",
      "tokens": [
        {
          "t": "Many learners",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "take",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "it",
          "lv": 1,
          "r": "add"
        },
        {
          "t": "for granted",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "that memorizing words alone will make them fluent,",
          "lv": 2
        },
        {
          "t": "overlooking how much grammar shapes expression.",
          "lv": 3
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "许多学习者想当然地认为（某件事）。"
        },
        {
          "label": "+ 真宾语",
          "cn": "许多学习者想当然地认为，光背单词就能说得流利。"
        },
        {
          "label": "完整",
          "cn": "许多学习者想当然地认为，光背单词就能说得流利，却忽视了语法对表达的影响有多大。"
        }
      ],
      "tip": "it 不指前面的词，而是指后面的 that 从句；句尾 overlooking 的逻辑主语仍是 learners。",
      "misread": "把 it 当成“它”往前面找，找不到就开始凭感觉猜。"
    },
    {
      "id": "R2",
      "tokens": [
        {
          "t": "While memorizing vocabulary is often seen as the foundation of language learning,",
          "lv": 3
        },
        {
          "t": "a large vocabulary",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "can no more guarantee",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "fluency",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "than",
          "lv": 2,
          "r": "add"
        },
        {
          "t": "a pile of bricks can turn itself into a house.",
          "lv": 2
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "大词汇量并不能保证流利。"
        },
        {
          "label": "+ 类比",
          "cn": "大词汇量不能保证流利，正如一堆砖不能自己变成房子。"
        },
        {
          "label": "完整",
          "cn": "尽管背单词常被看作学语言的基础，但大词汇量不能保证流利，正如一堆砖不能自己变成房子。"
        }
      ],
      "tip": "no more A than B 表示“A 和 B 一样不可能”；句首 While 表示“尽管”。",
      "misread": "看到 more … than 猜成“比……更能保证”，意思彻底读反。"
    },
    {
      "id": "R3",
      "tokens": [
        {
          "t": "Used to putting words together loosely,",
          "lv": 4
        },
        {
          "t": "many speakers",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "lack",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "practice",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "in fitting their thoughts into a strict structure",
          "lv": 2
        },
        {
          "t": "that requires a clear hierarchy.",
          "lv": 3
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "许多人缺少练习。"
        },
        {
          "label": "+ 介词",
          "cn": "许多人缺少把想法放进严格结构的练习。"
        },
        {
          "label": "+ 从句",
          "cn": "许多人缺少把想法放进严格、层次分明的结构中的练习。"
        },
        {
          "label": "完整",
          "cn": "由于习惯了随意拼词，许多人缺少把想法放进严格、层次分明的结构中的练习。"
        }
      ],
      "tip": "句首 Used to … 是过去分词作原因状语，主干从逗号后才开始；后置修饰顺着往右断开读。",
      "misread": "把句首 Used 当成谓语动词“使用了”，整句结构读乱。"
    },
    {
      "id": "R4",
      "tokens": [
        {
          "t": "The real bottleneck",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "lies",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "not so much in",
          "lv": 2,
          "r": "add"
        },
        {
          "t": "a shortage of advanced words",
          "lv": 2
        },
        {
          "t": "as in",
          "lv": 1,
          "r": "add"
        },
        {
          "t": "the absence of",
          "lv": 3
        },
        {
          "t": "a clear thread connecting each clause.",
          "lv": 1,
          "r": "main"
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "真正的瓶颈在于缺少一条串联各分句的清晰主线。"
        },
        {
          "label": "+ 取舍对比",
          "cn": "真正的瓶颈与其说在于缺高级词汇，不如说在于缺清晰主线。"
        },
        {
          "label": "完整",
          "cn": "真正的瓶颈与其说在于缺乏高级词汇，不如说在于没有一条串联各分句的清晰主线。"
        }
      ],
      "tip": "not so much A as B = 与其说是 A，不如说是 B（作者真正肯定的是 as 后面的 B）；absence of 名词还原成“没有”。",
      "misread": "不认识 not so much … as 骨架，误以为“没有高级词那么多”。"
    },
    {
      "id": "R5",
      "tokens": [
        {
          "t": "Had the team trimmed the cluttered interface earlier,",
          "lv": 2
        },
        {
          "t": "new users",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "would not have struggled",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "to spot the core workflow",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "on their very first visit.",
          "lv": 3
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "新用户本来不会那么费劲才看懂核心流程。（实际很费劲）"
        },
        {
          "label": "+ 倒装假设",
          "cn": "要是团队早点精简杂乱界面的话，新用户本来不会那么费劲才看懂核心流程。"
        },
        {
          "label": "完整",
          "cn": "要是团队早点精简杂乱界面的话，新用户第一次打开时本来就不会那么费劲才看懂核心流程了。"
        }
      ],
      "tip": "句首 Had the team … 等于 If the team had …（省略 if 的虚拟倒装），配主句 would not have done 表“当初本不会，可惜没做到”。",
      "misread": "看到句首 Had 以为是疑问句，看到 would not 以为真的没费劲，把遗憾批评读成了表扬。"
    },
    {
      "id": "R6",
      "tokens": [
        {
          "t": "While many engineers focus on writing clever code,",
          "lv": 3
        },
        {
          "t": "the ability",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "to explain complex ideas clearly",
          "lv": 2
        },
        {
          "t": "often determines",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "how far their projects can go.",
          "lv": 1,
          "r": "main"
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "这种能力往往决定了他们的项目能走多远。"
        },
        {
          "label": "+ 后置定语",
          "cn": "清晰解释复杂想法的能力，往往决定了他们的项目能走多远。"
        },
        {
          "label": "完整",
          "cn": "尽管许多工程师只专注于写巧妙的代码，但把复杂想法讲清楚的能力往往才决定项目能走多远。"
        }
      ],
      "tip": "主语 the ability 和谓语 determines 中间插了一串 to explain … 作后置定语；先越过定语让主谓接上。",
      "misread": "把 ideas 当成 determines 的主语，或者句首 While 读成“当……的时候”。"
    },
    {
      "id": "R7",
      "tokens": [
        {
          "t": "The rapid shift toward digital notes,",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "which frees writers from fixed layouts,",
          "lv": 3
        },
        {
          "t": "makes",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "it",
          "lv": 1,
          "r": "add"
        },
        {
          "t": "possible",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "to reshape an entire framework as new insights emerge.",
          "lv": 2
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "向数字笔记的快速转变，让（某件事）成为可能。"
        },
        {
          "label": "+ 真宾语",
          "cn": "向数字笔记的转变，让我们能随着新认知的出现随时重塑整个框架。"
        },
        {
          "label": "完整",
          "cn": "向数字笔记的快速转变把写作者从固定版式中解放出来，让我们能随着新认知的出现随时重塑整个框架。"
        }
      ],
      "tip": "双逗号中间的 which … 是补充说明，先跳过它，让主语 The rapid shift 直接连上谓语 makes it possible。",
      "misread": "被中间的 which 从句打断后找不到 makes 的主语，也不认识 it 指代后面的 to reshape …。"
    },
    {
      "id": "R8",
      "tokens": [
        {
          "t": "Far from simplifying daily communication,",
          "lv": 3
        },
        {
          "t": "relying solely on context",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "leaves",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "critical details",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "open to guesswork",
          "lv": 2
        },
        {
          "t": "whenever a topic grows complex.",
          "lv": 4
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "单靠语境会让关键细节悬而未决。"
        },
        {
          "label": "+ 补语",
          "cn": "单靠语境会让关键细节只能靠猜。"
        },
        {
          "label": "+ 句首反转",
          "cn": "单靠语境非但没有简化日常沟通，反而让关键细节只能靠猜。"
        },
        {
          "label": "完整",
          "cn": "每当话题变得复杂，单靠语境非但不能简化沟通，反而会让关键细节只能靠猜。"
        }
      ],
      "tip": "句首 Far from doing 表示“非但没有……（反而完全相反）”；主语是动名词短语 relying solely on context。",
      "misread": "漏看 Far from 的强否定含义，以为是在夸“靠语境能简化沟通”。"
    },
    {
      "id": "R9",
      "tokens": [
        {
          "t": "It was not until",
          "lv": 2,
          "r": "add"
        },
        {
          "t": "he tried to express his own raw thoughts in English",
          "lv": 2
        },
        {
          "t": "that",
          "lv": 1,
          "r": "add"
        },
        {
          "t": "he realized",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "how little isolated word lists actually helped.",
          "lv": 1,
          "r": "main"
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "他这才意识到，孤立的单词表其实帮不上什么忙。"
        },
        {
          "label": "完整（强调时间点）",
          "cn": "直到他试着用英文表达自己的原生态想法时，他才意识到孤立的单词表其实帮不上什么忙。"
        }
      ],
      "tip": "It was not until A that B 是固定强调骨架，真正的主句核心在 that 后面的 B（直到 A 发生，才有了 B）。",
      "misread": "被开头的 not 误导，以为整句话在说“他没有意识到”。"
    },
    {
      "id": "R10",
      "tokens": [
        {
          "t": "The widespread assumption",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "that reading comprehension automatically translates into speaking ability",
          "lv": 2
        },
        {
          "t": "ignores",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "the gap",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "between passive recognition and active sentence building.",
          "lv": 3
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "这种普遍假设忽视了差距。"
        },
        {
          "label": "+ 假设内容",
          "cn": "“阅读能看懂就自然能开口说”这一普遍假设，忽视了差距。"
        },
        {
          "label": "完整",
          "cn": "“阅读能看懂就自然能转化成口语能力”这一普遍假设，忽视了被动认词与主动造句之间的鸿沟。"
        }
      ],
      "tip": "that … 紧跟在抽象名词 assumption 后解释其具体内容（同位语从句），先跳过它让 assumption 直接连上唯一谓语 ignores。",
      "misread": "把从句里的 translates 当成全句谓语，读到后面的 ignores 时卡住。"
    },
    {
      "id": "R11",
      "tokens": [
        {
          "t": "Much as",
          "lv": 3,
          "r": "add"
        },
        {
          "t": "modern translation tools can handle routine messages,",
          "lv": 3
        },
        {
          "t": "internalizing core structural patterns",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "remains",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "essential",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "for anyone hoping to think directly in another language.",
          "lv": 2
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "内化核心结构规律依然至关重要。"
        },
        {
          "label": "+ 适用对象",
          "cn": "对于任何希望用另一门语言直接思考的人来说，内化核心结构规律依然至关重要。"
        },
        {
          "label": "完整",
          "cn": "尽管现代翻译工具已经能应付日常消息，但对于希望用外语直接思考的人来说，内化核心结构规律依然至关重要。"
        }
      ],
      "tip": "句首 Much as … 等于 Although …（表让步“尽管非常……”），主句主语是动名词短语 internalizing …。",
      "misread": "把句首 Much as 读成“像……一样多”，完全抓反前半句的退让语气。"
    },
    {
      "id": "R12",
      "tokens": [
        {
          "t": "How effortlessly a reader follows a long article",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "depends",
          "lv": 1,
          "r": "main"
        },
        {
          "t": "less on",
          "lv": 2,
          "r": "add"
        },
        {
          "t": "bolded keywords scattered across the page",
          "lv": 2
        },
        {
          "t": "than on",
          "lv": 1,
          "r": "add"
        },
        {
          "t": "a single clear thread verified from start to finish.",
          "lv": 1,
          "r": "main"
        }
      ],
      "levels": [
        {
          "label": "主干",
          "cn": "读者读长文有多轻松，主要取决于一条从头印证到底的清晰主线。"
        },
        {
          "label": "完整（取舍对比）",
          "cn": "读者跟读一篇长文有多轻松，与其说取决于满页零散加粗的关键词，不如说取决于一条从头印证到底的清晰主线。"
        }
      ],
      "tip": "句首 How … 整句打包作单数主语（配 depends）；less on A than on B 表示“不那么取决于 A，而更取决于 B”。",
      "misread": "看到 How 以为是问句，看到 less … than 以为后面的主线更不重要（其实肯定的是后面！）。"
    }
  ]
};
window.CONTENT.rules = window.RULES_DATA || [];
