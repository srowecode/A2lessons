// CEFR A2 IELTS-Style Speaking Prompts for 'opinion' lessons (with Japanese translations)
const a2SpeechPrompts = {
    1: {
        lessonId: 1,
        title: "Lesson 001: Discussing Work Habits",
        chapter: "Chapter 1: Everyday Office Routines",
        topicTitle: "Work Habits and Daily Routines",
        topicTitleJpn: "仕事の習慣と毎日のルーティン",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a work or study habit that you have.", jpn: "あなたが持っている仕事や勉強の習慣について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what your daily habit is", jpn: "あなたの毎日の習慣が何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and how often you do it", jpn: "いつ、どのくらいの頻度でそれを行うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say where you do it and what tools you use", jpn: "どこでそれを行い、どんな道具を使うかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why this habit is good for your work or study", jpn: "なぜこの習慣があなたの仕事や勉強に良いのかを説明する" }
    },
    3: {
        lessonId: 3,
        title: "Lesson 003: Remote vs Office Work",
        chapter: "Chapter 1: Everyday Office Routines",
        topicTitle: "Remote Work vs. Office Work",
        topicTitleJpn: "リモートワークとオフィスワーク",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you work or study at home or in an office.", jpn: "自宅やオフィスでどのように仕事や勉強をしているか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say where you usually work or study", jpn: "たいていどこで仕事や勉強をするかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how many days a week you do it there", jpn: "週に何日そこで行うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you talk to your team or classmates", jpn: "チームやクラスメイトとどうやって話すかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you like working or studying in this place", jpn: "なぜこの場所で仕事や勉強をするのが好きなのかを説明する" }
    },
    5: {
        lessonId: 5,
        title: "Lesson 005: The Daily Commute",
        chapter: "Chapter 1: Everyday Office Routines",
        topicTitle: "The Daily Commute",
        topicTitleJpn: "毎日の通勤・通学",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe your daily trip to work, school, or another place.", jpn: "職場や学校、または別の場所への毎日の移動について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say how you travel and where you go", jpn: "どの交通手段でどこへ行くかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how long the trip takes", jpn: "移動にどのくらい時間がかかるかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what you usually do during the trip", jpn: "移動中にたいてい何をするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why this way of traveling is good or bad for you", jpn: "なぜこの移動方法があなたにとって良いか（悪いか）を説明する" }
    },
    8: {
        lessonId: 8,
        title: "Lesson 008: Online vs In-Store Shopping",
        chapter: "Chapter 2: Shopping",
        topicTitle: "Online Shopping vs. In-Store Shopping",
        topicTitleJpn: "オンラインショッピングと実店舗での買い物",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a shopping habit or a place where you shop.", jpn: "買い物の習慣、またはあなたが買い物をする場所について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what you usually buy online or in a store", jpn: "オンラインやお店でたいてい何を買うかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how often you shop there", jpn: "どのくらいの頻度でそこで買い物をするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you pay for your items", jpn: "商品の代金をどうやって支払うかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you like this way of shopping", jpn: "なぜこの買い物の方法が好きなのかを説明する" }
    },
    10: {
        lessonId: 10,
        title: "Lesson 010: Payment Methods",
        chapter: "Chapter 2: Shopping",
        topicTitle: "Payment Methods",
        topicTitleJpn: "支払い方法",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a payment method that you use often.", jpn: "あなたがよく使う支払い方法について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what payment method you use (like a card, app, or cash)", jpn: "どの支払い方法を使うかを言う（カード、アプリ、現金など）" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where and when you use it", jpn: "どこで、いつそれを使うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how much money you usually spend with it", jpn: "それでたいていどのくらいの金額を使うかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why this payment method is useful for you", jpn: "なぜこの支払い方法があなたにとって便利なのかを説明する" }
    },
    12: {
        lessonId: 12,
        title: "Lesson 012: Fashion & Store Displays",
        chapter: "Chapter 2: Shopping",
        topicTitle: "Fashion and Store Displays",
        topicTitleJpn: "ファッションと店のディスプレイ",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe your favorite clothes or a shop display you like.", jpn: "あなたのお気に入りの服、または好きな店のディスプレイについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the clothes or display look like", jpn: "その服やディスプレイがどんな見た目かを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and where you wear or see them", jpn: "いつ、どこでそれらを着たり見たりするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you feel when you wear or look at them", jpn: "それらを着たり見たりするとき、どのように感じるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why this style or display is important to you", jpn: "なぜこのスタイルやディスプレイがあなたにとって大切なのかを説明する" }
    },
    15: {
        lessonId: 15,
        title: "Lesson 015: Tech Work in the Past",
        chapter: "Chapter 3: IT Problems",
        topicTitle: "Tech Work in the Past",
        topicTitleJpn: "過去のITの仕事・テクノロジー",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a computer, phone, or tool from the past that you remember.", jpn: "あなたが覚えている過去のパソコン、携帯電話、または道具について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the device or tool was", jpn: "それがどんな機器や道具だったかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when you used it or saw it", jpn: "いつそれを使ったか、または見たかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what people could or could not do with it", jpn: "それで人々ができたこと・できなかったことを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why technology from the past was different from today", jpn: "なぜ昔のテクノロジーが今日と違っていたのかを説明する" }
    },
    17: {
        lessonId: 17,
        title: "Lesson 017: The Worst IT Disasters",
        chapter: "Chapter 3: IT Problems",
        topicTitle: "IT Problems and Computer Trouble",
        topicTitleJpn: "ITのトラブルとパソコンの不調",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a computer or phone problem that happened to you.", jpn: "あなたに起きたパソコンやスマホのトラブルについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what problem happened", jpn: "どんな問題が起きたかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and where it happened", jpn: "いつ、どこでそれが起きたかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what you did to fix or stop the problem", jpn: "問題を直したり止めたりするために何をしたかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why saving backups or checking systems is important", jpn: "なぜバックアップを保存したりシステムを確認したりすることが大切なのかを説明する" }
    },
    19: {
        lessonId: 19,
        title: "Lesson 019: Learning from Past Mistakes",
        chapter: "Chapter 3: IT Problems",
        topicTitle: "Learning from Past Mistakes",
        topicTitleJpn: "過去の失敗から学ぶこと",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a mistake you made in the past and what you learned.", jpn: "過去にあなたがしたミスと、そこから学んだことについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the mistake was", jpn: "そのミスが何だったかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and where it happened", jpn: "いつ、どこでそれが起きたかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say who helped you or what you did next", jpn: "誰が助けてくれたか、または次に何をしたかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why learning from mistakes helps people grow", jpn: "なぜミスから学ぶことが人の成長に役立つのかを説明する" }
    },
    22: {
        lessonId: 22,
        title: "Lesson 022: Travel Rules and Customs",
        chapter: "Chapter 4: Travel",
        topicTitle: "Travel Rules and Customs",
        topicTitleJpn: "旅行のルールとマナー",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a place you visited and its travel rules or manners.", jpn: "あなたが訪れた場所と、その旅行のルールやマナーについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say where you went and who went with you", jpn: "どこへ行ったか、誰と行ったかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when you visited the place", jpn: "いつその場所を訪れたかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what rules or manners people follow there", jpn: "そこで人々がどんなルールやマナーを守るかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why following local rules is important for travelers", jpn: "なぜ旅行者にとって現地のルールを守ることが大切なのかを説明する" }
    },
    24: {
        lessonId: 24,
        title: "Lesson 024: Travel Preparations",
        chapter: "Chapter 4: Travel",
        topicTitle: "Travel Preparations",
        topicTitleJpn: "旅行の準備",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you get ready for a trip.", jpn: "あなたが旅行の準備をどのようにするか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what things you pack in your bag", jpn: "バッグにどんなものを入れるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when you pack your bag before a trip", jpn: "旅行のいつ前に荷造りをするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you book tickets, rooms, or rides", jpn: "チケットや部屋、移動手段をどうやって予約するかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why good preparation makes a trip better", jpn: "なぜしっかり準備すると旅行がより良くなるのかを説明する" }
    },
    26: {
        lessonId: 26,
        title: "Lesson 026: Airlines vs Trains",
        chapter: "Chapter 4: Travel",
        topicTitle: "Airlines vs. Trains",
        topicTitleJpn: "飛行機と電車",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a train ride or a flight that you took.", jpn: "あなたが乗った電車や飛行機の旅について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say where you went and if you took a train or plane", jpn: "どこへ行ったか、電車と飛行機のどちらに乗ったかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how long the ride or flight was", jpn: "移動やフライトがどのくらいの長さだったかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what you did during the trip", jpn: "移動中に何をしたかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you prefer trains or airplanes for trips", jpn: "なぜ旅行に電車か飛行機のどちらを好むのかを説明する" }
    },
    29: {
        lessonId: 29,
        title: "Lesson 029: Career Goals and Ambitions",
        chapter: "Chapter 5: Future Planning",
        topicTitle: "Career Goals and Future Plans",
        topicTitleJpn: "キャリアの目標と将来の計画",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a goal you have for your job, study, or future.", jpn: "あなたの仕事、勉強、または将来についての目標を説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what your goal is", jpn: "あなたの目標が何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when you want to reach this goal", jpn: "いつこの目標を達成したいかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what steps you take each week to reach it", jpn: "達成するために毎週どんな行動をとるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why this goal is important for your future", jpn: "なぜこの目標があなたの将来にとって大切なのかを説明する" }
    },
    31: {
        lessonId: 31,
        title: "Lesson 031: The Future of the Workplace",
        chapter: "Chapter 5: Future Planning",
        topicTitle: "The Future of the Workplace",
        topicTitleJpn: "職場の未来",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a work tool, AI tool, or office habit you use now.", jpn: "あなたが今使っている仕事道具、AIツール、または職場の習慣を説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what tool or habit you use", jpn: "どんな道具や習慣を使うかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how often and where you use it", jpn: "どのくらいの頻度で、どこでそれを使うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what tasks it helps you do", jpn: "それがどんな作業を助けてくれるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain how you think workplaces will change in the future", jpn: "将来、職場がどのように変わると思うか説明する" }
    },
    33: {
        lessonId: 33,
        title: "Lesson 033: Global Business Travel",
        chapter: "Chapter 5: Future Planning",
        topicTitle: "Business Trips and Meetings",
        topicTitleJpn: "出張と会議",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a meeting or work trip that you joined.", jpn: "あなたが参加した会議、または仕事の移動について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say where the meeting or trip took place", jpn: "その会議や移動がどこで行われたかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say who was there and what you talked about", jpn: "誰がいて、何について話したかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how long it lasted", jpn: "どのくらいの時間続いたかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why good meetings are important at work", jpn: "なぜ仕事で良い会議が大切なのかを説明する" }
    },
    36: {
        lessonId: 36,
        title: "Lesson 036: International Food Experiences",
        chapter: "Chapter 6: Food & Dining",
        topicTitle: "International Food Experiences",
        topicTitleJpn: "海外・異文化の料理体験",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe food from another country that you enjoy.", jpn: "あなたが好きな外国の料理について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the food or dish is", jpn: "その食べ物や料理が何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where and when you eat it", jpn: "どこで、いつそれを食べるかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what it tastes like", jpn: "どんな味がするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you like trying food from other places", jpn: "なぜ他の地域の食べ物を試すのが好きなのかを説明する" }
    },
    38: {
        lessonId: 38,
        title: "Lesson 038: Restaurant Reviews",
        chapter: "Chapter 6: Food & Dining",
        topicTitle: "Restaurant Reviews and Dining Out",
        topicTitleJpn: "レストランのレビューと外食",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a restaurant or cafe that you like to visit.", jpn: "あなたがよく行くレストランやカフェについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say where the restaurant or cafe is", jpn: "そのレストランやカフェがどこにあるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how often you go there and who you go with", jpn: "どのくらいの頻度で行き、誰と行くかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what food or drink you usually order", jpn: "たいていどんな食べ物や飲み物を注文するかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you recommend this place to others", jpn: "なぜこの場所を他の人におすすめしたいのかを説明する" }
    },
    40: {
        lessonId: 40,
        title: "Lesson 040: Party Food and Catering",
        chapter: "Chapter 6: Food & Dining",
        topicTitle: "Parties, Food, and Gatherings",
        topicTitleJpn: "パーティー、食事、集まり",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a party, meal, or gathering with other people.", jpn: "他の人たちとのパーティー、食事、または集まりについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the event was and where it happened", jpn: "どんなイベントで、どこで行われたかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say who came and what food or drink you had", jpn: "誰が来て、どんな食べ物や飲み物があったかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what activities you did together", jpn: "一緒にどんなことをしたかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why sharing food with friends or family is special", jpn: "なぜ友達や家族と食事を分かち合うことが特別なのかを説明する" }
    },
    43: {
        lessonId: 43,
        title: "Lesson 043: Data and Storage",
        chapter: "Chapter 7: Data & Quantities",
        topicTitle: "Data and Digital Storage",
        topicTitleJpn: "データとデジタルストレージ",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you save photos, files, or other data.", jpn: "写真やファイル、その他のデータをどのように保存するか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what files or data you save often", jpn: "どんなファイルやデータをよく保存するかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where you save them (like cloud, phone, or drive)", jpn: "どこに保存するかを言う（クラウド、スマホ、ドライブなど）" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how often you clean up or check your files", jpn: "どのくらいの頻度でファイルを整理したり確認したりするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why organizing and saving data is important", jpn: "なぜデータを整理して保存することが大切なのかを説明する" }
    },
    45: {
        lessonId: 45,
        title: "Lesson 045: Analyzing User Information",
        chapter: "Chapter 7: Data & Quantities",
        topicTitle: "User Information and App Habits",
        topicTitleJpn: "ユーザー情報とアプリの習慣",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe an app or website that you use every day.", jpn: "あなたが毎日使うアプリやウェブサイトについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the app or website is", jpn: "そのアプリやウェブサイトが何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and how often you open it", jpn: "いつ、どのくらいの頻度で開くかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what you do on it", jpn: "その中で何をするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you think keeping personal data safe is important", jpn: "なぜ個人情報を安全に保つことが大切だと思うか説明する" }
    },
    47: {
        lessonId: 47,
        title: "Lesson 047: Reviewing Business Numbers",
        chapter: "Chapter 7: Data & Quantities",
        topicTitle: "Numbers, Budgets, and Business Reports",
        topicTitleJpn: "数字、予算、ビジネスレポート",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you plan your money or track numbers.", jpn: "お金の計画を立てる方法や、数字を管理する方法を説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what tool, app, or notebook you use", jpn: "どんなツール、アプリ、またはノートを使うかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how often you check your spending or numbers", jpn: "どのくらいの頻度で出費や数字を確認するかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what you spend money on each month", jpn: "毎月何にお金を使うかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why tracking money and numbers is helpful", jpn: "なぜお金や数字を管理することが役に立つのかを説明する" }
    },
    50: {
        lessonId: 50,
        title: "Lesson 050: Following Instructions",
        chapter: "Chapter 8: Instructions & Support",
        topicTitle: "Following Instructions and Guides",
        topicTitleJpn: "指示やガイドに従うこと",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a time you followed instructions or taught someone a step.", jpn: "指示に従った経験、または誰かに手順を教えた経験について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what you made, set up, or taught", jpn: "何を作ったか、設定したか、または教えたかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where you got the instructions (like a video or guide)", jpn: "どこで指示を得たかを言う（動画やガイドなど）" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what the first and last steps were", jpn: "最初と最後のステップが何だったかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why clear instructions are important", jpn: "なぜわかりやすい指示が大切なのかを説明する" }
    },
    52: {
        lessonId: 52,
        title: "Lesson 052: Bad Design and Interfaces",
        chapter: "Chapter 8: Instructions & Support",
        topicTitle: "App Design and User Interfaces",
        topicTitleJpn: "アプリのデザインとユーザーインターフェース",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe an app or website screen that is easy or hard to use.", jpn: "使いやすい（または使いにくい）アプリやウェブサイトの画面について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say which app or website it is", jpn: "どのアプリやウェブサイトかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what buttons, colors, or menus are on the screen", jpn: "画面にどんなボタンや色、メニューがあるかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you use it on your phone or computer", jpn: "スマホやパソコンでどうやって使うかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain what makes a good screen design in your opinion", jpn: "あなたの意見で、良い画面デザインを作る要素は何か説明する" }
    },
    54: {
        lessonId: 54,
        title: "Lesson 054: Learning New Tech Skills",
        chapter: "Chapter 8: Instructions & Support",
        topicTitle: "Learning New Tech Skills",
        topicTitleJpn: "新しい技術スキルの習得",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a new tech skill or tool that you learned.", jpn: "あなたが学んだ新しい技術スキルやツールについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what skill or tool you learned", jpn: "どんなスキルやツールを学んだかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and how you learned it", jpn: "いつ、どうやってそれを学んだかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say who helped you or what site you used", jpn: "誰が助けてくれたか、またはどのサイトを使ったかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why learning new tech skills is useful today", jpn: "なぜ今日、新しい技術スキルを学ぶことが役立つのかを説明する" }
    },
    57: {
        lessonId: 57,
        title: "Lesson 057: Company Departments",
        chapter: "Chapter 9: People & Roles",
        topicTitle: "Company Teams and Departments",
        topicTitleJpn: "会社のチームと部署",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a team or department that you work or study with.", jpn: "あなたが一緒に仕事や勉強をしているチームや部署について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the team or department is called", jpn: "そのチームや部署が何という名前かを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how many people are in it and what they do", jpn: "そこに何人いて、どんな仕事をするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you work together each day", jpn: "毎日どうやって一緒に働くかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why different teams need to work well together", jpn: "なぜ異なるチームがうまく協力する必要があるのかを説明する" }
    },
    59: {
        lessonId: 59,
        title: "Lesson 059: Traits of a Good Leader",
        chapter: "Chapter 9: People & Roles",
        topicTitle: "Good Leaders and Managers",
        topicTitleJpn: "良いリーダーとマネージャー",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a leader, teacher, or manager that you know.", jpn: "あなたが知っているリーダー、先生、またはマネージャーについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say who the person is and where you know them from", jpn: "その人が誰で、どこで知り合ったかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how they help or talk to other people", jpn: "他の人をどうやって助けたり話しかけたりするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what they do when there is a problem", jpn: "問題があるとき、彼らが何をするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain what makes someone a good leader in your opinion", jpn: "あなたの意見で、どんな人が良いリーダーになるか説明する" }
    },
    61: {
        lessonId: 61,
        title: "Lesson 061: Outsourcing Office Work",
        chapter: "Chapter 9: People & Roles",
        topicTitle: "Outsourcing and Sharing Work",
        topicTitleJpn: "アウトソーシングと仕事の分担",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you share or divide tasks with other people.", jpn: "他の人とタスクを共有したり分けたりする方法について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what tasks you do by yourself", jpn: "自分でやる作業が何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what tasks you share with others", jpn: "他の人と分担する作業が何であるかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you tell others what to do", jpn: "他の人に何をするかどうやって伝えるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why sharing work is helpful when people are busy", jpn: "なぜ忙しいときに仕事を分担することが役立つのかを説明する" }
    },
    64: {
        lessonId: 64,
        title: "Lesson 064: Staying Healthy at Work",
        chapter: "Chapter 10: Health & Wellness",
        topicTitle: "Staying Healthy at Work",
        topicTitleJpn: "職場で健康を保つこと",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a healthy habit you have during the day.", jpn: "あなたが日中に持っている健康的な習慣について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what your healthy habit is", jpn: "あなたの健康的な習慣が何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and how often you do it", jpn: "いつ、どのくらいの頻度でそれを行うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what food, drink, or action is part of it", jpn: "その中にどんな食べ物、飲み物、または行動が含まれるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why staying healthy is important for work or study", jpn: "なぜ健康を保つことが仕事や勉強に大切なのかを説明する" }
    },
    66: {
        lessonId: 66,
        title: "Lesson 066: Stress and Relaxation",
        chapter: "Chapter 10: Health & Wellness",
        topicTitle: "Stress and Relaxation",
        topicTitleJpn: "ストレスとリラックス",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe something you do to relax and feel calm.", jpn: "リラックスして落ち着いた気分になるためにすることについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what you do to relax", jpn: "リラックスするために何をするかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where and when you usually do it", jpn: "たいていどこで、いつそれをするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you feel before and after doing it", jpn: "それをした前と後で、どのように感じるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why relaxing is important for busy people", jpn: "なぜ忙しい人にとってリラックスすることが大切なのかを説明する" }
    },
    68: {
        lessonId: 68,
        title: "Lesson 068: Diet and Exercise",
        chapter: "Chapter 10: Health & Wellness",
        topicTitle: "Diet and Daily Exercise",
        topicTitleJpn: "食事と毎日の運動",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe an exercise or healthy meal habit that you have.", jpn: "あなたが持っている運動や健康的な食事の習慣について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what exercise or meal you have", jpn: "どんな運動をするか、またはどんな食事をとるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how often you do it in a week", jpn: "1週間にどのくらいの頻度で行うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say where you do it or eat it", jpn: "どこでそれを行うか、または食べるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why good food and exercise are important for your life", jpn: "なぜ良い食事と運動があなたの生活に大切なのかを説明する" }
    },
    71: {
        lessonId: 71,
        title: "Lesson 071: Choosing a Place to Live",
        chapter: "Chapter 11: Housing & Living",
        topicTitle: "Choosing a Place to Live",
        topicTitleJpn: "住む場所を選ぶこと",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe the place where you live now.", jpn: "あなたが今住んでいる場所について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what city, town, or area you live in", jpn: "どの都市、町、または地域に住んでいるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what your home or room is like", jpn: "あなたの家や部屋がどんな様子かを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what shops, parks, or stations are nearby", jpn: "近くにどんなお店、公園、または駅があるかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you like or dislike living in this place", jpn: "なぜこの場所に住むのが好きか（好きではないか）を説明する" }
    },
    73: {
        lessonId: 73,
        title: "Lesson 073: Home Chores & Organization",
        chapter: "Chapter 11: Housing & Living",
        topicTitle: "Home Chores and Organization",
        topicTitleJpn: "家事と整理整頓",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a chore or cleaning habit at your home.", jpn: "あなたの家での家事や掃除の習慣について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what chore or cleaning you do", jpn: "どんな家事や掃除をするかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and how often you do it", jpn: "いつ、どのくらいの頻度で行うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you keep your room or desk tidy", jpn: "部屋や机をどうやってきれいに保つかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why a tidy home or desk is helpful", jpn: "なぜきれいな家や机が役に立つのかを説明する" }
    },
    75: {
        lessonId: 75,
        title: "Lesson 075: Neighbors and Community",
        chapter: "Chapter 11: Housing & Living",
        topicTitle: "Neighbors and Community",
        topicTitleJpn: "近所の人と地域コミュニティ",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe your neighborhood or people near your home.", jpn: "あなたの近所や、家の近くの人々について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what your neighborhood is like", jpn: "あなたの近所がどんな様子かを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how you talk to or greet your neighbors", jpn: "近所の人とどうやって話したり挨拶したりするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what places people visit in your area", jpn: "あなたの地域で人々がどんな場所に行くかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why friendly neighbors are important in a community", jpn: "なぜ地域社会で親しみやすい近所の人が大切なのかを説明する" }
    },
    78: {
        lessonId: 78,
        title: "Lesson 078: Movies and Streaming",
        chapter: "Chapter 12: Hobbies & Entertainment",
        topicTitle: "Movies and Streaming Shows",
        topicTitleJpn: "映画と動画配信サービス",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a movie or TV show that you like to watch.", jpn: "あなたが見るのが好きな映画やテレビ番組について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the movie or show is about", jpn: "その映画や番組がどんな内容かを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where and when you watch it", jpn: "どこで、いつそれを見るかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say who you watch it with or if you watch alone", jpn: "誰と一緒に見るか、または一人で見るかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why you enjoy watching movies or shows", jpn: "なぜ映画や番組を見るのが楽しいのかを説明する" }
    },
    80: {
        lessonId: 80,
        title: "Lesson 080: Sports and Fitness",
        chapter: "Chapter 12: Hobbies & Entertainment",
        topicTitle: "Sports and Fitness Activities",
        topicTitleJpn: "スポーツとフィットネス活動",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a sport or fitness activity that you like.", jpn: "あなたが好きなスポーツやフィットネス活動について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the sport or activity is", jpn: "そのスポーツや活動が何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and where you play, do, or watch it", jpn: "いつ、どこでそれをしたり見たりするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say who you do or watch it with", jpn: "誰と一緒にしたり見たりするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why sports or exercise are good for people", jpn: "なぜスポーツや運動が人にとって良いのかを説明する" }
    },
    82: {
        lessonId: 82,
        title: "Lesson 082: Creative Hobbies",
        chapter: "Chapter 12: Hobbies & Entertainment",
        topicTitle: "Creative Hobbies",
        topicTitleJpn: "クリエイティブな趣味",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a creative hobby that you enjoy.", jpn: "あなたが楽しんでいるクリエイティブな趣味について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what your creative hobby is", jpn: "あなたのクリエイティブな趣味が何であるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say when and how often you do it", jpn: "いつ、どのくらいの頻度でそれを行うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what materials or tools you use", jpn: "どんな材料や道具を使うかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why having a creative hobby is nice", jpn: "なぜクリエイティブな趣味を持つことが良いのかを説明する" }
    },
    85: {
        lessonId: 85,
        title: "Lesson 085: Following the News",
        chapter: "Chapter 13: News & Media",
        topicTitle: "Following the News",
        topicTitleJpn: "ニュースを見ること・読むこと",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you follow or read the news.", jpn: "あなたがどのようにニュースを見たり読んだりするか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what news topics you like (like tech, weather, or local news)", jpn: "どんなニュースのトピックが好きかを言う（テクノロジー、天気、地域のニュースなど）" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what app, site, or TV show you use", jpn: "どんなアプリ、サイト、またはテレビ番組を使うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what time of day you check the news", jpn: "1日のうち、何時頃にニュースを確認するかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why following the news is important or not important to you", jpn: "なぜニュースを見ることがあなたにとって大切か（大切ではないか）を説明する" }
    },
    87: {
        lessonId: 87,
        title: "Lesson 087: Social Media Habits",
        chapter: "Chapter 13: News & Media",
        topicTitle: "Social Media Habits",
        topicTitleJpn: "SNSの習慣",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you use social media or video apps.", jpn: "あなたがSNSや動画アプリをどのように使うか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say which app or site you use most", jpn: "どのアプリやサイトを一番使うかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say how much time you spend on it each day", jpn: "毎日どのくらいの時間をそれに使うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what you watch, read, or post there", jpn: "そこで何を見たり、読んだり、投稿したりするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why people should be careful with screen time", jpn: "なぜ画面を見る時間に気をつけるべきなのかを説明する" }
    },
    89: {
        lessonId: 89,
        title: "Lesson 089: Trusting the News",
        chapter: "Chapter 13: News & Media",
        topicTitle: "Trusting the News and Information",
        topicTitleJpn: "ニュースや情報の信頼性",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you check if news or online information is true.", jpn: "ニュースやオンラインの情報が本当かどうか、どうやって確認するか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say where you look for true information", jpn: "どこで正しい情報を探すかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what you do when you see a surprising post or news", jpn: "驚くような投稿やニュースを見たとき、何をするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say who you talk to about news or information", jpn: "ニュースや情報について誰と話すかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why checking facts before sharing is important", jpn: "なぜ共有する前に事実を確認することが大切なのかを説明する" }
    },
    92: {
        lessonId: 92,
        title: "Lesson 092: Meeting New People",
        chapter: "Chapter 14: Socializing & Events",
        topicTitle: "Meeting New People",
        topicTitleJpn: "新しい人との出会い",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a time you met a new person or made a new friend.", jpn: "あなたが新しい人と出会った経験、または新しい友達を作った経験について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say where and when you met the person", jpn: "どこで、いつその人と出会ったかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what you talked about first", jpn: "最初に何について話したかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you stay in touch now", jpn: "今どうやって連絡を取り合っているかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why meeting new people can be good or hard", jpn: "なぜ新しい人と出会うことが良かったり難しかったりするのかを説明する" }
    },
    94: {
        lessonId: 94,
        title: "Lesson 094: Giving Gifts",
        chapter: "Chapter 14: Socializing & Events",
        topicTitle: "Giving Gifts",
        topicTitleJpn: "プレゼントを贈ること",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a gift you gave to someone or received.", jpn: "あなたが誰かに贈ったプレゼント、または受け取ったプレゼントについて説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what the gift was", jpn: "そのプレゼントが何だったかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say who gave it or received it, and on what day", jpn: "誰が贈ったか（もらったか）、そしてどんな日だったかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say where you got it or how you chose it", jpn: "どこで手に入れたか、またはどうやって選んだかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why giving gifts makes people happy", jpn: "なぜプレゼントを贈ることが人を幸せにするのかを説明する" }
    },
    96: {
        lessonId: 96,
        title: "Lesson 096: Volunteering and Community",
        chapter: "Chapter 14: Socializing & Events",
        topicTitle: "Volunteering and Helping the Community",
        topicTitleJpn: "ボランティアと地域貢献",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a way people help their town, school, or community.", jpn: "人々が町や学校、または地域社会を助ける方法について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what helpful activity or volunteer work it is", jpn: "それがどんな役立つ活動やボランティア作業かを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where and when people do it", jpn: "どこで、いつ人々がそれを行うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say what people do during the activity", jpn: "その活動中に人々が何をするかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why helping others is good for the community", jpn: "なぜ他の人を助けることが地域社会にとって良いのかを説明する" }
    },
    99: {
        lessonId: 99,
        title: "Lesson 099: Work-Life Balance",
        chapter: "Chapter 15: Life Goals & Achievements",
        topicTitle: "Work-Life Balance",
        topicTitleJpn: "ワークライフバランス",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you balance your work or study with your free time.", jpn: "仕事や勉強と自由時間のバランスをどのようにとっているか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what time you finish work or study on weekdays", jpn: "平日に何時に仕事や勉強を終えるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what you do in the evening and on days off", jpn: "平日夜や休日に何をするかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how you plan your weekly schedule", jpn: "毎週のスケジュールをどうやって計画するかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why work-life balance is important for a good life", jpn: "なぜワークライフバランスが良い生活に大切なのかを説明する" }
    },
    101: {
        lessonId: 101,
        title: "Lesson 101: Learning Foreign Languages",
        chapter: "Chapter 15: Life Goals & Achievements",
        topicTitle: "Learning Foreign Languages",
        topicTitleJpn: "外国語の学習",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe how you study or practice English or another language.", jpn: "あなたが英語や他の言語をどのように勉強したり練習したりするか説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what language you study and how long you have studied it", jpn: "どの言語を勉強していて、どのくらいの期間勉強しているかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say what apps, books, or classes you use", jpn: "どんなアプリ、本、または授業を使うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say when and how often you practice", jpn: "いつ、どのくらいの頻度で練習するかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain why learning another language is useful for you", jpn: "なぜ他の言語を学ぶことがあなたにとって役に立つのかを説明する" }
    },
    103: {
        lessonId: 103,
        title: "Lesson 103: Life in the Future",
        chapter: "Chapter 15: Life Goals & Achievements",
        topicTitle: "Life in the Future",
        topicTitleJpn: "未来の生活",
        instructionEng: "Use the 3 fact points and 1 opinion point below to plan and speak for about 1 to 2 minutes using simple A2 English.",
        instructionJpn: "下の3つの事実のポイントと1つの意見のポイントを使って構成を考え、簡単なA2レベルの英語で1〜2分ほど話してみましょう。",
        mainPrompt: { eng: "Describe a change you see in daily life or technology now.", jpn: "あなたが今、日常生活やテクノロジーに見る変化について説明してください。" },
        part1: { type: "Fact Prompt 1", typeJpn: "事実のポイント 1", eng: "Say what new thing or change you see", jpn: "どんな新しいものや変化が見えるかを言う" },
        part2: { type: "Fact Prompt 2", typeJpn: "事実のポイント 2", eng: "Say where and how people use it", jpn: "どこで、人々がそれをどのように使うかを言う" },
        part3: { type: "Fact Prompt 3", typeJpn: "事実のポイント 3", eng: "Say how it is different from a few years ago", jpn: "数年前に比べてどのように違うかを言う" },
        part4: { type: "Opinion Prompt", typeJpn: "意見のポイント", eng: "Explain your opinion about how daily life will change in the future", jpn: "将来、日常生活がどのように変わると思うかあなたの意見を説明する" }
    }
};

