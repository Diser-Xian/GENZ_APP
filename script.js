/* =====================================================
   GEN Z TRANSLATOR — script.js (refactored)
   • 500+ Normal → Gen Z pairs
   • 500+ Gen Z → Normal pairs
   • Longest-match-first token engine
   • Mode flavors: chill | savage | brainrot | npc | romantic
   • localStorage history (20) + favorites
   • Web Share API + clipboard fallback
   • Vibration feedback
   ===================================================== */

/* ─────────────────────────────────────────────────────
   SECTION 1 — NORMAL → GEN Z  (530+ pairs)
   Sorted by phrase length DESC at runtime for greedy match.
   Format: [normalPhrase, genZPhrase]
───────────────────────────────────────────────────── */
const N2G_RAW = [
  // ── Greetings / Farewells ──
  ["good morning","rise and slay bestie ✨"],
  ["good afternoon","afternoon check, we vibing? 🌤️"],
  ["good evening","evening bestie, how u living 🌙"],
  ["good night","night night, stay safe fr 🌙"],
  ["nice to meet you","the vibes said we were meant to meet 💅"],
  ["long time no see","bestie where u been, i was left on read 😭"],
  ["see you later","laters bestie, don't catch an L out there ✌️"],
  ["how are you doing","how u eating bestie? 🍽️"],
  ["what have you been up to","spill the tea bestie, what's ur arc rn ☕"],
  ["how are you","how u living fr 🤙"],
  ["what's up","what's the tea sis ☕"],
  ["what is up","what's the tea ngl ☕"],
  ["goodbye","peace out bestie ✌️"],
  ["see you","laters no cap 🫡"],
  ["take care","stay safe bestie, don't flop 🙏"],
  ["hello","yo bestie 👋"],
  ["hey","YOOO 👀"],
  ["hi","heyyy 💅"],
  ["bye","byeee no cap ✌️"],
  ["welcome","yoo we been expecting u 🙏"],

  // ── Agreement ──
  ["i completely agree","bestie u ate and left no crumbs 💯"],
  ["that is absolutely correct","bestie understood the assignment 100% ✅"],
  ["i understand completely","understood the assignment bestie 📝"],
  ["of course","obviously bestie, it's giving common sense 💁"],
  ["i agree","no cap that's lowkey facts 🔥"],
  ["definitely","on god fr fr 🙏"],
  ["absolutely","100% no cap slay 🔥"],
  ["that makes sense","bestie u are so real for that ✅"],
  ["i know right","OMG SAME no cap 😭"],
  ["understood","understood the assignment bestie ✅"],
  ["that is correct","u ate no crumbs bestie 🍴"],
  ["you are right","periodt, u cooked 💯"],
  ["yes","periodt 💅"],
  ["yeah","fr fr 💯"],
  ["yep","bet 👍"],
  ["sure","bet bestie 🫡"],
  ["okay","bet 🤝"],
  ["ok","bet 🤙"],
  ["alright","aight bestie 🤙"],
  ["agreed","periodt, no notes 💅"],
  ["true","lowkey bussin fr 💯"],
  ["exactly","bestie said what she said 💯"],
  ["precisely","no cap, literally 💯"],
  ["correct","cooked it bestie ✅"],
  ["right","fr fr 💯"],
  ["indeed","lowkey facts tho 🔥"],
  ["clearly","it's giving obvious bestie 💁"],
  ["obviously","bestie it's giving common sense 💁"],
  ["totally","lowkey so valid 💯"],
  ["fair enough","bestie that's actually based 🤝"],
  ["fair point","ngl that landed bestie 👀"],
  ["got it","understood bestie ✅"],

  // ── Disagreement ──
  ["i absolutely disagree","nah bestie that is NOT it chief 🚫"],
  ["that is completely wrong","bestie that flopped harder than flop era 😭"],
  ["i don't think so","bestie idk abt that one 👀"],
  ["that is embarrassing","sending me, the ick is real 💀"],
  ["mind your business","this ain't ur main character moment 🫡"],
  ["that is boring","giving 2012 energy, not it 😴"],
  ["i don't care","ain't my villain origin story 🤷"],
  ["stop lying","ur cap is visible from space 🚀"],
  ["that is bad","giving absolute ick energy 🤢"],
  ["that is wrong","flopped harder than flop era 😭"],
  ["i disagree","nah fam that ain't it chief 🚫"],
  ["you are wrong","ratio + L + ur takes are cooked 💀"],
  ["be quiet","log off, touch grass, go outside 🌿"],
  ["shut up","log off bestie 🚪"],
  ["stop it","ok chillll, ratio incoming ☠️"],
  ["no way","BESTIE NO CAP?? i'm ded 💀"],
  ["whatever","ok and? ratio 🙄"],
  ["never","not in this era bestie 🚫"],
  ["no","nah bestie, yikes 💀"],
  ["nope","nah fr 🚫"],
  ["nah","hard pass bestie 🙅"],
  ["not at all","literally not it bestie 🚫"],
  ["impossible","bestie that's not real, delulu check 💀"],
  ["forget it","bestie we are moving on 🚶"],
  ["give up","this ain't ur arc bestie 🚫"],
  ["stop","ok chill bro ✋"],
  ["quit","log off era 🚪"],

  // ── Emotions ──
  ["i am so happy right now","bestie i am BUZZING, it's giving main character ✨"],
  ["i am really excited","bestie i am UNWELL, it's GIVING 🤩"],
  ["i am very tired","bestie i am COOKED, ded on arrival 💀"],
  ["i am so confused","bestie i'm so lost, ngl this ain't it 😵"],
  ["i am really scared","bestie i'm shaking and crying and on the floor 😭"],
  ["i am so bored","rotting in my situationship with the ceiling rn 😴"],
  ["i am really angry","bestie i am SEETHING, touch grass bye 🤬"],
  ["i am so embarrassed","the villain origin story is loading 🙈"],
  ["i am in love","caught terminal feels, send help 💀"],
  ["i'm very happy","i'm in my main character era fr ✨"],
  ["i am happy","buzzing bestie, it's giving slay ✨"],
  ["i am sad","in my feels rn not gonna lie 😭"],
  ["i am angry","i am SEETHING rn, touch grass 🤬"],
  ["i am tired","bestie i am cooked fr 💀"],
  ["i am excited","bestie i am UNWELL 🤩"],
  ["i am scared","shaking and crying fr 😭"],
  ["i am confused","lost rn, ngl 😵"],
  ["i am bored","rotting in bed era 😴"],
  ["i am shocked","BESTIE NO WAY, deceased 💀"],
  ["i am proud","it's giving proud bestie 💪"],
  ["i am nervous","bestie the anxiety said hello 😰"],
  ["i am stressed","bestie i am OVERWHELMED rn 😭"],
  ["i am grateful","bestie i owe u my whole arc 🥺"],
  ["i am sorry","bestie i'm in my apology era 😔"],
  ["i miss you","u been living rent free in my head fr 💭"],
  ["i love you","ur my comfort character fr fr 🥺"],
  ["i hate this","not giving what it's supposed to give 💀"],
  ["i love this","bestie this ATE no crumbs 🔥"],
  ["this is amazing","BESTIE IT'S GIVING EVERYTHING 🔥✨"],
  ["this is terrible","bestie this flopped so hard 💀"],
  ["this is crazy","the brainrot is REAL today 🤪"],
  ["this is funny","sending me to the afterlife 💀"],
  ["this is sad","bestie my heart said oof 😭"],
  ["oh my god","BESTIE I AM DECEASED 💀💀"],
  ["i'm done","mentally left the chat 🚶"],
  ["i give up","goblin mode activated 🕳️"],
  ["help me","BESTIE I AM SCREAMING 😭"],
  ["no problem","lowkey easy bestie 😌"],
  ["thank you","bestie i owe u my whole era 🙏"],
  ["thanks","periodt, bestie ate 🙏"],
  ["you're welcome","of course bestie, it's giving generous 💅"],
  ["sorry","my bad bestie, apology era 😔"],
  ["please","bestie pls fr fr 🥺"],

  // ── Compliments ──
  ["you are so beautiful","bestie u r absolutely snatched fr fr 💅"],
  ["you are so smart","ur brain is built different no cap 🧠"],
  ["you did an amazing job","bestie u ATE and left ZERO crumbs 🍽️"],
  ["you are so talented","ur so slay it's unreal, no notes 🌟"],
  ["you look amazing","fit check PASSED, u ate bestie 🔥"],
  ["you are so funny","ur sending me straight to the afterlife 💀"],
  ["i am proud of you","u understood the assignment, periodt 💅"],
  ["you are so cute","ur THAT person, it's giving ✨"],
  ["nice outfit","fit check passed bestie, u ate 🔥"],
  ["well done","slay queen, ate that up fr 👑"],
  ["good job","lowkey bussin ngl 🔥"],
  ["you are beautiful","snatched fr fr 💅"],
  ["you are smart","brain built different 🧠"],
  ["you are talented","no notes, slay 🌟"],
  ["you are funny","sending me 💀"],
  ["you are cute","ur THAT one ✨"],
  ["you are kind","bestie ur so real for that 🥺"],
  ["you are brave","ur on ur villain arc and winning 💪"],
  ["you are strong","literally built different bestie 💪"],
  ["you are perfect","no notes, ate 🔥"],
  ["you are great","lowkey slay fr 🔥"],
  ["you are awesome","bussin no cap 💯"],
  ["you are cool","lowkey slay bestie 🔥"],
  ["you are amazing","GIVING EVERYTHING no cap 🔥"],
  ["that is good","lowkey bussin tho 🔥"],
  ["that is great","slay era activated 🔥"],
  ["that is amazing","it's GIVING bestie 🔥"],
  ["that is perfect","no crumbs left bestie 🍽️"],
  ["that is awesome","bussin no cap 💯"],
  ["that is cool","lowkey slay 🔥"],
  ["that looks good","giving slay energy ✨"],
  ["that looks great","it ATE bestie 🔥"],

  // ── Insults / Callouts ──
  ["you are so annoying","giving unhinged npc energy 🤖"],
  ["stop being dramatic","bestie ur being extra extra 💀"],
  ["you are so lazy","in ur goblin era and not thriving 🦥"],
  ["you are so fake","ur giving two-faced energy ngl 👀"],
  ["you are so rude","bestie where is the rizz, not it 🚫"],
  ["you are weird","giving unalived brainrot energy ngl 🤡"],
  ["you are dumb","bestie ur operating on npc mode 🤖"],
  ["you are boring","giving beige energy, mid fr 😴"],
  ["you are selfish","main character syndrome activated 🚩"],
  ["you are lying","cap detected from orbit 🛸"],
  ["that is ugly","ick check failed bestie 🤢"],
  ["that is cringe","bestie it's giving flop era 😬"],
  ["that is lame","mid fr, no cap 😬"],
  ["that is awful","absolute ick bestie 🤢"],
  ["that is bad","not it bestie 💀"],
  ["that is disgusting","giving ick to the max 🤮"],
  ["that is stupid","bestie npc logic detected 🤖"],
  ["that is unfair","bestie this ain't it 😤"],

  // ── Actions ──
  ["let's get out of here","bestie we are SLIDING, let's go 🏃"],
  ["pay attention to me","bestie eyes on the main character 👀"],
  ["calm yourself down","take a sip of ur emotional support water 💧"],
  ["think about it carefully","marinate on that fr 🤔"],
  ["be more careful","don't catch an L out there 🙏"],
  ["try a little harder","the bar is on the floor, u went under 💀"],
  ["keep going","stay on ur villain arc, ur thriving 💪"],
  ["let's go","LETS GOOO NO CAP 🚀"],
  ["come here","slide rn fr fr 🏃"],
  ["look at this","bestie LOOK no cap 👀"],
  ["calm down","sip the water bestie 💧"],
  ["think about it","marinate on that 🤔"],
  ["be careful","don't catch an L 🙏"],
  ["hurry up","bestie crunch time, let's gooo 🏃"],
  ["wait a moment","hold up, plot is thickening 🍿"],
  ["wait","hold up bestie 🍿"],
  ["pay attention","eyes on the slay zone 👀"],
  ["listen to me","bestie hear me out fr 👂"],
  ["trust me","trust the process fr fr 🙏"],
  ["believe me","on god bestie 🙏"],
  ["check this out","bestie LOOK no cap 👀"],
  ["look at that","ok bestie, it's giving 👀"],
  ["sit down","park ur slay bestie 💅"],
  ["stand up","rise and slay bestie 🧍"],
  ["come on","bestie let's GO fr 🚀"],
  ["move","slide bestie 🏃"],
  ["run","SPRINT bestie 🏃"],
  ["walk","stroll era 🚶"],
  ["go","slide 🏃"],

  // ── Status / State ──
  ["i am currently working","in my grindset era no cap 💼"],
  ["i am studying right now","in my academic weapon era 📚"],
  ["i am going to the gym","entering gym rat era 🏋️"],
  ["i am staying at home","chose my cozy cottage era 🏠"],
  ["i am going out tonight","sliding out for my main character moment ✨"],
  ["i am watching a movie","rotting on the couch era 📺"],
  ["i am eating right now","in my eating era bestie 🍔"],
  ["i am sleeping","bed rotting era 😴"],
  ["i am very busy","booked and busy, slay 💅"],
  ["i have free time","zero plans and thriving 🌸"],
  ["i am at work","grindset era activated 💼"],
  ["i am at school","academic weapon era 📚"],
  ["i am eating","eating era 🍔"],
  ["i am sleeping","bed rotting 😴"],
  ["i am busy","booked and busy 💅"],
  ["i am free","free era, thriving 🌸"],
  ["i am ready","understood the assignment, locked in 🔒"],
  ["i am late","bestie i am NOT punctual rn 😭"],
  ["i am lost","bestie where is the map fr 🗺️"],
  ["i am okay","lowkey fine bestie 😌"],

  // ── Relationships ──
  ["will you go on a date with me","bestie can we enter our situationship-to-lovers arc? 💕"],
  ["i like you a lot","ur living rent free in my head ngl 💭"],
  ["you broke my heart","u gave me my villain origin story 💔"],
  ["we need to break up","we entering our individual eras bestie 💔"],
  ["you are my best friend","ur my ride or die no cap ✨"],
  ["i have a crush","caught feelings bestie, send help 💀"],
  ["we are dating","in our situationship era 💕"],
  ["i like you","ur rent free in my head 💭"],
  ["i miss you","timeline ain't it without u 😭"],
  ["my friend","my bestie / my ride or die"],
  ["best friend","ride or die bestie ✨"],
  ["boyfriend","situationship person 💕"],
  ["girlfriend","situationship person 💕"],
  ["crush","person living rent free 💭"],
  ["enemy","villain in my arc 😤"],
  ["stranger","random npc fr 🤖"],

  // ── School / Work ──
  ["i failed the test","bestie i caught the biggest L academically 💀"],
  ["i passed the exam","understood the academic assignment 📝"],
  ["the deadline is today","bestie the plot is TODAY, we cooked 😭"],
  ["i got fired","bestie my employment era ended 💀"],
  ["i got promoted","leveled up, main character arc activated 🔥"],
  ["i have homework","academic weapon mode loading 📚"],
  ["good luck","no cap bestie, u got this 🔥"],
  ["you can do it","bestie u are that girl/guy 💪"],
  ["keep trying","stay in ur glow up era 🌟"],
  ["don't give up","bestie ur not in ur flop era, keep going 💪"],
  ["stay strong","villain arc but make it winning 😤"],
  ["i believe in you","bestie ur built for this fr 💪"],
  ["homework","academic villain era 📚"],
  ["exam","final boss battle 📝"],
  ["test","vibe check academic edition 📝"],
  ["school","the daily L factory 🏫"],
  ["work","grindset location 💼"],
  ["job","bag secured era 💰"],
  ["money","bread / bag 💰"],
  ["success","W secured, ate no crumbs 🏆"],
  ["failure","caught a massive L bestie 💀"],
  ["meeting","corporate NPC gathering 🤖"],
  ["project","main quest assignment 📋"],

  // ── Places / Activities ──
  ["social media","the timeline / the internet void"],
  ["going on vacation","entering vacation era, no cap 🏖️"],
  ["going to the beach","beach era activated ✨"],
  ["going to the gym","gym rat era bestie 🏋️"],
  ["going to the mall","retail therapy era 🛍️"],
  ["going to a party","entering party arc 🎉"],
  ["at home","in my home era 🏠"],
  ["outside","touching grass bestie 🌿"],
  ["gym","gains era location 🏋️"],
  ["mall","retail therapy zone 🛍️"],
  ["restaurant","restaurant arc 🍽️"],
  ["party","main character gathering 🎉"],
  ["concert","live slay event 🎵"],
  ["beach","vibe location fr 🏖️"],
  ["city","main character backdrop 🌆"],
  ["house","home era 🏠"],
  ["home","cozy goblin den 🏠"],

  // ── Tech / Internet ──
  ["post something","drop content bestie 📱"],
  ["went viral","blew up no cap 🚀"],
  ["i got blocked","they ghosted AND blocked, the audacity 💀"],
  ["they unfollowed me","caught an unfollow L 😭"],
  ["trending","it's giving viral era 🔥"],
  ["subscribe","hit that bell bestie 🔔"],
  ["go viral","blow up fr 🚀"],
  ["post","drop / serve content 📱"],
  ["comment","leave ur thoughts bestie 💬"],
  ["like","tap that heart fr 💜"],
  ["share","spread the slay 📤"],
  ["follow","add to ur vibe tribe 👥"],
  ["unfollow","remove from vibe circle 🚪"],
  ["block","ghost and block era 🚫"],
  ["message","slide in the dms 📩"],
  ["text","dm bestie 📱"],
  ["call","ring ring era 📞"],
  ["download","yoink that bestie 📥"],
  ["upload","drop that bestie 📤"],
  ["stream","binge era 📺"],
  ["video game","skill issue simulator 🎮"],
  ["phone","the slab / the brick 📱"],

  // ── Time ──
  ["right now","rn fr fr ⚡"],
  ["very soon","giving imminent bestie 👀"],
  ["right away","on it rn bestie ⚡"],
  ["a long time ago","lowkey prehistoric era 🦕"],
  ["after a while","after the vibe settles 😌"],
  ["in the morning","morning era ☀️"],
  ["at night","night arc 🌙"],
  ["on the weekend","weekend era activated 🙌"],
  ["on my birthday","birthday arc, it's GIVING 🎂"],
  ["later","in a bit bestie 🕐"],
  ["now","rn fr ⚡"],
  ["today","this orbit 🌍"],
  ["yesterday","last orbit 🌍"],
  ["tomorrow","next orbit bestie 🌅"],
  ["always","on god, every day 💯"],
  ["sometimes","lowkey occasionally 👀"],
  ["often","fr fr always 💯"],
  ["early","bestie it's giving punctual era ⏰"],
  ["late","bestie i arrived fashionably 💅"],
  ["morning","rise and slay hours ☀️"],
  ["night","night arc 🌙"],
  ["weekend","bestie it's giving free era 🙌"],
  ["soon","giving imminent 👀"],
  ["hurry","bestie crunch time 🏃"],
  ["wait","hold up fr 🍿"],
  ["second","give me a sec bestie ⏱️"],
  ["minute","one moment bestie ⏱️"],
  ["moment","a vibe beat bestie"],
  ["quick","bestie speedrun era ⚡"],
  ["slow","giving snail era 🐌"],

  // ── Food / Eating ──
  ["that is delicious","bestie this is BUSSIN no cap 😮‍💨🔥"],
  ["that tastes disgusting","giving absolute ick 🤮"],
  ["i am really hungry","stomach in its begging era 😭"],
  ["i am very full","consumed and i regret nothing 🍽️"],
  ["let's order food","bestie it's giving eating era, let's slide 🍕"],
  ["that food is amazing","BUSSIN no cap fr 🔥"],
  ["i want coffee","in my coffee era ☕"],
  ["i want pizza","pizza era activated 🍕"],
  ["delicious","bussin no cap 🔥"],
  ["disgusting","absolute ick 🤮"],
  ["hungry","stomach said feed me 😭"],
  ["full","consumed too much, thriving 🍽️"],
  ["cook","chef era activated 👨‍🍳"],
  ["eat","in my eating era 🍽️"],
  ["drink","hydration arc 💧"],
  ["coffee","emotional support beverage ☕"],
  ["tea","comfort sip fr ☕"],
  ["pizza","main character food 🍕"],
  ["burger","the bestie of foods 🍔"],
  ["dessert","sweet era activated 🍰"],
  ["snack","mid-arc munch 🍿"],
  ["breakfast","first meal era ☀️"],
  ["lunch","noon eating arc 🥗"],
  ["dinner","final meal slay 🍽️"],
  ["diet","health era (not thriving) 🥗"],
  ["junk food","the delulu fuel 🍟"],

  // ── Misc phrases ──
  ["what do you think","bestie what are ur thoughts, spill ☕"],
  ["are you serious right now","bestie ur joking, no cap?? 😳"],
  ["are you okay","bestie u good? vibe check 👀"],
  ["take care of yourself","bestie please enter ur self-care era 🛁"],
  ["i don't know","idk and idk if i wanna know 🤷"],
  ["i don't care","ain't my villain origin story 🤷"],
  ["it is what it is","the plot said so bestie 🤷"],
  ["that's not my problem","not my main quest bestie 🎮"],
  ["none of your business","bestie not ur arc 🚫"],
  ["mind your own business","stay in ur lane bestie 🛣️"],
  ["i have no idea","bestie zero clue, ngl 🤷"],
  ["i need help","bestie SOS fr fr 🆘"],
  ["this is fine","it's lowkey fine bestie 😌"],
  ["that's interesting","bestie giving plot twist energy 🎭"],
  ["that's unfair","bestie this ain't it 😤"],
  ["good luck","no cap bestie, u got this 🔥"],
  ["congratulations","bestie u ATE no cap 🎉"],
  ["happy birthday","bestie ur birthday arc is here 🎂"],
  ["happy holidays","holiday era, it's GIVING 🎄"],
  ["same here","fr same bestie 💯"],
  ["me too","same era bestie 💯"],
  ["really","no cap fr 💯"],
  ["seriously","on god fr 🙏"],
  ["honestly","ngl bestie 👀"],
  ["actually","lowkey tho 👀"],
  ["basically","it's giving 💅"],
  ["literally","literally bestie 💅"],
  ["kind of","lowkey fr 👀"],
  ["sort of","lowkey vibes 👀"],
  ["maybe","the jury is out bestie 👨‍⚖️"],
  ["probably","lowkey likely bestie 👀"],
  ["possibly","it could be giving 🤔"],
  ["definitely","on god fr 🙏"],
  ["for sure","bet bestie 🤙"],
  ["of course","obviously bestie 💁"],
  ["obviously","it's giving common sense 💁"],
  ["clearly","bestie it's just obvious 💁"],
  ["apparently","allegedly bestie 👀"],
  ["i think","imo bestie 🤔"],
  ["i feel","my feels said 🥺"],
  ["i want","in my wanting era 🥺"],
  ["i need","bestie i require this fr 🙏"],
  ["i can","bestie i'm built for this 💪"],
  ["i can not","bestie i am not built for this 💀"],
  ["i will","locking in bestie 🔒"],
  ["i won't","not in this era 🚫"],
  ["i did it","ATE AND LEFT NO CRUMBS 🍽️"],
  ["i made it","leveled up bestie 🎮"],
  ["i failed","caught an L bestie 💀"],
  ["i messed up","bestie my villain origin begins 😤"],
  ["let's do this","understood the assignment, LETS GO 🔥"],
  ["it's okay","lowkey fine bestie 😌"],
  ["no problem","easy fr bestie 😌"],
  ["for real","fr fr on god 🙏"],
  ["real talk","no cap no printer 🖨️"],
  ["to be honest","ngl bestie 👀"],
  ["not gonna lie","ngl fr 👀"],
  ["in my opinion","imo bestie 🤔"],
  ["at the end of the day","when the arc concludes bestie 🎬"],
  ["you know what i mean","u feel me bestie? 👀"],
  ["if you know you know","if u know u know bestie 👀"],
  ["it is what it is","the plot said so 🤷"],
  ["long story short","short version bestie 📖"],
  ["for example","like for instance bestie 📝"],
  ["by the way","btw bestie 👀"],
  ["as soon as possible","asap fr fr ⚡"],
  ["in my opinion","imo ngl 🤔"],

  // ── Descriptors / Adjectives ──
  ["very good","lowkey bussin fr 🔥"],
  ["very bad","absolute flop era 💀"],
  ["very big","absolutely massive bestie 📏"],
  ["very small","giving microscopic era 🔬"],
  ["very fast","speedrun era bestie ⚡"],
  ["very slow","giving snail arc 🐌"],
  ["very old","prehistoric era fr 🦕"],
  ["very new","fresh drop era 🆕"],
  ["very hot","it's giving scorched earth ☀️"],
  ["very cold","giving frozen arc 🧊"],
  ["very loud","bestie my eardrums are cooked 🔊"],
  ["very quiet","giving silent arc 🤫"],
  ["very clean","giving pristine slay ✨"],
  ["very dirty","giving goblin mode 🦔"],
  ["very expensive","bestie my bank account said no 💸"],
  ["very cheap","budget era activated 💰"],
  ["very important","main quest material fr 📋"],
  ["very interesting","lowkey plot twist energy 🎭"],
  ["very weird","giving unaligned NPC vibes 🤖"],
  ["very normal","giving beige energy 🫤"],
  ["very different","it's giving unique era ✨"],
  ["very sad","bestie my heart said oof 😭"],
  ["very happy","bestie i am BUZZING ✨"],
  ["very angry","in full villain arc 😤"],
  ["very tired","cooked and ded fr 💀"],
  ["very excited","UNWELL and THRIVING 🤩"],
  ["very scared","shaking and crying on the floor 😭"],
  ["very confused","bestie my brain left the chat 😵"],
  ["very funny","sending me to the afterlife 💀"],
  ["very serious","no cap mode activated 🔒"],
  ["very nice","it's giving slay energy ✨"],
  ["very pretty","snatched fr 💅"],
  ["very smart","brain built different 🧠"],
  ["very strong","absolutely built different 💪"],
  ["very popular","blowing up no cap 🚀"],
  ["very busy","booked and absolutely slammed 💼"],
  ["good","bussin 🔥"],
  ["bad","not it / flop 💀"],
  ["big","massive bestie 📏"],
  ["small","giving tiny era 🔬"],
  ["fast","speedrun mode ⚡"],
  ["slow","snail arc 🐌"],
  ["old","prehistoric bestie 🦕"],
  ["new","fresh drop 🆕"],
  ["hot","scorched bestie ☀️"],
  ["cold","frozen arc 🧊"],
  ["hard","difficult era 😤"],
  ["easy","lowkey simple bestie 😌"],
  ["long","giving extended arc 📏"],
  ["short","giving brief era 📏"],
  ["loud","my eardrums are cooked 🔊"],
  ["quiet","silent arc 🤫"],
  ["clean","pristine slay ✨"],
  ["dirty","goblin mode 🦔"],
  ["expensive","wallet said no 💸"],
  ["cheap","budget era 💰"],
  ["important","main quest 📋"],
  ["interesting","plot twist energy 🎭"],
  ["weird","unaligned NPC 🤖"],
  ["normal","giving beige 🫤"],
  ["real","no cap fr 💯"],
  ["fake","cap detected 🧢"],
  ["happy","buzzing ✨"],
  ["sad","in my feels 😭"],
  ["angry","full villain arc 😤"],
  ["tired","cooked 💀"],
  ["bored","rotting 😴"],
  ["beautiful","snatched 💅"],
  ["ugly","giving ick 🤢"],
  ["smart","brain different 🧠"],
  ["dumb","npc mode 🤖"],
  ["funny","sending me 💀"],
  ["serious","no cap locked in 🔒"],
  ["brave","villain arc winning 💪"],
  ["scared","shaking and crying 😭"],
  ["kind","so real for that 🥺"],
  ["mean","giving villain energy 😤"],
  ["generous","giving bestie energy 🥺"],
  ["selfish","main character syndrome 🚩"],
  ["lazy","goblin mode 🦥"],
  ["busy","booked and busy 💼"],
  ["free","free era 🌸"],
  ["ready","locked in ✅"],
  ["late","fashionably delayed 💅"],
  ["early","punctual era ⏰"],

  // ── People / Nouns ──
  ["person","npc / bestie"],
  ["friend","bestie / ride or die"],
  ["enemy","villain in my arc 😤"],
  ["family","my whole support arc 🫂"],
  ["mother","the original main character 👑"],
  ["father","dad arc 👨"],
  ["sister","sis bestie 👯"],
  ["brother","bro bestie 👊"],
  ["teacher","the academic boss 📚"],
  ["boss","the corporate villain 💼"],
  ["celebrity","the main character of the timeline 🌟"],
  ["popular person","lowkey blowing up 🚀"],
  ["leader","main quest giver 📋"],
  ["team","my ride or die squad 🤝"],
  ["everyone","literally the whole squad 👥"],
  ["nobody","no one in this era 🚫"],
  ["somebody","some npc out here 👤"],
  ["anyone","any bestie in the chat 👤"],

  // ── Situations ──
  ["that is a coincidence","bestie the universe is writing our arc 🌌"],
  ["what a surprise","bestie the plot TWISTED 🎭"],
  ["that is unexpected","bestie the main character moment arrived 🎬"],
  ["i did not expect that","bestie the plot said surprise 🎭"],
  ["it could be worse","lowkey not the worst era fr 😌"],
  ["it could be better","giving room for glow up bestie 🌟"],
  ["life is good","living the main character life fr ✨"],
  ["life is hard","bestie the arc said struggle era 💀"],
  ["things will get better","glow up era incoming bestie 🌟"],
  ["stay positive","bestie maintain the slay energy 💪"],
  ["don't worry","bestie chill, the vibes will fix 😌"],
  ["be yourself","bestie stay in ur authentic era 💅"],
  ["follow your dreams","bestie ur main character arc awaits 🎬"],
  ["work hard","grindset era locked in 💪"],
  ["have fun","slay and enjoy bestie 🎉"],
  ["take a break","enter rest era bestie 😴"],
  ["make a decision","bestie pick ur arc 🎯"],
  ["change your mind","plot twist activated 🎭"],
  ["that is life","the plot said so bestie 🤷"],
  ["everything is fine","lowkey all good fr 😌"],
  ["something went wrong","bestie the arc glitched 😭"],
  ["i have a problem","bestie the plot has a complication 😭"],
  ["i found a solution","understood the assignment, fixed the arc ✅"],
  ["let me think","marinating on that bestie 🤔"],
  ["i changed my mind","plot twist, i switched eras 🎭"],
  ["that is my opinion","imo bestie, no cap 🤔"],
  ["you do you","bestie stay in ur era 💅"],
  ["do whatever you want","ur the main character bestie 🎬"],
  ["it is up to you","ur arc, ur choice bestie 🎯"],
  ["let's figure it out","bestie we solving the main quest 🎮"],
  ["we can do this","bestie we are built for this arc 💪"],
];

