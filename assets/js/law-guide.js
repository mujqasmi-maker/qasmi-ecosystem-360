/* ============================================================
   assets/js/law-guide.js
   Country-law guidance layer for the Mirath calculator.
   IMPORTANT: this layer is kept SEPARATE from the Shariah calculation.
   It never changes the shares; it only shows what the chosen country's law
   adds or does differently, with a source and a verification status.

   How to add/edit:
     - A country   -> add one object to LAW_COUNTRIES (+ its items in LAW_ITEMS, + name in LAW_UI.country)
     - A new rule  -> add one object to LAW_ITEMS with  c:['PK',...]  (or 'ALL')
     - Status      -> 'v' verified from an official/primary page, 'p' partly verified, 'u' not verified yet
     - When a mufti/lawyer confirms an item, change its status and `checked` date only.
   Depends on: lang.js (T / current language). Loads after calculators.js.
   ============================================================ */
const LAW_CHECKED = '2026-11-29';

const LAW_COUNTRIES = [
  { id:'',   sub:null },
  { id:'PK', sub:null },
  { id:'BD', sub:null },
  { id:'IN', sub:null },
  { id:'AE', sub:['ad','dxb','oth'] }          // UAE: the emirate matters
];

const LAW_UI = {
  en:{ title:"Country law guidance", pick:"Country law (optional)", none:"— none —", emirate:"Emirate",
       v:"Verified", p:"Partly verified", u:"Not yet verified", src:"Source", checked:"checked", relevant:"Relevant to your case",
       sep:"This legal layer is separate from the Shariah calculation above and does not change the shares. Laws change; confirm with a qualified lawyer of the country before acting.",
       country:{PK:"Pakistan",BD:"Bangladesh",IN:"India",AE:"United Arab Emirates"},
       sub:{ad:"Abu Dhabi",dxb:"Dubai",oth:"Other emirates"} },
  ur:{ title:"ملکی قانونی رہنمائی", pick:"ملکی قانون (اختیاری)", none:"— کوئی نہیں —", emirate:"امارت",
       v:"تصدیق شدہ", p:"جزوی تصدیق", u:"ابھی تصدیق باقی", src:"ماخذ", checked:"جانچ", relevant:"آپ کے معاملے سے متعلق",
       sep:"یہ قانونی حصہ اوپر کے شرعی حساب سے الگ ہے اور حصوں کو نہیں بدلتا۔ قوانین بدلتے رہتے ہیں؛ عمل سے پہلے متعلقہ ملک کے مستند وکیل سے تصدیق کریں۔",
       country:{PK:"پاکستان",BD:"بنگلہ دیش",IN:"ہندوستان",AE:"متحدہ عرب امارات"},
       sub:{ad:"ابوظہبی",dxb:"دبئی",oth:"دیگر امارات"} },
  bn:{ title:"দেশীয় আইনি দিকনির্দেশনা", pick:"দেশের আইন (ঐচ্ছিক)", none:"— নেই —", emirate:"আমিরাত",
       v:"যাচাইকৃত", p:"আংশিক যাচাইকৃত", u:"এখনো যাচাই হয়নি", src:"সূত্র", checked:"যাচাই", relevant:"আপনার বিষয়ের সাথে প্রাসঙ্গিক",
       sep:"এই আইনি অংশ উপরের শরয়ি হিসাব থেকে আলাদা এবং অংশ বদলায় না। আইন বদলায়; পদক্ষেপের আগে সংশ্লিষ্ট দেশের যোগ্য আইনজীবীর সাথে যাচাই করুন।",
       country:{PK:"পাকিস্তান",BD:"বাংলাদেশ",IN:"ভারত",AE:"সংযুক্ত আরব আমিরাত"},
       sub:{ad:"আবুধাবি",dxb:"দুবাই",oth:"অন্যান্য আমিরাত"} },
  hi:{ title:"देश के क़ानून की रहनुमाई", pick:"देश का क़ानून (वैकल्पिक)", none:"— कोई नहीं —", emirate:"अमीरात",
       v:"तस्दीक़शुदा", p:"आंशिक तस्दीक़", u:"अभी तस्दीक़ बाक़ी", src:"स्रोत", checked:"जाँच", relevant:"आपके मामले से संबंधित",
       sep:"यह क़ानूनी हिस्सा ऊपर के शरई हिसाब से अलग है और हिस्सों को नहीं बदलता। क़ानून बदलते रहते हैं; अमल से पहले उस देश के मुस्तनद वकील से तस्दीक़ करें।",
       country:{PK:"पाकिस्तान",BD:"बांग्लादेश",IN:"भारत",AE:"संयुक्त अरब अमीरात"},
       sub:{ad:"अबू धाबी",dxb:"दुबई",oth:"दूसरी अमीरात"} }
};

