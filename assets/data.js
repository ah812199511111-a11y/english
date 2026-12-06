window.CURRICULUM = {
alphabet: [
 {l:'A',name:'إيه',ex:'apple',exAr:'تفاحة'},{l:'B',name:'بي',ex:'book',exAr:'كتاب'},
 {l:'C',name:'سي',ex:'cat',exAr:'قطة'},{l:'D',name:'دي',ex:'door',exAr:'باب'},
 {l:'E',name:'إي',ex:'egg',exAr:'بيضة'},{l:'F',name:'إف',ex:'fish',exAr:'سمكة'},
 {l:'G',name:'جي',ex:'go',exAr:'يذهب'},{l:'H',name:'إتش',ex:'house',exAr:'بيت'},
 {l:'I',name:'آي',ex:'ice',exAr:'تلج'},{l:'J',name:'چيه',ex:'job',exAr:'شغل'},
 {l:'K',name:'كيه',ex:'key',exAr:'مفتاح'},{l:'L',name:'إل',ex:'love',exAr:'حب'},
 {l:'M',name:'إم',ex:'milk',exAr:'لبن'},{l:'N',name:'إن',ex:'name',exAr:'اسم'},
 {l:'O',name:'أو',ex:'open',exAr:'يفتح'},{l:'P',name:'بي (بشفتين)',ex:'pen',exAr:'قلم'},
 {l:'Q',name:'كيو',ex:'quick',exAr:'سريع'},{l:'R',name:'آر',ex:'red',exAr:'أحمر'},
 {l:'S',name:'إس',ex:'sun',exAr:'شمس'},{l:'T',name:'تي',ex:'tea',exAr:'شاي'},
 {l:'U',name:'يو',ex:'up',exAr:'فوق'},{l:'V',name:'في (بسنة)',ex:'van',exAr:'عربية نقل'},
 {l:'W',name:'دبليو',ex:'water',exAr:'ميّة'},{l:'X',name:'إكس',ex:'box',exAr:'صندوق'},
 {l:'Y',name:'واي',ex:'yes',exAr:'أيوه'},{l:'Z',name:'زد',ex:'zoo',exAr:'حديقة حيوان'}
],
levels: [
{id:'a1', code:'A1', title:'مبتدئ — من الصفر', desc:'الحروف، التعريف بالنفس، الأرقام، الحياة اليومية', ready:true, units:[

/* ================= UNIT 1 ================= */
{id:'a1-u1', title:'البداية: الحروف والأصوات', icon:'🔤', tip:'كل يوم 10 دقايق أحسن من ساعتين مرة في الأسبوع.',
 lessons:[
 {id:'a1-u1-l1', title:'الحروف الإنجليزية الـ26', sub:'شكل الحرف واسمه', steps:[
  {t:'note', title:'قبل ما نبدأ', lead:'الإنجليزي بيتكتب بحروف، وكل حرف ليه اسم وليه صوت.',
   html:'<p>الحروف الإنجليزية <b>26 حرف</b>. كل حرف ليه شكل كبير (Capital) زي <span class="en">A</span> وشكل صغير (small) زي <span class="en">a</span>.</p><p>في أول الجملة وفي الأسماء بنكتب الحرف الكبير: <span class="en">Ahmed</span>، <span class="en">Egypt</span>.</p><p>في العربي عندنا معظم الأصوات دي، بس في 3 أصوات مش موجودة في العربي: <span class="en">P</span> و <span class="en">V</span> و <span class="en">TH</span>. هنشتغل عليهم في الدرس اللي جاي.</p>'},
  {t:'grammar', title:'جدول الحروف كامل', html:'<p>دوس على أي حرف في صفحة «الحروف والأصوات» تسمع كلمة بتبدأ بيه. دلوقتي بص على الجدول مرة واحدة من غير حفظ.</p>',
   table:{head:['الحرف','اسمه بالعربي','كلمة'],rows:[['A','إيه','apple'],['B','بي','book'],['C','سي','cat'],['D','دي','door'],['E','إي','egg'],['F','إف','fish'],['G','جي','go'],['H','إتش','house'],['I','آي','ice'],['J','چيه','job'],['K','كيه','key'],['L','إل','love'],['M','إم','milk'],['N','إن','name'],['O','أو','open'],['P','بي (بشفتين)','pen'],['Q','كيو','quick'],['R','آر','red'],['S','إس','sun'],['T','تي','tea'],['U','يو','up'],['V','في (بسنة)','van'],['W','دبليو','water'],['X','إكس','box'],['Y','واي','yes'],['Z','زد','zoo']]}},
  {t:'listen', q:'اسمع الحرف واختار اللي سمعته', audio:'B', options:['B','D','P','V'], answer:0, explain:'B اسمه «بي» بصوت الباء مع الشفتين.'},
  {t:'choice', q:'إيه أول حرف في كلمة book؟', qar:'book = كتاب', options:['b','d','p','g'], answer:0},
  {t:'listen', q:'اسمع الحرف واختار', audio:'S', options:['S','F','X','C'], answer:0},
  {t:'type', q:'اكتب الحرف الكبير اللي بيبدأ بيه اسم Egypt', qar:'مصر', answers:['E','e'], hint:'أول حرف بس'},
  {t:'match', pairs:[['cat','قطة'],['door','باب'],['fish','سمكة'],['milk','لبن']]},
  {t:'note', title:'خلاص؟', lead:'كده شفت الـ26 حرف.', html:'<p>مش مطلوب تحفظهم كلهم دلوقتي. الحروف هتتكرر في كل درس، وهتحفظها من الكلمات نفسها.</p>'}
 ]},
 {id:'a1-u1-l2', title:'أصوات صعبة: P و V و TH', sub:'الفروق اللي بتفرق في المعنى', steps:[
  {t:'note', title:'ليه الدرس ده مهم؟', lead:'لو نطقت P زي B، الكلمة بتتغير.',
   html:'<p><span class="en">P</span> بتطلع من الشفتين مع نَفَس قوي: <span class="en">pen</span>.</p><p><span class="en">B</span> الشفتين بتقفل من غير نَفَس: <span class="en">Ben</span>.</p><p><span class="en">V</span> الشفة تحت بتلمس السنان: <span class="en">van</span>. و<span class="en">F</span> نفس الوضع بس بنَفَس: <span class="en">fan</span>.</p><p><span class="en">TH</span> طرف اللسان بين السنان: <span class="en">think</span>، <span class="en">three</span>.</p>'},
  {t:'vocab', title:'كلمات بتوضح الفرق', items:[
    {en:'pen', ar:'قلم جاف', ex:'This is my pen.', exAr:'ده قلمي.'},
    {en:'Ben', ar:'اسم ولد (بن)', ex:'Ben is my friend.', exAr:'بن صاحبي.'},
    {en:'van', ar:'عربية نقل صغيرة', ex:'The van is white.', exAr:'العربية بيضة.'},
    {en:'fan', ar:'مروحة', ex:'The fan is on.', exAr:'المروحة شغالة.'},
    {en:'think', ar:'يفكر / يعتقد', ex:'I think it is good.', exAr:'أنا شايف إنه كويس.'},
    {en:'three', ar:'تلاتة', ex:'I have three books.', exAr:'عندي تلات كتب.'},
    {en:'tree', ar:'شجرة', ex:'The tree is big.', exAr:'الشجرة كبيرة.'}
  ]},
  {t:'listen', q:'اسمع الكلمة واختار الصح', audio:'pen', options:['pen','Ben'], answer:0, explain:'pen بحرف P: نَفَس قوي من الشفتين.'},
  {t:'listen', q:'اسمع الكلمة واختار الصح', audio:'three', options:['tree','three'], answer:1, explain:'three بتبدأ بصوت TH.'},
  {t:'choice', q:'انهي كلمة فيها صوت V؟', options:['fan','van','pen','tree'], answer:1},
  {t:'type', q:'اكتب كلمة «تلاتة» بالإنجليزي', qar:'3', answers:['three'], hint:'t + h + r + e + e'},
  {t:'order', q:'رتّب الجملة', qar:'عندي تلات كتب', words:['I','have','three','books'], answer:'I have three books'},
  {t:'note', title:'نصيحة نطق', lead:'متحاولش تنطق زي الأمريكي من أول يوم.', html:'<p>المهم إن الصوت يكون <b>واضح ومختلف</b> عن الصوت التاني. الباقي بييجي مع الوقت والسمع.</p>'}
 ]},
 {id:'a1-u1-l3', title:'أول جملة: This is a…', sub:'تعريف الحاجات حواليك', steps:[
  {t:'vocab', title:'حاجات حواليك', items:[
    {en:'book', ar:'كتاب', ex:'This is a book.', exAr:'ده كتاب.'},
    {en:'pen', ar:'قلم', ex:'This is a pen.', exAr:'ده قلم.'},
    {en:'phone', ar:'تليفون', ex:'This is my phone.', exAr:'ده تليفوني.'},
    {en:'key', ar:'مفتاح', ex:'This is the key.', exAr:'ده المفتاح.'},
    {en:'car', ar:'عربية', ex:'This is a car.', exAr:'دي عربية.'},
    {en:'house', ar:'بيت', ex:'This is my house.', exAr:'ده بيتي.'},
    {en:'water', ar:'ميّة', ex:'This is water.', exAr:'ده ميّة.'},
    {en:'door', ar:'باب', ex:'Open the door, please.', exAr:'افتح الباب لو سمحت.'}
  ]},
  {t:'grammar', title:'a / an / the', html:'<p>بنستخدم <b>a</b> قبل أي حاجة واحدة مش معروفة: <span class="en">a book</span>.</p><p>لو الكلمة بتبدأ بصوت متحرك (a, e, i, o, u) بنستخدم <b>an</b>: <span class="en">an apple</span>، <span class="en">an egg</span>.</p><p>لو الحاجة معروفة أو واحدة بس، بنستخدم <b>the</b>: <span class="en">the door</span>.</p>',
   examples:[{en:'This is a book.',ar:'ده كتاب.'},{en:'This is an egg.',ar:'دي بيضة.'},{en:'This is the key.',ar:'ده المفتاح.'}]},
  {t:'dialogue', title:'حوار قصير', lines:[
    {s:'A', en:'Hello! What is this?', ar:'أهلاً! ده إيه؟'},
    {s:'B', en:'This is a book.', ar:'ده كتاب.'},
    {s:'A', en:'And what is that?', ar:'وده إيه؟'},
    {s:'B', en:'That is a phone.', ar:'ده تليفون.'}
  ]},
  {t:'choice', q:'اختار: This is ___ apple.', options:['a','an','the'], answer:1, explain:'apple بتبدأ بصوت متحرك، فبنقول an apple.'},
  {t:'choice', q:'اختار: This is ___ pen.', options:['a','an'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'ده كتاب', words:['This','is','a','book'], answer:'This is a book'},
  {t:'type', q:'اكتب بالإنجليزي: ده ميّة', qar:'مية', answers:['this is water','This is water'], hint:'This is ...'},
  {t:'listen', q:'اسمع واختار الكلمة', audio:'phone', options:['phone','door','water'], answer:0}
 ]},
 {id:'a1-u1-quiz', title:'اختبار الوحدة 1', sub:'6 أسئلة على الحروف والأصوات', quiz:true, steps:[
  {t:'choice', q:'إيه أول حرف في كلمة water؟', options:['w','m','v','u'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'van', options:['fan','van'], answer:1},
  {t:'choice', q:'اختار: This is ___ egg.', options:['a','an','the'], answer:1},
  {t:'type', q:'اكتب كلمة «قلم» بالإنجليزي', answers:['pen'], hint:'3 حروف'},
  {t:'order', q:'رتّب الجملة', qar:'ده تليفوني', words:['This','is','my','phone'], answer:'This is my phone'},
  {t:'match', pairs:[['book','كتاب'],['key','مفتاح'],['house','بيت'],['water','مية']]}
 ]}
]},

/* ================= UNIT 2 ================= */
{id:'a1-u2', title:'التعريف بالنفس', icon:'🙋', tip:'اكتب تعريفك بنفسك 3 مرات بصوت عالي.',
 lessons:[
 {id:'a1-u2-l1', title:'Hello! My name is…', sub:'التحيات واسمك', steps:[
  {t:'vocab', title:'تحيات وكلمات مؤدبة', items:[
    {en:'hello', ar:'أهلاً', ex:'Hello, Ahmed!', exAr:'أهلاً يا أحمد!'},
    {en:'hi', ar:'أهلاً (أخف)', ex:'Hi, how are you?', exAr:'أهلاً، إزيك؟'},
    {en:'good morning', ar:'صباح الخير', ex:'Good morning, sir.', exAr:'صباح الخير يا فندم.'},
    {en:'good evening', ar:'مساء الخير', ex:'Good evening, Sara.', exAr:'مساء الخير يا سارة.'},
    {en:'goodbye', ar:'مع السلامة', ex:'Goodbye, see you!', exAr:'مع السلامة، أشوفك!'},
    {en:'please', ar:'لو سمحت', ex:'Water, please.', exAr:'ميّة لو سمحت.'},
    {en:'thank you', ar:'شكراً', ex:'Thank you very much.', exAr:'شكراً جزيلاً.'},
    {en:'sorry', ar:'آسف', ex:'Sorry, I am late.', exAr:'آسف، أنا اتأخرت.'}
  ]},
  {t:'grammar', title:'فعل الكينونة: am / is / are', html:'<p>في الإنجليزي لازم تحط فعل مع كل جملة. الفعل ده هو <b>to be</b> وبيتغير حسب الفاعل:</p><ul><li><span class="en">I am</span> = أنا</li><li><span class="en">you are</span> = أنت</li><li><span class="en">he is</span> / <span class="en">she is</span> = هو / هي</li><li><span class="en">we are</span> / <span class="en">they are</span> = إحنا / هم</li></ul><p>في الكلام بنختصر: <span class="en">I am</span> ← <span class="en">I\'m</span>، <span class="en">she is</span> ← <span class="en">she\'s</span>.</p>',
   table:{head:['الفاعل','الفعل','مثال'],rows:[['I','am','I am a teacher.'],['You','are','You are a student.'],['He','is','He is my friend.'],['She','is','She is Sara.'],['We','are','We are here.'],['They','are','They are from Egypt.']]}},
  {t:'dialogue', title:'أول لقاء', lines:[
    {s:'A', en:'Hello! My name is Ahmed.', ar:'أهلاً! اسمي أحمد.'},
    {s:'B', en:'Hi Ahmed. I am Sara.', ar:'أهلاً أحمد. أنا سارة.'},
    {s:'A', en:'Nice to meet you.', ar:'فرصة سعيدة.'},
    {s:'B', en:'Nice to meet you too.', ar:'فرصة سعيدة بيك كمان.'}
  ]},
  {t:'choice', q:'اختار: She ___ my sister.', options:['am','is','are'], answer:1},
  {t:'choice', q:'اختار: They ___ from Egypt.', options:['am','is','are'], answer:2},
  {t:'type', q:'كمّل: I ___ Ahmed.', qar:'أنا أحمد', answers:['am'], hint:'فعل واحد'},
  {t:'order', q:'رتّب الجملة', qar:'اسمي أحمد', words:['My','name','is','Ahmed'], answer:'My name is Ahmed'},
  {t:'listen', q:'اسمع واختار', audio:'Good morning', options:['Good morning','Good evening'], answer:0}
 ]},
 {id:'a1-u2-l2', title:'أنا من مصر وبشتغل…', sub:'البلد والسكن والشغل والسن', steps:[
  {t:'vocab', title:'كلمات التعريف', items:[
    {en:'from', ar:'من (بلد)', ex:'I am from Egypt.', exAr:'أنا من مصر.'},
    {en:'live', ar:'يعيش / يسكن', ex:'I live in Ismailia.', exAr:'أنا ساكن في الإسماعيلية.'},
    {en:'work', ar:'يشتغل', ex:'I work in a company.', exAr:'بشتغل في شركة.'},
    {en:'study', ar:'يدرس', ex:'I study English.', exAr:'بدرس إنجليزي.'},
    {en:'engineer', ar:'مهندس', ex:'He is an engineer.', exAr:'هو مهندس.'},
    {en:'teacher', ar:'مدرس', ex:'She is a teacher.', exAr:'هي مدرسة.'},
    {en:'student', ar:'طالب', ex:'I am a student.', exAr:'أنا طالب.'},
    {en:'city', ar:'مدينة', ex:'Cairo is a big city.', exAr:'القاهرة مدينة كبيرة.'}
  ]},
  {t:'grammar', title:'in / at / from', html:'<p><b>from</b> + بلد: <span class="en">I am from Egypt.</span></p><p><b>in</b> + مدينة أو بلد ساكن فيها: <span class="en">I live in Cairo.</span></p><p><b>at</b> + مكان محدد أو وقت: <span class="en">I am at home.</span> / <span class="en">at 7 o\'clock</span>.</p><p>السن: <span class="en">I am 29 years old.</span> (من غير كلمة years في الكلام السريع: <span class="en">I\'m 29.</span>)</p>',
   examples:[{en:'I am from Egypt.',ar:'أنا من مصر.'},{en:'I live in Ismailia.',ar:'ساكن في الإسماعيلية.'},{en:'I am 29 years old.',ar:'عندي 29 سنة.'},{en:'I work as a video editor.',ar:'بشتغل مونتير فيديو.'}]},
  {t:'choice', q:'اختار: I live ___ Cairo.', options:['from','in','at'], answer:1},
  {t:'choice', q:'اختار: She is ___ Egypt.', options:['from','in','at'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'أنا من مصر', words:['I','am','from','Egypt'], answer:'I am from Egypt'},
  {t:'type', q:'اكتب بالإنجليزي: أنا ساكن في القاهرة', qar:'I live in Cairo', answers:['i live in cairo','I live in Cairo'], hint:'I live in ...'},
  {t:'listen', q:'اسمع واختار الوظيفة', audio:'teacher', options:['teacher','engineer','student'], answer:0}
 ]},
 {id:'a1-u2-l3', title:'أسئلة التعريف', sub:'تسأل وتجاوب', steps:[
  {t:'grammar', title:'أهم 4 أسئلة', html:'<p>الأسئلة دي هتسمعها كل يوم في أي مقابلة أو تعارف:</p>',
   table:{head:['السؤال','المعنى','الجواب'],rows:[['What is your name?','اسمك إيه؟','My name is Ahmed.'],['Where are you from?','أنت منين؟','I am from Egypt.'],['How old are you?','عندك كام سنة؟','I am 29.'],['What do you do?','بتشتغل إيه؟','I am a video editor.']]}},
  {t:'note', title:'ملاحظة مهمة', lead:'ترتيب السؤال في الإنجليزي مختلف عن العربي.', html:'<p>بنبدأ بأداة السؤال (What / Where / How) وبعدها الفعل وبعدها الفاعل: <span class="en">Where are you from?</span></p><p>مش <span class="en">You are from where?</span> — ده ترتيب عربي مش إنجليزي.</p>'},
  {t:'dialogue', title:'حوار تعارف', lines:[
    {s:'A', en:'What is your name?', ar:'اسمك إيه؟'},
    {s:'B', en:'My name is Ahmed. And you?', ar:'اسمي أحمد. وأنت؟'},
    {s:'A', en:'I am Sara. Where are you from?', ar:'أنا سارة. أنت منين؟'},
    {s:'B', en:'I am from Egypt. I live in Ismailia.', ar:'أنا من مصر. ساكن في الإسماعيلية.'},
    {s:'A', en:'What do you do?', ar:'بتشتغل إيه؟'},
    {s:'B', en:'I am a video editor.', ar:'أنا مونتير فيديو.'}
  ]},
  {t:'order', q:'رتّب السؤال', qar:'اسمك إيه؟', words:['What','is','your','name'], answer:'What is your name'},
  {t:'choice', q:'___ are you from?', options:['What','Where','How'], answer:1},
  {t:'choice', q:'___ old are you?', options:['What','Where','How'], answer:2},
  {t:'type', q:'اكتب بالإنجليزي: بتشتغل إيه؟', qar:'What do you do?', answers:['what do you do','What do you do?'], hint:'What do you ...?'},
  {t:'listen', q:'اسمع السؤال واختار المعنى', audio:'Where are you from?', options:['اسمك إيه؟','أنت منين؟','عندك كام سنة؟'], answer:1}
 ]},
 {id:'a1-u2-quiz', title:'اختبار الوحدة 2', sub:'6 أسئلة على التعريف بالنفس', quiz:true, steps:[
  {t:'choice', q:'اختار: I ___ from Egypt.', options:['am','is','are'], answer:0},
  {t:'choice', q:'اختار: He ___ a teacher.', options:['am','is','are'], answer:1},
  {t:'order', q:'رتّب الجملة', qar:'هي من مصر', words:['She','is','from','Egypt'], answer:'She is from Egypt'},
  {t:'type', q:'اكتب بالإنجليزي: عندي 29 سنة', qar:'I am 29 years old', answers:['i am 29 years old','I am 29 years old','i am 29'], hint:'I am ... years old'},
  {t:'choice', q:'إزاي تسأل عن الشغل؟', options:['What do you do?','Where are you from?','How old are you?'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'Nice to meet you', options:['فرصة سعيدة','مع السلامة','صباح الخير'], answer:0}
 ]}
]},

/* ================= UNIT 3 ================= */
{id:'a1-u3', title:'الأرقام والوقت', icon:'🔢', tip:'عدّ من 1 لـ20 بصوت عالي كل يوم.',
 lessons:[
 {id:'a1-u3-l1', title:'الأرقام من 1 لـ100', sub:'العدد وطريقة نطقه', steps:[
  {t:'vocab', title:'الأرقام الأساسية', items:[
    {en:'one', ar:'واحد', ex:'I have one brother.', exAr:'عندي أخ واحد.'},
    {en:'two', ar:'اتنين', ex:'Two cups, please.', exAr:'كوبين لو سمحت.'},
    {en:'three', ar:'تلاتة'},{en:'four', ar:'أربعة'},{en:'five', ar:'خمسة'},
    {en:'six', ar:'ستة'},{en:'seven', ar:'سبعة'},{en:'eight', ar:'تمانية'},
    {en:'nine', ar:'تسعة'},{en:'ten', ar:'عشرة'}
  ]},
  {t:'grammar', title:'من 11 لـ100', html:'<p><b>11–20:</b> <span class="en">eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty</span></p><p><b>العشرات:</b> <span class="en">thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred</span></p><p>الأرقام المركبة بتتكتب بشرطة: <span class="en">twenty-one</span> = 21، <span class="en">thirty-five</span> = 35.</p>'},
  {t:'listen', q:'اسمع الرقم واختار', audio:'fifteen', options:['fifty','fifteen','five'], answer:1, explain:'fifteen = 15، fifty = 50. الفرق في النهاية.'},
  {t:'listen', q:'اسمع الرقم واختار', audio:'forty', options:['fourteen','forty','four'], answer:1},
  {t:'choice', q:'إيه الرقم 21 بالإنجليزي؟', options:['twenty-one','twelve-one','twenty-first'], answer:0},
  {t:'type', q:'اكتب الرقم 7 بالإنجليزي', answers:['seven'], hint:'s + e + v + e + n'},
  {t:'order', q:'رتّب الجملة', qar:'عندي تلات كتب', words:['I','have','three','books'], answer:'I have three books'},
  {t:'match', pairs:[['five','5'],['nine','9'],['twelve','12'],['thirty','30']]}
 ]},
 {id:'a1-u3-l2', title:'الأيام والشهور', sub:'in / on مع الوقت', steps:[
  {t:'vocab', title:'أيام الأسبوع', items:[
    {en:'Monday', ar:'الاتنين'},{en:'Tuesday', ar:'التلات'},{en:'Wednesday', ar:'الأربع'},{en:'Thursday', ar:'الخميس'},{en:'Friday', ar:'الجمعة'},{en:'Saturday', ar:'السبت'},{en:'Sunday', ar:'الأحد'}
  ]},
  {t:'vocab', title:'الشهور', items:[
    {en:'January', ar:'يناير'},{en:'February', ar:'فبراير'},{en:'March', ar:'مارس'},{en:'April', ar:'أبريل'},{en:'May', ar:'مايو'},{en:'June', ar:'يونيو'},{en:'July', ar:'يوليو'},{en:'August', ar:'أغسطس'},{en:'September', ar:'سبتمبر'},{en:'October', ar:'أكتوبر'},{en:'November', ar:'نوفمبر'},{en:'December', ar:'ديسمبر'}
  ]},
  {t:'grammar', title:'in / on / at مع الوقت', html:'<p><b>on</b> + يوم: <span class="en">on Monday</span>، <span class="en">on Friday</span>.</p><p><b>in</b> + شهر أو سنة: <span class="en">in December</span>، <span class="en">in 2026</span>.</p><p><b>at</b> + ساعة: <span class="en">at 7 o\'clock</span>.</p><p>لما تقول تاريخ: <span class="en">on the 8th of December</span>.</p>',
   examples:[{en:'My birthday is in December.',ar:'عيد ميلادي في ديسمبر.'},{en:'I work on Saturday.',ar:'بشتغل يوم السبت.'},{en:'The class is at 7 o\'clock.',ar:'الحصة الساعة 7.'}]},
  {t:'choice', q:'اختار: My birthday is ___ December.', options:['on','in','at'], answer:1},
  {t:'choice', q:'اختار: I have a meeting ___ Monday.', options:['on','in','at'], answer:0},
  {t:'type', q:'اكتب بالإنجليزي: يوم الجمعة', answers:['friday','Friday'], hint:'F...'},
  {t:'listen', q:'اسمع اليوم واختار', audio:'Wednesday', options:['Tuesday','Wednesday','Thursday'], answer:1}
 ]},
 {id:'a1-u3-l3', title:'الساعة: What time is it?', sub:'تسأل عن الوقت وتقول مواعيدك', steps:[
  {t:'vocab', title:'كلمات الوقت', items:[
    {en:'o\'clock', ar:'بالظبط (الساعة كام)', ex:'It is 7 o\'clock.', exAr:'الساعة 7 بالظبط.'},
    {en:'half past', ar:'والنص', ex:'It is half past 6.', exAr:'الساعة 6 والنص.'},
    {en:'quarter past', ar:'والربع', ex:'It is quarter past 5.', exAr:'الساعة 5 والربع.'},
    {en:'morning', ar:'الصبح', ex:'I wake up in the morning.', exAr:'بصحى الصبح.'},
    {en:'afternoon', ar:'بعد الضهر', ex:'I work in the afternoon.', exAr:'بشتغل بعد الضهر.'},
    {en:'evening', ar:'بالليل (بدري)', ex:'We eat in the evening.', exAr:'بناكل بالليل.'},
    {en:'early', ar:'بدري', ex:'I sleep early.', exAr:'بنام بدري.'},
    {en:'late', ar:'متأخر', ex:'Sorry, I am late.', exAr:'آسف، أنا اتأخرت.'}
  ]},
  {t:'grammar', title:'إزاي تقول الساعة', html:'<p><b>What time is it?</b> = الساعة كام؟</p><p><b>It is</b> + الرقم + <b>o\'clock</b>: <span class="en">It is 8 o\'clock.</span></p><p>والنص: <span class="en">half past 8</span> = 8:30. والربع: <span class="en">quarter past 8</span> = 8:15.</p><p>عشان تقول ميعادك: <span class="en">I start work at 9.</span></p>'},
  {t:'dialogue', title:'حوار: ميعاد', lines:[
    {s:'A', en:'What time is it now?', ar:'الساعة كام دلوقتي؟'},
    {s:'B', en:'It is half past 6.', ar:'الساعة 6 والنص.'},
    {s:'A', en:'What time do you start work?', ar:'بتبدأ شغل الساعة كام؟'},
    {s:'B', en:'I start at 8 o\'clock in the morning.', ar:'ببدأ الساعة 8 الصبح.'}
  ]},
  {t:'choice', q:'اختار: It is ___ 7 o\'clock.', options:['at','in','—'], answer:2, explain:'بنقول It is 7 o\'clock من غير حرف جر.'},
  {t:'choice', q:'إزاي تقول 6:30؟', options:['half past 6','quarter past 6','6 o\'clock'], answer:0},
  {t:'type', q:'اكتب بالإنجليزي: الساعة 9', answers:['it is 9 o clock','it is 9 o\'clock','It is 9 o\'clock','9 o clock'], hint:'It is 9 o...'},
  {t:'listen', q:'اسمع واختار', audio:'What time is it?', options:['الساعة كام؟','أنت منين؟','عندك كام سنة؟'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'ببدأ شغل الساعة 8', words:['I','start','work','at','8'], answer:'I start work at 8'}
 ]},
 {id:'a1-u3-quiz', title:'اختبار الوحدة 3', sub:'الأرقام والوقت', quiz:true, steps:[
  {t:'listen', q:'اسمع الرقم واختار', audio:'thirty', options:['thirteen','thirty','three'], answer:1},
  {t:'choice', q:'اختار: I was born ___ 1996.', options:['on','in','at'], answer:1},
  {t:'choice', q:'اختار: See you ___ Friday.', options:['on','in','at'], answer:0},
  {t:'type', q:'اكتب الرقم 12 بالإنجليزي', answers:['twelve'], hint:'t...'},
  {t:'order', q:'رتّب السؤال', qar:'الساعة كام؟', words:['What','time','is','it'], answer:'What time is it'},
  {t:'match', pairs:[['Sunday','الأحد'],['May','مايو'],['half past','والنص'],['early','بدري']]}
 ]}
]}
,

/* ================= UNIT 4 ================= */
{id:'a1-u4', title:'العائلة والناس', icon:'👨‍👩‍👧', tip:'قول أسماء أهلِك بالإنجليزي مرة كل يوم.',
 lessons:[
 {id:'a1-u4-l1', title:'أفراد العائلة', sub:'مين في عيلتك؟', steps:[
  {t:'vocab', title:'العيلة', items:[
    {en:'family', ar:'عيلة', ex:'My family is big.', exAr:'عيلتي كبيرة.'},
    {en:'father', ar:'أب', ex:'My father is a teacher.', exAr:'أبويا مدرس.'},
    {en:'mother', ar:'أم', ex:'My mother cooks well.', exAr:'أمي بتطبخ حلو.'},
    {en:'brother', ar:'أخ', ex:'I have two brothers.', exAr:'عندي أخين.'},
    {en:'sister', ar:'أخت', ex:'My sister is young.', exAr:'أختي صغيرة.'},
    {en:'son', ar:'ابن', ex:'He has one son.', exAr:'عنده ابن واحد.'},
    {en:'daughter', ar:'بنت', ex:'Her daughter is a student.', exAr:'بنتها طالبة.'},
    {en:'wife', ar:'مرات', ex:'She is my wife.', exAr:'دي مراتي.'},
    {en:'husband', ar:'جوز', ex:'He is her husband.', exAr:'ده جوزها.'},
    {en:'friend', ar:'صاحب', ex:'He is my friend.', exAr:'ده صاحبي.'}
  ]},
  {t:'grammar', title:'عندي / معايا', html:'<p><b>I have</b> = عندي. و<b>he has</b> / <b>she has</b> = عنده / عندها.</p><p>مع الجمع بنقول <b>have</b>: <span class="en">They have two sons.</span></p><p>عشان تقول عدد: <span class="en">I have two brothers.</span></p>',
   examples:[{en:'I have two brothers.',ar:'عندي أخين.'},{en:'She has one daughter.',ar:'عندها بنت واحدة.'},{en:'We have a small family.',ar:'إحنا عيلة صغيرة.'}]},
  {t:'choice', q:'اختار: She ___ two sisters.', options:['have','has'], answer:1},
  {t:'choice', q:'اختار: I ___ one brother.', options:['have','has'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'عندي أخين', words:['I','have','two','brothers'], answer:'I have two brothers'},
  {t:'type', q:'اكتب كلمة «أخت» بالإنجليزي', answers:['sister'], hint:'s...'},
  {t:'listen', q:'اسمع واختار', audio:'mother', options:['mother','brother','father'], answer:0},
  {t:'match', pairs:[['father','أب'],['sister','أخت'],['friend','صاحب'],['family','عيلة']]}
 ]},
 {id:'a1-u4-l2', title:'حاجتي وحاجتك: my / your / his / her', sub:'ضمائر الملكية', steps:[
  {t:'grammar', title:'ضمائر الملكية', html:'<p>بنحط الضمير قبل الحاجة عشان نقول إنها بتاعت مين:</p>',
   table:{head:['الضمير','المعنى','مثال'],rows:[['my','بتاعي','my phone'],['your','بتاعك','your book'],['his','بتاعه','his car'],['her','بتاعها','her name'],['our','بتاعنا','our house'],['their','بتاعهم','their son']]}},
  {t:'note', title:'طريقة تانية: s الملكية', lead:'اسم الشخص + s = بتاع الشخص ده', html:'<p><span class="en">Ahmed\'s phone</span> = تليفون أحمد.</p><p><span class="en">Sara\'s car</span> = عربية سارة.</p><p>وبتتنطق زي ما هي: «أحمدز فون».</p>'},
  {t:'vocab', title:'أمثلة', items:[
    {en:'my name', ar:'اسمي', ex:'My name is Ahmed.'},
    {en:'your phone', ar:'تليفونك', ex:'Where is your phone?'},
    {en:'his house', ar:'بيته', ex:'His house is near.'},
    {en:'her brother', ar:'أخوها', ex:'Her brother is a doctor.'}
  ]},
  {t:'choice', q:'اختار: This is ___ sister. (أختي)', options:['my','his','her'], answer:0},
  {t:'choice', q:'اختار: Sara loves ___ father. (أبوها)', options:['his','her','your'], answer:1},
  {t:'order', q:'رتّب الجملة', qar:'ده تليفون أحمد', words:['This','is','Ahmed\'s','phone'], answer:'This is Ahmed\'s phone'},
  {t:'type', q:'اكتب بالإنجليزي: اسمها سارة', qar:'Her name is Sara', answers:['her name is sara','Her name is Sara'], hint:'Her name ...'},
  {t:'listen', q:'اسمع واختار', audio:'This is my brother', options:['ده أخويا','ده صاحبي','دي أختي'], answer:0}
 ]},
 {id:'a1-u4-l3', title:'this / that / these / those + وصف الناس', sub:'قريب وبعيد وشكل الناس', steps:[
  {t:'grammar', title:'قريب ولا بعيد؟', html:'<p><b>this</b> = ده (قريب، واحد). <b>these</b> = دول (قريبين).</p><p><b>that</b> = ده (بعيد، واحد). <b>those</b> = دول (بعيدين).</p>',
   table:{head:['','قريب','بعيد'],rows:[['واحد','this','that'],['جمع','these','those']]}},
  {t:'vocab', title:'وصف الناس', items:[
    {en:'tall', ar:'طويل', ex:'My brother is tall.'},
    {en:'short', ar:'قصير', ex:'She is short.'},
    {en:'young', ar:'صغير في السن', ex:'He is young.'},
    {en:'old', ar:'كبير في السن', ex:'My father is old.'},
    {en:'nice', ar:'لطيف', ex:'She is very nice.'},
    {en:'funny', ar:'مضحك', ex:'My friend is funny.'},
    {en:'kind', ar:'طيب', ex:'He is kind.'},
    {en:'busy', ar:'مشغول', ex:'I am busy today.'}
  ]},
  {t:'choice', q:'اختار: ___ are my books. (دول بعيدين)', options:['this','these','those'], answer:2},
  {t:'choice', q:'اختار: He is ___. (طويل)', options:['tall','short','busy'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'أختي طويلة', words:['My','sister','is','tall'], answer:'My sister is tall'},
  {t:'type', q:'اكتب بالإنجليزي: هو طيب', answers:['he is kind','He is kind'], hint:'He is ...'},
  {t:'listen', q:'اسمع واختار', audio:'She is very funny', options:['هي مضحكة جداً','هي طويلة جداً','هي مشغولة جداً'], answer:0}
 ]},
 {id:'a1-u4-quiz', title:'اختبار الوحدة 4', sub:'العيلة والوصف', quiz:true, steps:[
  {t:'choice', q:'اختار: He ___ one son.', options:['have','has'], answer:1},
  {t:'choice', q:'اختار: ___ name is Sara. (اسمها)', options:['His','Her','My'], answer:1},
  {t:'type', q:'اكتب كلمة «صاحبي» بالإنجليزي', answers:['my friend'], hint:'my ...'},
  {t:'order', q:'رتّب الجملة', qar:'ده بيت أحمد', words:['This','is','Ahmed\'s','house'], answer:'This is Ahmed\'s house'},
  {t:'choice', q:'اختار: ___ is my mother. (قريبة)', options:['This','These','Those'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'My father is old', options:['أبويا كبير في السن','أبويا طويل','أبويا مشغول'], answer:0}
 ]}
]},

/* ================= UNIT 5 ================= */
{id:'a1-u5', title:'الروتين اليومي', icon:'⏰', tip:'احكي يومك بالإنجليزي قبل ما تنام.',
 lessons:[
 {id:'a1-u5-l1', title:'أفعالي كل يوم', sub:'من الصحيان للنوم', steps:[
  {t:'vocab', title:'أفعال اليوم', items:[
    {en:'wake up', ar:'أصحى', ex:'I wake up at 7.', exAr:'بصحى الساعة 7.'},
    {en:'get up', ar:'أقوم من السرير', ex:'I get up at 7:15.'},
    {en:'eat', ar:'آكل', ex:'I eat breakfast.'},
    {en:'drink', ar:'أشرب', ex:'I drink coffee.'},
    {en:'go', ar:'أروح', ex:'I go to work.'},
    {en:'work', ar:'أشتغل', ex:'I work from 9 to 5.'},
    {en:'study', ar:'أدرس', ex:'I study English every day.'},
    {en:'sleep', ar:'أنام', ex:'I sleep at 11.'},
    {en:'watch', ar:'أتفرج', ex:'I watch videos.'},
    {en:'pray', ar:'أصلي', ex:'I pray five times a day.'}
  ]},
  {t:'grammar', title:'ترتيب الجملة', html:'<p>الجملة الإنجليزية بتبدأ بالفاعل وبعدها الفعل: <b>I + eat + breakfast</b>.</p><p>مش <span class="en">Eat I breakfast</span>. الفاعل دايماً الأول.</p>',
   examples:[{en:'I wake up early.',ar:'بصحى بدري.'},{en:'I go to work at 9.',ar:'بروح الشغل الساعة 9.'},{en:'I sleep late.',ar:'بنام متأخر.'}]},
  {t:'order', q:'رتّب الجملة', qar:'أنا بصحى الساعة 7', words:['I','wake','up','at','7'], answer:'I wake up at 7'},
  {t:'choice', q:'اختار: I ___ coffee in the morning.', options:['drink','eat','sleep'], answer:0},
  {t:'type', q:'اكتب بالإنجليزي: أنا بدرس إنجليزي', answers:['i study english','I study English'], hint:'I study ...'},
  {t:'listen', q:'اسمع واختار', audio:'I go to work', options:['بروح الشغل','بنام','بصحى'], answer:0},
  {t:'match', pairs:[['wake up','أصحى'],['eat','آكل'],['sleep','أنام'],['work','أشتغل']]}
 ]},
 {id:'a1-u5-l2', title:'المضارع البسيط', sub:'بحكي عن حاجة بعملها كل يوم', steps:[
  {t:'grammar', title:'الفعل في المضارع البسيط', html:'<p>مع <b>I / you / we / they</b> الفعل بيفضل زي ما هو: <span class="en">I work</span>، <span class="en">they play</span>.</p><p>مع <b>he / she / it</b> بنزود <b>s</b> في آخر الفعل: <span class="en">he works</span>، <span class="en">she plays</span>.</p><p>النفي: <span class="en">I don\'t work</span> / <span class="en">he doesn\'t work</span>.</p><p>السؤال: <span class="en">Do you work?</span> / <span class="en">Does she work?</span></p>',
   table:{head:['الفاعل','مثال','النفي'],rows:[['I / you / we / they','I work','I don\'t work'],['he / she / it','He works','He doesn\'t work']]}},
  {t:'choice', q:'اختار: She ___ in a school.', options:['work','works'], answer:1},
  {t:'choice', q:'اختار: They ___ English every day.', options:['study','studies'], answer:0},
  {t:'choice', q:'اختار: He ___ like coffee.', options:['don\'t','doesn\'t'], answer:1},
  {t:'type', q:'كمّل: She ___ (work) at a hospital.', answers:['works'], hint:'زود حرف'},
  {t:'order', q:'رتّب السؤال', qar:'بتشتغل فين؟', words:['Where','do','you','work'], answer:'Where do you work'},
  {t:'listen', q:'اسمع واختار', audio:'He works every day', options:['هو بيشتغل كل يوم','هو مش بيشتغل','أنا بشتغل كل يوم'], answer:0}
 ]},
 {id:'a1-u5-l3', title:'always / sometimes / never', sub:'قد إيه بتعمل الحاجة؟', steps:[
  {t:'vocab', title:'ظروف التكرار', items:[
    {en:'always', ar:'دايماً', ex:'I always drink water.', exAr:'بشرب ميّة دايماً.'},
    {en:'usually', ar:'عادةً', ex:'I usually walk.', exAr:'بعادة بمشي.'},
    {en:'often', ar:'كتير', ex:'I often read.', exAr:'بقرا كتير.'},
    {en:'sometimes', ar:'أحياناً', ex:'I sometimes cook.', exAr:'أحياناً بطبخ.'},
    {en:'never', ar:'أبداً', ex:'I never smoke.', exAr:'مبدخنش أبداً.'},
    {en:'every day', ar:'كل يوم', ex:'I study every day.'}
  ]},
  {t:'note', title:'مكان الظرف', lead:'الظرف بييجي قبل الفعل الأساسي.', html:'<p><span class="en">I always drink coffee.</span> ✅</p><p><span class="en">I drink always coffee.</span> ❌</p><p>مع فعل <b>to be</b> بييجي بعده: <span class="en">I am always busy.</span></p>'},
  {t:'dialogue', title:'حوار: يومك', lines:[
    {s:'A', en:'What time do you wake up?', ar:'بتصحى الساعة كام؟'},
    {s:'B', en:'I usually wake up at 7.', ar:'عادة بصحى الساعة 7.'},
    {s:'A', en:'Do you study every day?', ar:'بتدرس كل يوم؟'},
    {s:'B', en:'Yes, I always study at night.', ar:'أيوه، بدرس دايماً بالليل.'}
  ]},
  {t:'choice', q:'اختار: I ___ drink coffee at night.', options:['always','never','usually'], answer:1, explain:'never = أبداً، وهي المنطقية هنا.'},
  {t:'order', q:'رتّب الجملة', qar:'بدرس دايماً بالليل', words:['I','always','study','at','night'], answer:'I always study at night'},
  {t:'type', q:'اكتب بالإنجليزي: أحياناً بطبخ', answers:['sometimes i cook','Sometimes I cook'], hint:'Sometimes ...'},
  {t:'listen', q:'اسمع واختار', audio:'I usually walk to work', options:['عادة بروح الشغل مشي','دايماً بروح الشغل بالعربية','أبداً مش بروح الشغل'], answer:0}
 ]},
 {id:'a1-u5-quiz', title:'اختبار الوحدة 5', sub:'الروتين والمضارع', quiz:true, steps:[
  {t:'choice', q:'اختار: He ___ at 8.', options:['wake up','wakes up'], answer:1},
  {t:'choice', q:'اختار: I ___ like tea.', options:['don\'t','doesn\'t'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'بروح الشغل الساعة 9', words:['I','go','to','work','at','9'], answer:'I go to work at 9'},
  {t:'type', q:'كمّل: She ___ (study) English.', answers:['studies'], hint:'y بتتحول'},
  {t:'choice', q:'اختار: I ___ read before I sleep.', options:['always','never','no'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'Do you work every day?', options:['بتشتغل كل يوم؟','بتدرس كل يوم؟','بتنام بدري؟'], answer:0}
 ]}
]},

/* ================= UNIT 6 ================= */
{id:'a1-u6', title:'الأكل والشرب', icon:'🍽️', tip:'اطلب أكلك بالإنجليزي وانت في الكافيه.',
 lessons:[
 {id:'a1-u6-l1', title:'أكل ومشرب', sub:'أهم كلمات المطبخ', steps:[
  {t:'vocab', title:'أكل', items:[
    {en:'bread', ar:'عيش', ex:'I eat bread every day.'},
    {en:'rice', ar:'رز', ex:'We eat rice with chicken.'},
    {en:'chicken', ar:'فراخ', ex:'I like chicken.'},
    {en:'fish', ar:'سمك', ex:'Fish is healthy.'},
    {en:'egg', ar:'بيضة', ex:'I eat two eggs.'},
    {en:'milk', ar:'لبن', ex:'I drink milk.'},
    {en:'water', ar:'ميّة', ex:'Water is important.'},
    {en:'coffee', ar:'قهوة', ex:'I drink coffee in the morning.'},
    {en:'tea', ar:'شاي', ex:'Tea with milk, please.'},
    {en:'fruit', ar:'فاكهة', ex:'I eat fruit every day.'}
  ]},
  {t:'grammar', title:'a / some', html:'<p>حاجة واحدة: <b>an egg</b>، <b>a sandwich</b>.</p><p>حاجات مش بتتعد: <b>some water</b>، <b>some rice</b>، <b>some bread</b>.</p><p>في السؤال والنفي: <b>any</b>: <span class="en">Do you have any water?</span> / <span class="en">I don\'t have any milk.</span></p>'},
  {t:'choice', q:'اختار: I want ___ water.', options:['a','some'], answer:1},
  {t:'choice', q:'اختار: I eat ___ egg every morning.', options:['a','an'], answer:1},
  {t:'type', q:'اكتب كلمة «فراخ» بالإنجليزي', answers:['chicken'], hint:'c...'},
  {t:'listen', q:'اسمع واختار', audio:'bread', options:['عيش','رز','لبن'], answer:0},
  {t:'match', pairs:[['rice','رز'],['fish','سمك'],['coffee','قهوة'],['fruit','فاكهة']]}
 ]},
 {id:'a1-u6-l2', title:'بحب / مش بحب', sub:'like و don\'t like', steps:[
  {t:'grammar', title:'like', html:'<p><b>I like</b> = بحب. <b>I don\'t like</b> = مش بحب.</p><p><b>Do you like…?</b> = بتحب…؟</p><p>مع he/she: <span class="en">She likes tea.</span> / <span class="en">She doesn\'t like coffee.</span></p>',
   examples:[{en:'I like fish, but I don\'t like eggs.',ar:'بحب السمك، بس مش بحب البيض.'},{en:'Do you like tea?',ar:'بتحب الشاي؟'},{en:'He likes coffee.',ar:'هو بيحب القهوة.'}]},
  {t:'choice', q:'اختار: She ___ tea.', options:['like','likes'], answer:1},
  {t:'choice', q:'اختار: I ___ like eggs.', options:['don\'t','doesn\'t'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'بحب القهوة بس مش بحب الشاي', words:['I','like','coffee','but','I','don\'t','like','tea'], answer:'I like coffee but I don\'t like tea'},
  {t:'type', q:'اكتب بالإنجليزي: بتحب السمك؟', qar:'Do you like fish?', answers:['do you like fish','Do you like fish?'], hint:'Do you ...?'},
  {t:'listen', q:'اسمع واختار', audio:'I don\'t like milk', options:['مش بحب اللبن','بحب اللبن','بشرب اللبن'], answer:0}
 ]},
 {id:'a1-u6-l3', title:'في الكافيه: Can I have…?', sub:'تطلب وتدفع', steps:[
  {t:'vocab', title:'كلمات الطلب', items:[
    {en:'menu', ar:'قائمة الأكل', ex:'Can I see the menu?'},
    {en:'Can I have…?', ar:'ممكن آخد…؟', ex:'Can I have a coffee?'},
    {en:'How much is it?', ar:'بكام؟', ex:'How much is this?'},
    {en:'bill', ar:'الحساب', ex:'The bill, please.'},
    {en:'water', ar:'ميّة', ex:'A glass of water, please.'},
    {en:'sandwich', ar:'ساندوتش', ex:'One chicken sandwich.'},
    {en:'please', ar:'لو سمحت', ex:'Coffee, please.'},
    {en:'thank you', ar:'شكراً', ex:'Thank you!'}
  ]},
  {t:'dialogue', title:'في الكافيه', lines:[
    {s:'A', en:'Hello! Can I have a coffee, please?', ar:'أهلاً! ممكن قهوة لو سمحت؟'},
    {s:'B', en:'Sure. Anything else?', ar:'أكيد. حاجة تانية؟'},
    {s:'A', en:'Yes, one chicken sandwich.', ar:'أيوه، ساندوتش فراخ.'},
    {s:'B', en:'That is 120 pounds.', ar:'ده 120 جنيه.'},
    {s:'A', en:'Here you are. Thank you!', ar:'اتفضل. شكراً!'}
  ]},
  {t:'choice', q:'إزاي تطلب قهوة بأدب؟', options:['Can I have a coffee, please?','Give me coffee.','I coffee.'], answer:0},
  {t:'order', q:'رتّب السؤال', qar:'بكام ده؟', words:['How','much','is','it'], answer:'How much is it'},
  {t:'type', q:'اكتب بالإنجليزي: الحساب لو سمحت', answers:['the bill please','The bill, please'], hint:'The bill ...'},
  {t:'listen', q:'اسمع واختار', audio:'Can I have a sandwich, please?', options:['ممكن ساندوتش لو سمحت؟','بكام الساندوتش؟','الحساب لو سمحت'], answer:0}
 ]},
 {id:'a1-u6-quiz', title:'اختبار الوحدة 6', sub:'الأكل والطلب', quiz:true, steps:[
  {t:'choice', q:'اختار: I want ___ rice.', options:['a','some'], answer:1},
  {t:'choice', q:'اختار: He ___ fish.', options:['like','likes'], answer:1},
  {t:'type', q:'اكتب كلمة «قهوة» بالإنجليزي', answers:['coffee'], hint:'c...'},
  {t:'order', q:'رتّب الجملة', qar:'ممكن ميّة لو سمحت', words:['Can','I','have','water','please'], answer:'Can I have water please'},
  {t:'choice', q:'اختار: I ___ like eggs.', options:['don\'t','doesn\'t'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'How much is it?', options:['بكام؟','إيه ده؟','فين ده؟'], answer:0}
 ]}
]},

/* ================= UNIT 7 ================= */
{id:'a1-u7', title:'البيت والأماكن', icon:'🏠', tip:'اوصف بيتك بصوت عالي: فيه إيه وفي أي أوضة.',
 lessons:[
 {id:'a1-u7-l1', title:'البيت والأوض', sub:'غرف وأثاث', steps:[
  {t:'vocab', title:'غرف البيت', items:[
    {en:'house', ar:'بيت', ex:'My house is small.'},
    {en:'room', ar:'أوضة', ex:'This is my room.'},
    {en:'kitchen', ar:'مطبخ', ex:'She is in the kitchen.'},
    {en:'bathroom', ar:'حمام', ex:'The bathroom is there.'},
    {en:'bedroom', ar:'أوضة نوم', ex:'My bedroom is big.'},
    {en:'living room', ar:'صالة', ex:'We watch TV in the living room.'},
    {en:'table', ar:'ترابيزة', ex:'The book is on the table.'},
    {en:'chair', ar:'كرسي', ex:'Sit on the chair.'},
    {en:'bed', ar:'سرير', ex:'My bed is near the window.'},
    {en:'window', ar:'شباك', ex:'Open the window, please.'}
  ]},
  {t:'choice', q:'اختار: I sleep in the ___.', options:['kitchen','bedroom','bathroom'], answer:1},
  {t:'choice', q:'اختار: We cook in the ___.', options:['kitchen','living room','bedroom'], answer:0},
  {t:'type', q:'اكتب كلمة «بيت» بالإنجليزي', answers:['house'], hint:'h...'},
  {t:'listen', q:'اسمع واختار', audio:'living room', options:['صالة','مطبخ','حمام'], answer:0},
  {t:'match', pairs:[['bed','سرير'],['table','ترابيزة'],['window','شباك'],['chair','كرسي']]}
 ]},
 {id:'a1-u7-l2', title:'there is / there are', sub:'فيه إيه في المكان؟', steps:[
  {t:'grammar', title:'فيه', html:'<p><b>There is</b> + واحد: <span class="en">There is a table in the room.</span></p><p><b>There are</b> + جمع: <span class="en">There are two chairs.</span></p><p>النفي: <span class="en">There isn\'t a TV.</span> / <span class="en">There aren\'t any books.</span></p><p>السؤال: <span class="en">Is there a bathroom?</span> / <span class="en">Are there any shops?</span></p>',
   table:{head:['حرف الجر','المعنى','مثال'],rows:[['in','جوّه','in the box'],['on','على','on the table'],['under','تحت','under the bed'],['next to','جنب','next to the door'],['behind','ورا','behind the house'],['in front of','قدام','in front of the shop']]}},
  {t:'choice', q:'اختار: ___ two windows in my room.', options:['There is','There are'], answer:1},
  {t:'choice', q:'اختار: The cat is ___ the table. (تحت)', options:['on','under','next to'], answer:1},
  {t:'order', q:'رتّب الجملة', qar:'فيه ترابيزة في الأوضة', words:['There','is','a','table','in','the','room'], answer:'There is a table in the room'},
  {t:'type', q:'اكتب بالإنجليزي: فيه كرسي جنب الباب', qar:'There is a chair next to the door', answers:['there is a chair next to the door','There is a chair next to the door'], hint:'There is a chair ...'},
  {t:'listen', q:'اسمع واختار', audio:'The phone is on the bed', options:['التليفون على السرير','التليفون تحت السرير','التليفون جنب السرير'], answer:0}
 ]},
 {id:'a1-u7-l3', title:'الاتجاهات: فين وروح فين؟', sub:'تسأل عن مكان وتوصّل حد', steps:[
  {t:'vocab', title:'كلمات المكان', items:[
    {en:'Where is…?', ar:'فين…؟', ex:'Where is the bank?'},
    {en:'near', ar:'قريب', ex:'The shop is near.'},
    {en:'far', ar:'بعيد', ex:'The airport is far.'},
    {en:'opposite', ar:'قصاد', ex:'The bank is opposite the café.'},
    {en:'turn left', ar:'خد شمال', ex:'Turn left at the corner.'},
    {en:'turn right', ar:'خد يمين', ex:'Turn right after the bank.'},
    {en:'go straight', ar:'امشي على طول', ex:'Go straight for 200 metres.'},
    {en:'street', ar:'شارع', ex:'This street is long.'}
  ]},
  {t:'dialogue', title:'تسأل عن مكان', lines:[
    {s:'A', en:'Excuse me, where is the bank?', ar:'لو سمحت، فين البنك؟'},
    {s:'B', en:'Go straight and turn left.', ar:'امشي على طول وخد شمال.'},
    {s:'A', en:'Is it far?', ar:'بعيد؟'},
    {s:'B', en:'No, it is near. Opposite the café.', ar:'لأ، قريب. قصاد الكافيه.'},
    {s:'A', en:'Thank you!', ar:'شكراً!'}
  ]},
  {t:'choice', q:'اختار: ___ is the hospital?', options:['Where','What','Who'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'امشي على طول وخد يمين', words:['Go','straight','and','turn','right'], answer:'Go straight and turn right'},
  {t:'type', q:'اكتب بالإنجليزي: البنك قريب', answers:['the bank is near','The bank is near'], hint:'The bank is ...'},
  {t:'listen', q:'اسمع واختار', audio:'Turn left at the corner', options:['خد شمال عند الناصية','خد يمين عند الناصية','امشي على طول'], answer:0}
 ]},
 {id:'a1-u7-quiz', title:'اختبار الوحدة 7', sub:'البيت والأماكن', quiz:true, steps:[
  {t:'choice', q:'اختار: ___ a bathroom in my house.', options:['There is','There are'], answer:0},
  {t:'choice', q:'اختار: The keys are ___ the table. (على)', options:['in','on','under'], answer:1},
  {t:'type', q:'اكتب كلمة «مطبخ» بالإنجليزي', answers:['kitchen'], hint:'k...'},
  {t:'order', q:'رتّب السؤال', qar:'فين البنك؟', words:['Where','is','the','bank'], answer:'Where is the bank'},
  {t:'choice', q:'اختار: The shop is ___ the café. (قصاد)', options:['opposite','under','in'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'Go straight', options:['امشي على طول','خد شمال','قف هنا'], answer:0}
 ]}
]},

/* ================= UNIT 8 ================= */
{id:'a1-u8', title:'التسوق والسفر', icon:'🛍️', tip:'جرّب تسأل عن سعر أي حاجة بالإنجليزي وانت بتشتري.',
 lessons:[
 {id:'a1-u8-l1', title:'التسوق والأسعار', sub:'بكام وفيه مقاس؟', steps:[
  {t:'vocab', title:'كلمات التسوق', items:[
    {en:'buy', ar:'يشتري', ex:'I want to buy a shirt.'},
    {en:'pay', ar:'يدفع', ex:'I pay by card.'},
    {en:'price', ar:'سعر', ex:'The price is good.'},
    {en:'expensive', ar:'غالي', ex:'This phone is expensive.'},
    {en:'cheap', ar:'رخيص', ex:'The tea is cheap.'},
    {en:'size', ar:'مقاس', ex:'What size do you wear?'},
    {en:'big', ar:'كبير', ex:'I need a big size.'},
    {en:'small', ar:'صغير', ex:'This is too small.'},
    {en:'money', ar:'فلوس', ex:'I don\'t have money.'},
    {en:'discount', ar:'خصم', ex:'Is there a discount?'}
  ]},
  {t:'dialogue', title:'في المحل', lines:[
    {s:'A', en:'How much is this shirt?', ar:'القميص ده بكام؟'},
    {s:'B', en:'It is 450 pounds.', ar:'بـ450 جنيه.'},
    {s:'A', en:'That is expensive. Do you have a cheaper one?', ar:'ده غالي. فيه أرخص؟'},
    {s:'B', en:'Yes, this one is 250.', ar:'أيوه، ده بـ250.'},
    {s:'A', en:'Good. I will take it.', ar:'تمام. هاخده.'}
  ]},
  {t:'choice', q:'اختار: This is too ___. I need a cheaper one.', options:['expensive','cheap','big'], answer:0},
  {t:'order', q:'رتّب السؤال', qar:'القميص ده بكام؟', words:['How','much','is','this','shirt'], answer:'How much is this shirt'},
  {t:'type', q:'اكتب بالإنجليزي: فيه خصم؟', answers:['is there a discount','Is there a discount?'], hint:'Is there ...?'},
  {t:'listen', q:'اسمع واختار', audio:'I will take it', options:['هاخده','مش عايزه','غالي أوي'], answer:0}
 ]},
 {id:'a1-u8-l2', title:'المواصلات والسفر', sub:'can / can\'t', steps:[
  {t:'vocab', title:'المواصلات', items:[
    {en:'bus', ar:'أتوبيس', ex:'I go by bus.'},
    {en:'train', ar:'قطر', ex:'The train is fast.'},
    {en:'taxi', ar:'تاكسي', ex:'Let\'s take a taxi.'},
    {en:'airport', ar:'مطار', ex:'The airport is far.'},
    {en:'station', ar:'محطة', ex:'Where is the station?'},
    {en:'ticket', ar:'تذكرة', ex:'One ticket, please.'},
    {en:'trip', ar:'رحلة', ex:'Have a good trip!'},
    {en:'travel', ar:'يسافر', ex:'I travel every year.'}
  ]},
  {t:'grammar', title:'can / can\'t', html:'<p><b>can</b> = يقدر / ممكن. <b>can\'t</b> = مش قادر.</p><p>بعد can الفعل بييجي من غير to: <span class="en">I can swim.</span> مش <span class="en">I can to swim</span>.</p><p>السؤال: <span class="en">Can you help me?</span> — <span class="en">Yes, I can.</span> / <span class="en">No, I can\'t.</span></p>',
   examples:[{en:'I can speak a little English.',ar:'أقدر أتكلم إنجليزي شوية.'},{en:'Can you help me?',ar:'ممكن تساعدني؟'},{en:'I can\'t come today.',ar:'مش هقدر أجي النهاردة.'}]},
  {t:'choice', q:'اختار: I ___ swim very well.', options:['can','can to','cans'], answer:0},
  {t:'choice', q:'اختار: She ___ come today.', options:['can\'t','don\'t can','not can'], answer:0},
  {t:'order', q:'رتّب الجملة', qar:'ممكن تساعدني؟', words:['Can','you','help','me'], answer:'Can you help me'},
  {t:'type', q:'اكتب بالإنجليزي: تذكرة واحدة لو سمحت', answers:['one ticket please','One ticket, please'], hint:'One ticket ...'},
  {t:'listen', q:'اسمع واختار', audio:'Where is the station?', options:['فين المحطة؟','فين المطار؟','بكام التذكرة؟'], answer:0}
 ]},
 {id:'a1-u8-l3', title:'مراجعة A1 الشاملة', sub:'كل اللي اتعلمته في تدريب واحد', steps:[
  {t:'note', title:'قبل الاختبار', lead:'دي مراجعة سريعة لكل حاجة مهمة في A1.', html:'<p>✔️ <b>to be</b>: I am / you are / he is.</p><p>✔️ <b>المضارع البسيط</b>: I work / he works.</p><p>✔️ <b>الملكية</b>: my / your / his / her + s.</p><p>✔️ <b>a / an / some</b> و <b>there is / there are</b>.</p><p>✔️ <b>الأسئلة</b>: What / Where / How much / Can you…?</p>'},
  {t:'choice', q:'اختار: She ___ from Egypt.', options:['am','is','are'], answer:1},
  {t:'choice', q:'اختار: I ___ coffee every morning.', options:['drinks','drink'], answer:1},
  {t:'order', q:'رتّب الجملة', qar:'أنا ساكن في الإسماعيلية', words:['I','live','in','Ismailia'], answer:'I live in Ismailia'},
  {t:'type', q:'اكتب بالإنجليزي: فيه مطبخ صغير', qar:'There is a small kitchen', answers:['there is a small kitchen','There is a small kitchen'], hint:'There is ...'},
  {t:'choice', q:'اختار: ___ you help me, please?', options:['Can','Do','Are'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'How much is this?', options:['بكام ده؟','إيه ده؟','فين ده؟'], answer:0},
  {t:'match', pairs:[['expensive','غالي'],['ticket','تذكرة'],['kitchen','مطبخ'],['always','دايماً']]}
 ]},
 {id:'a1-u8-quiz', title:'اختبار A1 النهائي', sub:'8 أسئلة على المستوى كله', quiz:true, steps:[
  {t:'choice', q:'اختار: They ___ my friends.', options:['am','is','are'], answer:2},
  {t:'choice', q:'اختار: He ___ to work by bus.', options:['go','goes'], answer:1},
  {t:'order', q:'رتّب السؤال', qar:'بتصحى الساعة كام؟', words:['What','time','do','you','wake','up'], answer:'What time do you wake up'},
  {t:'type', q:'اكتب بالإنجليزي: اسمها سارة', answers:['her name is sara','Her name is Sara'], hint:'Her name ...'},
  {t:'choice', q:'اختار: I want ___ water, please.', options:['a','some','an'], answer:1},
  {t:'choice', q:'اختار: ___ a bank near here?', options:['Is there','There is','Are there'], answer:0},
  {t:'listen', q:'اسمع واختار', audio:'Can I have the bill, please?', options:['ممكن الحساب لو سمحت؟','بكام الحساب؟','فين الحساب؟'], answer:0},
  {t:'type', q:'اكتب بالإنجليزي: أنا من مصر', answers:['i am from egypt','I am from Egypt'], hint:'I am ...'}
 ]}
]}
]},

{id:'a2', code:'A2', title:'أساسي', desc:'الماضي، المستقبل، السفر، الشغل والمكالمات', ready:false, units:[]},
{id:'b1', code:'B1', title:'متوسط', desc:'مواقف الحياة، إبداء الرأي، الإيميلات والمحادثات', ready:false, units:[]},
{id:'b2', code:'B2', title:'متوسط عالي', desc:'مناقشات، أخبار، كتابة واضحة ومفصلة', ready:false, units:[]},
{id:'c1', code:'C1', title:'متقدم', desc:'طلاقة، مصطلحات، لغة الشغل والأكاديميا', ready:false, units:[]}
]
};