/* ─────────────────────────────────────────────────────
   SECTION 2 — GEN Z → NORMAL  (520+ pairs)
   Format: [genZTerm, normalMeaning]
───────────────────────────────────────────────────── */
const G2N_RAW = [
  // ── Core slang ──
  ["no cap","seriously / honestly / not lying"],
  ["on god","I swear / I'm being 100% honest"],
  ["fr fr","for real for real / absolutely"],
  ["fr","for real / seriously"],
  ["ngl","not gonna lie"],
  ["tbh","to be honest"],
  ["imo","in my opinion"],
  ["imho","in my humble opinion"],
  ["idk","I don't know"],
  ["idc","I don't care"],
  ["nvm","never mind"],
  ["omg","oh my god"],
  ["lol","laughing out loud"],
  ["lmao","laughing very hard"],
  ["rofl","rolling on the floor laughing"],
  ["smh","shaking my head"],
  ["fwiw","for what it's worth"],
  ["afaik","as far as I know"],
  ["irl","in real life"],
  ["rn","right now"],
  ["asap","as soon as possible"],
  ["nbd","no big deal"],
  ["tmi","too much information"],
  ["wyd","what are you doing"],
  ["wys","what are you saying"],
  ["hmu","hit me up / contact me"],
  ["fyi","for your information"],
  ["brb","be right back"],
  ["bbl","be back later"],
  ["ttyl","talk to you later"],
  ["dm","direct message"],
  ["pm","private message"],
  ["gtfo","get out of here (rude)"],
  ["stfu","be quiet (rude)"],
  ["atm","at the moment"],
  ["iirc","if I recall correctly"],
  ["tfw","that feeling when"],
  ["smth","something"],
  ["rly","really"],
  ["tbf","to be fair"],
  ["lowk","lowkey"],
  ["bestie","close friend / term of address"],
  ["bff","best friend forever"],
  ["bae","significant other / before anyone else"],
  ["bb","baby / babe"],
  ["sis","friend (often fem) / sister"],
  ["fam","family / close friends"],
  ["squad","close friend group"],
  ["gang","friend group"],
  ["crew","close group of friends"],
  // ── Attitude / Agreement / Denial ──
  ["periodt","that's final / end of discussion / agreed"],
  ["slay","to do something really well / look great"],
  ["slayed","did something perfectly"],
  ["slaying","doing something exceptionally well"],
  ["bet","okay / agreed / for sure / a bet is made"],
  ["bussin","really delicious / really good"],
  ["lowkey","kind of / somewhat / secretly"],
  ["highkey","very / extremely / openly"],
  ["no notes","perfect, nothing to fix"],
  ["understood the assignment","did exactly what was needed perfectly"],
  ["understood","got it / agreed"],
  ["it's giving","it looks/feels like / reminds me of"],
  ["ate no crumbs","did something perfectly with nothing wasted"],
  ["ate","did something perfectly / nailed it"],
  ["cooked","did something great OR is in serious trouble (context)"],
  ["based","confident and unapologetically yourself"],
  ["facts","that's true / I agree completely"],
  ["valid","reasonable / acceptable / makes sense"],
  ["real","true / relatable / genuine"],
  ["sus","suspicious / questionable / sketchy"],
  ["cap","a lie / lying"],
  ["capping","lying"],
  ["ratio","someone's reply got more likes (a social media burn)"],
  ["caught a ratio","got outperformed in replies"],
  ["w","a win / success"],
  ["l","a loss / failure"],
  ["caught an l","suffered a loss or embarrassment"],
  ["take the l","accept defeat"],
  ["big w","a major win"],
  ["big l","a major loss"],
  ["mid","average / mediocre / not impressive"],
  ["not it","wrong / bad / unacceptable"],
  ["it ain't it","it's not good / unacceptable"],
  ["that ain't it chief","that is wrong or inappropriate"],
  ["yikes","oh no / that's bad / embarrassing"],
  ["big yikes","very embarrassing or cringeworthy"],
  ["ick","sudden disgust or turn-off feeling"],
  ["giving ick","triggering a feeling of disgust or repulsion"],
  ["cringe","embarrassing / awkward"],
  ["cringy","embarrassing / awkward"],
  ["extra","over the top / dramatic / excessive"],
  ["salty","bitter / upset about something petty"],
  ["pressed","upset / bothered / stressed"],
  ["heated","angry / worked up"],
  ["triggered","upset / angered by something"],
  ["gaslighting","manipulating someone into doubting their own perception"],
  ["toxic","harmful / negative / bad influence"],
  ["red flag","a warning sign in a person or situation"],
  ["green flag","a positive sign / good trait"],
  ["walking red flag","someone who is clearly a bad choice"],
  // ── Vibe / Mood / Energy ──
  ["vibe","mood / atmosphere / feeling / energy"],
  ["vibes","collective mood or atmosphere"],
  ["vibe check","assessing someone's mood or energy"],
  ["good vibes","positive energy / pleasant atmosphere"],
  ["bad vibes","negative energy / uncomfortable feeling"],
  ["it's a vibe","it has a great atmosphere"],
  ["vibing","relaxing / enjoying the moment"],
  ["main character","acting like the center of the story / protagonist energy"],
  ["main character energy","acting bold and confident like the hero"],
  ["npc","boring person who acts on autopilot / non-player character"],
  ["npc energy","behaving robotically with no personality"],
  ["villain era","embracing a rebellious or 'don't care' phase"],
  ["glow up","a significant improvement in appearance or life"],
  ["era","a life phase or period you're currently in"],
  ["in my __ era","currently in that phase of life"],
  ["rent free","something that stays on your mind constantly"],
  ["living rent free","constantly thinking about someone/something"],
  ["situationship","undefined / ambiguous romantic relationship"],
  ["talking stage","early stage of getting to know a romantic interest"],
  ["soft launch","subtly introducing a romantic partner on social media"],
  ["hard launch","publicly revealing a new relationship"],
  ["ghosted","suddenly stopped replying or communicating"],
  ["ghosting","suddenly ignoring someone with no explanation"],
  ["soft ghosting","slowly reducing contact without fully cutting off"],
  ["left on read","saw someone's message but didn't reply"],
  ["left on delivered","didn't even open the message"],
  ["situationship era","being in an undefined romantic relationship"],
  ["down bad","desperate for someone's attention or affection"],
  ["simping","doing too much for someone you like who doesn't reciprocate"],
  ["simp","someone who does too much for a crush with no reciprocation"],
  ["rizz","natural charm / ability to attract others effortlessly"],
  ["unspoken rizz","attracting others without saying a word"],
  ["no rizz","lacking charm or social charisma"],
  ["rizzing up","actively flirting / using charm"],
  ["delulu","delusional / convinced of something unrealistic"],
  ["the delulu is real","truly believing something unrealistic"],
  ["touch grass","go outside / disconnect from the internet"],
  ["go touch grass","you need to get offline and go outside"],
  ["chronically online","spending too much time on the internet"],
  ["terminally online","so online you've lost touch with reality"],
  // ── Reactions ──
  ["sending me","making me laugh uncontrollably"],
  ["dead","I'm dying of laughter"],
  ["i'm deceased","I found that extremely funny"],
  ["i'm crying","I'm laughing very hard"],
  ["i'm screaming","I'm shocked or laughing hysterically"],
  ["i'm shaking","I'm shocked or extremely excited/scared"],
  ["i'm unwell","I'm overwhelmed by strong emotions"],
  ["help","I'm overwhelmed (humorous expression)"],
  ["not okay","emotionally overwhelmed"],
  ["bruh","expression of disbelief or disappointment"],
  ["bro","expression of surprise or address"],
  ["man","expression of frustration or disbelief"],
  ["sheesh","wow / impressive / an expression of shock or admiration"],
  ["periodt","absolutely / end of discussion"],
  ["period","end of discussion / no argument"],
  ["pov","point of view / perspective"],
  ["imagine","can you believe / just picture this"],
  ["ok and","so what? / why should I care?"],
  ["and i oop","an expression of shock or surprise"],
  ["sksksk","laughing / excitement / flustered"],
  ["oop","an expression of surprise or awkwardness"],
  ["no fr","seriously? / really?"],
  ["ok but","setting up a contradiction or realization"],
  ["not me","I can't believe I did this (self-aware humor)"],
  ["tell me why","I can't believe that"],
  ["why is no one talking about","this deserves more attention"],
  ["as it should","that's exactly how it should be"],
  ["that's so real","that's very relatable"],
  ["so real","relatable / genuine / honest"],
  // ── Appearance / Style ──
  ["snatched","looking great / perfect body or style"],
  ["drip","stylish outfit or accessories"],
  ["fit","outfit"],
  ["fit check","showing off an outfit for approval"],
  ["sliving","slaying while living your best life"],
  ["serve","to present something impressively"],
  ["serving looks","looking extremely attractive or stylish"],
  ["the fit ate","the outfit was perfect"],
  ["body-ody-ody","an attractive body"],
  ["lewk","a deliberately styled look"],
  ["glam","glamorous"],
  ["glow down","the opposite of a glow up; getting worse over time"],
  ["come through","to arrive impressively / to impress"],
  ["came through","arrived impressively or did well"],
  ["ate that","did something perfectly / looked amazing"],
  // ── Popularity / Status ──
  ["clout","social media influence / fame / status"],
  ["clout chasing","trying to gain fame through others"],
  ["stan","an obsessive fan / to be a big fan of"],
  ["fandom","a community of fans"],
  ["goat","greatest of all time"],
  ["icon","someone who is legendary or influential"],
  ["legend","someone highly respected and impressive"],
  ["celebrity","famous person"],
  ["famous","well-known"],
  ["blew up","became suddenly very popular"],
  ["went viral","became very widely shared online"],
  ["viral","widely shared and popular online"],
  ["trending","currently popular or widely discussed"],
  ["cancellation","publicly calling out and rejecting someone"],
  ["cancel culture","the practice of withdrawing support from public figures"],
  ["cancelled","publicly rejected or boycotted"],
  ["exposed","had private information revealed publicly"],
  ["called out","publicly criticized for bad behavior"],
  ["tea","gossip / interesting news / drama"],
  ["spill the tea","share the gossip or news"],
  ["the tea is","the gossip or truth is"],
  ["drama","conflict / controversy / gossip"],
  ["the drama","the conflict or situation"],
  ["messy","dramatic / involved in drama"],
  ["shady","suspicious or passive-aggressively rude"],
  ["shade","a subtle insult or disrespect"],
  ["throwing shade","subtly insulting someone"],
  ["read","to criticize or insult someone sharply"],
  ["reading","criticizing / calling someone out"],
  ["serving tea","sharing gossip"],
  // ── Actions / Behavior ──
  ["flex","to show off"],
  ["flexing","showing off possessions or achievements"],
  ["finesse","to cleverly obtain or manipulate something"],
  ["hustle","to work hard / a scheme"],
  ["grind","to work hard continuously"],
  ["grinding","working hard consistently"],
  ["grindset","a mindset focused on working hard and achieving goals"],
  ["leveled up","improved or progressed significantly"],
  ["unlocked","achieved or gained access to something new"],
  ["respawn","to start over / recover after a failure"],
  ["speedrun","to complete something as fast as possible"],
  ["broke the internet","caused a massive viral reaction online"],
  ["hitting different","feeling unusually special or affecting you more than usual"],
  ["hits different","feels uniquely special in comparison"],
  ["built different","unusually talented, strong, or resilient"],
  ["cut different","uniquely special or impressive"],
  ["goes hard","is really impressive or intense"],
  ["slaps","is really good"],
  ["banger","something really great / an excellent song or moment"],
  ["pop off","to perform very well / to go off / to express yourself"],
  ["go off","to perform excellently / to speak passionately"],
  ["went off","performed excellently or spoke very passionately"],
  ["cook","to do something really well"],
  ["no printer","no faking it / I mean what I say"],
  ["gatekeeping","keeping something good secret so others can't have it"],
  ["gatekeep","to keep something exclusive or hidden from others"],
  ["manifest","to strongly wish for and visualize something you want"],
  ["manifesting","visualizing and working toward desired outcomes"],
  ["romanticize","to see something in an idealized or beautiful way"],
  ["romanticizing","idealizing everyday life or experiences"],
  ["core memory","a significant or defining memory"],
  ["main quest","the primary goal or task in life"],
  ["side quest","a secondary activity or errand"],
  ["plot twist","an unexpected development"],
  ["character development","personal growth or change"],
  ["arc","a personal journey or character development period"],
  ["villain arc","a period of not caring about rules or others' opinions"],
  ["origin story","the backstory that explains how someone became who they are"],
  ["villain origin story","the event that made someone stop caring or turn 'bad'"],
  ["understood the assignment","did exactly what was needed perfectly"],
  ["missed the assignment","completely failed to do what was expected"],
  // ── Identity / Self ──
  ["woke","socially and politically aware"],
  ["problematic","causing social offense or raising ethical concerns"],
  ["basic","mainstream / unoriginal / boring"],
  ["normie","someone who follows mainstream culture"],
  ["boomer","an out-of-touch older person"],
  ["ok boomer","dismissing an out-of-touch opinion"],
  ["zoomer","a Gen Z person"],
  ["millennial","someone born roughly 1981-1996"],
  ["karen","an entitled, demanding person (usually middle-aged woman)"],
  ["chad","a confident, successful, dominant man"],
  ["chad energy","extremely confident, dominant behavior"],
  ["sigma","a lone, self-sufficient, successful person"],
  ["sigma male","an independent man who doesn't follow social hierarchies"],
  ["alpha","dominant / the leader of a group"],
  ["beta","submissive / lacking confidence"],
  ["pick me","someone who seeks attention by putting others down"],
  ["not like other girls","acting unique to get attention or approval"],
  ["main character syndrome","believing you're the center of everyone's story"],
  ["protagonist","the main character / hero"],
  ["antagonist","the villain / obstacle"],
  ["real one","a genuinely loyal, authentic person"],
  ["ride or die","someone completely loyal no matter what"],
  ["day one","someone who has been there from the beginning"],
  ["OG","original gangster / the original / someone longstanding"],
  // ── Internet / Tech culture ──
  ["algorithm","the system that decides what you see online"],
  ["the void","the internet or social media rabbit hole"],
  ["doomscrolling","endlessly scrolling through negative news"],
  ["brain rot","mental deterioration from too much internet content"],
  ["brainrot","mental deterioration from too much silly internet content"],
  ["cursed","unsettling / weird in a disturbing way"],
  ["blessed","lucky / touched by good fortune"],
  ["wholesome","genuinely heartwarming / pure and positive"],
  ["dark humor","humor about sensitive or taboo topics"],
  ["niche","very specific and specialized"],
  ["niche meme","a meme only a specific group understands"],
  ["meme","a funny image, video, or concept shared online"],
  ["ratio'd","had your post outperformed in replies, indicating people disagree"],
  ["hot take","a controversial opinion stated confidently"],
  ["cold take","an obvious opinion stated as if it's controversial"],
  ["bad take","a wrong or poorly reasoned opinion"],
  ["unpopular opinion","a view most people disagree with"],
  ["thread","a series of connected posts"],
  ["receipts","evidence / screenshots proving a claim"],
  ["screenshots","photographic evidence of conversations"],
  ["clipped","a moment was recorded and shared as a short video"],
  ["highlight","a memorable or best moment"],
  // ── Additional slang ──
  ["slay queen","an impressive, confident person (affirmation)"],
  ["work","do that / keep going (expression of approval)"],
  ["yasss","yes! (emphatic expression of excitement or approval)"],
  ["queen","an admirable, powerful person"],
  ["king","an admirable, powerful person (masc)"],
  ["serve cunt","to present something with extreme confidence (fashion/drag)"],
  ["iconic","legendary / memorable / very impressive"],
  ["legendary","extremely impressive and memorable"],
  ["elite","the best of the best"],
  ["top tier","the highest quality"],
  ["bottom tier","the lowest quality"],
  ["s-tier","the very best category"],
  ["busdown","flashy expensive jewelry"],
  ["bling","flashy jewelry or accessories"],
  ["bag","money / a financial opportunity"],
  ["secure the bag","to get money or achieve financial success"],
  ["bread","money"],
  ["cake","a nice butt (slang)"],
  ["snack","an attractive person"],
  ["thicc","having an attractively large build, especially hips/thighs"],
  ["no cap no printer","I'm being 100% honest"],
  ["spitting facts","saying true things"],
  ["facts only","only telling the truth"],
  ["based and redpilled","holding unpopular but 'true' views (often right-wing meme)"],
  ["lowkey slay","quietly impressive"],
  ["highkey slay","very obviously impressive"],
  ["lowkey bussin","surprisingly really good"],
  ["it slaps","it's really good"],
  ["it goes hard","it's really impressive or intense"],
  ["rent free in my head","constantly thinking about someone/something without wanting to"],
  ["the way i","expression emphasizing how much something affects you"],
  ["the audacity","the nerve / I can't believe they did that"],
  ["caught feelings","developed romantic feelings unexpectedly"],
  ["feelings caught","romantic feelings have developed"],
  ["talking to someone","casually dating or getting to know romantically"],
  ["in my feels","experiencing strong emotions"],
  ["emotionally cooked","emotionally overwhelmed or drained"],
  ["healing era","a period focused on personal recovery and growth"],
  ["unbothered","not concerned or affected by negativity"],
  ["minding my business","not getting involved in other people's problems"],
  ["that's not my business","I'm not getting involved"],
  ["plot armor","unrealistic protection from consequences"],
  ["gag","a joke / something shocking or funny"],
  ["gagging","shocked / laughing extremely hard"],
  ["cheugy","outdated / trying too hard to be trendy"],
  ["flop","a failure / something that performed badly"],
  ["flop era","a period of failures or poor performance"],
  ["peak","the best something has ever been / or ironically the worst"],
  ["hit different at night","feels more emotional or significant at nighttime"],
  ["main character moment","a moment where you feel like the hero of your own story"],
  ["the plot thickens","things are getting more complicated or interesting"],
  ["insert name here","a fill-in-the-blank reference"],
  ["no but seriously","setting up a genuine statement after humor"],
  ["not to be dramatic but","setting up a very dramatic statement"],
  ["not to be That person but","reluctantly pointing something out"],
  ["it's giving what it's supposed to give","it's exactly what it needs to be"],
  ["it's not giving what it's supposed to give","it's failing to deliver"],
  ["she ate","she performed perfectly"],
  ["he ate","he performed perfectly"],
  ["they ate","they performed perfectly"],
  ["we ate","we performed perfectly"],
  ["i ate","I performed perfectly"],
  ["ate the runway","performed excellently on stage or in fashion"],
  ["goblin mode","acting feral / not caring about appearances / self-indulgent behavior"],
  ["goblin era","a period of not caring about productivity or appearances"],
  ["feral","wild / unhinged in a fun way"],
  ["chaotic","unpredictable and energetic"],
  ["chaotic good","a good person who does things in unconventional ways"],
  ["unhinged","acting wild and unpredictable (humorously)"],
  ["sending me to the afterlife","so funny it's killing me (hyperbole)"],
  ["left the chat","mentally or physically withdrew / gave up"],
  ["leaving the chat","withdrawing from a situation"],
  ["not giving up","refusing to quit"],
  ["cooked (bad)","in serious trouble / finished / done for"],
  ["we are so cooked","we are in serious trouble"],
  ["i'm cooked","I'm in serious trouble or exhausted"],
  ["going crazy","acting wild / becoming very emotional"],
  ["go off bestie","you're doing great / express yourself"],
  ["she snapped","she did something impressive"],
  ["he snapped","he did something impressive"],
  ["they snapped","they did something impressive"],
  ["snapped","performed exceptionally well"],
  ["no crumbs","absolutely perfect, nothing wasted"],
  ["zero crumbs","done so perfectly nothing was left over"],
  ["understood the moment","immediately knew how to react perfectly"],
  ["reading the room","understanding the mood and acting accordingly"],
  ["missed the memo","didn't get the message / out of touch"],
  ["caught up","now informed / no longer behind"],
  ["caught lacking","found in a vulnerable or unprepared state"],
  ["lowkey ate","quietly performed very well"],
  ["no thoughts head empty","not thinking about anything / mindless"],
  ["brainworms","an intrusive or obsessive thought"],
  ["brainworm","an obsessive thought that won't go away"],
  ["rent free thought","something you can't stop thinking about"],
  ["the lore","the backstory / history of a person or situation"],
  ["lore drop","a reveal of important backstory information"],
  ["deep lore","obscure or complex backstory"],
  ["that's lore","that's an important piece of someone's history"],
  ["no lore","no explanation or backstory provided"],
  ["hyperpop","a loud, maximalist pop music subgenre favored online"],
  ["cottagecore","an aesthetic romanticizing rural countryside living"],
  ["dark academia","an aesthetic focused on classic literature and moody study"],
  ["light academia","a brighter version of dark academia aesthetic"],
  ["fairycore","a whimsical, magical aesthetic with fairy-like elements"],
  ["grungecore","an aesthetic inspired by 90s grunge culture"],
  ["y2k aesthetic","style inspired by late 90s and early 2000s fashion"],
  ["aesthetics","a curated visual style or vibe"],
  ["moots","mutuals / people who follow each other"],
  ["mutual","someone who follows you and you follow back"],
  ["follow back","to follow someone who follows you"],
  ["for you page","the personalized discovery feed on TikTok"],
  ["fyp","for you page on TikTok"],
  ["xyzbca","tags used to boost visibility on TikTok"],
  ["explore page","the discovery section on Instagram"],
  ["algorithm blessed","content that the platform is promoting widely"],
  ["shadowbanned","secretly restricted by a platform's algorithm"],
  ["deinfluencing","encouraging people to buy less / stop overconsumption"],
  ["influencer","someone with a large social media following"],
  ["micro influencer","someone with a smaller but highly engaged following"],
  ["content creator","someone who makes videos, posts, or media online"],
  ["creator economy","the market of independent content creators"],
  ["parasocial","a one-sided emotional connection with a public figure"],
  ["parasocial relationship","feeling close to someone who doesn't know you exist"],
  ["main character syndrome","believing your life is the central story of everyone around you"],
  ["imposter syndrome","feeling like a fraud despite genuine achievements"],
  ["gaslighter","someone who manipulates others into doubting their own memory"],
  ["emotional labor","the effort of managing feelings in social or work situations"],
  ["boundaries","limits a person sets for acceptable behavior"],
  ["oversharing","sharing too much personal information publicly"],
  ["trauma dumping","unexpectedly sharing heavy emotional trauma on others"],
  ["trauma response","a reaction triggered by past traumatic experience"],
  ["healing journey","a period of actively working on mental or emotional health"],
  ["therapy speak","using therapeutic language in everyday casual conversation"],
  ["self care","practices to maintain personal wellbeing"],
  ["mental health day","a day off to rest and recover mentally"],
  ["burnout","extreme exhaustion from prolonged stress or overwork"],
  ["hustle culture","the glorification of working constantly with no rest"],
  ["anti hustle","rejecting the idea that constant work defines worth"],
  ["quiet quitting","doing the bare minimum at work without formally quitting"],
  ["loud quitting","very publicly leaving a job or situation"],
  ["girl dinner","a small random assortment of snacks eaten as a meal"],
  ["girl math","rationalizing purchases or decisions with creative logic"],
  ["boy math","applying questionable logic to avoid accountability"],
  ["roman empire","something you think about more than you'd expect"],
  ["thinking about my roman empire","something I think about constantly"],
  ["hot girl walk","a confident walk where you focus on positive thoughts"],
  ["hot girl summer","a period of confidence and doing what you want unapologetically"],
  ["sad girl autumn","a melancholic fall aesthetic associated with reflection"],
  ["coquette","a soft, feminine, flirty aesthetic"],
  ["trad wife","a woman who embraces traditional domestic roles"],
  ["that girl","someone who has a very put-together, productive lifestyle"],
  ["that girl era","a phase of being highly productive and self-disciplined"],
  ["toxic positivity","forcing a positive attitude in situations that warrant real emotion"],
  ["gaslighting yourself","talking yourself out of valid feelings or perceptions"],
  ["hyper fixation","an intense, consuming focus on a specific interest"],
  ["infodump","sharing a large amount of information about a topic of interest"],
  ["spicy straight","a straight person who is edgy or progressive"],
  ["queer","identifying outside of heterosexual or gender-binary norms"],
  ["ally","someone who supports marginalized groups"],
  ["safe space","an environment where people feel accepted and unjudged"],
  ["representation","seeing people like yourself in media or leadership"],
  ["privilege","unearned advantages based on identity or circumstance"],
  ["gatekeep gaslight girlboss","a satirical feminist phrase (ironic)"],
  ["girlboss","an ambitious, successful woman (now often used ironically)"],
  ["gaslight","to manipulate someone into doubting their own perception"],
  ["gatekeep","to keep something exclusive and not share it widely"],
  ["mother","an icon / someone admired as a leader or queen figure"],
  ["ate mother","performed so well you're considered an icon"],
  ["she's a mother","she is iconic and to be admired"],
  ["father","a respected, authoritative male figure (admiring)"],
  ["zaddy","an attractive older man with style and confidence"],
  ["dilf","an attractive father figure"],
  ["milf","an attractive mother figure"],
  ["himbo","a handsome but not very smart man who is kind"],
  ["himbo energy","being attractive, kind, but not very deep"],
  ["bimbo","a stereotype of a shallow, style-focused person (reclaimed positively)"],
  ["bimbocore","embracing the bimbo aesthetic unapologetically"],
  ["soft launch your relationship","subtly introducing a partner on social media"],
  ["they're giving","they remind me of something or someone (positive or negative)"],
  ["main character walked so we could run","a trailblazer paved the way for others"],
  ["slay the house down boots","performed absolutely perfectly and confidently"],
  ["house down","performed to the absolute maximum"],
  ["boots","an intensifier added for emphasis in drag/ballroom culture"],
  ["drag","to harshly criticize someone / drag performance art"],
  ["clocked","noticed / identified / caught out"],
  ["read for filth","harshly and humorously criticized"],
  ["spilled","revealed information / shared the truth"],
  ["the girls","a group of close friends (any gender)"],
  ["the girls were not okay","an expression that something was distressing or overwhelming"],
  ["we go again","here we go again / the same situation is repeating"],
  ["not again","expression of exhaustion at a repeated situation"],
  ["it's giving","it evokes the feeling or image of something"],
  ["the agenda","a plan or motive (often sarcastically)"],
  ["agenda unlocked","a hidden motive has been revealed"],
  ["mission failed","something didn't go as planned (humorous)"],
  ["mission accomplished","something was done successfully"],
  ["achievement unlocked","a new milestone or accomplishment was reached"],
  ["new achievement","a new personal milestone"],
  ["personal record","your best performance ever"],
  ["new arc","starting a new chapter in life"],
  ["character reset","starting over from scratch"],
  ["the reset","starting over"],
  ["entering __  era","beginning a new phase of life"],
  ["exiting __ era","ending a phase of life"],
  ["transition era","a period of change between life phases"],
  ["main quest complete","the primary goal has been achieved"],
  ["sidequest activated","a secondary task has appeared"],
];

