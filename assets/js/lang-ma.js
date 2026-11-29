/* ============================================================
   assets/js/lang-ma.js
   Words for the Mirath "By assets (in kind)" mode.
   Depends on: lang.js. Load right after lang-ui.js.
   Written languages: en, ur, bn, hi. Every other language shows English
   until its block is added here (just copy the en block and translate).
   Unit NAMES (acre, katha, tola...) are inside mirath-assets.js (MA_UNITS).
   ============================================================ */
const MA_ROWS = {
en:{ x_head:"Excluded heirs and why:", x_son:"excluded by a son (or son's son), who is nearer in the male line.", x_father:"excluded by the father.", x_dada:"excluded by the grandfather (Imam Abu Hanifa's position; Sahibayn differ).", x_mother:"excluded by the mother (a paternal grandmother is also excluded by the father).", x_dd:"two or more daughters already take the 2/3, and there is no son's son to make her a residuary.", x_fbro:"excluded by the full brother.", x_fsis:"excluded by full sister(s) who already take their share or the residue.", x_desc:"excluded by a descendant, the father or the grandfather.", x_gen:"receives no share in this combination.", disc_t:"Shariah & legal note:", disc:"This calculator is only preliminary arithmetic guidance. Its results are not a final ruling or fatwa. For your actual case, confirm all heirs, debts, bequests and ownership, and consult qualified muftis or experts in the science of inheritance (ilm al-fara'id); for legal matters consult a qualified lawyer of your country.", rest:"Only part of the estate could be assigned: the remaining {p}% has no heir among those selected. It goes to distant relatives (dhawil-arham) or Bayt al-Mal; some later Hanafi scholars allow returning it to the spouse when no relative exists — ask a qualified mufti.",
 mode_value:"By value (money)", mode_assets:"By assets (in kind)",
 hint:"Write the estate as it is — land, gold, cash, animals — in your own units. No prices needed. Every heir's share comes out in the same units.",
 region:"Region / unit set", r_gen:"General", r_bd:"Bangladesh", r_pk:"Pakistan", r_in:"India",
 add:"Add asset", t_land:"Land", t_building:"House / building", t_gold:"Gold", t_silver:"Silver", t_cash:"Cash / bank", t_livestock:"Livestock", t_produce:"Crops / produce", t_other:"Other",
 qty:"Quantity", unit:"Unit", name_ph:"Name / note (optional)", remove:"Remove",
 ded_title:"Before division", debts:"Debts + funeral costs (money amount)", bequest:"Bequest (wasiyyat) — % of estate, max 33.33",
 units_title:"Unit values (edit or add your own)", units_note:"Regional units such as bigha and katha differ from place to place. Check the value for your area and edit it; your values are saved on this device.",
 sqft_eq:"sq ft in one", gram_eq:"grams in one", add_unit:"Add unit", unit_name_ph:"Unit name (e.g. Bigha)", reset:"Reset", chain:"Show land breakdown in",
 e_assets:"Add at least one asset with a quantity.", share:"Share", each:"each", group:"group total",
 indiv:"Cannot be divided physically — sell and divide the price, or settle by mutual agreement.",
 debts_over:"Debts are more than the cash entered — the remaining amount must be paid by selling other property.",
 bq_cap:"Bequest cannot exceed one third (33.33%) — it was reduced to 33.33%.", bq_line:"Bequest (wasiyyat) to non-heirs",
 after:"Assets after debts and bequest", approx:"approximate — check for your area", persons:"persons" },
ur:{ x_head:"محروم ورثاء اور وجہ:", x_son:"بیٹے (یا پوتے) کی وجہ سے محروم، کیونکہ وہ مذکر نسل میں قریب ہے۔", x_father:"باپ کی وجہ سے محروم۔", x_dada:"دادا کی وجہ سے محروم (امام ابو حنیفہؒ کا قول؛ صاحبین کا اختلاف ہے)۔", x_mother:"ماں کی وجہ سے محروم (دادی باپ کی وجہ سے بھی محروم ہوتی ہے)۔", x_dd:"دو یا زیادہ بیٹیاں 2/3 لے چکی ہیں اور پوتا نہیں جو اسے عصبہ بنائے۔", x_fbro:"سگے بھائی کی وجہ سے محروم۔", x_fsis:"سگی بہن/بہنوں کی وجہ سے محروم، جو اپنا حصہ یا باقی لے چکی ہیں۔", x_desc:"اولاد، باپ یا دادا کی وجہ سے محروم۔", x_gen:"اس صورت میں کوئی حصہ نہیں بنتا۔", disc_t:"شرعی و قانونی وضاحت:", disc:"یہ کیلکولیٹر صرف ابتدائی حسابی رہنمائی کے لیے ہے۔ اس کے نتائج کو حتمی شرعی فیصلہ یا فتویٰ نہ سمجھا جائے۔ اپنے مخصوص معاملے کی مکمل تفصیل کے ساتھ مزید تصدیق اور حتمی رہنمائی کے لیے مستند مفتیانِ کرام یا ماہرینِ علم الفرائض سے رابطہ فرمائیں؛ قانونی معاملات کے لیے اپنے ملک کے مستند قانونی ماہر سے رجوع کریں۔", rest:"ترکے کا صرف ایک حصہ تقسیم ہو سکا: باقی {p}% کا منتخب وارثوں میں کوئی مستحق نہیں۔ وہ ذوی الارحام یا بیت المال کو جاتا ہے؛ بعض متاخرین حنفی علماء کسی رشتہ دار کی عدم موجودگی میں زوجین پر رد کی اجازت دیتے ہیں — مستند مفتی سے رجوع کریں۔",
 mode_value:"رقم کے حساب سے", mode_assets:"جنس کے حساب سے (اصل چیزیں)",
 hint:"ترکہ جیسا ہے ویسا لکھیں — زمین، سونا، نقد، جانور — اپنی اپنی اکائی میں۔ قیمت لکھنا ضروری نہیں۔ ہر وارث کا حصہ بھی اسی اکائی میں آئے گا۔",
 region:"علاقہ / اکائیوں کا سیٹ", r_gen:"عمومی", r_bd:"بنگلہ دیش", r_pk:"پاکستان", r_in:"ہندوستان",
 add:"چیز شامل کریں", t_land:"زمین", t_building:"مکان / عمارت", t_gold:"سونا", t_silver:"چاندی", t_cash:"نقد / بینک", t_livestock:"جانور", t_produce:"فصل / پیداوار", t_other:"دیگر",
 qty:"مقدار", unit:"اکائی", name_ph:"نام / نوٹ (اختیاری)", remove:"ہٹائیں",
 ded_title:"تقسیم سے پہلے", debts:"قرض + تجہیز و تکفین (رقم)", bequest:"وصیت — ترکے کا فیصد، زیادہ سے زیادہ 33.33",
 units_title:"اکائیوں کی قدریں (بدلیں یا اپنی شامل کریں)", units_note:"بیگھا، کٹھا وغیرہ علاقائی اکائیاں ہر جگہ مختلف ہوتی ہیں۔ اپنے علاقے کی قدر دیکھ کر درست کر لیں؛ آپ کی قدریں اسی ڈیوائس پر محفوظ رہتی ہیں۔",
 sqft_eq:"ایک میں مربع فٹ", gram_eq:"ایک میں گرام", add_unit:"اکائی شامل کریں", unit_name_ph:"اکائی کا نام (مثلاً بیگھا)", reset:"اصل قدر", chain:"زمین کی تفصیل اس طرح دکھائیں",
 e_assets:"کم از کم ایک چیز مقدار کے ساتھ شامل کریں۔", share:"حصہ", each:"ہر ایک", group:"گروہ کا کل",
 indiv:"یہ چیز عملاً تقسیم نہیں ہو سکتی — بیچ کر قیمت بانٹیں یا باہمی رضامندی سے صلح کر لیں۔",
 debts_over:"قرض درج کردہ نقد سے زیادہ ہے — باقی رقم دوسری جائیداد بیچ کر ادا کرنی ہو گی۔",
 bq_cap:"وصیت ایک تہائی (33.33%) سے زیادہ نہیں ہو سکتی — اسے 33.33% کر دیا گیا۔", bq_line:"غیر وارث کے لیے وصیت",
 after:"قرض اور وصیت کے بعد کی چیزیں", approx:"اندازاً — اپنے علاقے میں تصدیق کریں", persons:"افراد" },
bn:{ x_head:"বঞ্চিত ওয়ারিশ ও কারণ:", x_son:"পুত্র (বা পৌত্র) নিকটতর হওয়ায় বঞ্চিত।", x_father:"পিতার কারণে বঞ্চিত।", x_dada:"দাদার কারণে বঞ্চিত (ইমাম আবু হানিফার মত; সাহিবাইনের ভিন্নমত আছে)।", x_mother:"মায়ের কারণে বঞ্চিত (পিতার কারণেও দাদি বঞ্চিত হয়)।", x_dd:"দুই বা ততোধিক কন্যা ২/৩ নিয়ে নিয়েছে এবং আসাবা বানানোর মতো পৌত্র নেই।", x_fbro:"সহোদর ভাইয়ের কারণে বঞ্চিত।", x_fsis:"সহোদরা বোনের কারণে বঞ্চিত, যারা নিজের অংশ বা অবশিষ্ট নিয়েছে।", x_desc:"সন্তান, পিতা বা দাদার কারণে বঞ্চিত।", x_gen:"এই অবস্থায় কোনো অংশ নেই।", disc_t:"শরয়ি ও আইনি ঘোষণা:", disc:"এই ক্যালকুলেটর কেবল প্রাথমিক হিসাবের দিকনির্দেশনা। এর ফলাফলকে চূড়ান্ত শরয়ি সিদ্ধান্ত বা ফতোয়া মনে করবেন না। আপনার নির্দিষ্ট বিষয়ের পূর্ণ বিবরণসহ যাচাই ও চূড়ান্ত দিকনির্দেশনার জন্য নির্ভরযোগ্য মুফতি বা ইলমুল ফারায়েজের বিশেষজ্ঞের সাথে যোগাযোগ করুন; আইনি বিষয়ে নিজ দেশের যোগ্য আইনজীবীর পরামর্শ নিন।", rest:"সম্পত্তির কেবল একটি অংশ বণ্টন করা গেছে: বাকি {p}%-এর জন্য নির্বাচিতদের মধ্যে কোনো ওয়ারিস নেই। তা যাবিল-আরহাম বা বায়তুল মালে যায়; পরবর্তী কিছু হানাফি আলেম কোনো আত্মীয় না থাকলে স্বামী/স্ত্রীকে ফেরত দেওয়ার অনুমতি দেন — যোগ্য মুফতির পরামর্শ নিন।",
 mode_value:"মূল্য অনুযায়ী (টাকা)", mode_assets:"সম্পদ অনুযায়ী (আসল জিনিস)",
 hint:"সম্পত্তি যেমন আছে তেমন লিখুন — জমি, সোনা, নগদ, পশু — নিজের এককে। দাম লেখা লাগবে না। প্রত্যেক ওয়ারিসের অংশও একই এককে আসবে।",
 region:"অঞ্চল / এককের সেট", r_gen:"সাধারণ", r_bd:"বাংলাদেশ", r_pk:"পাকিস্তান", r_in:"ভারত",
 add:"সম্পদ যোগ করুন", t_land:"জমি", t_building:"বাড়ি / ইমারত", t_gold:"সোনা", t_silver:"রুপা", t_cash:"নগদ / ব্যাংক", t_livestock:"গবাদি পশু", t_produce:"ফসল / উৎপাদন", t_other:"অন্যান্য",
 qty:"পরিমাণ", unit:"একক", name_ph:"নাম / নোট (ঐচ্ছিক)", remove:"সরান",
 ded_title:"বণ্টনের আগে", debts:"ঋণ + দাফন-কাফনের খরচ (টাকার অঙ্ক)", bequest:"অসিয়ত — সম্পত্তির শতাংশ, সর্বোচ্চ ৩৩.৩৩",
 units_title:"এককের মান (পরিবর্তন করুন বা নিজের যোগ করুন)", units_note:"বিঘা, কাঠা ইত্যাদি আঞ্চলিক একক জায়গাভেদে ভিন্ন। নিজ এলাকার মান দেখে ঠিক করে নিন; আপনার মান এই ডিভাইসে সংরক্ষিত থাকবে।",
 sqft_eq:"একটিতে বর্গফুট", gram_eq:"একটিতে গ্রাম", add_unit:"একক যোগ করুন", unit_name_ph:"এককের নাম (যেমন বিঘা)", reset:"আগের মান", chain:"জমির বিবরণ এভাবে দেখান",
 e_assets:"অন্তত একটি সম্পদ পরিমাণসহ যোগ করুন।", share:"অংশ", each:"প্রত্যেকে", group:"দলের মোট",
 indiv:"এটি বাস্তবে ভাগ করা যায় না — বিক্রি করে দাম ভাগ করুন বা পারস্পরিক সম্মতিতে মীমাংসা করুন।",
 debts_over:"ঋণ লেখা নগদের চেয়ে বেশি — বাকি অংশ অন্য সম্পত্তি বিক্রি করে পরিশোধ করতে হবে।",
 bq_cap:"অসিয়ত এক-তৃতীয়াংশের (৩৩.৩৩%) বেশি হতে পারে না — ৩৩.৩৩% করা হয়েছে।", bq_line:"অ-ওয়ারিসের জন্য অসিয়ত",
 after:"ঋণ ও অসিয়তের পরের সম্পদ", approx:"আনুমানিক — নিজ এলাকায় যাচাই করুন", persons:"জন" },
hi:{ x_head:"महरूम वारिस और वजह:", x_son:"बेटे (या पोते) की वजह से महरूम, क्योंकि वह नर-नस्ल में क़रीब है।", x_father:"बाप की वजह से महरूम।", x_dada:"दादा की वजह से महरूम (इमाम अबू हनीफ़ा का क़ौल; साहिबैन का इख़्तिलाफ़ है)।", x_mother:"माँ की वजह से महरूम (दादी बाप की वजह से भी महरूम होती है)।", x_dd:"दो या ज़्यादा बेटियाँ 2/3 ले चुकी हैं और पोता नहीं जो उसे असबा बनाए।", x_fbro:"सगे भाई की वजह से महरूम।", x_fsis:"सगी बहन/बहनों की वजह से महरूम, जो अपना हिस्सा या बाक़ी ले चुकी हैं।", x_desc:"औलाद, बाप या दादा की वजह से महरूम।", x_gen:"इस सूरत में कोई हिस्सा नहीं बनता।", disc_t:"शरई व क़ानूनी वज़ाहत:", disc:"यह कैलकुलेटर सिर्फ़ शुरुआती हिसाबी रहनुमाई के लिए है। इसके नतीजों को आख़िरी शरई फ़ैसला या फ़तवा न समझें। अपने ख़ास मामले की पूरी तफ़सील के साथ तस्दीक़ और आख़िरी रहनुमाई के लिए मुस्तनद मुफ़्ती हज़रात या इल्मुल-फ़राइज़ के माहिरीन से रुजू करें; क़ानूनी मामलों के लिए अपने मुल्क के मुस्तनद वकील से मिलें।", rest:"तरके का सिर्फ़ एक हिस्सा बँट सका: बाक़ी {p}% का चुने हुए वारिसों में कोई हक़दार नहीं। वह ज़विल-अरहाम या बैतुल माल को जाता है; कुछ बाद के हनफ़ी उलमा किसी रिश्तेदार के न होने पर पति/पत्नी को रद्द करने की इजाज़त देते हैं — किसी योग्य मुफ़्ती से पूछें।",
 mode_value:"क़ीमत के हिसाब से (रक़म)", mode_assets:"जायदाद के हिसाब से (असल चीज़ें)",
 hint:"तरका जैसा है वैसा लिखें — ज़मीन, सोना, नक़द, जानवर — अपनी अपनी इकाई में। क़ीमत लिखना ज़रूरी नहीं। हर वारिस का हिस्सा भी उसी इकाई में आएगा।",
 region:"इलाक़ा / इकाइयों का सेट", r_gen:"आम", r_bd:"बांग्लादेश", r_pk:"पाकिस्तान", r_in:"भारत",
 add:"चीज़ जोड़ें", t_land:"ज़मीन", t_building:"मकान / इमारत", t_gold:"सोना", t_silver:"चाँदी", t_cash:"नक़द / बैंक", t_livestock:"जानवर", t_produce:"फ़सल / पैदावार", t_other:"अन्य",
 qty:"मात्रा", unit:"इकाई", name_ph:"नाम / नोट (वैकल्पिक)", remove:"हटाएँ",
 ded_title:"बँटवारे से पहले", debts:"क़र्ज़ + तजहीज़-तकफ़ीन (रक़म)", bequest:"वसीयत — तरके का प्रतिशत, अधिकतम 33.33",
 units_title:"इकाइयों के मान (बदलें या अपनी जोड़ें)", units_note:"बीघा, कट्ठा जैसी इलाक़ाई इकाइयाँ जगह-जगह अलग होती हैं। अपने इलाक़े का मान देखकर ठीक कर लें; आपके मान इसी डिवाइस पर सुरक्षित रहेंगे।",
 sqft_eq:"एक में वर्ग फ़ुट", gram_eq:"एक में ग्राम", add_unit:"इकाई जोड़ें", unit_name_ph:"इकाई का नाम (जैसे बीघा)", reset:"मूल मान", chain:"ज़मीन का ब्योरा इस तरह दिखाएँ",
 e_assets:"कम से कम एक चीज़ मात्रा के साथ जोड़ें।", share:"हिस्सा", each:"हर एक", group:"समूह का कुल",
 indiv:"यह चीज़ असल में बाँटी नहीं जा सकती — बेचकर क़ीमत बाँटें या आपसी रज़ामंदी से सुलह कर लें।",
 debts_over:"क़र्ज़ दर्ज किए नक़द से ज़्यादा है — बाक़ी रक़म दूसरी जायदाद बेचकर चुकानी होगी।",
 bq_cap:"वसीयत एक तिहाई (33.33%) से ज़्यादा नहीं हो सकती — उसे 33.33% कर दिया गया।", bq_line:"ग़ैर-वारिस के लिए वसीयत",
 after:"क़र्ज़ और वसीयत के बाद की चीज़ें", approx:"अंदाज़न — अपने इलाक़े में जाँच लें", persons:"लोग" }
};
Object.keys(MA_ROWS).forEach(lang => {
  const target = I18N[lang] || I18N_EXT[lang];
  if(!target){ console.warn('lang-ma: no dictionary for', lang); return; }
  Object.keys(MA_ROWS[lang]).forEach(k => { target['ma_' + k] = MA_ROWS[lang][k]; });
});