function getSpeechPromptForLesson(lesson) {
    if (!lesson || lesson.type !== "opinion") return null;
    if (typeof a2SpeechPrompts !== "undefined" && a2SpeechPrompts[lesson.id]) {
        return a2SpeechPrompts[lesson.id];
    }
    return null;
}

function saveOpinionSpeechNote(lessonId, partIndex) {
    const el = document.getElementById("opinion-speech-note-" + lessonId + "-" + partIndex);
    if (!el) return;
    try {
        localStorage.setItem("a2_opinion_speech_" + lessonId + "_" + partIndex, el.value);
    } catch (e) {}
}

function loadOpinionSpeechNotes(lessonId) {
    for (let i = 0; i < 4; i++) {
        const el = document.getElementById("opinion-speech-note-" + lessonId + "-" + i);
        if (el) {
            try {
                const saved = localStorage.getItem("a2_opinion_speech_" + lessonId + "_" + i);
                if (saved !== null) {
                    el.value = saved;
                }
            } catch (e) {}
        }
    }
}

function clearOpinionSpeechNotes(lessonId) {
    if (!confirm("Clear your speaking notes for this Speech section? / このSpeechセクションのメモを消去しますか？")) return;
    for (let i = 0; i < 4; i++) {
        const el = document.getElementById("opinion-speech-note-" + lessonId + "-" + i);
        if (el) el.value = "";
        try {
            localStorage.removeItem("a2_opinion_speech_" + lessonId + "_" + i);
        } catch (e) {}
    }
}