/* ---------- the rules (one object each) ---------- */
const LAW_ITEMS = [
 { id:'order', c:['ALL'], st:'p',
   src:[['Banuri 144205201218','https://www.banuri.edu.pk/readquestion/144205201218/08-01-2021'],['Deoband 602842','https://darulifta-deoband.com/home/ur/inheritance-will/602842']],
   t:{ en:"Order of rights on the estate: reasonable burial costs, then debts, then a valid bequest (up to one third), then the heirs' shares. A bequest to an heir needs the other heirs' consent after the death. Most countries' Muslim-law courts follow this order; the exact legal procedure differs by country.",
       ur:"ترکے پر حقوق کی ترتیب: مناسب تجہیز و تکفین، پھر قرض، پھر جائز وصیت (ایک تہائی تک)، پھر ورثاء کے حصے۔ وارث کے لیے وصیت کے لیے وفات کے بعد دوسرے ورثاء کی رضامندی ضروری ہے۔ زیادہ تر ممالک کی عدالتیں یہی ترتیب مانتی ہیں؛ عدالتی طریقۂ کار ہر ملک کا الگ ہے۔",
       bn:"সম্পত্তির ওপর অধিকারের ক্রম: যুক্তিসঙ্গত দাফন-কাফন খরচ, তারপর ঋণ, তারপর বৈধ অসিয়ত (এক-তৃতীয়াংশ পর্যন্ত), তারপর ওয়ারিশদের অংশ। ওয়ারিশের জন্য অসিয়তে মৃত্যুর পর অন্য ওয়ারিশদের সম্মতি লাগে। বেশিরভাগ দেশের আদালত এই ক্রম মানে; আইনি প্রক্রিয়া দেশভেদে আলাদা।",
       hi:"तरके पर हक़ों की तरतीब: मुनासिब तजहीज़-ओ-तकफ़ीन, फिर क़र्ज़, फिर जायज़ वसीयत (एक तिहाई तक), फिर वारिसों के हिस्से। वारिस के लिए वसीयत में मौत के बाद दूसरे वारिसों की रज़ामंदी चाहिए। ज़्यादातर मुल्कों की अदालतें यही तरतीब मानती हैं; अदालती तरीक़ा हर मुल्क का अलग है।" } },

 { id:'pk_s4', c:['PK','BD'], st:'p', when:'orphan',
   src:[['Express Tribune (Supreme Court, March 2022)','https://tribune.com.pk/story/2346240/entertainment'],['National Assembly of Pakistan (text)','https://www.na.gov.pk/uploads/documents/61caf954a4751_165.pdf']],
   t:{ en:"Muslim Family Laws Ordinance 1961, section 4: if a son or daughter dies before the deceased, that child's children who are alive at the time of death take the share their parent would have received. This differs from the classical Hanafi calculation above, where a living son excludes a grandson. The Supreme Court of Pakistan (2022) held it covers grandchildren only, not great-grandchildren. Applies in Pakistan; the ordinance was also retained in Bangladesh, which should be confirmed with a Bangladeshi lawyer.",
       ur:"مسلم عائلی قوانین آرڈیننس 1961، دفعہ 4: اگر بیٹا یا بیٹی مورث سے پہلے فوت ہو جائے تو اس کے وہ بچے جو مورث کی وفات کے وقت زندہ ہوں، اپنے والد/والدہ کا حصہ پاتے ہیں۔ یہ اوپر کے کلاسیکی حنفی حساب سے مختلف ہے جس میں زندہ بیٹا پوتے کو محروم کر دیتا ہے۔ سپریم کورٹ پاکستان (2022) کے مطابق یہ صرف پوتے/نواسوں تک ہے، پڑپوتوں تک نہیں۔ پاکستان میں نافذ ہے؛ بنگلہ دیش میں بھی یہ آرڈیننس برقرار ہے، جس کی تصدیق بنگلہ دیشی وکیل سے کریں۔",
       bn:"মুসলিম পারিবারিক আইন অধ্যাদেশ ১৯৬১, ধারা ৪: পুত্র বা কন্যা মৃতের আগে মারা গেলে, মৃতের মৃত্যুর সময় জীবিত সেই সন্তানের সন্তানেরা তাদের পিতা/মাতার প্রাপ্য অংশ পায়। এটি উপরের ক্লাসিক্যাল হানাফি হিসাব থেকে ভিন্ন, যেখানে জীবিত পুত্র পৌত্রকে বঞ্চিত করে। পাকিস্তানের সুপ্রিম কোর্ট (২০২২) বলেছে এটি কেবল নাতি-নাতনি পর্যন্ত, প্রপৌত্র পর্যন্ত নয়। পাকিস্তানে কার্যকর; বাংলাদেশেও অধ্যাদেশটি বহাল আছে, যা বাংলাদেশি আইনজীবীর কাছে যাচাই করুন।",
       hi:"मुस्लिम फ़ैमिली लॉज़ ऑर्डिनेंस 1961, दफ़ा 4: अगर बेटा या बेटी मुरिस से पहले मर जाए तो उसके वो बच्चे जो मुरिस की वफ़ात के वक़्त ज़िंदा हों, अपने वालिद/वालिदा का हिस्सा पाते हैं। यह ऊपर के क्लासिकल हनफ़ी हिसाब से अलग है जिसमें ज़िंदा बेटा पोते को महरूम कर देता है। पाकिस्तान की सुप्रीम कोर्ट (2022) के मुताबिक़ यह सिर्फ़ पोते/नवासों तक है, परपोतों तक नहीं। पाकिस्तान में लागू है; बांग्लादेश में भी यह अध्यादेश बरक़रार है, इसकी तस्दीक़ बांग्लादेशी वकील से करें।" } },

 { id:'pk_fsc', c:['PK'], st:'p', when:'orphan',
   src:[['Express Tribune (Supreme Court, March 2022)','https://tribune.com.pk/story/2346240/entertainment']],
   t:{ en:"Reported status (2022): the Federal Shariat Court declared section 4 contrary to Islamic injunctions, but that decision is stayed while an appeal is pending. The current position must be checked with a Pakistani lawyer.",
       ur:"اطلاع کے مطابق (2022): وفاقی شرعی عدالت نے دفعہ 4 کو اسلامی احکام کے خلاف قرار دیا، مگر اپیل زیرِ سماعت ہونے کی وجہ سے وہ فیصلہ معطل ہے۔ موجودہ صورتِ حال کسی پاکستانی وکیل سے معلوم کریں۔",
       bn:"প্রতিবেদন অনুযায়ী (২০২২): ফেডারেল শরিয়ত কোর্ট ধারা ৪ কে ইসলামি বিধানের পরিপন্থী ঘোষণা করেছে, তবে আপিল বিচারাধীন থাকায় সেই রায় স্থগিত। বর্তমান অবস্থা পাকিস্তানি আইনজীবীর কাছে যাচাই করুন।",
       hi:"रिपोर्ट के मुताबिक़ (2022): फ़ेडरल शरीअत कोर्ट ने दफ़ा 4 को इस्लामी अहकाम के ख़िलाफ़ क़रार दिया, मगर अपील ज़ेरे-समाअत होने से वह फ़ैसला मुअत्तल है। मौजूदा सूरत किसी पाकिस्तानी वकील से मालूम करें।" } },

 { id:'pk_proc', c:['PK'], st:'u',
   src:[],
   t:{ en:"Practical steps (not yet verified): heirs usually need a Family Registration Certificate / succession certificate for bank accounts and a mutation (inteqal) in the land revenue record for land. Confirm the current procedure locally.",
       ur:"عملی مراحل (ابھی تصدیق باقی): بینک اکاؤنٹس کے لیے عموماً فیملی رجسٹریشن سرٹیفکیٹ/وراثتی سرٹیفکیٹ اور زمین کے لیے محکمۂ مال کے ریکارڈ میں انتقال درکار ہوتا ہے۔ موجودہ طریقۂ کار مقامی طور پر تصدیق کریں۔",
       bn:"ব্যবহারিক ধাপ (এখনো যাচাই হয়নি): ব্যাংক হিসাবের জন্য সাধারণত পারিবারিক নিবন্ধন সনদ/উত্তরাধিকার সনদ এবং জমির জন্য ভূমি রেকর্ডে ইনতিকাল (নামজারি) লাগে। বর্তমান পদ্ধতি স্থানীয়ভাবে যাচাই করুন।",
       hi:"अमली मराहिल (अभी तस्दीक़ बाक़ी): बैंक अकाउंट के लिए आम तौर पर फ़ैमिली रजिस्ट्रेशन सर्टिफ़िकेट/वारिसाना सर्टिफ़िकेट और ज़मीन के लिए रेवेन्यू रिकॉर्ड में इंतक़ाल दरकार होता है। मौजूदा तरीक़ा मक़ामी तौर पर तस्दीक़ करें।" } },

 { id:'bd_shariat', c:['BD'], st:'p',
   src:[['bdlaws: Muslim Personal Law (Shariat) Application Act 1937, section 2','https://bdlaws.minlaw.gov.bd/act-print-173/section-print-21540.html']],
   t:{ en:"For Muslims, the rule of decision in questions of intestate succession is Muslim Personal Law (Shariat). The printed text on the Bangladesh laws site contains an exception for agricultural land; whether this still operates in practice, and how land is inherited, must be confirmed with a Bangladeshi lawyer. Non-Muslims follow their own personal laws.",
       ur:"مسلمانوں کے لیے بلا وصیت وراثت کے مسائل میں فیصلے کا معیار مسلم پرسنل لا (شریعت) ہے۔ بنگلہ دیش کی قانونی ویب سائٹ کے متن میں زرعی زمین کا استثنا درج ہے؛ یہ آج عملاً کس طرح لاگو ہے اور زمین کی وراثت کیسے ہوتی ہے، یہ بنگلہ دیشی وکیل سے تصدیق کریں۔ غیر مسلموں پر ان کے اپنے ذاتی قوانین لاگو ہیں۔",
       bn:"মুসলিমদের ক্ষেত্রে ওসিয়তহীন উত্তরাধিকারের প্রশ্নে সিদ্ধান্তের মানদণ্ড মুসলিম ব্যক্তিগত আইন (শরীয়ত)। বাংলাদেশের আইন ওয়েবসাইটের মুদ্রিত পাঠে কৃষিজমির একটি ব্যতিক্রম আছে; এটি বাস্তবে এখন কীভাবে কার্যকর এবং জমির উত্তরাধিকার কীভাবে হয়, তা বাংলাদেশি আইনজীবীর কাছে যাচাই করুন। অমুসলিমদের জন্য তাদের নিজস্ব ব্যক্তিগত আইন।",
       hi:"मुसलमानों के लिए बिना वसीयत विरासत के मसाइल में फ़ैसले का मेयार मुस्लिम पर्सनल लॉ (शरीअत) है। बांग्लादेश की क़ानूनी वेबसाइट के मतन में खेती की ज़मीन का इस्तिस्ना दर्ज है; यह आज अमली तौर पर कैसे लागू है और ज़मीन की विरासत कैसे होती है, इसकी तस्दीक़ बांग्लादेशी वकील से करें। ग़ैर-मुस्लिमों पर उनके अपने निजी क़ानून लागू हैं।" } },

 { id:'in_shariat', c:['IN'], st:'p',
   src:[['Muslim Personal Law (Shariat) Application Act 1937 (text)','https://mahilaayog.up.gov.in/pdf/Muslim-Personal-Law-Shariat-Application-Act-1937.pdf']],
   t:{ en:"The Muslim Personal Law (Shariat) Application Act, 1937 makes Muslim personal law the rule of decision for Muslims in matters including intestate succession. The statute's coverage of agricultural land, and any state-specific rules, must be checked with a lawyer of the relevant state.",
       ur:"مسلم پرسنل لا (شریعت) ایپلی کیشن ایکٹ 1937 کے تحت مسلمانوں کے لیے بلا وصیت وراثت سمیت کئی معاملات میں فیصلے کا معیار مسلم پرسنل لا ہے۔ زرعی زمین کا حکم اور ریاستی خصوصی قواعد متعلقہ ریاست کے وکیل سے معلوم کریں۔",
       bn:"মুসলিম পার্সোনাল ল (শরিয়ত) অ্যাপ্লিকেশন অ্যাক্ট, ১৯৩৭ অনুযায়ী ওসিয়তহীন উত্তরাধিকারসহ বিভিন্ন বিষয়ে মুসলিমদের ক্ষেত্রে মুসলিম ব্যক্তিগত আইনই সিদ্ধান্তের মানদণ্ড। কৃষিজমির বিধান ও রাজ্যভিত্তিক বিশেষ নিয়ম সংশ্লিষ্ট রাজ্যের আইনজীবীর কাছে যাচাই করুন।",
       hi:"मुस्लिम पर्सनल लॉ (शरीअत) एप्लीकेशन एक्ट 1937 के तहत मुसलमानों के लिए बिना वसीयत विरासत समेत कई मामलों में फ़ैसले का मेयार मुस्लिम पर्सनल लॉ है। खेती की ज़मीन का हुक्म और रियासती ख़ास क़वाइद मुतअल्लिक़ा रियासत के वकील से मालूम करें।" } },

 { id:'in_orphan', c:['IN'], st:'u', when:'orphan',
   src:[],
   t:{ en:"Not yet verified: in India there is no statute like Pakistan's section 4 that I could confirm; the classical Hanafi rule (a living son excludes the grandson) is generally applied. A gift or a bequest (up to one third) during life is the usual route to provide for orphaned grandchildren. Confirm with an Indian lawyer.",
       ur:"ابھی تصدیق باقی: ہندوستان میں پاکستان کی دفعہ 4 جیسا کوئی قانون میں تصدیق نہیں کر سکا؛ عموماً کلاسیکی حنفی اصول (زندہ بیٹا پوتے کو محروم کرتا ہے) لاگو ہوتا ہے۔ یتیم پوتوں کے لیے عام راستہ زندگی میں ہبہ یا وصیت (ایک تہائی تک) ہے۔ ہندوستانی وکیل سے تصدیق کریں۔",
       bn:"এখনো যাচাই হয়নি: ভারতে পাকিস্তানের ধারা ৪-এর মতো কোনো আইন আমি নিশ্চিত করতে পারিনি; সাধারণত ক্লাসিক্যাল হানাফি নিয়ম (জীবিত পুত্র পৌত্রকে বঞ্চিত করে) প্রযোজ্য। এতিম নাতিদের জন্য সাধারণ পথ জীবদ্দশায় হেবা বা অসিয়ত (এক-তৃতীয়াংশ পর্যন্ত)। ভারতীয় আইনজীবীর সাথে যাচাই করুন।",
       hi:"अभी तस्दीक़ बाक़ी: भारत में पाकिस्तान की दफ़ा 4 जैसा कोई क़ानून मैं तस्दीक़ नहीं कर सका; आम तौर पर क्लासिकल हनफ़ी उसूल (ज़िंदा बेटा पोते को महरूम करता है) लागू होता है। यतीम पोतों के लिए आम रास्ता ज़िंदगी में हिबा या वसीयत (एक तिहाई तक) है। भारतीय वकील से तस्दीक़ करें।" } },

 { id:'ae_2005', c:['AE'], st:'p',
   src:[['UAE Federal Law No. 28 of 2005 (Article 334 text)','https://equalitynow.org/resource/uncategorised/uae_federal_law_no_28_of_2005_of_the_uae_personal_affairs_law/']],
   t:{ en:"Muslims in the UAE are governed by the Federal Personal Status Law (Federal Law No. 28 of 2005), which sets Islamic shares (for example Article 334: a male takes twice a female where sons and daughters, or brothers and sisters, inherit together). Which articles cover wills and any obligatory bequest for orphaned grandchildren is not yet verified here.",
       ur:"متحدہ عرب امارات میں مسلمانوں پر وفاقی قانونِ شخصی حیثیت (وفاقی قانون نمبر 28 سنہ 2005) لاگو ہے جو شرعی حصے مقرر کرتا ہے (مثلاً دفعہ 334: بیٹوں اور بیٹیوں یا بھائیوں اور بہنوں کے ساتھ ہونے پر مرد کو عورت سے دوگنا)۔ وصیت اور یتیم پوتوں کی کسی لازمی وصیت کی دفعات کون سی ہیں، یہ یہاں ابھی تصدیق شدہ نہیں۔",
       bn:"সংযুক্ত আরব আমিরাতে মুসলিমদের ক্ষেত্রে ফেডারেল ব্যক্তিগত অবস্থা আইন (ফেডারেল আইন নং ২৮, ২০০৫) প্রযোজ্য, যা শরয়ি অংশ নির্ধারণ করে (যেমন ধারা ৩৩৪: পুত্র-কন্যা বা ভাই-বোন একসাথে থাকলে পুরুষ নারীর দ্বিগুণ পায়)। অসিয়ত ও এতিম নাতিদের বাধ্যতামূলক অসিয়ত বিষয়ক ধারা কোনগুলো তা এখানে এখনো যাচাই হয়নি।",
       hi:"संयुक्त अरब अमीरात में मुसलमानों पर फ़ेडरल क़ानून-ए-शख़्सी हैसियत (फ़ेडरल लॉ नं. 28, 2005) लागू है जो शरई हिस्से तय करता है (मसलन दफ़ा 334: बेटों-बेटियों या भाइयों-बहनों के साथ होने पर मर्द को औरत से दोगुना)। वसीयत और यतीम पोतों की किसी लाज़िमी वसीयत की दफ़ाएँ कौन सी हैं, यह यहाँ अभी तस्दीक़शुदा नहीं।" } },

 { id:'ae_nonmuslim', c:['AE'], st:'p',
   src:[['Federal Decree-Law No. 41 of 2022 (UAE Ministry of Justice)','https://elaws.moj.gov.ae/UAE-MOJ_LC-En/00_PERSONAL%20STATUS/UAE-LC-EN_2022-10-03_00041_Markait.html']],
   t:{ en:"For non-Muslims, the UAE has a separate law (Federal Decree-Law No. 41 of 2022) with different, equal-share rules. This Mirath calculator is only for Muslims and does not apply to that law.",
       ur:"غیر مسلموں کے لیے متحدہ عرب امارات میں الگ قانون (وفاقی فرمان قانون نمبر 41 سنہ 2022) ہے جس کے قواعد مختلف اور برابر حصوں والے ہیں۔ یہ میراث کیلکولیٹر صرف مسلمانوں کے لیے ہے اور اس قانون پر لاگو نہیں۔",
       bn:"অমুসলিমদের জন্য আমিরাতে আলাদা আইন (ফেডারেল ডিক্রি-আইন নং ৪১, ২০২২) আছে, যার নিয়ম ভিন্ন ও সমান অংশের। এই মিরাস ক্যালকুলেটর কেবল মুসলিমদের জন্য, ওই আইনে প্রযোজ্য নয়।",
       hi:"ग़ैर-मुस्लिमों के लिए अमीरात में अलग क़ानून (फ़ेडरल डिक्री-लॉ नं. 41, 2022) है जिसके क़वाइद अलग और बराबर हिस्सों वाले हैं। यह मीरास कैलकुलेटर सिर्फ़ मुसलमानों के लिए है और उस क़ानून पर लागू नहीं।" } },

 { id:'ae_ad', c:['AE'], sub:'ad', st:'u', src:[],
   t:{ en:"Not yet verified: Abu Dhabi has its own court system and procedures (including for non-Muslim family matters). Check with the Abu Dhabi courts or a local lawyer about where and how an estate is registered.",
       ur:"ابھی تصدیق باقی: ابوظہبی کا اپنا عدالتی نظام اور طریقۂ کار ہے (بشمول غیر مسلم خاندانی معاملات)۔ ترکہ کہاں اور کیسے رجسٹر ہوتا ہے، یہ ابوظہبی کی عدالتوں یا مقامی وکیل سے معلوم کریں۔",
       bn:"এখনো যাচাই হয়নি: আবুধাবির নিজস্ব আদালত ব্যবস্থা ও পদ্ধতি আছে (অমুসলিম পারিবারিক বিষয়সহ)। সম্পত্তি কোথায় ও কীভাবে নিবন্ধিত হয়, তা আবুধাবির আদালত বা স্থানীয় আইনজীবীর কাছে জানুন।",
       hi:"अभी तस्दीक़ बाक़ी: अबू धाबी का अपना अदालती निज़ाम और तरीक़ा है (ग़ैर-मुस्लिम ख़ानदानी मामलों समेत)। तरका कहाँ और कैसे रजिस्टर होता है, यह अबू धाबी की अदालतों या मक़ामी वकील से मालूम करें।" } },

 { id:'ae_dxb', c:['AE'], sub:'dxb', st:'u', src:[],
   t:{ en:"Not yet verified: Dubai has its own court procedures and wills services (including DIFC wills for non-Muslims). Check with the Dubai Courts or a local lawyer.",
       ur:"ابھی تصدیق باقی: دبئی کے اپنے عدالتی طریقے اور وصیت کی خدمات ہیں (بشمول غیر مسلموں کے لیے DIFC وصیت)۔ دبئی کورٹس یا مقامی وکیل سے معلوم کریں۔",
       bn:"এখনো যাচাই হয়নি: দুবাইয়ের নিজস্ব আদালত-পদ্ধতি ও উইল সেবা আছে (অমুসলিমদের জন্য DIFC উইলসহ)। দুবাই কোর্ট বা স্থানীয় আইনজীবীর কাছে জানুন।",
       hi:"अभी तस्दीक़ बाक़ी: दुबई के अपने अदालती तरीक़े और वसीयत की ख़िदमात हैं (ग़ैर-मुस्लिमों के लिए DIFC वसीयत समेत)। दुबई कोर्ट्स या मक़ामी वकील से मालूम करें।" } }
];

