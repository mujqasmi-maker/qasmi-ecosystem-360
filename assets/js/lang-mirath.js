/* ============================================================
   assets/js/lang-mirath.js
   Translations ONLY for the Mirath (inheritance) calculator.
   Depends on: lang.js (must load right after it)
   To add/fix a language: edit its row below. Order of the 31 items is
   fixed by MR_KEYS. Languages not listed fall back to English.
   ============================================================ */
const MR_KEYS = [
  'title','sub','estate','btn','note','e_estate','e_heir','e_none',
  'husband','wives','sons','daughters','ssons','sdaughters','father','mother',
  'dada','dadi','nani','fbro','fsis','pbro','psis','msib',
  'sfx_total','sfx_16','sfx_residue','sfx_asaba','sfx_takmila','sfx_mg','sfx_fixed'
];

const MR_ROWS = {
en: ["Inheritance (Mirath) & Shari Shares Calculator",
 "Hanafi fiqh — full rules of Dhawil-Furud, Asabat, Hajb, 'Awl and Radd",
 "Net estate value (after funeral costs, debts and bequest)",
 "Calculate result",
 "This calculator follows the complete rules of Dhawil-Furud (fixed-share heirs), Asabat (including Asaba ma'a al-Ghayr), Hajb (exclusion), 'Awl and Radd (excluding spouses). Distant agnates (uncles and their descendants) are not included yet — consult a qualified scholar in such cases.",
 "Please enter a valid net estate value.",
 "No heir selected — please select at least one heir.",
 "No share could be determined for this combination — please consult a qualified scholar.",
 "Husband","Wives","Sons","Daughters","Grandsons (son's sons)","Granddaughters (son's daughters)","Father","Mother",
 "Paternal grandfather","Paternal grandmother","Maternal grandmother","Full brothers","Full sisters",
 "Paternal half-brothers (same father only)","Paternal half-sisters (same father only)","Maternal half-siblings (same mother only)",
 "total, divided equally","fixed 1/6","remainder, as Asaba","as Asaba","Takmilat al-Thulthayn","Asaba ma'a al-Ghayr","fixed share"],

ur: ["میراث و شرعی حصص کیلکولیٹر",
 "فقہ حنفی — ذوی الفروض، عصبات، حجب، عوْل اور رّد کے مکمل ضوابط کے مطابق",
 "خالص ترکہ کی مالیت (تجہیز و تکفین، قرض اور وصیت کے بعد)",
 "نتیجہ نکالیں",
 "یہ کیلکولیٹر ذوی الفروض، عصبات (بشمول عصبہ مع الغیر)، حجبِ حرمان، عوْل اور رّد (زوجین کے استثناء کے ساتھ) کے مکمل قواعد پر مبنی ہے۔ عصباتِ بعیدہ (چچا، ان کی اولاد) فی الحال شامل نہیں — ایسی صورت میں مستند عالم سے رجوع کریں۔",
 "براہِ کرم خالص ترکہ کی درست مالیت درج کریں۔",
 "کوئی وارث منتخب نہیں — کم از کم ایک وارث کی نشاندہی کریں۔",
 "اس ترکیب کے ساتھ کوئی حصہ متعین نہیں ہو سکا — مستند عالم سے رجوع کریں۔",
 "شوہر","بیویاں","بیٹے","بیٹیاں","پوتے (بیٹے کے بیٹے)","پوتیاں (بیٹے کی بیٹیاں)","والد","والدہ",
 "دادا","دادی","نانی","سگے بھائی","سگی بہنیں",
 "پدری بھائی (سوتیلے، صرف باپ شریک)","پدری بہنیں (سوتیلی، صرف باپ شریک)","مادری بھائی/بہن (سوتیلے، صرف ماں شریک)",
 "مجموعی، آپس میں برابر تقسیم","مقررہ 1/6","بقیہ بطور عصبہ","بطور عصبہ","تکملۃ الثلثین","عصبہ مع الغیر","مقررہ حصہ"],

ar: ["حاسبة المواريث والأنصبة الشرعية",
 "الفقه الحنفي — أحكام أصحاب الفروض والعصبات والحجب والعول والرد كاملة",
 "قيمة التركة الصافية (بعد التجهيز والتكفين والديون والوصية)",
 "احسب النتيجة",
 "تعتمد هذه الحاسبة على أحكام أصحاب الفروض والعصبات (بما فيها العصبة مع الغير) والحجب والعول والرد (مع استثناء الزوجين). العصبات البعيدة (الأعمام وأولادهم) غير مشمولة حالياً — ففي هذه الحالة يُرجع إلى عالم مختص.",
 "يرجى إدخال قيمة صحيحة للتركة الصافية.",
 "لم يُحدَّد أي وارث — اختر وارثاً واحداً على الأقل.",
 "تعذّر تحديد أي نصيب لهذه الحالة — يُرجى مراجعة عالم مختص.",
 "الزوج","الزوجات","الأبناء","البنات","أبناء الابن","بنات الابن","الأب","الأم",
 "الجد (أبو الأب)","الجدة (أم الأب)","الجدة (أم الأم)","الإخوة الأشقاء","الأخوات الشقيقات",
 "الإخوة لأب","الأخوات لأب","الإخوة/الأخوات لأم",
 "المجموع، يُقسَّم بالتساوي","فرض السدس","الباقي تعصيباً","تعصيباً","تكملة الثلثين","عصبة مع الغير","فرض مقدَّر"],

fa: ["ماشین‌حساب ارث و سهم‌های شرعی",
 "فقه حنفی — قواعد کامل اصحاب فروض، عصبات، حجب، عول و رد",
 "ارزش خالص ترکه (پس از هزینه کفن و دفن، بدهی‌ها و وصیت)",
 "محاسبه نتیجه",
 "این ماشین‌حساب بر قواعد اصحاب فروض، عصبات (از جمله عصبه مع الغیر)، حجب، عول و رد (با استثنای زوجین) استوار است. عصبات دور (عمو و فرزندان او) فعلاً شامل نیست — در این موارد به عالم مورد اعتماد مراجعه کنید.",
 "لطفاً ارزش درست خالص ترکه را وارد کنید.",
 "هیچ وارثی انتخاب نشده — دست‌کم یک وارث را مشخص کنید.",
 "برای این ترکیب سهمی تعیین نشد — به عالم مورد اعتماد مراجعه کنید.",
 "شوهر","همسران (زنان)","پسران","دختران","نوه‌های پسری (پسرِ پسر)","نوه‌های دختری از پسر (دخترِ پسر)","پدر","مادر",
 "پدربزرگ پدری","مادربزرگ پدری","مادربزرگ مادری","برادران ابوینی","خواهران ابوینی",
 "برادران پدری","خواهران پدری","برادر/خواهر مادری",
 "جمعاً، به‌طور مساوی تقسیم می‌شود","سهم ثابت ۱/۶","باقی‌مانده به‌عنوان عصبه","به‌عنوان عصبه","تکمله‌الثلثین","عصبه مع الغیر","سهم مقرر"],

tr: ["Miras ve Şer'i Hisseler Hesaplayıcısı",
 "Hanefi fıkhı — Ashâb-ı Ferâiz, Asabe, Hacb, Avl ve Redd kuralları",
 "Net terike değeri (cenaze masrafları, borçlar ve vasiyet düşüldükten sonra)",
 "Sonucu hesapla",
 "Bu hesaplayıcı Ashâb-ı Ferâiz, Asabe (Asabe maa'l-gayr dahil), Hacb, Avl ve Redd (eşler hariç) kurallarına dayanır. Uzak asabeler (amcalar ve çocukları) henüz dahil değildir — bu durumda yetkin bir âlime danışın.",
 "Lütfen geçerli bir net terike değeri girin.",
 "Hiçbir mirasçı seçilmedi — en az bir mirasçı seçin.",
 "Bu kombinasyon için hisse belirlenemedi — yetkin bir âlime danışın.",
 "Koca","Karılar","Oğullar","Kızlar","Oğlun oğulları (torunlar)","Oğlun kızları (torunlar)","Baba","Anne",
 "Baba tarafı dede","Baba tarafı nine","Anne tarafı nine","Ana-baba bir erkek kardeşler","Ana-baba bir kız kardeşler",
 "Baba bir erkek kardeşler","Baba bir kız kardeşler","Ana bir kardeşler",
 "toplam, eşit paylaşılır","sabit 1/6","artan kısım, asabe olarak","asabe olarak","Tekmile-i Sülüseyn","Asabe maa'l-gayr","sabit hisse"],

id: ["Kalkulator Waris & Bagian Syar'i",
 "Fikih Hanafi — aturan lengkap Ashabul Furudh, Ashabah, Hajb, 'Aul dan Radd",
 "Nilai harta waris bersih (setelah biaya jenazah, utang dan wasiat)",
 "Hitung hasil",
 "Kalkulator ini mengikuti aturan Ashabul Furudh, Ashabah (termasuk Ashabah ma'al Ghair), Hajb, 'Aul dan Radd (suami/istri dikecualikan). Ashabah jauh (paman dan keturunannya) belum disertakan — dalam kasus itu konsultasikan dengan ulama yang kompeten.",
 "Masukkan nilai harta waris bersih yang valid.",
 "Belum ada ahli waris yang dipilih — pilih minimal satu ahli waris.",
 "Bagian tidak dapat ditentukan untuk kombinasi ini — konsultasikan dengan ulama yang kompeten.",
 "Suami","Istri","Anak laki-laki","Anak perempuan","Cucu laki-laki (dari anak laki-laki)","Cucu perempuan (dari anak laki-laki)","Ayah","Ibu",
 "Kakek (dari ayah)","Nenek (dari ayah)","Nenek (dari ibu)","Saudara laki-laki kandung","Saudari kandung",
 "Saudara laki-laki seayah","Saudari seayah","Saudara/saudari seibu",
 "total, dibagi sama rata","tetap 1/6","sisa, sebagai ashabah","sebagai ashabah","Takmilatuts Tsulutsain","Ashabah ma'al Ghair","bagian tetap"],

hi: ["विरासत (मीरास) और शरई हिस्से कैलकुलेटर",
 "फ़िक़्ह हनफ़ी — ज़विल-फ़ुरूज़, असबात, हज्ब, औल और रद्द के पूर्ण नियमों के अनुसार",
 "शुद्ध तरका की क़ीमत (कफ़न-दफ़न, क़र्ज़ और वसीयत के बाद)",
 "नतीजा निकालें",
 "यह कैलकुलेटर ज़विल-फ़ुरूज़, असबात (असबा मअल-ग़ैर सहित), हज्ब, औल और रद्द (पति/पत्नी को छोड़कर) के नियमों पर आधारित है। दूर के असबात (चाचा और उनकी औलाद) अभी शामिल नहीं हैं — ऐसी स्थिति में किसी योग्य आलिम से संपर्क करें।",
 "कृपया शुद्ध तरका की सही क़ीमत दर्ज करें।",
 "कोई वारिस चुना नहीं गया — कम से कम एक वारिस चुनें।",
 "इस संयोजन के लिए कोई हिस्सा तय नहीं हो सका — किसी योग्य आलिम से संपर्क करें।",
 "पति","पत्नियाँ","बेटे","बेटियाँ","पोते (बेटे के बेटे)","पोतियाँ (बेटे की बेटियाँ)","पिता","माता",
 "दादा","दादी","नानी","सगे भाई","सगी बहनें",
 "पितृ-पक्ष के सौतेले भाई","पितृ-पक्ष की सौतेली बहनें","मातृ-पक्ष के सौतेले भाई/बहन",
 "कुल, आपस में बराबर बँटेगा","निर्धारित 1/6","शेष, असबा के रूप में","असबा के रूप में","तक्मिलतुस-सुलुसैन","असबा मअल-ग़ैर","निर्धारित हिस्सा"],

bn: ["উত্তরাধিকার (মিরাস) ও শরয়ী অংশ ক্যালকুলেটর",
 "হানাফি ফিকহ — যাবিল ফুরুজ, আসাবা, হাজ্ব, আউল ও রদের পূর্ণ বিধান অনুযায়ী",
 "নিট পরিত্যক্ত সম্পদের মূল্য (দাফন-কাফন, ঋণ ও অসিয়তের পর)",
 "ফলাফল দেখুন",
 "এই ক্যালকুলেটর যাবিল ফুরুজ, আসাবা (আসাবা মাআল গাইর সহ), হাজ্ব, আউল ও রদ (স্বামী-স্ত্রী ব্যতীত) এর বিধানের উপর ভিত্তি করে তৈরি। দূরবর্তী আসাবা (চাচা ও তাদের সন্তান) এখনো অন্তর্ভুক্ত নয় — সেক্ষেত্রে যোগ্য আলেমের শরণাপন্ন হোন।",
 "অনুগ্রহ করে নিট পরিত্যক্ত সম্পদের সঠিক মূল্য লিখুন।",
 "কোনো ওয়ারিস নির্বাচিত হয়নি — অন্তত একজন ওয়ারিস নির্বাচন করুন।",
 "এই সংমিশ্রণের জন্য কোনো অংশ নির্ধারণ করা যায়নি — যোগ্য আলেমের শরণাপন্ন হোন।",
 "স্বামী","স্ত্রীগণ","পুত্র","কন্যা","পৌত্র (ছেলের ছেলে)","পৌত্রী (ছেলের মেয়ে)","পিতা","মাতা",
 "দাদা","দাদি","নানি","সহোদর ভাই","সহোদরা বোন",
 "বৈমাত্রেয় ভাই (শুধু পিতা এক)","বৈমাত্রেয় বোন (শুধু পিতা এক)","বৈপিত্রেয় ভাই/বোন (শুধু মাতা এক)",
 "মোট, সমানভাবে ভাগ হবে","নির্ধারিত ১/৬","অবশিষ্ট, আসাবা হিসেবে","আসাবা হিসেবে","তাকমিলাতুস সুলুসাইন","আসাবা মাআল গাইর","নির্ধারিত অংশ"],

fr: ["Calculateur d'héritage (Mirath) et parts légales",
 "Fiqh hanafite — règles complètes des Dhawil-Furud, Asabat, Hajb, 'Awl et Radd",
 "Valeur nette de la succession (après frais funéraires, dettes et legs)",
 "Calculer le résultat",
 "Ce calculateur suit les règles des Dhawil-Furud, des Asabat (y compris Asaba ma'a al-Ghayr), du Hajb, de 'Awl et du Radd (conjoints exclus). Les agnats éloignés (oncles et leurs descendants) ne sont pas encore inclus — consultez alors un savant qualifié.",
 "Veuillez saisir une valeur nette de succession valide.",
 "Aucun héritier sélectionné — choisissez au moins un héritier.",
 "Aucune part n'a pu être déterminée pour cette combinaison — consultez un savant qualifié.",
 "Époux","Épouses","Fils","Filles","Petits-fils (fils du fils)","Petites-filles (filles du fils)","Père","Mère",
 "Grand-père paternel","Grand-mère paternelle","Grand-mère maternelle","Frères germains","Sœurs germaines",
 "Demi-frères consanguins (même père)","Demi-sœurs consanguines (même père)","Demi-frères/sœurs utérins (même mère)",
 "total, réparti à parts égales","fixe 1/6","reste, comme Asaba","comme Asaba","Takmilat al-Thulthayn","Asaba ma'a al-Ghayr","part fixe"]
};
/* pa & ps: Shahmukhi/Pashto rows share Urdu-script wording */
MR_ROWS.pa = ["وراثت (میراث) تے شرعی حصے کیلکولیٹر",
 "فقہ حنفی — ذوی الفروض، عصبات، حجب، عول تے ردّ دے مکمل ضابطیاں مطابق",
 "خالص ترکے دی قیمت (کفن دفن، قرض تے وصیت توں بعد)",
 "نتیجہ کڈھو",
 "ایہہ کیلکولیٹر ذوی الفروض، عصبات (عصبہ مع الغیر سمیت)، حجب، عول تے ردّ (میاں بیوی نوں چھڈ کے) دے قاعدیاں اتے مبنی اے۔ دور دے عصبات (چاچے تے اوہناں دی اولاد) ہالے شامل نہیں — ایس صورت وچ مستند عالم کولوں پچھو۔",
 "مہربانی کر کے خالص ترکے دی ٹھیک قیمت لکھو۔",
 "کوئی وارث نہیں چنیا — گھٹ توں گھٹ اک وارث چنو۔",
 "ایس ترتیب لئی کوئی حصہ مقرر نہیں ہو سکیا — مستند عالم کولوں پچھو۔",
 "خاوند","ویاہیاں (زنانیاں)","پتر","دھیاں","پوترے (پتر دے پتر)","پوتریاں (پتر دیاں دھیاں)","پیو","ماں",
 "دادا","دادی","نانی","سگے بھرا","سگیاں بھیناں",
 "پدری بھرا (صرف پیو سانجھا)","پدری بھیناں (صرف پیو سانجھا)","مادری بھرا/بھین (صرف ماں سانجھی)",
 "کل، آپس وچ برابر ونڈ","مقررہ 1/6","باقی بطور عصبہ","بطور عصبہ","تکملۃ الثلثین","عصبہ مع الغیر","مقررہ حصہ"];
