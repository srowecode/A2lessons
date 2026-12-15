// CEFR A2 Transitional Expressions (Without Category)
const A2_TRANSITIONS_CATALOG = [
  {"id": 2, "level": "A2", "eng": "And", "meaning": "Connects two words, phrases, or sentences.", "jpn": "～と、～も", "linking": "Adding ideas", "formality": "CEFR A2 Standard", "exampleEng": "I bought bread and milk.", "exampleJpn": "パンと牛乳を買いました。"},
  {"id": 3, "level": "A2", "eng": "Both ... and", "meaning": "Pairs two items, people, or ideas together.", "jpn": "～も～も両方", "linking": "Adding ideas", "formality": "CEFR A2 Standard", "exampleEng": "Both Tom and Ken came.", "exampleJpn": "トムもケンも両方来ました。"},
  {"id": 4, "level": "A2", "eng": "Also", "meaning": "Adds a new idea (usually mid-sentence).", "jpn": "また、～も", "linking": "Adding ideas", "formality": "CEFR A2 Standard", "exampleEng": "She sings. She also dances.", "exampleJpn": "彼女は歌います。また、ダンスもします。"},
  {"id": 5, "level": "A2", "eng": "Too", "meaning": "Adds a new idea (at the end of a sentence).", "jpn": "～も", "linking": "Adding ideas", "formality": "CEFR A2 Standard", "exampleEng": "I like pizza too.", "exampleJpn": "私もピザが好きです。"},
  {"id": 6, "level": "A2", "eng": "As well", "meaning": "Adds extra information (typically at the end of a sentence).", "jpn": "～も、同様に", "linking": "Adding ideas", "formality": "CEFR A2 Standard", "exampleEng": "We ordered pasta and dessert as well.", "exampleJpn": "パスタとデザートも注文しました。"},
  {"id": 7, "level": "A2", "eng": "Plus", "meaning": "Informal way to add another point.", "jpn": "その上、あと", "linking": "Adding ideas", "formality": "Casual / Spoken", "exampleEng": "It is fast, plus it is free.", "exampleJpn": "それは速いです。あと、無料です。"},
  {"id": 9, "level": "A2", "eng": "But", "meaning": "Connects contrasting or opposite ideas.", "jpn": "でも、しかし", "linking": "Contrasting / Concession", "formality": "CEFR A2 Standard", "exampleEng": "I ran, but I was late.", "exampleJpn": "走りました。でも遅れました。"},
  {"id": 14, "level": "A2", "eng": "At least", "meaning": "Highlights a positive point or silver lining in a difficult or imperfect situation.", "jpn": "少なくとも、せめて", "linking": "Contrasting / Concession", "formality": "CEFR A2 Standard", "exampleEng": "It rained, but at least we had fun.", "exampleJpn": "雨は降ったけれど、少なくとも楽しかった。"},
  {"id": 16, "level": "A2", "eng": "Because", "meaning": "Followed by a clause (Subject + Verb) explaining why something happens.", "jpn": "なぜなら～だから", "linking": "Reason & cause", "formality": "CEFR A2 Standard", "exampleEng": "I slept because I was tired.", "exampleJpn": "疲れていたので寝ました。"},
  {"id": 17, "level": "A2", "eng": "Because of", "meaning": "Followed by a noun or noun phrase (no verb).", "jpn": "～のせいで、～のために", "linking": "Reason & cause", "formality": "CEFR A2 Standard", "exampleEng": "There is no school today because of snow.", "exampleJpn": "雪のために今日は学校がありません。"},
  {"id": 18, "level": "A2", "eng": "To (+ base verb)", "meaning": "Expresses purpose or goal with a verb.", "jpn": "～するために", "linking": "Purpose", "formality": "CEFR A2 Standard", "exampleEng": "I play to win.", "exampleJpn": "勝つためにプレイします。"},
  {"id": 20, "level": "A2", "eng": "For (+ noun)", "meaning": "Expresses purpose or intended recipient with a noun.", "jpn": "～のために", "linking": "Purpose", "formality": "CEFR A2 Standard", "exampleEng": "I did it for you.", "exampleJpn": "あなたのためにそれをしました。"},
  {"id": 22, "level": "A2", "eng": "So", "meaning": "Indicates a result or consequence (\"therefore\").", "jpn": "だから、それで", "linking": "Result & effect", "formality": "CEFR A2 Standard", "exampleEng": "It is raining, so I will use an umbrella.", "exampleJpn": "雨が降っています。だから傘を使います。"},
  {"id": 23, "level": "A2", "eng": "That's why", "meaning": "Highlights the main reason leading to a result.", "jpn": "そういうわけで、だから", "linking": "Result & effect", "formality": "CEFR A2 Standard", "exampleEng": "I hate cold weather. That's why I live here.", "exampleJpn": "寒い天気が嫌いです。だからここに住んでいます。"},
  {"id": 24, "level": "A2", "eng": "Then", "meaning": "Means \"in that case\" following a statement or condition.", "jpn": "それなら、じゃあ", "linking": "Result & effect", "formality": "CEFR A2 Standard", "exampleEng": "You are sick? Then go home.", "exampleJpn": "病気なの？じゃあ家に帰りなさい。"},
  {"id": 25, "level": "A2", "eng": "In the past...", "meaning": "Broad, neutral reference to how things used to be compared to now.", "jpn": "以前は、過去には", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "In the past, people wrote letters by hand.", "exampleJpn": "以前は、人々は手書きで手紙を書いていました。"},
  {"id": 26, "level": "A2", "eng": "At that time...", "meaning": "Refers to a specific moment or period already mentioned in a story.", "jpn": "その時は、あの頃は", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "I didn't have a car at that time.", "exampleJpn": "その時は車を持っていませんでした。"},
  {"id": 28, "level": "A2", "eng": "These days...", "meaning": "Conversational alternative to nowadays for current habits or trends.", "jpn": "最近、近頃", "linking": "Time & sequence", "formality": "Casual / Spoken", "exampleEng": "These days, I drink coffee every morning.", "exampleJpn": "最近、毎朝コーヒーを飲んでいます。"},
  {"id": 29, "level": "A2", "eng": "From now on...", "meaning": "Expresses a change in future habits, plans, or resolutions starting immediately.", "jpn": "これからは", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "From now on, I will study English every day.", "exampleJpn": "これからは毎日英語を勉強します。"},
  {"id": 30, "level": "A2", "eng": "Someday...", "meaning": "Refers to an unspecified time in the future, typically for wishes or goals.", "jpn": "いつか", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "I want to visit London someday.", "exampleJpn": "いつかロンドンを訪れたいです。"},
  {"id": 31, "level": "A2", "eng": "Until now...", "meaning": "Connects the past up to the present moment, often paired with the present perfect tense.", "jpn": "今まで", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "Until now, I have never tried sushi.", "exampleJpn": "今まで一度も寿司を食べたことがありません。"},
  {"id": 32, "level": "A2", "eng": "So far...", "meaning": "Describes progress or experiences up to the present moment, typically with present perfect.", "jpn": "これまでのところ", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "So far, the weather has been great.", "exampleJpn": "これまでのところ、天気はとても良いです。"},
  {"id": 33, "level": "A2", "eng": "First / Firstly / First of all", "meaning": "Starts a list or sequence of steps; first also indicates priority.", "jpn": "第一に、まず、最初、何よりもまず", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "First of all, open the book. / Safety comes first.", "exampleJpn": "何よりもまず、本を開いてください。／安全が第一です。"},
  {"id": 34, "level": "A2", "eng": "At first", "meaning": "Introduces an initial situation or feeling before a change happens later.", "jpn": "最初は、はじめのうちは", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "At first, it seemed difficult.", "exampleJpn": "最初は難しそうに思えました。"},
  {"id": 35, "level": "A2", "eng": "Then / Next / After that", "meaning": "Moves to the next step or event in order.", "jpn": "それから、次に、その後", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "Eat dinner. After that, brush your teeth.", "exampleJpn": "夕食を食べます。その後、歯を磨きます。"},
  {"id": 36, "level": "A2", "eng": "Before / After", "meaning": "Indicates earlier or later timing relative to another event.", "jpn": "～の前に／～の後に", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "Wash your hands before you eat. / After dinner, we went out.", "exampleJpn": "食べる前に手を洗ってください。／夕食の後、私たちは出かけました。"},
  {"id": 37, "level": "A2", "eng": "While", "meaning": "Connects two actions or situations happening at the same time.", "jpn": "～している間に", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "While I was cooking, he called.", "exampleJpn": "料理をしている間に、彼が電話をかけてきました。"},
  {"id": 38, "level": "A2", "eng": "At the same time...", "meaning": "Shows two actions happening together (also used at B1 to contrast opposing ideas).", "jpn": "同時に", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "We both spoke at the same time.", "exampleJpn": "私たちは二人とも同時に話しました。"},
  {"id": 39, "level": "A2", "eng": "When", "meaning": "Connects events by time or simultaneous action.", "jpn": "～の時", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "When I was sleeping, the telephone rang.", "exampleJpn": "私が寝ている時、電話が鳴りました。"},
  {"id": 40, "level": "A2", "eng": "As soon as...", "meaning": "Connects two events where the second happens immediately after the first.", "jpn": "～するとすぐに", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "Call me as soon as you arrive.", "exampleJpn": "到着したらすぐに電話してください。"},
  {"id": 41, "level": "A2", "eng": "Until", "meaning": "Marks when an action or state continues up to a point in time.", "jpn": "～まで", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "Wait until I finish.", "exampleJpn": "私が終わるまで待ってください。"},
  {"id": 42, "level": "A2", "eng": "Later", "meaning": "Refers to a time after the present or after another event.", "jpn": "後で、あとから", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "I will call you later.", "exampleJpn": "後で電話します。"},
  {"id": 43, "level": "A2", "eng": "Right away...", "meaning": "Direct, everyday expression meaning immediately, often used in requests or promises.", "jpn": "すぐに、ただちに", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "I will send the email right away.", "exampleJpn": "すぐにメールを送ります。"},
  {"id": 44, "level": "A2", "eng": "Little by little...", "meaning": "Describes gradual progress or change over time; slightly more idiomatic than slowly.", "jpn": "少しずつ", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "My Japanese is improving little by little.", "exampleJpn": "私の日本語は少しずつ上達しています。"},
  {"id": 45, "level": "A2", "eng": "As usual...", "meaning": "Describes a predictable habit or recurring situation happening again.", "jpn": "いつものように", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "As usual, he was ten minutes late.", "exampleJpn": "いつものように、彼は10分遅刻しました。"},
  {"id": 46, "level": "A2", "eng": "Today / Tomorrow / Yesterday", "meaning": "Anchors events to a specific day relative to now.", "jpn": "今日／明日／昨日", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "We start tomorrow.", "exampleJpn": "明日から始めます。"},
  {"id": 47, "level": "A2", "eng": "Finally / At last", "meaning": "Marks the final step or long-awaited conclusion.", "jpn": "最後に、ついに", "linking": "Time & sequence", "formality": "CEFR A2 Standard", "exampleEng": "Finally, go to sleep. / At last, we arrived.", "exampleJpn": "最後に、寝ます。／ついに到着しました。"},
  {"id": 48, "level": "A2", "eng": "If", "meaning": "Introduces a real or hypothetical condition.", "jpn": "もし～なら", "linking": "Condition", "formality": "CEFR A2 Standard", "exampleEng": "If you are hot, open the window.", "exampleJpn": "もし暑いなら、窓を開けてください。"},
  {"id": 49, "level": "A2", "eng": "When", "meaning": "Marks a time-based condition or regular occurrence.", "jpn": "～の時、～したら", "linking": "Condition", "formality": "CEFR A2 Standard", "exampleEng": "When I wake up, I drink water.", "exampleJpn": "起きた時、水を飲みます。"},
  {"id": 50, "level": "A2", "eng": "Or", "meaning": "Expresses a negative condition or warning (\"otherwise\").", "jpn": "さもないと、でないと", "linking": "Condition", "formality": "CEFR A2 Standard", "exampleEng": "Stop, or I will call the police.", "exampleJpn": "止まりなさい。さもないと警察を呼びます。"},
  {"id": 51, "level": "A2", "eng": "For example", "meaning": "Standard way to introduce a concrete example to support a point.", "jpn": "例えば", "linking": "Giving examples", "formality": "CEFR A2 Standard", "exampleEng": "I play many sports, for example, tennis. (Spoken: I play sports. For example, tennis.)", "exampleJpn": "私は多くのスポーツをします。例えば、テニスです。"},
  {"id": 53, "level": "A2", "eng": "Such as", "meaning": "Introduces examples within a sentence (slightly more formal than like).", "jpn": "～のような、～など", "linking": "Giving examples", "formality": "CEFR A2 Standard", "exampleEng": "I like bright colors such as red and blue.", "exampleJpn": "私は赤や青といった明るい色が好きです。"},
  {"id": 54, "level": "A2", "eng": "Like", "meaning": "Introduces examples informally (also used for comparison in Section 13 and as a filler in Section 9).", "jpn": "～のような、～など", "linking": "Giving examples", "formality": "Casual / Spoken", "exampleEng": "Fast food like burgers and chips is not very healthy.", "exampleJpn": "バーガーやチップスのようなファストフードはあまり健康的ではありません。"},
  {"id": 55, "level": "A2", "eng": "Actually", "meaning": "Gives the real or corrected fact, often gently correcting an assumption or adding surprise.", "jpn": "実は、本当は", "linking": "Clarification & correction", "formality": "CEFR A2 Standard", "exampleEng": "I don't eat meat. Actually, I eat fish.", "exampleJpn": "肉は食べません。実は魚を食べます。"},
  {"id": 57, "level": "A2", "eng": "I mean", "meaning": "Clarifies, rephrases, or self-corrects what was just said.", "jpn": "つまり、いやその、いやつまり", "linking": "Clarification & correction", "formality": "CEFR A2 Standard", "exampleEng": "Let's meet at 2 PM. I mean, 3 PM.", "exampleJpn": "午後2時に会いましょう。いや、3時だ。"},
  {"id": 58, "level": "A2", "eng": "That is / That means", "meaning": "Explains or restates a point more clearly.", "jpn": "つまり、それは～ということだ", "linking": "Clarification & correction", "formality": "CEFR A2 Standard", "exampleEng": "He is a vegetarian. That means he doesn't eat meat.", "exampleJpn": "彼はベジタリアンです。つまり、肉を食べません。"},
  {"id": 59, "level": "A2", "eng": "Like", "meaning": "Used as a casual conversational filler while thinking or approximating.", "jpn": "えーっと、なんか", "linking": "Clarification & correction", "formality": "Casual / Spoken", "exampleEng": "It was... like... really fun.", "exampleJpn": "それは…えーっと…本当に楽しかった。"},
  {"id": 60, "level": "A2", "eng": "In the end", "meaning": "Summarizes the final outcome of a story, problem, or long process.", "jpn": "結局、最後には", "linking": "Summarizing & concluding", "formality": "CEFR A2 Standard", "exampleEng": "In the end, it was okay.", "exampleJpn": "結局、大丈夫でした。"},
  {"id": 62, "level": "A2", "eng": "Lastly", "meaning": "Introduces the final point in a sequence or list.", "jpn": "最後に", "linking": "Summarizing & concluding", "formality": "CEFR A2 Standard", "exampleEng": "Lastly, be happy.", "exampleJpn": "最後に、幸せでいてください。"},
  {"id": 64, "level": "A2", "eng": "Or / Either ... or", "meaning": "Presents choices or alternatives.", "jpn": "または、～か～のどちらか", "linking": "Alternatives & choice", "formality": "CEFR A2 Standard", "exampleEng": "Red or blue? / You can have either tea or coffee.", "exampleJpn": "赤か青か？／紅茶かコーヒーのどちらかを選べます。"},
  {"id": 65, "level": "A2", "eng": "Except", "meaning": "Excludes a person or thing from a group.", "jpn": "～以外", "linking": "Exception", "formality": "CEFR A2 Standard", "exampleEng": "Everyone came except John.", "exampleJpn": "ジョン以外の全員が来ました。"},
  {"id": 66, "level": "A2", "eng": "But not", "meaning": "Includes one item while excluding another.", "jpn": "～ではなく、～は（苦手／飲まない）", "linking": "Exception", "formality": "CEFR A2 Standard", "exampleEng": "I like tea, but not coffee.", "exampleJpn": "紅茶は好きですが、コーヒーは好きではありません。"},
  {"id": 67, "level": "A2", "eng": "Only", "meaning": "Restricts to a single item or limit.", "jpn": "～だけ、～のみ", "linking": "Exception", "formality": "CEFR A2 Standard", "exampleEng": "Only you know the answer.", "exampleJpn": "あなただけが答えを知っています。"},
  {"id": 68, "level": "A2", "eng": "Without", "meaning": "Indicates the absence of someone or something.", "jpn": "～なしで", "linking": "Exception", "formality": "CEFR A2 Standard", "exampleEng": "I went without him.", "exampleJpn": "彼なしで行きました。"},
  {"id": 69, "level": "A2", "eng": "Like", "meaning": "Shows similarity to something.", "jpn": "～のように", "linking": "Comparison & agreement", "formality": "Casual / Spoken", "exampleEng": "He swims like a fish.", "exampleJpn": "彼は魚のように泳ぎます。"},
  {"id": 70, "level": "A2", "eng": "Same", "meaning": "Indicates identity or equality (always used with the: the same).", "jpn": "同じ", "linking": "Comparison & agreement", "formality": "CEFR A2 Standard", "exampleEng": "We are the same age.", "exampleJpn": "私たちは同い年です。"},
  {"id": 71, "level": "A2", "eng": "Too", "meaning": "Expresses sameness or agreement in a short response.", "jpn": "～も", "linking": "Comparison & agreement", "formality": "CEFR A2 Standard", "exampleEng": "Me too.", "exampleJpn": "私も。"},
  {"id": 72, "level": "A2", "eng": "As ... as", "meaning": "Expresses equal comparison.", "jpn": "～と同じくらい", "linking": "Comparison & agreement", "formality": "CEFR A2 Standard", "exampleEng": "I am as old as you.", "exampleJpn": "あなたと同じくらいの年です。"},
  {"id": 73, "level": "A2", "eng": "Really / Very / So", "meaning": "Intensifies a degree or feeling.", "jpn": "本当に、とても", "linking": "Emphasis & importance", "formality": "CEFR A2 Standard", "exampleEng": "I am so happy.", "exampleJpn": "私はとても幸せです。"},
  {"id": 74, "level": "A2", "eng": "I think", "meaning": "States a standard opinion.", "jpn": "～と思う", "linking": "Opinion & hedging", "formality": "CEFR A2 Standard", "exampleEng": "I think it is nice.", "exampleJpn": "素敵だと思います。"},
  {"id": 75, "level": "A2", "eng": "In my opinion...", "meaning": "Standard, polite way to introduce a personal viewpoint or belief.", "jpn": "私の意見では...", "linking": "Opinion & hedging", "formality": "Polite / Standard", "exampleEng": "In my opinion, this movie is too long.", "exampleJpn": "私の意見では、この映画は長すぎます。"},
  {"id": 76, "level": "A2", "eng": "For me", "meaning": "Frames a personal viewpoint or experience.", "jpn": "私にとっては", "linking": "Opinion & hedging", "formality": "CEFR A2 Standard", "exampleEng": "For me, it is easy.", "exampleJpn": "私にとっては簡単です。"},
  {"id": 77, "level": "A2", "eng": "I feel", "meaning": "Expresses an emotional or intuitive impression.", "jpn": "～と感じる、気がする", "linking": "Opinion & hedging", "formality": "CEFR A2 Standard", "exampleEng": "I feel that is wrong.", "exampleJpn": "それは違う気がします。"},
  {"id": 78, "level": "A2", "eng": "I guess", "meaning": "Expresses a tentative opinion or supposition.", "jpn": "～かな（推測）", "linking": "Opinion & hedging", "formality": "CEFR A2 Standard", "exampleEng": "I guess he is tired.", "exampleJpn": "彼は疲れているのかな。"},
  {"id": 79, "level": "A2", "eng": "To be honest...", "meaning": "Softens a candid opinion, admission, or mild disagreement in conversation.", "jpn": "正直に言うと...", "linking": "Opinion & hedging", "formality": "CEFR A2 Standard", "exampleEng": "To be honest, I don't like spicy food.", "exampleJpn": "正直に言うと、辛い食べ物は苦手です。"},
  {"id": 80, "level": "A2", "eng": "Kind of / Sort of...", "meaning": "Conversational softener used to describe something approximately or lessen directness.", "jpn": "ちょっと、なんとなく", "linking": "Opinion & hedging", "formality": "Casual / Spoken", "exampleEng": "I'm kind of tired today.", "exampleJpn": "今日はちょっと疲れています。"},
  {"id": 81, "level": "A2", "eng": "Anyway", "meaning": "Returns to the main point or moves past an interruption.", "jpn": "とにかく、それはさておき", "linking": "Resuming & digressing", "formality": "CEFR A2 Standard", "exampleEng": "Anyway, let's go.", "exampleJpn": "とにかく、行こう。"},
  {"id": 82, "level": "A2", "eng": "So", "meaning": "Restarts or transitions into a new question or topic.", "jpn": "それで、じゃあ", "linking": "Resuming & digressing", "formality": "CEFR A2 Standard", "exampleEng": "So, where were we?", "exampleJpn": "それで、どこまで話したっけ？"},
  {"id": 83, "level": "A2", "eng": "Well", "meaning": "Pauses before answering or shifts tone.", "jpn": "ええと、さて", "linking": "Resuming & digressing", "formality": "Casual / Spoken", "exampleEng": "Well, I don't know.", "exampleJpn": "ええと、分かりません。"},
  {"id": 84, "level": "A2", "eng": "Ok", "meaning": "Signals readiness to begin or move forward.", "jpn": "よし、さて", "linking": "Resuming & digressing", "formality": "Casual / Spoken", "exampleEng": "Ok, listen to me.", "exampleJpn": "よし、聞いて。"},
  {"id": 85, "level": "A2", "eng": "By the way", "meaning": "Used to change the topic smoothly or add an unrelated thought in conversation.", "jpn": "ところで", "linking": "Resuming & digressing", "formality": "CEFR A2 Standard", "exampleEng": "By the way, nice shoes.", "exampleJpn": "ところで、いい靴だね。"},
  {"id": 86, "level": "A2", "eng": "That reminds me", "meaning": "Brings up a related idea or task prompted by the conversation.", "jpn": "そういえば", "linking": "Resuming & digressing", "formality": "CEFR A2 Standard", "exampleEng": "That reminds me, I need to buy milk.", "exampleJpn": "そういえば、牛乳を買わないといけない。"},
  {"id": 87, "level": "A2", "eng": "Oh", "meaning": "Expresses sudden realization, surprise, or reaction.", "jpn": "あ、あっ", "linking": "Reactions & attention", "formality": "CEFR A2 Standard", "exampleEng": "Oh, look at that!", "exampleJpn": "あ、あれ見て！"},
  {"id": 88, "level": "A2", "eng": "Ah", "meaning": "Expresses sudden realization or understanding.", "jpn": "あ、あっ（納得）", "linking": "Reactions & attention", "formality": "CEFR A2 Standard", "exampleEng": "Ah, I see what you mean.", "exampleJpn": "ああ、言いたいことが分かりました。"},
  {"id": 89, "level": "A2", "eng": "Look", "meaning": "Draws the listener's attention before making a point.", "jpn": "ねぇ、見て", "linking": "Reactions & attention", "formality": "CEFR A2 Standard", "exampleEng": "Look, it is easy.", "exampleJpn": "ねぇ、簡単だよ。"},
  {"id": 90, "level": "A2", "eng": "I'm looking forward to (+ noun / -ing)", "meaning": "Standard polite expression for anticipating a future event, meeting, or plan. (Note: Always use a noun or -ing form after \"to\", not the base verb.)", "jpn": "〜を楽しみにしています。", "linking": "Anticipation & greetings", "formality": "Polite / Standard", "exampleEng": "I'm looking forward to seeing you next week.", "exampleJpn": "来週お会いできるのを楽しみにしています。"},
  {"id": 91, "level": "A2", "eng": "By mistake / By accident", "meaning": "Explains that an action was unintentional; by mistake implies an error, by accident is broader.", "jpn": "間違えて、偶然に", "linking": "State & circumstance", "formality": "CEFR A2 Standard", "exampleEng": "I deleted the file by mistake.", "exampleJpn": "間違えてファイルを削除してしまいました。"},
  {"id": 92, "level": "A2", "eng": "On purpose", "meaning": "Direct opposite of by accident; indicates an action was intentional.", "jpn": "わざと", "linking": "State & circumstance", "formality": "CEFR A2 Standard", "exampleEng": "He didn't break the cup on purpose.", "exampleJpn": "彼はわざとカップを割ったわけではありません。"},
  {"id": 93, "level": "A2", "eng": "In a hurry", "meaning": "Describes having limited time and needing to move or finish quickly.", "jpn": "急いでいる", "linking": "State & circumstance", "formality": "CEFR A2 Standard", "exampleEng": "Sorry, I can't talk right now—I'm in a hurry.", "exampleJpn": "ごめん、今話せないんだ。急いでいるから。"},
];

