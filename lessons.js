const choice=(q,options,correct,why,hint)=>({q,options,correct,why,hint});
const fill=(q,code,answers,why,hint)=>({q,code,answers,why,hint});
const L=(title,desc,points,code,out,tip,ex)=>({title,desc,points,code,out,tip,ex});
const lessons=[
L("Python va birinchi dastur","Python — dastur yozish uchun ishlatiladigan, o‘qilishi oson dasturlash tili. Bugun birinchi kodingizni o‘rganasiz.",
["print() ekranga qiymat chiqaradi. Matn qo‘shtirnoq yoki birtirnoq ichida yoziladi.","# belgisi bilan izoh yoziladi. Python izohni bajarmaydi.","Python kodni odatda yuqoridan pastga bajaradi. Katta va kichik harflar farqlanadi."],
`# Birinchi dasturim
print("Salom, Python!")
print(2 + 3)`,"Salom, Python!\n5","Matn va sonlar turlicha: print(2 + 3) hisoblaydi, print('2 + 3') esa matnni chiqaradi.",[
choice("Ekranga matn chiqarish uchun qaysi buyruq ishlatiladi?",["input()","print()","type()"],1,"print() qiymatni ekranga chiqaradi.","Chiqarish inglizchada print."),
fill("Bo‘sh joyni to‘ldiring: Salom matnini chiqaring.",'___("Salom")',["print"],"print() funksiyasi kerak.","Funksiya nomini yozing."),
choice("print(7 + 2) natijasi nima?",["7 + 2","9","72"],1,"Sonlar qo‘shtirnoqsiz yozilgani uchun qo‘shiladi.","7 ga 2 ni qo‘shing.")]),
L("O‘zgaruvchilar","O‘zgaruvchi — keyinchalik foydalanish uchun qiymatga berilgan nom.",
["Qiymat = belgisi bilan biriktiriladi: yosh = 20.","Nom harf yoki pastki chiziq bilan boshlanadi; bo‘sh joy ishlatilmaydi.","Qiymatni o‘zgartirish mumkin: yosh = yosh + 1."],
`ism = "Ali"
yosh = 20
yosh = yosh + 1
print(ism)
print(yosh)`,"Ali\n21","Ma’noli nom tanlang: narx, jami, foydalanuvchi_ismi.",[
choice("Qaysi o‘zgaruvchi nomi to‘g‘ri?",["2son","mening ismim","mening_ismim"],2,"Nom raqam bilan boshlanmaydi va bo‘sh joy bo‘lmaydi.","Pastki chiziqdan foydalanish mumkin."),
fill("x o‘zgaruvchisiga 10 qiymatini bering.","x ___ 10",["="],"= qiymat biriktiradi.","Bitta tenglik belgisi."),
choice("x = 5; x = x + 3. x qiymati?",["5","8","3"],1,"x ning eski qiymatiga 3 qo‘shiladi.","5 + 3.")]),
L("Ma’lumot turlari","Qiymatning turi u bilan qanday amal bajarish mumkinligini belgilaydi.",
["int — butun son; float — kasr son; str — matn; bool — True yoki False.","type() qiymat turini aniqlaydi.","int(), float(), str() orqali mos qiymatlarni boshqa turga o‘tkazish mumkin."],
`son = 12
narx = 7.5
ism = "Zarina"
faol = True
print(type(son))
print(int("25") + 5)`,"<class 'int'>\n30","'12' matn, 12 esa butun son. Ularni qo‘shishdan oldin mos turga o‘tkazing.",[
choice("3.14 qaysi turga kiradi?",["int","str","float"],2,"Nuqtali kasr son float turidir.","Kasr son — float."),
fill("Matnni butun songa aylantiring.",'yosh = ___("21")',["int"],"int() butun songa aylantiradi.","integer so‘zining qisqartmasi."),
choice('type("True") qanday tur?',["bool","str","int"],1,"Qo‘shtirnoq ichidagi True matn hisoblanadi.","Qo‘shtirnoqqa qarang.")]),
L("Operatorlar","Operatorlar hisoblash, taqqoslash va mantiqiy amallarni bajarishga yordam beradi.",
["+ − * / — qo‘shish, ayirish, ko‘paytirish, bo‘lish. // — pastga yaxlitlangan bo‘linma.","% — qoldiq, ** — daraja. == va != — tenglik va teng emaslik.","and, or, not mantiqiy shartlarni birlashtiradi."],
`print(17 // 5)
print(17 % 5)
print(2 ** 3)
print(8 > 3 and 5 == 5)`,"3\n2\n8\nTrue","= qiymat beradi, == esa ikki qiymatni solishtiradi.",[
choice("17 % 5 ning natijasi?",["3","2","5"],1,"17 = 5 × 3 + 2.","Bo‘lgandagi qoldiqni aniqlang."),
fill("a va b tengligini tekshiring.","a ___ b",["=="],"== tenglikni tekshiradi.","Ikki tenglik belgisi."),
choice("True and False natijasi?",["True","False","None"],1,"and uchun ikkala shart ham True bo‘lishi kerak.","Ikkalasi ham rostmi?")]),
L("input() va print()","Dastur foydalanuvchi bilan muloqot qilishi uchun kiritish va chiqarishdan foydalanamiz.",
["input() foydalanuvchidan matn qabul qiladi.","input() har doim str qaytaradi; son uchun int(input()) yoki float(input()) ishlating.","f-string orqali matnga qiymat qo‘shish mumkin: f'Salom, {ism}'."],
`ism = input("Ismingiz: ")
yosh = int(input("Yoshingiz: "))
print(f"Salom, {ism}!")
print(f"Keyingi yil: {yosh + 1}")`,"Ismingiz: Ali\nYoshingiz: 19\nSalom, Ali!\nKeyingi yil: 20","input() ichidagi matn savol sifatida ko‘rinadi, foydalanuvchi javobi esa qiymat bo‘ladi.",[
choice("input() odatda qanday tur qaytaradi?",["str","float","bool"],0,"Kiritilgan qiymat matn bo‘ladi.","Hatto 10 yozilsa ham matn."),
fill("Ismni foydalanuvchidan oling.",'ism = ___("Ismingiz: ")',["input"],"input() foydalanuvchi javobini kutadi.","Kiritish funksiyasi."),
choice('ism = "Ali"; print(f"Salom, {ism}") natijasi?',["Salom, ism","Salom, Ali","Salom, {ism}"],1,"f-string jingalak qavs ichidagi qiymatni hisoblaydi.","{ism} o‘rniga qiymat keladi.")]),
L("Matnlar (string)","Matnlar bilan ishlashda indeks, kesma va tayyor metodlar juda foydali.",
["Matn indekslari 0 dan boshlanadi: 'Python'[0] — 'P'.","len() uzunlikni o‘lchaydi, [start:stop] kesma oladi (stop kirmaydi).","upper(), lower(), strip(), replace() matndan yangi matn hosil qiladi."],
`til = "Python"
print(til[0])
print(til[1:4])
print(len(til))
print(til.upper())`,"P\nyth\n6\nPYTHON","String o‘zgarmas tur: metod natijasini saqlash uchun yangi o‘zgaruvchiga biriktiring.",[
choice('"Salom"[0] natijasi?',["a","S","m"],1,"Birinchi belgi indeksi 0.","Indeks 0 birinchi belgi."),
fill("Matnni kichik harflarga o‘tkazing.","matn.___()",["lower"],"lower() kichik harfli matn qaytaradi.","upper() ning aksi."),
choice('len("Python") natijasi?',["5","6","7"],1,"Python olti belgidan iborat.","Harflarni sanang.")]),
L("Shart operatorlari: if, elif, else","Dastur ma’lum shart asosida turli harakatlarni bajarishi mumkin.",
["if shart rost bo‘lganda bajariladi.","elif oldingi shart bajarilmaganda boshqa shartni tekshiradi. else qolgan holatlar uchun.","Blok ichidagi kod bir xil chekinish (odatda 4 bo‘sh joy) bilan yoziladi."],
`ball = 75
if ball >= 90:
    print("A'lo")
elif ball >= 60:
    print("O'tdingiz")
else:
    print("Qayta urinib ko'ring")`,"O'tdingiz","Shart oxirida : belgisini va ichki blokdagi chekinishni unutmang.",[
choice("Qaysi kalit so‘z muqobil shart qo‘yadi?",["elif","return","for"],0,"elif oldingi shart yolg‘on bo‘lsa tekshiriladi.","else if qisqartmasi."),
fill("Agar yosh 18 yoki undan katta bo‘lsa:",'if yosh ___ 18:',[" >=".trim()],">= katta yoki tengligini tekshiradi.","Katta yoki teng belgisi."),
choice("x = 3; if x > 5: print('A') else: print('B') (to‘g‘ri chekinish bilan) natija?",["A","B","Ikkalasi"],1,"3 > 5 yolg‘on, shuning uchun else bajariladi.","Shart rostmi?")]),
L("for sikli va range()","Sikl bir xil amalni bir necha marta takrorlaydi.",
["for ketma-ketlikning har bir elementidan o‘tadi.","range(5) 0, 1, 2, 3, 4 qiymatlarini hosil qiladi.","range(start, stop, step) boshlanish, to‘xtash chegarasi va qadamni belgilaydi."],
`for i in range(1, 4):
    print(i)

for harf in "Py":
    print(harf)`,"1\n2\n3\nP\ny","range() ning stop qiymati natijaga kirmaydi.",[
choice("range(4) qanday qiymatlar beradi?",["1, 2, 3, 4","0, 1, 2, 3","0, 1, 2, 3, 4"],1,"0 dan boshlanadi va 4 kirmaydi.","Oxirgi chegara kirmaydi."),
fill("Siklni 5 marta bajaring.","for i in ___(5):",["range"],"range(5) beshta qiymat yaratadi.","Sonlar oralig‘i funksiyasi."),
choice("for i in range(2, 7, 2): print(i) natijasi?",["2, 4, 6","2, 4, 6, 8","2, 3, 4, 5, 6"],0,"2 dan boshlab 2 qadam bilan 7 dan kichik sonlar.","Qadam 2.")]),
L("while, break va continue","while shart rost turgan vaqt davomida kodni takrorlaydi.",
["while shartni har safar tekshiradi.","break siklni darhol tugatadi; continue joriy takrorlashni tashlab o‘tadi.","Cheksiz sikl bo‘lmasligi uchun shartga ta’sir qiladigan qiymatni o‘zgartiring."],
`i = 1
while i <= 3:
    print(i)
    i += 1`,"1\n2\n3","i += 1 yozuvi i = i + 1 bilan bir xil vazifani bajaradi.",[
choice("Siklni darhol tugatadigan buyruq qaysi?",["continue","break","while"],1,"break sikldan chiqadi.","To‘xtatish."),
fill("i qiymatini birga oshiring.","i ___ 1",["+="]," += qiymatga qo‘shib, yangisini saqlaydi.","Qo‘shib biriktirish operatori."),
choice("while False: print('Salom') necha marta bajariladi?",["0","1","Cheksiz"],0,"Shart boshidanoq yolg‘on.","False — yolg‘on.")]),
L("List — ro‘yxatlar","Ro‘yxat bir nechta qiymatni tartibli va o‘zgaruvchan shaklda saqlaydi.",
["List kvadrat qavs [] bilan yoziladi; indeks 0 dan boshlanadi.","append() oxiriga qo‘shadi, remove() birinchi mos qiymatni olib tashlaydi.","len() elementlar sonini beradi; for yordamida ro‘yxatdan o‘tiladi."],
`mevalar = ["olma", "anor"]
mevalar.append("banan")
print(mevalar[1])
print(len(mevalar))
print(mevalar)`,"anor\n3\n['olma', 'anor', 'banan']","list[-1] ro‘yxatning oxirgi elementini oladi.",[
choice('["a", "b", "c"][1] natijasi?',["a","b","c"],1,"1 indeks ikkinchi elementdir.","Indeks 0 dan boshlanadi."),
fill("Ro‘yxat oxiriga 7 ni qo‘shing.","sonlar.___(7)",["append"],"append() oxiriga qo‘shadi.","add emas, append."),
choice("len([2, 4, 6, 8]) natijasi?",["3","4","20"],1,"To‘rtta element bor.","Elementlarni sanang.")]),
L("Tuple va Set","Tuple tartibli, lekin o‘zgarmas to‘plam; set takrorlanmaydigan elementlar to‘plami.",
["Tuple (1, 2) shaklida yoziladi; bir elementli tuple uchun (1,) kerak.","Set {1, 2, 3} takroriy qiymatlarni olib tashlaydi. U indeks bilan olinmaydi.","set() bo‘sh set yaratadi. add() element qo‘shadi."],
`nuqta = (4, 9)
print(nuqta[0])
sonlar = {1, 2, 2, 3}
print(len(sonlar))
sonlar.add(4)
print(4 in sonlar)`,"4\n3\nTrue","{} bo‘sh lug‘at yaratadi, bo‘sh set uchun set() yozing.",[
choice("Qaysi tur o‘zgarmas ketma-ketlik?",["list","tuple","set"],1,"Tuple elementini o‘zgartirib bo‘lmaydi.","Qavs bilan berilgan."),
fill("Bo‘sh set yarating.","s = ___()",["set"],"set() bo‘sh set hosil qiladi.","Tur nomining o‘zi."),
choice("len({1, 1, 2}) natijasi?",["3","2","1"],1,"Set takrorlarni saqlamaydi.","Noyob qiymatlarni sanang.")]),
L("Dictionary — lug‘atlar","Lug‘at ma’lumotni kalit va qiymat juftligi sifatida saqlaydi.",
["Lug‘at: {'ism': 'Ali', 'yosh': 20}.","Kalit orqali qiymat olinadi: talaba['ism']. get() topilmagan kalit uchun odatda None qaytaradi.","Qiymatni yangilash yoki yangi kalit qo‘shish uchun dict[kalit] = qiymat yoziladi."],
`talaba = {"ism": "Ali", "yosh": 20}
talaba["yosh"] = 21
print(talaba["ism"])
print(talaba.get("yosh"))`,"Ali\n21","Kalitlar noyob bo‘ladi. Bir xil kalitga yangi qiymat berilsa, eskisi almashadi.",[
choice("Lug‘at qiymati qanday olinadi?",["Kalit orqali","Faqat tartib raqami orqali","Har doim append() bilan"],0,"Lug‘at kalitdan foydalanadi.","Kalit-qiymat juftligini eslang."),
fill("Lug‘atda ismni oling.",'talaba[___]',["'ism'",'"ism"'],"'ism' kaliti kerak.","Qo‘shtirnoq ichida kalit."),
choice("d = {'a': 1}; d['a'] = 5. d['a'] natijasi?",["1","5","None"],1,"Qiymat 5 ga yangilandi.","Oxirgi biriktirishga qarang.")]),
L("Funksiyalar: def va return","Funksiya qayta foydalaniladigan kod bo‘lagi. U parametr qabul qilishi va natija qaytarishi mumkin.",
["def nom(parametr): yordamida funksiya yaratiladi.","Chaqirish uchun nom(qiymat) yoziladi.","return natija qaytaradi; return bo‘lmasa, funksiya None qaytaradi."],
`def kvadrat(x):
    return x * x

natija = kvadrat(5)
print(natija)`,"25","print() natijani ko‘rsatadi, return esa uni chaqirgan kodga qaytaradi.",[
choice("Funksiya yaratish kalit so‘zi?",["def","function","func"],0,"Python def bilan funksiya yaratadi.","define qisqartmasi."),
fill("Natijani qaytaring.","def ikki(x):\n    ___ x * 2",["return"],"return hisoblangan qiymatni qaytaradi.","Qaytarish kalit so‘zi."),
choice("kvadrat(4) yuqoridagi funksiya bilan nima qaytaradi?",["8","16","4"],1,"4 × 4 = 16.","Sonni o‘ziga ko‘paytiring.")]),
L("Xatolar va try/except","Xatolarni tushunish va boshqarish dasturingizni ishonchliroq qiladi.",
["SyntaxError — noto‘g‘ri sintaksis; NameError — aniqlanmagan nom.","ValueError noto‘g‘ri qiymat, ZeroDivisionError nolga bo‘lish holatida yuz beradi.","try ichida xato chiqishi mumkin bo‘lgan kod, except ichida tegishli xatoga javob yoziladi."],
`try:
    son = int("salom")
    print(son)
except ValueError:
    print("Butun son kiriting")`,"Butun son kiriting","Aniq istisno turini ko‘rsatish odatda barcha xatolarni tutishdan yaxshiroq.",[
choice('int("abc") qanday xato beradi?',["ValueError","NameError","SyntaxError"],0,"abc matni butun songa aylantirilmaydi.","Qiymat noto‘g‘ri."),
fill("Xatoni tutish blokini yozing.","try:\n    print(10 / 0)\n___ ZeroDivisionError:",["except"],"except mos xatoni ushlaydi.","try dan keyingi kalit so‘z."),
choice("10 / 0 qanday xato beradi?",["TypeError","ZeroDivisionError","IndexError"],1,"Nolga bo‘lib bo‘lmaydi.","Nolga bo‘lish.")]),
L("Modullar va fayllar","Modullar tayyor funksiyalarni ishlatish, fayllar esa ma’lumotni saqlashga yordam beradi.",
["import math kabi buyruq modulni yuklaydi; math.sqrt(16) ildiz hisoblaydi.","with open('fayl.txt', 'w', encoding='utf-8') as f: matn yozish uchun ishlatiladi.","'r' o‘qish, 'w' yozish (eski tarkibni o‘chiradi), 'a' oxiriga qo‘shish rejimi."],
`import math
print(math.sqrt(16))
with open("salom.txt", "w", encoding="utf-8") as f:
    f.write("Salom")
with open("salom.txt", "r", encoding="utf-8") as f:
    print(f.read())`,"4.0\nSalom","with bloki tugaganda fayl avtomatik yopiladi. 'w' rejimi mavjud fayl tarkibini almashtiradi.",[
choice("Modulni dasturga qo‘shish uchun?",["include","import","module"],1,"import yordamida modul yuklanadi.","Python import kalit so‘zidan foydalanadi."),
fill("math modulidan ildiz funksiyasini chaqiring.","print(math.___(25))",["sqrt"],"sqrt() kvadrat ildiz hisoblaydi.","square root qisqartmasi."),
choice("Qaysi rejim faylni faqat o‘qish uchun ochadi?",["w","a","r"],2,"r — read, o‘qish rejimi.","read so‘zining birinchi harfi.")]),
L("Klasslar va obyektlar","Klass obyektlarning xususiyatlari va harakatlarini bir joyda belgilaydi.",
["class kalit so‘zi bilan klass yaratiladi.","__init__ obyekt yaratilganda ishga tushadi; self joriy obyektni bildiradi.","Metod klass ichidagi funksiya. Obyekt atributlari self.atribut orqali saqlanadi."],
`class Talaba:
    def __init__(self, ism):
        self.ism = ism

    def salom(self):
        return f"Salom, {self.ism}!"

t = Talaba("Aziza")
print(t.salom())`,"Salom, Aziza!","Klassni qolipga, obyektni esa shu qolipdan yaratilgan alohida nusxaga o‘xshatish mumkin.",[
choice("Klass yaratish kalit so‘zi?",["def","class","object"],1,"class yangi klassni ta’riflaydi.","Klass so‘zining inglizchasi."),
fill("Joriy obyektga murojaat qiling.","def salom(___):",["self"],"self odatda joriy obyekt parametri.","O‘zini bildiruvchi so‘z."),
choice("Yuqoridagi Talaba('Ali').salom() natijasi?",["Salom, Ali!","Salom, Aziza!","Ali"],0,"Yangi obyekt ism atributida Ali saqlaydi.","Qaysi ism berildi?")])
];
