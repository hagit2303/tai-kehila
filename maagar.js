(function(){
'use strict';
var CATS=["ליבה","העמקה","מאמר מדעי","מעבדה","קלפים ומשחקים","מצגות","מבחנים ומחוונים","אתרים ויחידות שלמות"];
var SUBJ=["התא","גוף האדם","אקולוגיה","גנטיקה","חקלאות","בינה בהוראה","אחר"];
var CAT_ICON={"ליבה":"🧬","העמקה":"🔬","מאמר מדעי":"📰","מעבדה":"🧪","קלפים ומשחקים":"🃏","מצגות":"🖥️","מבחנים ומחוונים":"📝","אתרים ויחידות שלמות":"🌐"};
var COLORS=["c-teal","c-coral","c-yellow","c-purple"];
/* חומרי הקורס וחומרים של חגית ברגמן (כל קישור נבדק שנפתח) */
var SEED=[
 {"id": "s-biokod", "title": "ביו־קוד: יחידת גנטיקה לי״ב", "url": "https://hagit2303.github.io/genetika/", "cats": ["אתרים ויחידות שלמות", "ליבה"], "subj": "גנטיקה", "by": "חגית ברגמן", "color": "c-purple", "desc": "אתר תלמידים לכיתה י״ב עם שתי יחידות: תורשה (מנדל, הורשה באדם, סוגי דם) ובקרה על ביטוי גנים, וגם חזרה למבחן.", "idea": "כל פרק בנוי כמצגת ואחריה מעבדת תרגול עם גרירה ומשוב, ובסוף התלמיד מוריד PDF ומגיש בקלאסרום. בראש כל פרק טבלה שמראה אילו נושאים בבגרות תשפ״ז ואילו להעשרה.", "how": ["יחידה 1: שלוש מצגות ושלוש מעבדות תרגול (הכלאות, שושלות, סוגי דם), סימולציית מעבדת הכלאות ותרגילי הגשה עם בדיקה אוטומטית", "יחידה 2: מבוא לבקרה (אמ״ע) ואופרון הלקטוז, מצגת ותרגול לכל אחד; בקרה באאוקריוטים והנדסה גנטית מסומנות «בקרוב»", "דף «קישורים לתלמידים» עם כל הפעילויות ברשימה אחת", "חזרה למבחן רבעון: סיכום ושאלות בחמישה נושאים, גרפים, שאלות פתוחות ודף טעויות"], "prompt": "טאב, תבנה לי אתר תלמידים ליחידה [שם היחידה] לכיתה [כיתה]: לכל פרק מצגת ואחריה מעבדת תרגול עם גרירה ומשוב מיידי, ובסוף הורדת PDF להגשה ב-Classroom. בראש כל פרק תוסיף טבלה של הנושאים לפי מיקוד הבגרות [שנה], ודף אחד עם כל הקישורים לתלמידים."},
 {"id": "s-dam", "title": "יחידת «מערכת הדם» · כיתה י׳", "url": "https://hagit2303.github.io/maarechet-hadam/", "cats": ["ליבה", "אתרים ויחידות שלמות"], "subj": "גוף האדם", "by": "חגית ברגמן", "color": "c-coral", "desc": "אתר יחידה שלם: 10 שיעורים מגלנוס והארווי ועד מחלות כלי הדם. בכל שיעור מצגת, סימולציה ותרגול, הכול נפתח מדף אחד.", "idea": "יחידה שלמה בדף אחד. כל שיעור הוא כרטיס עם מה שצריך לו: מצגת, סימולציה, בוחן או מעבדה, והתלמידים יודעים תמיד איפה הכול.", "how": ["10 שיעורים: גילוי מחזור הדם, מבנה הלב, תפוקת הלב, כלי הדם, לחץ הדם ועוד", "סימולציות כמו «המסע של טיפה» ו«הלב הפועם»", "בחנים מקוונים ומעבדת ניתוח לב חזיר", "דף «לקראת המבחן» עם החומר והמושגים"], "prompt": "טאב, תבנה לי אתר יחידה ל[נושא] לכיתה [כיתה]: דף פתיחה עם כל השיעורים, ולכל שיעור כרטיס עם מצגת, סימולציה אינטראקטיבית קצרה ותרגול. בסוף דף «לקראת המבחן» עם המושגים. אשלח לך את רשימת השיעורים והמצגות."},
 {"id": "s-lac-sim", "title": "אופרון הלקטוז שלב אחר שלב: הדמיה", "url": "https://lac-operon-sim-v2.sites.tab.bot/", "cats": ["העמקה", "ליבה"], "subj": "גנטיקה", "by": "חגית ברגמן", "color": "c-teal", "desc": "הדמיה מונפשת של אופרון lac בתוך תא חיידק, שמראה מה קורה לדכאן, ל-cAMP, ל-CAP ול-RNA פולימראז כשיש או אין לקטוז וגלוקוז.", "idea": "שני מתגים (לקטוז בסביבה, גלוקוז בסביבה) והתלמיד רואה את התא מגיב, עם מדדים חיים לרמת cAMP, לקצב השעתוק ולאנזים שנוצר.", "how": ["תרשים של האופרון: lacI, אתר CAP, פרומוטור, אופרטור, lacZ, lacY, lacA", "לחיצה על כל מבנה בתרשים מסבירה מה הוא עושה", "מתגים ללקטוז ולגלוקוז, ומדדים של cAMP, קצב שעתוק ובטא גלקטוזידאז", "כפתור להצגה חוזרת של השלב וקישור לטבלה למילוי"], "prompt": "טאב, תבנה לי הדמיה מונפשת של [תהליך, למשל אופרון הטריפטופן] לכיתה [כיתה]: תרשים שכל חלק בו מסביר את עצמו בלחיצה, [2] מתגים של תנאי הסביבה, ומדדים חיים שמשתנים לפי המצב. בעברית, מותאם לטלפון."},
 {"id": "s-lac-table", "title": "אופרון הלקטוז: טבלה למילוי", "url": "https://lac-operon-table-v2.sites.tab.bot/", "cats": ["ליבה"], "subj": "גנטיקה", "by": "חגית ברגמן", "color": "c-yellow", "desc": "משימה מקוונת שבה התלמידים ממלאים מה קורה בארבעת מצבי האופרון, עונים על 3 שאלות הסבר ושולחים למורה.", "idea": "טבלה של 20 תאים לפי סדר ההדמיה, קודם בקרה שלילית ואז חיובית, ואחרי השליחה התלמיד מקבל קוד אישי לראות ציון ומשוב בדף תוצאות.", "how": ["תזכורת צבעונית של מבנה האופרון: אופרטור, פרומוטור, אתר CAP וגנים מבניים", "לכל אחד מארבעת המצבים: דכאן, cAMP, CAP, RNA פולימראז ורמת השעתוק", "3 שאלות הסבר קצרות", "שימו לב: השליחה מגיעה לחגית; כדי להשתמש עם הכיתה שלכם, תבקשו גרסה משלכם"], "prompt": "טאב, תבנה לי טבלה למילוי על [נושא] לכיתה [כיתה], שמתאימה להדמיה [קישור להדמיה]: [מספר] מצבים, בחירה מרשימה בכל תא, [3] שאלות הסבר, כפתור «שליחה למורה» שמגיע אליי, וקוד אישי לכל תלמיד לראות ציון ומשוב."},
 {"id": "s-klei", "title": "מחלות של כלי הדם · מצגת אינטראקטיבית", "url": "https://machalot-klei-dam.sites.tab.bot/", "cats": ["מצגות", "ליבה"], "subj": "גוף האדם", "by": "חגית ברגמן", "color": "c-teal", "desc": "שיעור אחד כמצגת בדפדפן: טרשת עורקים, התקף לב ושבץ, לחץ דם גבוה ומפרצת, דליות ופקקת, וגורמי סיכון.", "idea": "מצגת שהיא דף אינטרנט: שאלה לכיתה, חושבים בזוגות, ורק אז התשובה נפתחת בלחיצה. צילומים רפואיים אמיתיים מטושטשים עד שלוחצים.", "how": ["מסלול של 6 תחנות, מעורק בריא ועד אבחון וטיפול", "«שאלה לכיתה» ו«מקרה לכיתה» עם תשובה שנפתחת", "צילומים רפואיים אמיתיים של צנתור, CT ו-MRI, מוסתרים עד לחיצה", "פותחים מכל מחשב או טלפון, בלי להוריד קובץ"], "prompt": "טאב, תבנה לי שיעור על [נושא] לכיתה [כיתה] כמצגת באתר: מסלול של 5 עד 6 תחנות, בכל תחנה הסבר קצר עם תמונה, ושאלה לכיתה שהתשובה שלה נפתחת בלחיצה. תמונות רגישות מטושטשות עד שלוחצים."},
 {"id": "s-maabada", "title": "הכנה לבחינת מעבדה בביולוגיה", "url": "https://hagit2303.github.io/maabada-2027/", "cats": ["מעבדה", "מבחנים ומחוונים"], "subj": "אחר", "by": "חגית ברגמן", "color": "c-coral", "desc": "אתר תרגול לבחינת המעבדה בביולוגיה 5 יח״ל, עם מודולים אינטראקטיביים ובדיקה אוטומטית מיידית, בלי הרשמה.", "idea": "לפרק את בחינת המעבדה למיומנויות קטנות (משתנים, בקרה, טבלה, גרף, הסבר תוצאות), מודול לכל אחת, עם מד התקדמות ותרגול מבחן עם שעון עצר.", "how": ["מודולים לפי הסדר: זיהוי משתנים, בקרות, טבלאות, ריכוזים ומיהולים, גרפים, חזרות וסטיית תקן, ניתוח והסבר תוצאות", "סימולציית מיקרוסקופ: הכנת פרפרט וצביעת לוגול", "תרגול מבחן עם שעון עצר של 45 דקות ומחוון", "בדיקה עצמית סופית עם ציון והמלצות לחזרה"], "prompt": "טאב, תבנה לי אתר תרגול לבחינת [שם הבחינה] לכיתה [כיתה]: מודול לכל מיומנות [רשימת מיומנויות], בדיקה אוטומטית מיידית, מד התקדמות, תרגול מבחן עם שעון עצר של [דקות] ובסוף בדיקה עצמית עם המלצות. בלי הרשמה."},
 {"id": "s-biorov", "title": "ביורוב · מנטור סוקרטי לתלמידים (הובלה בצמחים, י׳)", "url": "https://biorov.sites.tab.bot/", "cats": ["אתרים ויחידות שלמות"], "subj": "אחר", "by": "חגית ברגמן", "color": "c-coral", "desc": "מנטור מודרך לתלמידי י׳ במערכת ההובלה בצמחים. אין בו צ׳אט בינה: הוא עובד מבנק שאלות ורמזים שהוכן מראש, והכול נשמר רק בטלפון של התלמיד.", "idea": "מנטור שלא נותן תשובה, אלא שואל: התלמיד עונה במילים שלו, מקבל רמז כשהוא נתקע, ומפרק שאלה קשה לצעדים קטנים.", "how": ["«מתרגלים יחד»: שאלה, תשובה ורמזים כשנתקעים", "«שלב אחר שלב»: מדביקים שאלה שמבלבלת ומפרקים אותה יחד", "«נסתכל יחד על תשובה»: מה כבר טוב ומה להוסיף", "«איך הולך?»: מעקב התקדמות, בלי שום שליחה לשרת"], "prompt": "טאב, תבנה לי מנטור סוקרטי לתלמידים ב[נושא] לכיתה [כיתה], בלי צ׳אט בינה: בנק של [20] שאלות עם רמזים בשלבים, מצב «שלב אחר שלב» לשאלה שהתלמיד מדביק, ומעקב התקדמות שנשמר רק בטלפון."},
 {"id": "s-bio", "title": "ביוחקר מודרך · מסע החקר", "url": "https://biohakar-mudrach.sites.tab.bot/", "cats": ["מעבדה", "אתרים ויחידות שלמות"], "subj": "אחר", "by": "חגית ברגמן", "color": "c-purple", "desc": "מסע של 9 שלבים לעבודת הביוחקר, מנקודת המוצא ושאלת החקר ועד עבודת הסיכום. מבוסס על חוברת ההנחיות לביוחקר תשפ״ז.", "idea": "חוברת הנחיות ארוכה הופכת למסע צעד אחר צעד: כל דרישה מופיעה בדיוק בשלב שבו צריך אותה, והתלמידים רואים כמה נשאר.", "how": ["9 שלבים עם סרגל התקדמות", "«תיק חקר» שנשמר, עם ייצוא לקובץ והדפסה ל-PDF", "בכל שלב הפניה לסעיף המתאים בחוברת", "הצעות לשימוש נכון בבינה לאורך התהליך"], "prompt": "טאב, תבנה לי אתר מודרך ל[משימה ארוכה, למשל עבודת חקר] לפי החוברת שאשלח לך: שלבים שנפתחים אחד אחרי השני, בכל שלב רק מה שצריך עכשיו, תיק עבודה שנשמר בטלפון ואפשר לייצא, והפניה לסעיף המתאים בחוברת."},
 {"id": "s-deck1", "title": "מצגת מפגש 1 · סופית: בונים את המשרד שלנו", "url": "#m1/deck", "label": "🖥️ פתיחת המצגת", "cats": ["מצגות"], "subj": "בינה בהוראה", "by": "קורס TAI", "color": "c-yellow", "desc": "המצגת של המפגש הראשון בקורס: למה צריך משרד מסודר, מה יש בו, ואיך ג׳מיני יודע איזה סקיל להפעיל.", "idea": "מצגת אחת שמסבירה שיטת עבודה שלמה: עשר תיקיות קבועות, ולכל משימה מצרפים רק את מה שהיא צריכה.", "how": ["נפתחת כאן באתר, שקף אחרי שקף, ואפשר להוריד PDF", "המשרד: תיקיות 00 עד 09", "מה זה סקיל ואיך הוא נבחר", "משימה לבית: בונים סקיל אחד משלכם"], "prompt": "טאב, תבנה לי מצגת של 12 שקפים על [נושא] לכיתה [כיתה]: שקף פתיחה עם שאלה, שקפים קצרים עם תמונה אחת בכל שקף, ושקף סיום עם משימה. אשלח לך את החומר שלי."},
 {"id": "s-video1", "title": "הסרטון: איך עובדים עם המשרד", "url": "#m1/video", "label": "🎬 לצפייה בסרטון", "cats": ["העמקה"], "subj": "בינה בהוראה", "by": "קורס TAI", "color": "c-teal", "desc": "סרטון של 2 דקות: סיור במשרד, מצגת שנבנית מול העיניים, ואיך נבחר הסקיל הנכון.", "idea": "במקום להסביר שיטה במילים, מצלמים אותה עובדת: מסך אחד, משימה אחת, מההתחלה ועד התוצר.", "how": ["סיור קצר בתיקיות 00 עד 09", "בקשה אחת שהופכת למצגת", "רואים איך הסקיל המתאים נבחר"], "prompt": "טאב, תכין לי סרטון קצר של 2 דקות שמסביר לתלמידים את [נושא או שיטת עבודה]: פתיחה עם שאלה, 3 צעדים עם כיתוב גדול על המסך, וסיום עם משימה."},
 {"id": "s-guide", "title": "המדריך האינטראקטיבי: המשרד שלי עם AI", "url": "https://madrich-hamisrad-ai.sites.tab.bot/", "cats": ["אתרים ויחידות שלמות"], "subj": "בינה בהוראה", "by": "קורס TAI", "color": "c-purple", "desc": "מדריך למי שרוצה ללמוד לבד: המשרד, סקילים, ג׳מיני וקלוד קוד, צעד אחר צעד, עם גרסת PDF להדפסה.", "idea": "מדריך שבנוי כמו מסלול: כל נושא קצר, עם צעדים ממוספרים ודוגמה מהכיתה, וגרסה להדפסה למי שאוהב נייר.", "how": ["המשרד: תיקיות 00 עד 09", "איך בונים סקיל ומשתמשים בו", "עבודה עם ג׳מיני ועם קלוד קוד", "גרסת PDF להדפסה"], "prompt": "טאב, תבנה לי אתר מדריך ל[כלי או שיטה] למורים: דף פתיחה עם רשימת נושאים, בכל נושא צעדים ממוספרים ודוגמה מהכיתה, ובסוף גרסת PDF להדפסה."},
 {"id": "s-klein-mivchanim", "title": "מחולל מבחנים עתירי מדיה · הדרכה בווידאו", "url": "https://youtu.be/M4AZxB4BrbA", "label": "▶️ לצפייה ביוטיוב", "cats": ["מבחנים ומחוונים"], "subj": "בינה בהוראה", "by": "חגית קליין", "color": "c-yellow", "desc": "הדרכה של 5 דקות לכלי שחגית קליין פיתחה למורי ביולוגיה (שאלון 043387): בונים מבחן עתיר מדיה, והמערכת בודקת אותו.", "idea": "שאלות בגרות עם סרטונים, סימולציות ותמונות עולות לאתר מבחנים בלחיצה, והמורה קובע כמה שאלות בפרק נספרות, כמו בבגרות.", "how": ["מחולל מבחן חדש עם מבנה בגרות מלא, או שאלות אמריקאיות בלבד", "הקראה אוטומטית לכל הכיתה או רק למי שבוחר", "ערבוב סדר השאלות, ו«הטובות נספרות»", "מה התלמידים רואים, תוצאות ויומן יציאות מהחלון"], "prompt": "טאב, תבנה לי אתר מבחן מקוון ל[נושא] לכיתה [כיתה]: [מספר] שאלות אמריקאיות עם תמונה או סרטון קצר בכל שאלה, ערבוב סדר השאלות, הקראה בלחיצה, ובדיקה אוטומטית עם ציון בסוף."},
 {"id": "k-guide", "title": "מחולל ובדיקת מבחנים בביולוגיה · המדריך", "url": "https://bio387-guide.sites.tab.bot/", "cats": ["מבחנים ומחוונים"], "subj": "בינה בהוראה", "by": "חגית קליין", "color": "c-yellow", "desc": "מדריך למורים: למה חגית קליין פיתחה את הכלי, איך בונים מבחן בגרות בביולוגיה (043387) עתיר מדיה, הקראה אוטומטית, חוקי מענה כמו בבגרות ובדיקה מקוונת.", "idea": "מבחן במבנה בגרות עם סרטונים ותמונות, והמערכת בודקת ומסכמת לבד. בלי פרטים מזהים של תלמידים.", "prompt": "טאב, תבנה לי אתר מבחן מקוון בביולוגיה ל[נושא] לכיתה [כיתה], במבנה של בגרות: [מספר] שאלות, תמונה או סרטון קצר בשאלות, הקראה בלחיצה, ובדיקה אוטומטית עם ציון בסוף. רק שם פרטי לתלמידים."},
 {"id": "k-test", "title": "מבחן לדוגמה: נכנסים כמו תלמידים", "url": "https://bio387-test.sites.tab.bot/e?c=L7FK2R", "cats": ["מבחנים ומחוונים"], "subj": "בינה בהוראה", "by": "חגית קליין", "color": "c-teal", "desc": "מבחן אמיתי בפלטפורמה של חגית קליין. נכנסים עם שם פרטי ועונים, ורואים בדיוק מה התלמידים רואים: מסך מלא, הגשה וציון.", "idea": "לפני שבונים מבחן לכיתה, עוברים אותו בעצמנו כמו תלמידים."},
 {"id": "k-quiz-yod", "title": "בוחן בטלפון · י׳: מה עובר דרך דופן הנים?", "url": "https://klein-quiz-yod-1111.sites.tab.bot/", "cats": ["מבחנים ומחוונים", "ליבה"], "subj": "גוף האדם", "by": "חגית קליין", "color": "c-coral", "desc": "8 שאלות על מערכת ההובלה, עם משוב מיידי אחרי כל תשובה. נפתח בטלפון, בלי הרשמה.", "idea": "בוחן קצר בטלפון לסוף שיעור: התלמידים רואים מיד מה נכון ולמה.", "prompt": "טאב, תבנה לי בוחן קצר לטלפון על [נושא] לכיתה [כיתה]: 8 שאלות אמריקאיות, משוב מיידי עם הסבר קצר אחרי כל תשובה, ומסך סיכום בסוף. בלי הרשמה."},
 {"id": "k-quiz-yb", "title": "בוחן בטלפון · י״ב: אבולוציה ואקולוגיה", "url": "https://klein-quiz-yb-1111.sites.tab.bot/", "cats": ["מבחנים ומחוונים"], "subj": "אקולוגיה", "by": "חגית קליין", "color": "c-purple", "desc": "תרגול בלי ציון לקראת מבחן המגמה: פרק 2 בקורס האבולוציה, ואבולוציה באקולוגיה.", "idea": "תרגול בלי ציון לפני מבחן, שהתלמידים עושים לבד בבית."},
 {"id": "k-lesson", "title": "שיעור ללמידה עצמית: מה עובר דרך קרום התא?", "url": "https://binalogia-lesson-demo.sites.tab.bot/", "cats": ["אתרים ויחידות שלמות", "ליבה"], "subj": "התא", "by": "חגית קליין", "color": "c-teal", "desc": "שיעור שלם של כ־20 דקות, גם מהטלפון: פתיחה עם חסה במלח, הסבר קצר, הדמיה, שאלות וסיכום.", "idea": "אתר של שיעור אחד, בחמישה שלבים קבועים, לתלמיד שחסר או לשיעור עם מחליף.", "prompt": "טאב, תבנה לי אתר של שיעור אחד ללמידה עצמית על [נושא] לכיתה [כיתה], כ־20 דקות, שעובד בטלפון: 1. פתיחה עם תופעה מוכרת ושאלה 2. הסבר קצר עם איור 3. הדמיה 4. שאלות עם משוב 5. סיכום."},
 {"id": "k-evo", "title": "אתר מלווה: אבולוציה של הרבייה", "url": "https://evo-yb-companion.sites.tab.bot/", "cats": ["אתרים ויחידות שלמות"], "subj": "אחר", "by": "חגית קליין", "color": "c-yellow", "desc": "אתר מלווה לכיתה, לצד קורס האוניברסיטה העברית בקמפוס IL: סיכומים, כרטיסיות, מפת מושגים, תרגול ובוחנים. התלמידים נכנסים עם קוד מהמורה.", "idea": "לוקחים קורס מקוון קיים ובונים לידו אתר מלווה לכיתה שלנו."},
 {"id": "k-classes", "title": "אתרי הכיתות של חגית קליין", "url": "https://klein-bio-classes.sites.tab.bot/", "cats": ["אתרים ויחידות שלמות"], "subj": "אחר", "by": "חגית קליין", "color": "c-coral", "desc": "אתר לכל כיתה: איפה אנחנו בחומר, יומן שיעורים, חומרים, תרגול, משימות ולוח מבחנים.", "idea": "דף בית אחד לכל כיתה, שהתלמידים פותחים בתחילת כל שיעור.", "prompt": "טאב, תבנה לי אתר לכיתה [כיתה] בביולוגיה: איפה אנחנו בחומר, יומן שיעורים, חומרים, תרגול, משימות ולוח מבחנים. שיעבוד טוב בטלפון."},
 {"id": "k-agents", "title": "רשת סוכנים חיה · ביוחקר", "url": "https://bioheker-agents-live.sites.tab.bot/", "cats": ["מעבדה", "העמקה"], "subj": "אחר", "by": "חגית קליין", "color": "c-purple", "desc": "רואים איך רשת סוכנים עובדת: מנהל, 5 סוכנים, מבקר ונקודות בקרה שבהן התלמידים מחליטים. נכנסים במצב הדגמה, בלי מפתח.", "idea": "מראים לתלמידים מה זה סוכן: בינה + תפקיד אחד + הנחיות + ידע + כלים."},
 {"id": "k-penicillin", "title": "פניצילין: מודל חיזוי · דוגמת תוצר", "url": "https://penicillin-sim.sites.tab.bot/", "cats": ["מעבדה", "העמקה"], "subj": "אחר", "by": "חגית קליין", "color": "c-teal", "desc": "דוגמה לתוצר ביוחקר ברשת: סימולציית מנגנון ומודל חיזוי להשפעת ריכוז פניצילין על E. coli ועל Bacillus subtilis.", "idea": "מראים לתלמידים מראש איך נראה תוצר טוב: מנגנון, מודל חיזוי והשוואה לניסוי."},
 {"id": "k-hub", "title": "מרכז ביוחקר", "url": "https://bioheker-hub.sites.tab.bot/", "cats": ["מעבדה", "אתרים ויחידות שלמות"], "subj": "אחר", "by": "חגית קליין", "color": "c-yellow", "desc": "לכל שלב בחקר: הסבר קצר, דוגמאות טובות ופחות טובות, רשימת בדיקה ותרגול עם משוב, לביוחקר ברשת (5 יח״ל).", "idea": "מפת שלבים אחת לכל עבודת החקר, והתלמידים יודעים תמיד מה השלב הבא."},
 {"id": "s-masa-hamazon", "title": "מסע המזון: מערכת העיכול", "url": "https://hagit2303.github.io/haklaut-maarechet-haikul/", "cats": ["אתרים ויחידות שלמות", "ליבה"], "subj": "חקלאות", "by": "חגית ברגמן", "color": "c-teal", "desc": "יחידה מקוונת (כ-8 שעות, מדעי החקלאות) על מערכת העיכול באדם, בעוף, בפרה ובסוס, בשלוש תחנות.", "idea": "היחידה נפתחת בחידה «איך פרה מייצרת חלב מקש?» והתלמידים מחזיקים השערה עד שפותרים אותה בסוף, עם יעדי «בסוף היחידה אוכל» ברורים.", "how": ["תחנה 1: מצגת של 30 שקפים עם תמונות והנפשות", "תחנה 2: סימולציה שעוקבת אחרי כדור מזון, במצב חקירה ובמצב זיהוי", "תחנה 3: מעבדת תרגול עם שאלות סגורות, איבר ותפקוד ושאלות בגרות", "מילון מושגים קצר"], "prompt": "טאב, תבנה לי יחידה מקוונת על [נושא] לכיתה [כיתה] של כ-[שעות] שעות: פתיחה בחידה [החידה], יעדי «בסוף היחידה אוכל», ושלוש תחנות: מצגת, סימולציה עם מצב חקירה ומצב זיהוי, ומעבדת תרגול. ובסוף מילון מושגים."},
 {"id": "s-tzunai-harefet", "title": "התזונאי של הרפת: סימולטור הזנת בקר", "url": "https://hagit2303.github.io/haklaut-rechivei-hamazon/", "cats": ["העמקה", "קלפים ומשחקים"], "subj": "חקלאות", "by": "חגית ברגמן", "color": "c-yellow", "desc": "יחידה משחקית במדעי החקלאות על אבות המזון והזנת בקר, עם סימולטור מנה ומונה ליטרים של חלב.", "idea": "התלמיד הוא התזונאי של רפת עם 300 פרות, מרכיב מנה ורואה איך היא משפיעה על החלב. כך אבות המזון הופכים להחלטות אמיתיות.", "how": ["אבות המזון: מיון לאורגני ואי-אורגני והשוואת אנרגיה לגרם", "מזון גס, מזון מרוכז ותוספים כמו פרמיקס ואבן לקיקה", "«מילון רפתן» עם עשרות מושגים", "הערה באתר: ערכי הסימולטור מקורבים לצורכי לימוד"], "prompt": "טאב, תבנה לי סימולטור משחקי שבו התלמיד הוא [תפקיד, למשל תזונאי של רפת] ומחליט על [מה מרכיבים], עם מונה שמראה את התוצאה בזמן אמת, [מספר] שלבים ומילון מושגים קופץ. לכיתה [כיתה], בעברית."},
 {"id": "s-bricha-ikul", "title": "חדר בריחה: מסע המזון ברפת (חקלאות)", "url": "https://bricha-ikul.sites.tab.bot/kita.html", "cats": ["קלפים ומשחקים"], "subj": "חקלאות", "by": "חגית ברגמן", "color": "c-coral", "desc": "חדר בריחה במדעי החקלאות על סוגי מזון ומערכת העיכול: 7 מנעולים, רמזים, טיימר וקוד סיום. כל מורה פותח כיתה בלחיצה ומקבל קישור לתלמידים ולוח חי פרטי.", "idea": "התלמידים הם התזונאים החדשים של רפת עם 300 פרות, ננעלו במחסן המזון, ויש להם 45 דקות. כל מנעול שנפתח נותן ספרה אחת לקוד היציאה.", "how": ["פותחים כיתה בקישור, בלי הרשמה, ומקבלים קישור לתלמידים, קוד QR ולוח חי פרטי", "התלמידים כותבים שם פרטי, ובלוח רואים מי נכנס, באיזה מנעול, כמה טעויות ורמזים ומי סיים ראשון", "7 מנעולים שאפשר לפתוח בכל סדר, 2 רמזים בכל מנעול, וכל רמז מוסיף 30 שניות", "בסוף קוד סיום, ובדף הלוח בודקים אותו ורואים את כל התשובות", "מדריך קצר «איך עובדים עם זה» נמצא בדף פתיחת הכיתה", "נשמרים רק שם פרטי וההתקדמות, ורק באתר של החדר"], "prompt": "טאב, תבנה לי חדר בריחה ב[נושא] לכיתה [כיתה]: סיפור פתיחה קצר, [7] מנעולים שאפשר לפתוח בכל סדר, בכל מנעול משימה מהחומר ו-2 רמזים, טיימר, ובסוף קוד סיום לצילום מסך. שם פרטי בלבד, ולוח חי למורה."},
 {"id": "s-bricha-dam", "title": "חדר בריחה: מסע הטיפה (מערכת הדם, י׳)", "url": "https://bricha-dam.sites.tab.bot/kita.html", "cats": ["קלפים ומשחקים"], "subj": "גוף האדם", "by": "חגית ברגמן", "color": "c-coral", "desc": "חדר בריחה לחזרה לקראת המבחן במערכת הדם לכיתה י׳: 7 תחנות, רמזים, טיימר וקוד סיום. כל מורה פותח כיתה בלחיצה ומקבל קישור לתלמידים ולוח חי פרטי.", "idea": "בלילה שלפני המבחן התלמידים מתעוררים בתוך טיפת דם בווריד הנבוב העליון. כדי לצאת מהגוף הם עוברים את כל המסע, וכל מנעול שנפתח נותן ספרה אחת לקוד היציאה.", "how": ["פותחים כיתה בקישור, בלי הרשמה, ומקבלים קישור לתלמידים, קוד QR ולוח חי פרטי", "התלמידים כותבים שם פרטי, ובלוח רואים מי נכנס, באיזו תחנה, כמה טעויות ורמזים ומי סיים ראשון", "7 תחנות במפה שאפשר לפתוח בכל סדר: מסלול הדם, מפת הלב, כלי הדם ועוד", "בכל תחנה רמזים: כל רמז מוסיף 30 שניות וכל טעות 10 שניות", "בסוף קוד סיום, ובדף הלוח בודקים אותו ורואים את כל התשובות", "מדריך קצר «איך עובדים עם זה» נמצא בדף פתיחת הכיתה", "נשמרים רק שם פרטי וההתקדמות, ורק באתר של החדר"], "prompt": "טאב, תבנה לי חדר בריחה לחזרה לקראת המבחן ב[נושא] לכיתה [כיתה]: סיפור פתיחה קצר, [7] תחנות שאפשר לפתוח בכל סדר, בכל תחנה משימה מהחומר שלימדתי ורמזים, טיימר, ובסוף קוד סיום לצילום מסך. שם פרטי בלבד, ולוח חי למורה."},
 {"id": "s-laborantim", "title": "סדנת סגנונות תקשורת ללבורנטים", "url": "https://hagit2303.github.io/sadnat-laborantim/", "cats": ["מעבדה", "מצגות"], "subj": "אחר", "by": "חגית ברגמן", "color": "c-purple", "desc": "אתר סדנה לצוות המעבדה על סגנונות תקשורת: שאלון קצר, תסריט קבוצתי, מצגת ושני כלים במתנה.", "idea": "סדנה לצוות שכולה בקישור אחד, משאלון אישי «מה הסגנון שלי?» ועד תסריט שהקבוצה משחקת על יום הבגרות במעבדה.", "how": ["שאלון קצר «מה הסגנון שלי?», לפי מודל הסגנונות החברתיים של Merrill ו-Reid", "תסריט לקבוצה: יום הבגרות במעבדה", "מצגת: ארבעה מורים ולבורנטית אחת", "מתנות: שאלון מורחב עם הסבר ותרגול, וכלי «חמשת מקורות ההצלחה»"], "prompt": "טאב, תבנה לי אתר לסדנה על [נושא] ל[קהל, למשל צוות המעבדה]: שאלון קצר עם תוצאה אישית, תסריט קבוצתי על [מצב אמיתי מבית הספר], מצגת שמדפדפים בחצים, ו[1 או 2] כלים קטנים במתנה בסוף."}
];
var SOON=[{icon:"📬",title:"בקרוב: עוד חומרים",text:"כל שבוע עוד חומרים. יש לכם חומר טוב? שתפו אותו כאן.",subj:"",cat:""}];

var $=function(s,r){return (r||document).querySelector(s);};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var LS={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
var sid=LS.get('tm_sid'); if(!sid||!/^[A-Za-z0-9_-]{8,64}$/.test(sid)){sid=(Date.now().toString(36)+Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,8)).replace(/[^a-z0-9]/g,'');LS.set('tm_sid',sid);}
var params=new URLSearchParams(location.search); var hostKey=params.get('host')||''; var isHost=false;
var shared=[]; var fcat=null, fsubj=null, fwho=null, q=''; var seen={}; var first=true;
var toastT; function toast(m){var t=$('#mg-toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show');},2800);}
function api(path,body){var o={cache:'no-store',headers:{}};if(body){o.method='POST';o.headers['content-type']='application/json';o.body=JSON.stringify(body);}return fetch(path,o).then(function(r){return r.json().catch(function(){return {ok:false};}).then(function(j){j._s=r.status;return j;});});}
function kind(u){try{var h=new URL(u).hostname;}catch(e){return '🔗 פתיחה';}
 if(/docs\.google\.com/.test(h)&&/presentation/.test(u))return '🖥️ פתיחת המצגת';
 if(/drive\.google\.com|docs\.google\.com/.test(h))return '📁 פתיחה ב-Drive';
 if(/canva\./.test(h))return '🎨 פתיחה ב-Canva';
 return '🌐 פתיחת האתר';}