/* ---------- state + helpers ---------- */
const LAW = { country:'', sub:'' };
const LAW_KEY = 'qasmi_law_country';
function lawLang(){ const l = (document.getElementById('htmlRoot') && document.getElementById('htmlRoot').lang) || 'en'; return LAW_UI[l] ? l : 'en'; }
function lawT(k){ return (LAW_UI[lawLang()][k] !== undefined) ? LAW_UI[lawLang()][k] : LAW_UI.en[k]; }
function lawLoad(){ try{ const s = JSON.parse(localStorage.getItem(LAW_KEY) || 'null'); if(s){ LAW.country = s.country || ''; LAW.sub = s.sub || ''; } }catch(e){} }
function lawSave(){ try{ localStorage.setItem(LAW_KEY, JSON.stringify(LAW)); }catch(e){} }

/* does the case trigger an item's `when` condition? */
function lawWhen(w, input){
  if(!w) return false;
  if(w === 'orphan') return (input.sSons>0 || input.sDaughters>0 || input.dSon>0 || input.dDaughter>0);   // grandchildren present
  return false;
}

/* ---------- selector bar ---------- */
function lawBuild(){
  const box = document.getElementById('lawBar'); if(!box) return;
  const c = LAW_COUNTRIES.find(x => x.id === LAW.country) || LAW_COUNTRIES[0];
  const opts = LAW_COUNTRIES.map(x => `<option value="${x.id}" ${x.id===LAW.country?'selected':''}>${x.id ? lawT('country')[x.id] : lawT('none')}</option>`).join('');
  const subSel = (c.sub) ? `<select id="lawSub" onchange="lawSetSub(this.value)" class="bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20">
      <option value="">${lawT('emirate')}…</option>${c.sub.map(s => `<option value="${s}" ${s===LAW.sub?'selected':''}>${lawT('sub')[s]}</option>`).join('')}</select>` : '';
  box.innerHTML = `<div class="flex flex-wrap items-center gap-2 text-xs"><span class="text-[var(--gold)]"><i class="fa-solid fa-scale-balanced"></i> ${lawT('pick')}</span>
    <select id="lawCountry" onchange="lawSetCountry(this.value)" class="bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20">${opts}</select>${subSel}</div>`;
}
function lawSetCountry(v){ LAW.country = v; LAW.sub = ''; lawSave(); lawBuild(); }
function lawSetSub(v){ LAW.sub = v; lawSave(); }
function lawOnLang(){ lawBuild(); }