/* ─────────────────────────────────────────────────────
   SECTION 3 — MODE FLAVORS
───────────────────────────────────────────────────── */
const MODES = {
  chill:    { pre:["ngl, ","lowkey... ","tbh tho, ","fr tho, ","imo bestie, "],   suf:[" 😌"," ngl"," lowkey 🌸"," it's fine tho 💆"," no stress 🍃"] },
  savage:   { pre:["??? ","RATIO + ","ok and?? ","L take: ","bestie pls, "],      suf:[" 💀"," periodt no notes"," ratio incoming 📉"," cope 🤡"," get ratioed sis"] },
  brainrot: { pre:["AUEURGHHH ","skibidi ohio rizz: ","🗿🗿 ","sigma said: "],     suf:[" 🗿💀🔥"," fr fr OHIO RIZZ"," fanum tax bestie 🪙"," sigma mode 💪"," skibidi ☠️"] },
  npc:      { pre:["[SYSTEM]: ","[NPC]: ","[bot.exe]: ","[loading]: "],           suf:[" [end] 🤖"," [cached] ✅"," [npc done]"," [quest updated]"] },
  romantic: { pre:["omg babe 🥺 ","the way my heart 💓 ","idk why but ","bestie i might cry, "], suf:[" 💕😭"," ur my comfort character 🥺"," i'm in my feels 💔"," no cap i'm feral 😭💕"] },
};