const OPINION_LESSON_TRANSITIONS = {
  1: [2, 3, 4, 5, 6, 7, 9],
  2: [14, 16, 17, 18, 20, 22, 23],
  3: [24, 25, 26, 28, 29, 30, 31],
  4: [32, 33, 34, 35, 36, 37, 38],
  5: [39, 40, 41, 42, 43, 44, 45],
  6: [46, 47, 48, 49, 50, 51, 53],
  7: [54, 55, 57, 58, 59, 60, 62],
  8: [64, 65, 66, 67, 68, 69, 70],
  9: [71, 72, 73, 74, 75, 76, 77],
  10: [78, 79, 80, 81, 82, 83, 84],
  11: [85, 86, 87, 88, 89, 90, 91],
  12: [92, 93, 2, 3, 4, 5, 6],
  13: [7, 9, 14, 16, 17, 18, 20],
  14: [22, 23, 24, 25, 26, 28, 29],
  15: [30, 31, 32, 33, 34, 35, 36],
  16: [37, 38, 39, 40, 41, 42, 43],
  17: [44, 45, 46, 47, 48, 49, 50],
  18: [51, 53, 54, 55, 57, 58, 59],
  19: [60, 62, 64, 65, 66, 67, 68],
  20: [69, 70, 71, 72, 73, 74, 75],
  21: [76, 77, 78, 79, 80, 81, 82],
  22: [83, 84, 85, 86, 87, 88, 89],
  23: [90, 91, 92, 93, 2, 3, 4],
  24: [5, 6, 7, 9, 14, 16, 17],
  25: [18, 20, 22, 23, 24, 25, 26],
  26: [28, 29, 30, 31, 32, 33, 34],
  27: [35, 36, 37, 38, 39, 40, 41],
  28: [42, 43, 44, 45, 46, 47, 48],
  29: [49, 50, 51, 53, 54, 55, 57],
  30: [58, 59, 60, 62, 64, 65, 66],
  31: [67, 68, 69, 70, 71, 72, 73],
  32: [74, 75, 76, 77, 78, 79, 80],
  33: [81, 82, 83, 84, 85, 86, 87],
  34: [88, 89, 90, 91, 92, 93, 2],
  35: [3, 4, 17, 14, 7, 5, 16],
  36: [9, 6, 20, 26, 24, 22, 18],
  37: [25, 23, 33, 31, 29, 34, 32],
  38: [30, 28, 40, 38, 36, 41, 39],
  39: [37, 35, 44, 42, 47, 45, 43],
  40: [48, 46, 57, 54, 51, 49, 55],
  41: [53, 50, 66, 64, 60, 58, 65],
  42: [62, 59, 70, 68, 73, 71, 69],
  43: [67, 72, 79, 77, 75, 80, 78],
  44: [76, 74, 81, 86, 84, 82, 87],
  45: [85, 92, 90, 88, 93, 91, 89],
};

function getTransitionById(id) {
  return A2_TRANSITIONS_CATALOG.find(item => item.id === id) || null;
}

function getOpinionLessonIndex(lessonId) {
  if (typeof a2Curriculum !== 'undefined' && Array.isArray(a2Curriculum)) {
    const opinionLessons = a2Curriculum.filter(l => l.type === 'opinion');
    const foundIdx = opinionLessons.findIndex(l => String(l.id) === String(lessonId));
    if (foundIdx !== -1) return foundIdx + 1;
  }
  const numId = parseInt(lessonId, 10);
  if (!isNaN(numId) && numId >= 1 && numId <= 45) return numId;
  if (!isNaN(numId)) return ((Math.abs(numId) - 1) % 45) + 1;
  return 1;
}

function getTransitionsForLesson(lessonId) {
  const opNum = getOpinionLessonIndex(lessonId);
  const idList = OPINION_LESSON_TRANSITIONS[opNum] || OPINION_LESSON_TRANSITIONS[1];
  return idList.map(id => getTransitionById(id)).filter(Boolean);
}

function getTransitionCategoryForLesson(lessonId) {
  return null;
}
