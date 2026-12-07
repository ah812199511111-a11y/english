# -*- coding: utf-8 -*-
"""Field vocabulary for Ahmed's own world: video editing, filming, social media."""
import json

TRACKS = [
 dict(id='in-edit', cover='🎬', title='المونتاج', titleAr='Video editing', level='b1',
   intro='كلمات الشغل الحقيقية في المونتاج — من التايم لاين لحد التصدير',
   terms=[
     ('timeline','التايم لاين','Drag the clip to the timeline.','اسحب المقطع على التايم لاين.'),
     ('cut','قطع','Make a clean cut here.','اعمل قطع نضيف هنا.'),
     ('trim','يقص','Trim the start of the clip.','اقص بداية المقطع.'),
     ('transition','انتقال','Use a simple transition.','استخدم انتقال بسيط.'),
     ('footage','المادة المصورة','The footage is too dark.','المادة المصورة غامقة أوي.'),
     ('b-roll','مشاهد مساندة','Add b-roll over the voice.','حط مشاهد مساندة على الصوت.'),
     ('subtitle','ترجمة مكتوبة','Add Arabic subtitles.','حط ترجمة عربية.'),
     ('render','يعالج/يصدّر','It takes ten minutes to render.','المعالجة بتاخد عشر دقايق.'),
     ('export','يصدّر','Export in 1080p.','صدّر بجودة 1080.'),
     ('sequence','تسلسل','Create a new sequence.','اعمل تسلسل جديد.'),
     ('keyframe','كيف فريم','Animate it with keyframes.','حركها بالكيف فريم.'),
     ('sync','يزامن','Sync the audio with the video.','زامن الصوت مع الصورة.')],
   phrases=[('drag and drop','اسحب وحط'), ('cut on the beat','اقطع على الإيقاع'), ('render in the background','صدّر في الخلفية')]),

 dict(id='in-film', cover='📹', title='التصوير', titleAr='Filming', level='b1',
   intro='كلمات الكاميرا والإضاءة والصوت',
   terms=[
     ('shot','لقطة','Start with a wide shot.','ابدأ بلقطة واسعة.'),
     ('angle','زاوية','A low angle makes him look strong.','الزاوية المنخفضة بتخليه يبان قوي.'),
     ('framing','تأطير','The framing is too tight.','التأطير ضيق أوي.'),
     ('lighting','إضاءة','The lighting is soft.','الإضاءة ناعمة.'),
     ('tripod','ترايبود','Put the camera on a tripod.','حط الكاميرا على ترايبود.'),
     ('handheld','باليد','Handheld feels more real.','التصوير باليد حاسس أكتر واقعية.'),
     ('focus','تركيز','Pull focus slowly.','اسحب التركيز بالراحة.'),
     ('take','محاولة تصوير','That was take three.','دي كانت المحاولة التالتة.'),
     ('scene','مشهد','We shot the scene twice.','صورنا المشهد مرتين.'),
     ('lens','عدسة','A 50mm lens is enough.','عدسة 50 كفاية.'),
     ('microphone','ميكروفون','The microphone is not connected.','الميكروفون مش متوصل.'),
     ('backup','نسخة احتياطية','Always keep a backup.','دايماً خلي نسخة احتياطية.')],
   phrases=[('roll camera','شغّل الكاميرا'), ('that is a wrap','خلصنا التصوير'), ('check the audio','اتأكد من الصوت')]),

 dict(id='in-social', cover='📱', title='السوشيال ميديا', titleAr='Social media', level='b1',
   intro='كلمات النشر والوصول والتفاعل',
   terms=[
     ('hook','الخطاف','The first three seconds are the hook.','أول تلات ثواني هم الخطاف.'),
     ('thumbnail','الصورة المصغرة','A clear thumbnail gets clicks.','الصورة المصغرة الواضحة بتجيب كليكات.'),
     ('caption','التعليق المكتوب','Write a short caption.','اكتب تعليق قصير.'),
     ('hashtag','هاشتاج','Use three hashtags only.','استخدم تلات هاشتاجات بس.'),
     ('engagement','تفاعل','Engagement doubled this week.','التفاعل اتضاعف الأسبوع ده.'),
     ('reach','وصول','Our reach is growing.','الوصول بتاعنا بيكبر.'),
     ('algorithm','الخوارزمية','The algorithm likes consistency.','الخوارزمية بتحب الاستمرارية.'),
     ('trend','ترند','Do not follow every trend.','متتبعش كل ترند.'),
     ('reel','ريل','This reel got ten thousand views.','الريل ده خد عشرة آلاف مشاهدة.'),
     ('story','ستوري','Post a story today.','انشر ستوري النهاردة.'),
     ('brand','براند','The brand voice is friendly.','صوت البراند ودود.'),
     ('schedule','يجدول','Schedule the post for eight.','جدول البوست الساعة تمانية.')],
   phrases=[('call to action','دعوة لتفاعل'), ('post consistently','انشر باستمرار'), ('go viral','ينتشر بسرعة')]),
]

js = "/* interest / field vocabulary */\nwindow.INTERESTS = " + json.dumps(TRACKS, ensure_ascii=False) + ";\n"
open('/home/sandbox/english/assets/data-interests.js', 'w').write(js)
print('tracks', len(TRACKS), 'terms', sum(len(t['terms']) for t in TRACKS), 'phrases', sum(len(t['phrases']) for t in TRACKS))