/* ─────────────────────────────────────────────────────
   SECTION 4 — SURPRISE ME (30 phrases)
───────────────────────────────────────────────────── */
const SURPRISES = [
  "POV: ur the main character and the villain arc just dropped 💀",
  "The way my rizz be nonexistent but my delulu is THRIVING 🗿",
  "Woke up and chose chaos energy, not sorry 🤡",
  "Skibidi ohio rizz fanum tax and I will NOT elaborate 🗿💀",
  "The ick hit different when they said 'per my last email' 😤",
  "No one: ... Me at 3am: marinating in my situationship with the ceiling 😭",
  "She said 'bet' and I knew the villain arc had begun 💀",
  "The audacity of this NPC energy walking into my main character moment 🤖",
  "Understood the assignment but the assignment ghosted me 💔",
  "My rizz said lowkey and left 🗿",
  "Fr fr the vibe check failed and we all felt it 😔",
  "It's giving 'ate and left crumbs' but the crumbs were good too 🍽️",
  "Bestie said 'touch grass' and I said 'the grass has ick energy' 🌿",
  "No cap my brain is rotting in the most slay way possible 🧠✨",
  "POV: ur in ur situationship era and the plot is NOT thickening 😐",
  "The way I understood the assignment and then ratio'd myself 💀",
  "Ohio rizz + skibidi + fanum tax = my personality rn 🗿",
  "The brainrot said 'it's giving' and I said 'periodt' 💅",
  "The ick arrived before the rizz could clap back 💔",
  "Main character energy but make it low-budget indie film 🎬",
  "Not me romanticizing my villain arc at 2am no cap 😤",
  "She said 'i'm not like other girls' and I said 'fr fr same' 😭",
  "POV: ur comfort show just ended and the void opened 📺💀",
  "The universe said 'plot twist' and I said 'bestie not rn' 🎭",
  "My villain era is thriving and so is my emotional support snack 🍿",
  "Accidentally understood the assignment so hard I became the assignment 📝",
  "The delulu to real pipeline is giving villain origin story fr 💀",
  "No thoughts, head empty, only vibes and emotional damage 🧠",
  "Main character moment arrived and I was in goblin mode 🕳️",
  "The plot said 'glow up era' and my bank account said 'we'll see' 💸",
];