MR_ROWS.ps = ["د میراث او شرعي ونډو کیلکولیټر",
 "حنفي فقه — د ذوي الفروضو، عصباتو، حجب، عول او رد بشپړو قواعدو سره سم",
 "د خالصې ترکې ارزښت (د کفن دفن، پور او وصیت وروسته)",
 "پایله ومومئ",
 "دا کیلکولیټر د ذوي الفروضو، عصباتو (عصبه مع الغیر په ګډون)، حجب، عول او رد (د میرمنې/خاوند پرته) په قواعدو والړ دی. لرې عصبات (کاکا او د هغه اولاد) تر اوسه شامل نه دي — په داسې حالت کې له مستند عالم څخه وپوښتئ.",
 "مهرباني وکړئ د خالصې ترکې سم ارزښت ولیکئ.",
 "هیڅ وارث نه دی ټاکل شوی — لږ تر لږه یو وارث وټاکئ.",
 "د دې ترکیب لپاره هیڅ ونډه نه شوه ټاکل کېدای — له مستند عالم څخه وپوښتئ.",
 "خاوند","ښځې","زامن","لوڼې","لمسي (د زوی زامن)","لمسۍ (د زوی لوڼې)","پلار","مور",
 "نیکه","انا (د پلار مور)","انا (د مور مور)","ورونه (سکه)","خویندې (سکه)",
 "پلرني ورونه","پلرنۍ خویندې","مورني ورونه/خویندې",
 "ټوله، په مساوي ډول ویشل کېږي","ټاکلې 1/6","پاتې، د عصبې په توګه","د عصبې په توګه","تکملة الثلثین","عصبه مع الغیر","ټاکلې ونډه"];