/* ---------- result block (called by calculators.js after the Shariah result) ---------- */
function lawGuideHtml(input){
  if(!LAW.country) return '';
  const lg = lawLang();
  const items = LAW_ITEMS.filter(i => (i.c.includes('ALL') || i.c.includes(LAW.country)) && (!i.sub || i.sub === LAW.sub));
  if(!items.length) return '';
  const colour = { v:'text-emerald-300', p:'text-amber-300', u:'text-red-300' };
  const rows = items.map(i => {
    const rel = lawWhen(i.when, input) ? `<span class="text-[var(--gold)] font-bold"><i class="fa-solid fa-triangle-exclamation"></i> ${lawT('relevant')}</span> · ` : '';
    const links = (i.src || []).map(s => `<a href="${s[1]}" target="_blank" rel="noopener" class="underline">${s[0]}</a>`).join(' · ');
    return `<li class="mb-2">${rel}${i.t[lg] || i.t.en}
      <div class="text-[10px] text-[var(--ink-dim)]"><span class="${colour[i.st]}">● ${lawT(i.st)}</span> · ${lawT('checked')} ${LAW_CHECKED}${links ? ' · ' + lawT('src') + ': ' + links : ''}</div></li>`;
  }).join('');
  return `<div class="mt-3 pt-2 border-t border-white/10 text-[11px] leading-relaxed text-[var(--ink-dim)]">
    <strong class="text-[var(--gold)]"><i class="fa-solid fa-scale-balanced"></i> ${lawT('title')} — ${lawT('country')[LAW.country]}</strong>
    <ul class="mt-1 list-none">${rows}</ul><div class="italic">${lawT('sep')}</div></div>`;
}

document.addEventListener('DOMContentLoaded', () => { lawLoad(); lawBuild(); });