function hostOf(u){try{return new URL(u).hostname.replace(/^www\./,'');}catch(e){return '';}}
function all(){
 var s=shared.map(function(x){return {id:x.id,title:x.title,url:x.url,cats:[x.cat],subj:x.subj,desc:x.desc,prompt:x.prompt,name:x.name,shared:true,own:x.own,hidden:x.hidden,t:x.t};});
 return s.concat(SEED);
}
function who(x){return x.shared?'comm':x.by==='חגית קליין'?'klein':x.by==='חגית ברגמן'?'bergman':'course';}
var WHO=[['bergman','חגית ברגמן'],['klein','חגית קליין'],['course','חומרי הקורס'],['comm','מהקהילה']];
function match(x){
 if(fwho&&who(x)!==fwho)return false;
 if(fcat&&x.cats.indexOf(fcat)<0)return false;
 if(fsubj&&x.subj!==fsubj)return false;
 if(q){var hay=(x.title+' '+(x.desc||'')+' '+(x.idea||'')+' '+(x.how||[]).join(' ')+' '+(x.prompt||'')+' '+(x.name||x.by||'')+' '+x.cats.join(' ')+' '+x.subj).toLowerCase();if(hay.indexOf(q)<0)return false;}
 return true;
}
function chips(){
 var items=all().filter(function(x){return !x.hidden;});
 function cnt(f){return items.filter(f).length;}
 var c='<button type="button" class="mchip" aria-pressed="'+(!fcat)+'" data-cat="">הכול <span class="n">'+items.length+'</span></button>';
 CATS.forEach(function(k){c+='<button type="button" class="mchip" aria-pressed="'+(fcat===k)+'" data-cat="'+esc(k)+'">'+CAT_ICON[k]+' '+esc(k)+' <span class="n">'+cnt(function(x){return x.cats.indexOf(k)>=0;})+'</span></button>';});
 $('#mg-fcat').innerHTML=c;
 var s='<button type="button" class="mchip s" aria-pressed="'+(!fsubj)+'" data-subj="">כל הנושאים</button>';
 SUBJ.forEach(function(k){s+='<button type="button" class="mchip s" aria-pressed="'+(fsubj===k)+'" data-subj="'+esc(k)+'">'+esc(k)+' <span class="n">'+cnt(function(x){return x.subj===k;})+'</span></button>';});
 $('#mg-fsubj').innerHTML=s;
 var w='<button type="button" class="mchip s" aria-pressed="'+(!fwho)+'" data-who="">כולם</button>';
 WHO.forEach(function(k){w+='<button type="button" class="mchip s" aria-pressed="'+(fwho===k[0])+'" data-who="'+k[0]+'">'+esc(k[1])+' <span class="n">'+cnt(function(x){return who(x)===k[0];})+'</span></button>';});
 $('#mg-fwho').innerHTML=w;
}
function cardHTML(x,i){
 var col=x.color||COLORS[i%COLORS.length];
 var tags=x.cats.map(function(c){return '<span class="mtag ty">'+CAT_ICON[c]+' '+esc(c)+'</span>';}).join('')+'<span class="mtag sj">'+esc(x.subj)+'</span>';
 var by=x.shared?'<p class="by">שותף ע״י <b>'+esc(x.name)+'</b></p>':'<p class="by">מהחומרים של <b>'+esc(x.by)+'</b></p>';
 var h='<article class="mcard '+col+(x.hidden?' hid':'')+(seen[x.id]===false?' new':'')+'" data-id="'+esc(x.id)+'"><div class="band"></div><div class="cb">';
 h+='<div class="tags">'+tags+'</div><h3>'+esc(x.title)+'</h3>'+by;
 if(x.hidden)h+='<span class="hidlab">🙈 מוסתר (רק את רואה)</span>';
 h+='<p class="desc">'+esc(x.desc)+'</p>';
 if(x.idea)h+='<div class="box idea"><h4>💡 הרעיון שאפשר להעתיק</h4><p>'+esc(x.idea)+'</p></div>';
 if(x.how)h+='<div class="box works"><h4>⚙️ איך זה עובד</h4><ul>'+x.how.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul></div>';
 if(x.prompt)h+='<div class="box ask"><h4><span>🤖 '+(x.shared?'הבקשה לבינה':'בקשה מוכנה לטאב')+'</span><button type="button" class="mcopy" data-copy="'+esc(x.id)+'">📋 העתקה</button></h4><pre>'+esc(x.prompt)+'</pre></div>';
 h+='<div class="acts">'+(x.url.charAt(0)==='#'?'<a class="btn open" href="'+esc(x.url)+'">'+(x.label||'👀 לצפייה כאן')+' ←</a>':'<a class="btn open" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+(x.label||kind(x.url))+' ↗</a>');
 if(x.shared&&isHost)h+='<button type="button" class="mini warn" data-hide="'+esc(x.id)+'" data-to="'+(x.hidden?0:1)+'">'+(x.hidden?'👁️ להחזיר':'🙈 להסתיר')+'</button>';
 if(x.shared&&(isHost||x.own))h+='<button type="button" class="mini danger" data-del="'+esc(x.id)+'">🗑️ מחיקה</button>';
 h+='</div>';
 if(x.shared)h+='<p class="by" style="margin:0;font-size:12.5px;font-weight:500" dir="ltr">'+esc(hostOf(x.url))+'</p>';
 return h+'</div></article>';
}
function soonHTML(s){return '<article class="mcard msoon"><div class="cb"><span class="mbig" aria-hidden="true">'+s.icon+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.text)+'</p></div></article>';}
function render(){
 chips();
 var list=all().filter(match);
 var vis=list.filter(function(x){return isHost||!x.hidden;});
 var h=vis.map(cardHTML).join('');
 var soon=SOON.filter(function(s){return !fsubj&&!fcat&&!q&&!fwho;});
 h+=soon.map(soonHTML).join('');
 $('#mg-grid').innerHTML=h;
 $('#mg-empty').hidden=!!h;
 var n=vis.length; var parts=[];if(fcat)parts.push(fcat);if(fsubj)parts.push(fsubj);if(fwho)parts.push(WHO.filter(function(k){return k[0]===fwho;})[0][1]);if(q)parts.push('«'+q+'»');
 $('#mg-showing').textContent=(parts.length?'מציגים '+n+' חומרים · '+parts.join(' · '):n+' חומרים במאגר');
 var ns=shared.filter(function(x){return !x.hidden;}).length;
 $('#mg-stats').textContent=ns?('📚 '+(SEED.length+ns)+' חומרים · '+ns+' שותפו ע״י מורים'):'📚 '+SEED.length+' חומרים להתחלה · מחכים לחומרים שלכם';
 if(isHost){$('#mg-hostcount').textContent='('+shared.length+' שותפו, '+shared.filter(function(x){return x.hidden;}).length+' מוסתרים)';}
 for(var k in seen)seen[k]=true;
}
function load(){
 var u='/api/items?sid='+encodeURIComponent(sid)+(isHost?'&host='+encodeURIComponent(hostKey):'');
 return api(u).then(function(j){if(!j.ok)return;
  var ids={};j.items.forEach(function(x){ids[x.id]=1;if(!(x.id in seen))seen[x.id]=first;});
  var sig=JSON.stringify(j.items);if(sig===load._sig)return;load._sig=sig;shared=j.items;first=false;render();
 }).catch(function(){});
}
document.addEventListener('click',function(e){
 var t=e.target.closest('button,a');if(!t||!t.closest('.mg'))return;
 if(t.hasAttribute('data-scroll')){var el=document.getElementById(t.getAttribute('data-scroll'));if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return;}
 if(t.hasAttribute('data-cat')){fcat=t.getAttribute('data-cat')||null;render();return;}
 if(t.hasAttribute('data-subj')){fsubj=t.getAttribute('data-subj')||null;render();return;}
 if(t.hasAttribute('data-who')){fwho=t.getAttribute('data-who')||null;render();return;}
 if(t.hasAttribute('data-open-share')){openShare();return;}
 if(t.hasAttribute('data-close')){$('#mg-share').close();return;}
 if(t.hasAttribute('data-copy')){var id=t.getAttribute('data-copy');var x=all().filter(function(y){return y.id===id;})[0];if(!x)return;copy(x.prompt,t);return;}
 if(t.hasAttribute('data-del')){var d=t.getAttribute('data-del');if(!confirm('למחוק את החומר מהמאגר?'))return;api('/api/del',{id:d,sid:sid,host:hostKey}).then(function(j){if(j.ok){toast('נמחק');load._sig=null;load();}else toast('לא הצלחנו למחוק');});return;}
 if(t.hasAttribute('data-hide')){api('/api/hide',{id:t.getAttribute('data-hide'),hidden:t.getAttribute('data-to')==='1',host:hostKey}).then(function(j){if(j.ok){toast(t.getAttribute('data-to')==='1'?'הוסתר':'הוחזר');load._sig=null;load();}});return;}
});
function copy(txt,btn){
 function ok(){btn.textContent='✓ הועתק';btn.classList.add('done');setTimeout(function(){btn.textContent='📋 העתקה';btn.classList.remove('done');},1800);}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(ok,fb);}else fb();
 function fb(){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok();}catch(e){toast('לא הצלחנו להעתיק');}a.remove();}
}
var dlg=$('#mg-share'),sf=$('#mg-sf');
$('#mg-scat').innerHTML='<option value="">בחרו סוג</option>'+CATS.map(function(c){return '<option>'+esc(c)+'</option>';}).join('');
$('#mg-ssubj').innerHTML='<option value="">בחרו נושא</option>'+SUBJ.map(function(c){return '<option>'+esc(c)+'</option>';}).join('');
function openShare(){ $('#mg-serr').textContent=''; var n=LS.get('tm_name'); if(n&&!sf.name.value)sf.name.value=n; if(fcat)sf.cat.value=fcat; if(fsubj)sf.subj.value=fsubj; if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open',''); setTimeout(function(){(sf.name.value?sf.title:sf.name).focus();},50);}
var ERR={name:'כתבו שם פרטי',title:'כתבו כותרת (לפחות 3 אותיות)',url:'צריך קישור מלא שמתחיל ב-https://',cat:'בחרו סוג ונושא',desc:'כתבו משפט אחד על החומר',rate:'שיתפתם הרבה ברגע אחד. נסו שוב בעוד כמה דקות',full:'המאגר מלא כרגע',sid:'רעננו את הדף ונסו שוב'};
sf.addEventListener('submit',function(e){
 e.preventDefault();
 var d={sid:sid,name:sf.name.value.trim(),title:sf.title.value.trim(),url:sf.url.value.trim(),cat:sf.cat.value,subj:sf.subj.value,desc:sf.desc.value.trim(),prompt:sf.prompt.value.trim(),website:sf.website.value};
 if(d.url&&!/^https:\/\//i.test(d.url)&&/^[\w-]+\./.test(d.url))d.url='https://'+d.url;
 var bad=d.name.length<2?'name':d.title.length<3?'title':!/^https:\/\/[^\s]+\.[^\s]+/i.test(d.url)?'url':(!d.cat||!d.subj)?'cat':d.desc.length<3?'desc':null;
 if(bad){$('#mg-serr').textContent=ERR[bad];var el=sf[bad==='cat'?(d.cat?'subj':'cat'):bad];if(el)el.focus();return;}
 var b=$('#mg-sbtn');b.disabled=true;b.textContent='משתפים...';
 api('/api/share',d).then(function(j){
  b.disabled=false;b.textContent='שיתוף במאגר';
  if(!j.ok){$('#mg-serr').textContent=ERR[j.error]||'משהו השתבש. נסו שוב';return;}
  LS.set('tm_name',d.name);
  sf.title.value='';sf.url.value='';sf.desc.value='';sf.prompt.value='';
  dlg.close();toast(j.dup?'החומר הזה כבר במאגר 👍':'תודה! החומר עלה למאגר 💚');
  fcat=null;fsubj=null;q='';$('#mg-q').value='';load._sig=null;
  load().then(function(){var c=document.querySelector('.mcard[data-id="'+j.id+'"]');if(c){c.scrollIntoView({block:'center'});c.classList.add('new');}});
 }).catch(function(){b.disabled=false;b.textContent='שיתוף במאגר';$('#mg-serr').textContent='אין חיבור. נסו שוב';});
});
var qt;$('#mg-q').addEventListener('input',function(e){clearTimeout(qt);qt=setTimeout(function(){q=e.target.value.trim().toLowerCase();render();},150);});
function inLib(){var v=document.getElementById('v-maagar');return v&&!v.hidden;}
var heroVis=true;
function fabSync(){var fab=$('.mg-layer .fab');if(fab)fab.classList.toggle('on',inLib()&&!heroVis);}
function start(){var hb=document.querySelector('#v-maagar .herobtns');if('IntersectionObserver' in window&&hb){new IntersectionObserver(function(es){heroVis=es[0].isIntersecting;fabSync();}).observe(hb);}else{heroVis=false;}
 render();load();
 setInterval(function(){if(!document.hidden&&inLib())load();},12000);
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&inLib())load();});
 document.addEventListener('tai:route',function(){fabSync();if(inLib())load();});
 fabSync();}
if(hostKey){api('/api/hostcheck',{host:hostKey}).then(function(j){isHost=!!j.host;if(isHost)$('#mg-hostbar').hidden=false;start();}).catch(start);}else start();
})();