/* Merge into the main dictionaries (I18N = full languages, I18N_EXT = extended) */
Object.keys(MR_ROWS).forEach(lang => {
  const target = I18N[lang] || I18N_EXT[lang];
  if(!target){ console.warn('lang-mirath: no dictionary for', lang); return; }
  MR_KEYS.forEach((k, i) => { target['mr_' + k] = MR_ROWS[lang][i]; });
});

/* How each result row is named: [heir key, suffix key or null] */
const MR_LABEL_MAP = {
  husband:['husband',null], wives:['wives','sfx_total'], mother:['mother',null],
  father_fixed:['father','sfx_16'], father_residue:['father','sfx_residue'],
  dada_fixed:['dada','sfx_16'], dada_residue:['dada','sfx_residue'],
  dadi:['dadi',null], nani:['nani',null],
  daughters_fixed:['daughters','sfx_fixed'], daughters_asaba:['daughters','sfx_asaba'],
  sdaughters_fixed:['sdaughters','sfx_fixed'], sdaughters_takmila:['sdaughters','sfx_takmila'], sdaughters_asaba:['sdaughters','sfx_asaba'],
  sons:['sons','sfx_asaba'], ssons:['ssons','sfx_asaba'],
  fbrothers:['fbro','sfx_asaba'], fsisters_asaba:['fsis','sfx_asaba'], fsisters_maal_ghayr:['fsis','sfx_mg'], fsisters_fixed:['fsis','sfx_fixed'],
  pbrothers:['pbro','sfx_asaba'], psisters_asaba:['psis','sfx_asaba'], psisters_maal_ghayr:['psis','sfx_mg'], psisters_fixed:['psis','sfx_fixed'], psisters_takmila:['psis','sfx_takmila'],
  msiblings_fixed:['msib','sfx_fixed']
};
function mrLabel(key){
  if(/^(agn|dar)_/.test(key)) return T('ma_h_' + key.slice(4));   // distant relatives (see lang-ma.js)
  const m = MR_LABEL_MAP[key];
  if(!m) return key;
  const name = T('mr_' + m[0]);
  return m[1] ? name + ' — ' + T('mr_' + m[1]) : name;
}