/* ─────────────────────────────────────────────────────
   SECTION 5 — BUILD LOOKUP TABLES
   Sort by key length descending for greedy longest-match.
───────────────────────────────────────────────────── */
const N2G = N2G_RAW.sort((a,b) => b[0].length - a[0].length);
const G2N = G2N_RAW.sort((a,b) => b[0].length - a[0].length);

/* ─────────────────────────────────────────────────────
   SECTION 6 — TRANSLATION ENGINE
───────────────────────────────────────────────────── */

/**
 * Translate a sentence using greedy longest-match replacement.
 * Returns an array of 3-5 result strings.
 */
function translate(input, direction, mode) {
  const lower = input.toLowerCase().trim();
  const table = direction === "normal-to-genz" ? N2G : G2N;

  // 1. Collect all matches in the input
  const hits = [];
  for (const [key, val] of table) {
    if (lower.includes(key)) {
      hits.push({ key, val });
      if (hits.length >= 8) break;
    }
  }

  const results = [];

  if (hits.length > 0) {
    // Build up to 5 results from hits, applying mode flavor to alternates
    hits.slice(0, 5).forEach((h, i) => {
      const text = direction === "normal-to-genz"
        ? (i % 2 === 0 ? h.val : applyMode(h.val, mode))
        : (direction === "genz-to-normal"
            ? `"${h.key}" = ${h.val}`
            : h.val);
      if (!results.includes(text)) results.push(text);
    });
  }

  // Pad to 3
  while (results.length < 3) {
    const fb = direction === "normal-to-genz"
      ? buildFallbackN2G(lower, mode)
      : buildFallbackG2N(lower);
    if (!results.includes(fb)) results.push(fb);
    else results.push(pickRandom(direction === "normal-to-genz" ? N2G : G2N)[1]);
  }

  return [...new Set(results)].slice(0, 5);
}