function renderSpeechSection(lesson) {
    const promptData = getSpeechPromptForLesson(lesson);
    if (!promptData) return "";

    const parts = [
        { idx: 0, badge: "Fact", badgeJpn: "事実", item: promptData.part1, isOpinion: false },
        { idx: 1, badge: "Fact", badgeJpn: "事実", item: promptData.part2, isOpinion: false },
        { idx: 2, badge: "Fact", badgeJpn: "事実", item: promptData.part3, isOpinion: false },
        { idx: 3, badge: "Opinion", badgeJpn: "意見", item: promptData.part4, isOpinion: true }
    ];

    let html = '<div class="section-card speech-section-card" id="speech-section-' + lesson.id + '">';
    html += '<div class="speech-section-header">';
    html += '<div>';
    html += '<h3 style="margin:0; color:#4338ca; border-left-color:#4f46e5;">Speech <span class="jpn-text" style="font-size:0.95rem; font-weight:600; color:var(--text-light);">（スピーチ練習・IELTS形式）</span></h3>';
    html += '<p style="margin:8px 0 2px 0; font-size:0.95rem; color:var(--text-dark);">' + promptData.instructionEng + '</p>';
    html += '<p class="jpn-text" style="margin:2px 0 0 0; font-size:0.86rem; color:var(--text-light);">' + promptData.instructionJpn + '</p>';
    html += '</div>';
    html += '<button type="button" class="deck-btn" onclick="clearOpinionSpeechNotes(' + lesson.id + ')">🗑️ Clear Notes <span class="jpn-text">（メモ消去）</span></button>';
    html += '</div>';

    if (promptData.mainPrompt) {
        const mainAudioText = prepareAudioText(promptData.mainPrompt.eng);
        html += '<div class="speech-ielts-card" style="margin-bottom: 16px; border-left: 4px solid #4f46e5; background: #ffffff;">';
        html += '<div class="speech-ielts-card-top">';
        html += '<span class="speech-ielts-badge" style="background:#eef2ff; color:#4338ca; border:1px solid #c7d2fe;">Main Prompt <span class="jpn-text">（メインのお題）</span></span>';
        html += '<button type="button" class="audio-btn" onclick="playAudio(\'' + mainAudioText + '\')" title="Listen to prompt">🔊</button>';
        html += '</div>';
        html += '<p class="speech-ielts-question" style="font-size:1.1rem;">' + promptData.mainPrompt.eng + '</p>';
        html += '<p class="speech-ielts-jpn jpn-text">' + promptData.mainPrompt.jpn + '</p>';
        html += '</div>';
    }

    html += '<div class="speech-ielts-grid">';
    parts.forEach((pObj) => {
        const cardClass = pObj.isOpinion ? "speech-ielts-card opinion-part" : "speech-ielts-card fact-part";
        const badgeClass = pObj.isOpinion ? "speech-ielts-badge opinion" : "speech-ielts-badge fact";
        const audioBtnText = prepareAudioText(pObj.item.eng);
        html += '<div class="' + cardClass + '">';
        html += '<div class="speech-ielts-card-top">';
        html += '<span class="' + badgeClass + '">' + pObj.badge + ' <span class="jpn-text">（' + pObj.badgeJpn + '）</span></span>';
        html += '<button type="button" class="audio-btn" onclick="playAudio(\'' + audioBtnText + '\')" title="Listen to prompt">🔊</button>';
        html += '</div>';
        html += '<p class="speech-ielts-question">• ' + pObj.item.eng + '</p>';
        html += '<p class="speech-ielts-jpn jpn-text">' + pObj.item.jpn + '</p>';
        html += '<textarea class="speech-ielts-textarea" id="opinion-speech-note-' + lesson.id + '-' + pObj.idx + '" placeholder="Write short notes or your A2 ideas here... / 短いメモやA2レベルのアイデアを書いてみましょう..." oninput="saveOpinionSpeechNote(' + lesson.id + ', ' + pObj.idx + ')"></textarea>';
        html += '</div>';
    });
    html += '</div>';
    html += '</div>';
    return html;
}