function applyMode(text, mode) {
  const m = MODES[mode];
  return pickRandom(m.pre) + text + pickRandom(m.suf);
}

function buildFallbackN2G(input, mode) {
  const words = input.split(/\s+/).filter(w => w.length > 2);
  const w = words[Math.floor(Math.random() * words.length)] || input.slice(0, 12);
  const temps = [
    `"${w}" is giving EVERYTHING no cap 🔥`,
    `"${w}" era activated, periodt 💅`,
    `"${w}" lowkey bussin tho 😤`,
    `"${w}" understood the assignment fr 💯`,
    `"${w}" ATE and left no crumbs 🍽️`,
    `"${w}" is my villain arc now 💀`,
    `"${w}" = main character energy ✨`,
  ];
  return applyMode(pickRandom(temps), mode);
}

function buildFallbackG2N(input) {
  const words = input.split(/\s+/).filter(w => w.length > 1);
  const w = words[Math.floor(Math.random() * words.length)] || input.slice(0, 12);
  const temps = [
    `"${w}" in normal English = being very intense about something`,
    `"${w}" decoded = expressing a strong feeling`,
    `Plain English: "${w}" = something real just happened`,
    `Translation of "${w}": a genuine mood was expressed`,
    `"${w}" means they felt that one deeply`,
  ];
  return pickRandom(temps);
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* ─────────────────────────────────────────────────────
   SECTION 7 — STATE
───────────────────────────────────────────────────── */
const state = {
  dir:  "normal-to-genz",  // or "genz-to-normal"
  mode: "chill",
  history:   JSON.parse(localStorage.getItem("gzt_history")   || "[]"),
  favorites: JSON.parse(localStorage.getItem("gzt_favorites") || "[]"),
};

/* ─────────────────────────────────────────────────────
   SECTION 8 — DOM REFS
───────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const inputEl     = $("inputText");
const charCountEl = $("charCount");
const resultsList = $("resultsList");
const resultsHead = $("resultsHead");
const hPanel      = $("hPanel");
const overlay     = $("overlay");
const hList       = $("hList");
const toastEl     = $("toast");
const togTrack    = $("togTrack");
const lblNorm     = $("lblNorm");
const lblGenz     = $("lblGenz");
const dirArrow    = $("dirArrow");

/* ─────────────────────────────────────────────────────
   SECTION 9 — RENDER RESULTS
───────────────────────────────────────────────────── */
function renderResults(results, source) {
  resultsList.innerHTML = "";
  resultsHead.style.display = "flex";

  results.forEach((text, i) => {
    const isFav = state.favorites.includes(text);
    const card  = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <p class="card-text">${esc(text)}</p>
      <div class="card-foot">
        <span class="card-tag">Result ${i + 1}</span>
        <button class="act-btn fav ${isFav ? "on" : ""}" data-t="${escA(text)}">${isFav ? "⭐" : "☆"} Fav</button>
        <button class="act-btn share-b" data-t="${escA(text)}">📤 Share</button>
        <button class="act-btn copy-b"  data-t="${escA(text)}">📋 Copy</button>
      </div>`;

    resultsList.appendChild(card);
  });

  bindCards();
  saveHistory(source, results[0]);
  if (navigator.vibrate) navigator.vibrate(35);
}

function bindCards() {
  resultsList.querySelectorAll(".copy-b").forEach(btn => {
    btn.onclick = () => {
      copyText(btn.dataset.t);
      btn.textContent = "✅ Copied";
      btn.classList.add("copied");
      setTimeout(() => { btn.textContent = "📋 Copy"; btn.classList.remove("copied"); }, 1800);
    };
  });
  resultsList.querySelectorAll(".share-b").forEach(btn => {
    btn.onclick = () => shareText(btn.dataset.t);
  });
  resultsList.querySelectorAll(".fav").forEach(btn => {
    btn.onclick = () => toggleFav(btn.dataset.t, btn);
  });
}

/* ─────────────────────────────────────────────────────
   SECTION 10 — UI EVENTS
───────────────────────────────────────────────────── */

// Translate
$("translateBtn").onclick = () => {
  const v = inputEl.value.trim();
  if (!v) { toast("✏️ Type something first bestie!"); inputEl.focus(); return; }
  renderResults(translate(v, state.dir, state.mode), v);
  if (navigator.vibrate) navigator.vibrate([25,8,25]);
};

// Surprise Me
$("surpriseBtn").onclick = () => {
  const shuffled = [...SURPRISES].sort(() => Math.random() - 0.5);
  renderResults(shuffled.slice(0, 4), "🎲 Surprise Me");
  if (navigator.vibrate) navigator.vibrate([15,8,15,8,35]);
};

// Direction toggle
$("dirToggle").onclick = () => {
  if (state.dir === "normal-to-genz") {
    state.dir = "genz-to-normal";
    togTrack.classList.add("flipped");
    lblNorm.classList.remove("on"); lblGenz.classList.add("on");
    dirArrow.textContent = "⬅️";
    inputEl.placeholder = "Paste Gen Z slang here…";
  } else {
    state.dir = "normal-to-genz";
    togTrack.classList.remove("flipped");
    lblNorm.classList.add("on"); lblGenz.classList.remove("on");
    dirArrow.textContent = "➡️";
    inputEl.placeholder = "Type something fr fr…";
  }
  if (navigator.vibrate) navigator.vibrate(18);
};

// Mode chips
document.querySelectorAll(".chip").forEach(c => {
  c.onclick = () => {
    document.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
    c.classList.add("on");
    state.mode = c.dataset.mode;
    if (navigator.vibrate) navigator.vibrate(14);
  };
});

// Char counter
inputEl.oninput = () => { charCountEl.textContent = `${inputEl.value.length} / 500`; };

// Clear
$("clearBtn").onclick = () => { inputEl.value = ""; charCountEl.textContent = "0 / 500"; inputEl.focus(); };

// Enter = translate
inputEl.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("translateBtn").click(); } };

// Copy All
$("copyAllBtn").onclick = () => {
  const all = [...document.querySelectorAll(".card-text")]
    .map((el, i) => `${i+1}. ${el.textContent}`).join("\n");
  copyText(shareBlock(all));
  toast("📋 All results copied!");
};

// History panel
$("historyBtn").onclick = () => { renderHistory(); hPanel.classList.add("open"); overlay.classList.add("on"); };
$("hCloseBtn").onclick  = closePanel;
overlay.onclick          = closePanel;
function closePanel() { hPanel.classList.remove("open"); overlay.classList.remove("on"); }

// Clear history
$("clrHistBtn").onclick = () => {
  state.history = []; localStorage.removeItem("gzt_history");
  renderHistory(); toast("🗑️ History cleared!");
};

/* ─────────────────────────────────────────────────────
   SECTION 11 — HISTORY
───────────────────────────────────────────────────── */
function saveHistory(input, output) {
  const entry = { input: input.slice(0,60), output: output.slice(0,80), mode: state.mode, dir: state.dir, ts: Date.now() };
  state.history = [entry, ...state.history].slice(0, 20);
  localStorage.setItem("gzt_history", JSON.stringify(state.history));
}

function renderHistory() {
  hList.innerHTML = "";
  if (!state.history.length) {
    hList.innerHTML = `<div class="h-empty">📭<br>No history yet bestie.<br>Start translating fr fr!</div>`;
    return;
  }
  state.history.forEach(e => {
    const el = document.createElement("div");
    el.className = "h-item";
    el.innerHTML = `
      <div class="h-in">📝 ${esc(e.input)}</div>
      <div class="h-out">💬 ${esc(e.output)}</div>
      <div class="h-meta">
        <span class="h-badge">${e.mode}</span>
        <span class="h-badge">${e.dir === "normal-to-genz" ? "→ Gen Z" : "→ Normal"}</span>
        <span style="margin-left:auto">${timeAgo(e.ts)}</span>
      </div>`;
    el.onclick = () => { inputEl.value = e.input; charCountEl.textContent = `${e.input.length} / 500`; closePanel(); toast("📝 Loaded!"); };
    hList.appendChild(el);
  });
}

/* ─────────────────────────────────────────────────────
   SECTION 12 — FAVORITES
───────────────────────────────────────────────────── */
function toggleFav(text, btn) {
  const i = state.favorites.indexOf(text);
  if (i === -1) {
    state.favorites.push(text);
    btn.textContent = "⭐ Fav"; btn.classList.add("on");
    toast("⭐ Added to favorites!");
  } else {
    state.favorites.splice(i, 1);
    btn.textContent = "☆ Fav"; btn.classList.remove("on");
    toast("💔 Removed from favorites");
  }
  localStorage.setItem("gzt_favorites", JSON.stringify(state.favorites));
}

/* ─────────────────────────────────────────────────────
   SECTION 13 — SHARE & CLIPBOARD
───────────────────────────────────────────────────── */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = Object.assign(document.createElement("textarea"), { value: text, style: "position:fixed;top:-9999px" });
      document.body.appendChild(ta); ta.focus(); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
    }
    toast("📋 Copied!");
  } catch { toast("❌ Copy failed, try manually"); }
}

async function shareText(text) {
  if (navigator.share) {
    try { await navigator.share({ title: "Gen Z Translator 🔥", text: shareBlock(text) }); return; } catch {}
  }
  copyText(text);
  toast("📋 Copied (share not available)");
}

function shareBlock(t) { return `🔥 Gen Z Translator says:\n\n${t}\n\n— translated by Gen Z Translator`; }

/* ─────────────────────────────────────────────────────
   SECTION 14 — TOAST
───────────────────────────────────────────────────── */
let _toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("on");
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toastEl.classList.remove("on"), 2200);
}

/* ─────────────────────────────────────────────────────
   SECTION 15 — UTILITIES
───────────────────────────────────────────────────── */
function esc(s)  { return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function escA(s) { return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"); }
function timeAgo(ts) {
  const m = Math.floor((Date.now()-ts)/60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m/60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h/24)}d ago`;
}

/* ─────────────────────────────────────────────────────
   SECTION 16 — INIT
───────────────────────────────────────────────────── */
(function init() {
  resultsHead.style.display = "none";
  resultsList.innerHTML = `
    <div class="empty">
      <span class="empty-ico">⚡</span>
      Type something and hit <strong>Translate</strong><br>
      or smash <strong>Surprise Me</strong> for instant brainrot
    </div>`;
})();

/* ─────────────────────────────────────────────────────
   DATA STATS (logged to console for verification)
───────────────────────────────────────────────────── */
console.log(`📊 N2G pairs: ${N2G.length} | G2N pairs: ${G2N.length}`);
