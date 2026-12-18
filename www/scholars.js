// 365 Muslim scholars, one per day (day-of-year). Dates are approximate (c. = circa); verify before sharing.
const SCHOLARS=[
[
"Al-Khwarizmi",
"c.780–850",
"Mathematics",
"His book on al-jabr gave us the word \"algebra\"; the word \"algorithm\" comes from his name."
],
[
"Nasir al-Din al-Tusi",
"1201–1274",
"Astronomy",
"Led the Maragha observatory; the \"Tusi couple\" is named after him."
],
[
"Al-'Izz ibn 'Abd al-Salam",
"1181–1262",
"Fiqh",
"Called \"Sultan of the Scholars\"; taught and served as judge in Cairo."
],
[
"Ibn Qutayba",
"828–889",
"Literature and hadith",
"Wrote Adab al-Katib and 'Uyun al-Akhbar."
],
[
"Ibn Hisham (biographer)",
"d. 833",
"Sira",
"Edited Ibn Ishaq's biography of the Prophet ﷺ."
],
[
"Sahnun",
"776–854",
"Fiqh",
"Qayrawan scholar who compiled the Mudawwana of the Maliki school."
],
[
"Najm al-Din al-Nasafi",
"1068–1142",
"Theology",
"Wrote a short creed (al-'Aqa'id) widely taught in Hanafi circles."
],
[
"Ibn Hibban",
"c.884–965",
"Hadith",
"Compiled a Sahih collection and a work on narrators."
],
[
"'Ata' ibn Abi Rabah",
"c.652–732",
"Fiqh",
"Leading mufti of Makkah among the tabi'un."
],
[
"Habash al-Hasib",
"c.770–870",
"Astronomy",
"Compiled astronomical tables and worked on trigonometric functions."
],
[
"Al-Kindi",
"c.801–873",
"Philosophy",
"Called the \"Philosopher of the Arabs\"; he wrote on cryptanalysis, including frequency analysis."
],
[
"Evliya Çelebi",
"1611–c.1685",
"Travel",
"Ottoman traveller who wrote the Seyahatname."
],
[
"Ibn Hamza al-Maghribi",
"d. 1587",
"Mathematics",
"Algerian mathematician who wrote about logarithm-like ideas."
],
[
"Al-Kisa'i",
"737–805",
"Qira'at and grammar",
"One of the ten recognized reciters of the Qur'an."
],
[
"Mohamed Hussein Heikal",
"1888–1956",
"Writer",
"Egyptian writer who wrote the life of the Prophet ﷺ and Hayat Muhammad."
],
[
"Ibn Rajab al-Hanbali",
"1335–1393",
"Hadith and zuhd",
"Wrote Jami' al-'Ulum wa al-Hikam on the Forty Hadith."
],
[
"Mu'adh ibn Jabal",
"c.603–639",
"Fiqh",
"Companion whom the Prophet ﷺ described as the most knowledgeable about halal and haram."
],
[
"Aziz Sancar",
"born 1946",
"Biochemistry",
"Turkish scientist who shared the 2015 Nobel Prize in Chemistry for DNA repair research."
],
[
"Al-Qurtubi",
"c.1214–1273",
"Tafsir",
"Andalusian scholar buried in Egypt; wrote al-Jami' li-Ahkam al-Qur'an."
],
[
"Al-Bahuti",
"1595–1641",
"Fiqh",
"Egyptian Hanbali scholar who wrote Kashshaf al-Qina'."
],
[
"'A'isha bint Abi Bakr",
"c.614–678",
"Hadith and fiqh",
"Mother of the Believers; one of the greatest narrators and teachers among the Companions."
],
[
"Al-Razi (Rhazes)",
"865–925",
"Medicine",
"Wrote al-Hawi and a famous treatise separating smallpox from measles."
],
[
"Jabir ibn Hayyan",
"8th–9th century",
"Chemistry",
"Works attributed to him helped develop laboratory methods; some are by later authors."
],
[
"Muslim ibn al-Hajjaj",
"c.821–875",
"Hadith",
"Compiled Sahih Muslim, one of the two Sahihs."
],
[
"Ibn 'Abd al-Barr",
"978–1071",
"Hadith and fiqh",
"Andalusian scholar who wrote al-Tamhid and al-Istidhkar."
],
[
"Mujahid ibn Jabr",
"642–722",
"Tafsir",
"Student of Ibn 'Abbas and a major early mufassir."
],
[
"Jamal al-Din al-Afghani",
"1838–1897",
"Reform",
"Reformer who urged Muslims to unite and pursue modern science."
],
[
"Al-Mawardi",
"972–1058",
"Fiqh and political thought",
"Wrote al-Ahkam al-Sultaniyya on governance."
],
[
"Ali ibn Abbas al-Majusi",
"d. c.994",
"Medicine",
"Wrote Kamil al-Sina'a al-Tibbiyya, a complete medical encyclopedia."
],
[
"Sufyan al-Thawri",
"716–778",
"Hadith and fiqh",
"Kufan scholar famous for his piety and hadith knowledge."
],
[
"Sahl al-Tustari",
"c.818–896",
"Sufism and tafsir",
"Wrote an early Sufi commentary on the Qur'an."
],
[
"Abd al-Ghani al-Maqdisi",
"1146–1203",
"Hadith",
"Hanbali scholar who wrote Umdat al-Ahkam."
],
[
"Abu al-Hasan al-Ash'ari",
"874–936",
"Theology",
"Founder of the Ash'ari school of theology."
],
[
"Al-Sharif al-Jurjani",
"1340–1413",
"Theology and language",
"Wrote al-Ta'rifat, a dictionary of definitions."
],
[
"Ibn Bassal",
"11th century",
"Agriculture",
"Toledo agronomist who wrote a book on farming."
],
[
"Fatima al-Fihri",
"c.800–880",
"Education",
"Founded al-Qarawiyyin in Fez (859), often called the oldest continuously running university."
],
[
"Abdullah ibn Mas'ud",
"c.594–653",
"Qur'an and fiqh",
"Companion who was one of the first to recite the Qur'an openly in Makkah."
],
[
"Ali ibn Abi Talib",
"599–661",
"Knowledge and judgment",
"Fourth caliph, known for his knowledge, eloquence and judgment."
],
[
"Malik ibn Anas",
"711–795",
"Fiqh and hadith",
"Founder of the Maliki school and author of al-Muwatta."
],
[
"Hassan Fathy",
"1900–1989",
"Architecture",
"Egyptian architect who championed mud-brick building for ordinary people."
],
[
"Al-Ghazali",
"1058–1111",
"Theology and ethics",
"Wrote Ihya' 'Ulum al-Din and Tahafut al-Falasifa."
],
[
"Al-Zarkashi",
"1344–1392",
"Fiqh and Qur'anic sciences",
"Wrote al-Burhan fi 'Ulum al-Qur'an."
],
[
"Ibn 'Arabi",
"1165–1240",
"Sufism and philosophy",
"Andalusian mystic who wrote al-Futuhat al-Makkiyya (his works are debated by scholars)."
],
[
"Ibn al-Baytar",
"c.1190–1248",
"Pharmacy and botany",
"Described about 1,400 plants and drugs in his compendium."
],
[
"Thabit ibn Qurra",
"826–901",
"Mathematics and astronomy",
"Translated Greek works and studied amicable numbers."
],
[
"Fatima bint Sa'd al-Khayr",
"1114–1205",
"Hadith",
"Andalusian-born scholar of Cairo and Damascus; she taught many hadith students."
],
[
"Nizam al-Mulk",
"1018–1092",
"Statesman and education",
"Founded the Nizamiyya schools and wrote Siyasatnama."
],
[
"Ibn Tumart",
"c.1080–1130",
"Reform",
"Founder of the Almohad movement."
],
[
"Al-Ghafiqi",
"d. 1165",
"Botany",
"Andalusian scholar who wrote a detailed book on simple drugs."
],
[
"Mulla Sadra",
"1572–1640",
"Philosophy",
"Persian philosopher who wrote al-Asfar al-Arba'a."
],
[
"Nana Asma'u",
"1793–1864",
"Education",
"Daughter of dan Fodio; scholar, poet and teacher of women in Sokoto."
],
[
"Al-Bakri",
"c.1014–1094",
"Geography",
"Andalusian geographer who wrote on Africa and Europe."
],
[
"Al-Shawkani",
"1759–1834",
"Tafsir and fiqh",
"Yemeni scholar who wrote Fath al-Qadir."
],
[
"Al-Hakim al-Naysaburi",
"933–1014",
"Hadith",
"Compiled al-Mustadrak 'ala al-Sahihayn."
],
[
"Abu Dawud",
"817–889",
"Hadith",
"Compiled Sunan Abi Dawud, focusing on legal hadith."
],
[
"Al-Iraqi",
"1325–1404",
"Hadith",
"Egyptian scholar who versified the science of hadith."
],
[
"Ibn al-Salah",
"1181–1245",
"Hadith sciences",
"Wrote the Muqaddimah on hadith terminology."
],
[
"Abdus Salam",
"1926–1996",
"Physics",
"Pakistani physicist who shared the 1979 Nobel Prize in Physics."
],
[
"Ulugh Beg",
"1394–1449",
"Astronomy",
"Timurid ruler who built a great observatory in Samarkand."
],
[
"Ibn Malik",
"1204–1274",
"Grammar",
"Andalusian grammarian who wrote the Alfiyya."
],
[
"Al-Mu'ayyad al-Shirazi",
"c.1000–1078",
"Theology",
"Fatimid scholar who wrote and served as chief missionary."
],
[
"Ibn Wahb",
"743–812",
"Fiqh and hadith",
"Egyptian Maliki scholar and student of Malik."
],
[
"Al-Dinawari",
"c.828–896",
"Botany",
"Wrote the Book of Plants, a major early botanical work."
],
[
"Yaqut al-Hamawi",
"1179–1229",
"Geography",
"Compiled the Mu'jam al-Buldan, a huge dictionary of places."
],
[
"Al-Khazini",
"12th century",
"Physics",
"Wrote the Book of the Balance of Wisdom on weights and density."
],
[
"Al-Istakhri",
"d. c.957",
"Geography",
"Persian geographer who produced the Book of Routes and Realms."
],
[
"Ibn Kathir",
"1301–1373",
"Tafsir and history",
"Wrote a well-known tafsir and al-Bidaya wa al-Nihaya."
],
[
"Ibrahim ibn Adham",
"c.718–782",
"Zuhd",
"Prince of Balkh who left the throne for a life of worship."
],
[
"Taqi al-Din",
"1526–1585",
"Astronomy",
"Ottoman astronomer who built an observatory in Istanbul and described a steam jack."
],
[
"Abu al-Fida",
"1273–1331",
"Geography and history",
"Syrian prince and geographer who wrote Taqwim al-Buldan."
],
[
"Ibn al-Jazari",
"1350–1429",
"Qira'at",
"Wrote al-Nashr and the Jazariyya, key works on tajwid and qira'at."
],
[
"Ibn Abi Zayd al-Qayrawani",
"922–996",
"Fiqh",
"Wrote al-Risala, a classic Maliki text."
],
[
"Al-Biruni",
"973–after 1050",
"Astronomy and geography",
"Measured the Earth's radius with a clever mountain-top method and wrote on India."
],
[
"Abu Nu'aym al-Isfahani",
"948–1038",
"Hadith and biography",
"Wrote Hilyat al-Awliya', a biography of pious early Muslims."
],
[
"Abd al-Hamid ibn Badis",
"1889–1940",
"Reform",
"Algerian scholar who led the Association of Algerian Muslim Ulama."
],
[
"Al-Sakkaki",
"1160–1229",
"Rhetoric",
"Wrote Miftah al-'Ulum on Arabic rhetoric."
],
[
"Al-Muzani",
"791–878",
"Fiqh",
"Egyptian student of al-Shafi'i who wrote al-Mukhtasar."
],
[
"Al-Tha'labi",
"d. 1035",
"Tafsir",
"Wrote al-Kashf wa al-Bayan, a large tafsir."
],
[
"Muhammad al-Ghazali (Egyptian)",
"1917–1996",
"Islamic thought",
"Egyptian writer who wrote widely on Islam and modern life."
],
[
"Ali ibn Rabban al-Tabari",
"c.838–870",
"Medicine",
"Wrote Firdaws al-Hikma, one of the first Arabic medical encyclopedias."
],
[
"Ibn Miskawayh",
"932–1030",
"Ethics and history",
"Wrote Tahdhib al-Akhlaq on moral education."
],
[
"Al-Maqrizi",
"1364–1442",
"History",
"Cairo historian who wrote the Khitat, a topographical history of Egypt."
],
[
"Abu Bakr al-Turtushi",
"c.1059–1126",
"Fiqh and political thought",
"Wrote Siraj al-Muluk, a guide on rulership."
],
[
"Ibn Manzur",
"1233–1311",
"Language",
"Wrote Lisan al-'Arab, a major Arabic dictionary."
],
[
"Al-Shatibi",
"d. 1388",
"Usul and maqasid",
"Andalusian scholar who wrote al-Muwafaqat on the objectives of Shari'ah."
],
[
"Ridwan ibn al-Sa'ati",
"d. 1203",
"Engineering",
"Built the water clock at the Jayrun gate of the Umayyad Mosque and wrote a book about it."
],
[
"Al-Zahrawi (Abulcasis)",
"936–1013",
"Surgery",
"His al-Tasrif included drawings of surgical instruments."
],
[
"Ibn Hajar al-Asqalani",
"1372–1449",
"Hadith",
"Wrote Fath al-Bari, the best-known commentary on Sahih al-Bukhari."
],
[
"Ibn Sirin",
"653–729",
"Hadith and interpretation",
"Basran tabi'i known for his piety and for dream interpretation."
],
[
"Al-Qazwini",
"c.1203–1283",
"Cosmography",
"Wrote Wonders of Creation, a famous illustrated cosmography."
],
[
"Al-Qalasadi",
"1412–1486",
"Mathematics",
"Andalusian mathematician who used algebraic symbols."
],
[
"Salman al-Farisi",
"d. c.656",
"Companion and scholar",
"Persian Companion who suggested the Trench strategy."
],
[
"Abul Hasan Ali Nadwi",
"1914–1999",
"Islamic thought",
"Indian scholar who wrote on history and the revival of Islamic thought."
],
[
"Al-Kashi",
"c.1380–1429",
"Mathematics",
"Calculated pi to 16 decimal places at Samarkand."
],
[
"Al-Nasa'i",
"829–915",
"Hadith",
"Compiled al-Sunan al-Sughra, known for its strict standards."
],
[
"Zaynab al-Shahda",
"1100–1178",
"Hadith",
"Baghdad scholar called \"pride of women\", teacher of many."
],
[
"Ibn Majah",
"824–887",
"Hadith",
"Compiled Sunan Ibn Majah, one of the six major books."
],
[
"Al-Suyuti",
"1445–1505",
"Multiple sciences",
"Egyptian polymath who wrote hundreds of works, including Tafsir al-Jalalayn (part)."
],
[
"Al-Asma'i",
"740–828",
"Language and poetry",
"Basran scholar who collected Arabic poetry and wrote on animals."
],
[
"Al-Taftazani",
"1322–1390",
"Theology and logic",
"Wrote Sharh al-'Aqa'id and many works in Samarkand."
],
[
"Muhammad Abduh",
"1849–1905",
"Reform and tafsir",
"Egyptian scholar and Grand Mufti who called for educational reform."
],
[
"Abu Ishaq al-Shirazi",
"1003–1083",
"Fiqh",
"Shafi'i scholar of Baghdad's Nizamiyya who wrote al-Muhadhdhab."
],
[
"Farid al-Din 'Attar",
"c.1145–c.1221",
"Poetry and Sufism",
"Wrote Mantiq al-Tayr (The Conference of the Birds)."
],
[
"Ibn Juzayy",
"1294–1357",
"Fiqh and tafsir",
"Andalusian scholar who wrote al-Tashil li-'Ulum al-Tanzil."
],
[
"Ibn Sa'd",
"784–845",
"Biography",
"Wrote al-Tabaqat al-Kubra, biographies of early Muslims."
],
[
"Abu al-Hasan al-'Amiri",
"d. 992",
"Philosophy",
"Persian philosopher who compared religions and sciences."
],
[
"Al-Suhrawardi (Shihab al-Din)",
"1145–1234",
"Sufism",
"Baghdad scholar who wrote 'Awarif al-Ma'arif."
],
[
"Abd al-Qadir al-Jilani",
"1077–1166",
"Sufism and fiqh",
"Baghdad scholar and preacher; founder of the Qadiri path."
],
[
"Al-Hakim al-Tirmidhi",
"c.820–910",
"Sufism",
"Wrote Khatm al-Awliya' and works on spiritual knowledge."
],
[
"Umm Salama",
"d. c.680",
"Hadith",
"Mother of the Believers who narrated many hadith and was known for her wisdom."
],
[
"Al-Kasani",
"d. 1191",
"Fiqh",
"Wrote Bada'i' al-Sana'i', a respected Hanafi work."
],
[
"Al-Tabari",
"839–923",
"Tafsir and history",
"Wrote Jami' al-Bayan (tafsir) and a long world history."
],
[
"Ali ibn al-Madini",
"778–849",
"Hadith criticism",
"Teacher of al-Bukhari and expert in the science of narrators."
],
[
"Sharaf al-Din al-Tusi",
"c.1135–1213",
"Mathematics",
"Worked on cubic equations and invented a linear astrolabe."
],
[
"Ibn Tufayl",
"c.1105–1185",
"Philosophy",
"Wrote Hayy ibn Yaqzan, a philosophical story about a self-taught boy."
],
[
"Omar Khayyam",
"1048–1131",
"Mathematics and astronomy",
"Classified cubic equations and helped design the Jalali calendar."
],
[
"Abu Talib al-Makki",
"d. 996",
"Sufism",
"Wrote Qut al-Qulub on the practice of the heart."
],
[
"Al-Awza'i",
"707–774",
"Fiqh",
"Syrian jurist whose school spread in the early Muslim lands."
],
[
"Ibn Sa'id al-Maghribi",
"1213–1286",
"Geography",
"Andalusian geographer and historian."
],
[
"Abu Zayd al-Balkhi",
"850–934",
"Geography and psychology",
"Founder of the Balkhi school of geography; wrote on health of the soul and body."
],
[
"Ali Moustafa Mosharafa",
"1898–1950",
"Physics",
"Egyptian physicist, a colleague of Einstein, known for his relativity work."
],
[
"Ibn Jurayj",
"c.699–767",
"Hadith",
"Makkan scholar and one of the first to write hadith in books."
],
[
"Abu 'Ubayda",
"728–825",
"Language",
"Wrote on Arabic idioms and early poetry."
],
[
"Abbas ibn Firnas",
"810–887",
"Invention",
"Andalusian polymath known for an early attempt at flight."
],
[
"Al-Idrisi",
"1100–1165",
"Geography",
"Made the Tabula Rogeriana world map for King Roger II of Sicily."
],
[
"Al-Hasan al-Marrakushi",
"c.1262",
"Astronomy",
"Moroccan astronomer who wrote on sundials and astronomical instruments."
],
[
"Ibn Taghribirdi",
"1411–1470",
"History",
"Wrote al-Nujum al-Zahira, a history of Egypt."
],
[
"Malik ibn Dinar",
"d. c.748",
"Zuhd",
"Known for his asceticism and honesty."
],
[
"Al-Mu'tasim's astronomer al-Marwazi",
"9th century",
"Astronomy",
"Compiled astronomical tables in Baghdad."
],
[
"Al-Dardir",
"1715–1786",
"Fiqh",
"Egyptian Maliki scholar who wrote al-Sharh al-Kabir."
],
[
"Al-Muhasibi",
"781–857",
"Ethics",
"Wrote al-Ri'aya, a classic of self-examination."
],
[
"Al-Muqaddasi",
"c.945–c.1000",
"Geography",
"Wrote a rich geography of the Muslim lands based on his travels."
],
[
"Abu al-Faraj al-Isfahani",
"897–967",
"Literature",
"Wrote Kitab al-Aghani, a large anthology of songs and poems."
],
[
"Banu Musa brothers",
"9th century",
"Engineering",
"Three brothers in Baghdad who wrote the Book of Ingenious Devices."
],
[
"Yahya ibn Abi Mansur",
"d. 830",
"Astronomy",
"Astronomer under al-Ma'mun who helped measure a degree of the meridian."
],
[
"Ibn Abi Usaybi'a",
"1203–1270",
"Medicine and history",
"Wrote Uyun al-Anba, a history of physicians."
],
[
"Nafi' al-Madani",
"c.689–785",
"Qira'at",
"One of the seven reciters whose reading is widely used (Warsh)."
],
[
"Ibn Zuhr (Avenzoar)",
"1094–1162",
"Medicine",
"Andalusian physician who stressed careful clinical observation."
],
[
"Al-Darimi",
"797–869",
"Hadith",
"Compiled the Musnad al-Darimi (Sunan al-Darimi)."
],
[
"Al-Damiri",
"1344–1405",
"Zoology",
"Wrote Hayat al-Hayawan al-Kubra, an encyclopedia of animals."
],
[
"Ibn Zaydun",
"1003–1071",
"Poetry",
"Andalusian poet of Cordoba."
],
[
"Rabi'a al-'Adawiyya",
"c.717–801",
"Sufism",
"Famous Basran woman known for her love of Allah and her poetry."
],
[
"Al-Bukhari",
"810–870",
"Hadith",
"Compiled al-Jami' al-Sahih, widely regarded as the most authentic hadith collection."
],
[
"Al-Zarqali (Azarquiel)",
"1029–1087",
"Astronomy",
"Toledo astronomer who improved the astrolabe and the Toledan tables."
],
[
"Al-Sufi",
"903–986",
"Astronomy",
"Wrote the Book of Fixed Stars and recorded the Andromeda galaxy."
],
[
"Ibn Bajja (Avempace)",
"c.1085–1138",
"Philosophy",
"Andalusian philosopher and scientist who also wrote on music."
],
[
"Al-Sha'rani",
"1493–1565",
"Sufism and fiqh",
"Egyptian scholar who wrote al-Tabaqat al-Kubra on saints."
],
[
"Khalil ibn Ishaq al-Jundi",
"d. 1365",
"Fiqh",
"Egyptian Maliki scholar who wrote al-Mukhtasar."
],
[
"Al-Sa'di",
"1594–c.1655",
"History",
"Wrote Tarikh al-Sudan, a history of the Songhai Empire."
],
[
"Maslama al-Majriti",
"d. c.1007",
"Astronomy and mathematics",
"Andalusian scholar who revised al-Khwarizmi's astronomical tables."
],
[
"Nafisa al-Tahira",
"762–824",
"Hadith and piety",
"Descendant of the Prophet ﷺ in Cairo; al-Shafi'i is said to have visited her."
],
[
"Al-Samawal al-Maghribi",
"c.1130–1180",
"Mathematics",
"Pushed algebra and decimal fractions forward; he became Muslim as an adult."
],
[
"Ibn Yunus",
"c.950–1009",
"Astronomy",
"Cairo astronomer who compiled the Hakimi astronomical tables."
],
[
"Sameera Moussa",
"1917–1952",
"Nuclear physics",
"Egyptian scientist who worked for peaceful uses of atomic energy."
],
[
"Ibn Hawqal",
"10th century",
"Geography",
"Traveller and geographer who wrote Surat al-Ard."
],
[
"Al-Karaji",
"c.953–c.1029",
"Mathematics",
"Developed algebra and early forms of mathematical induction."
],
[
"Al-Qalqashandi",
"1355–1418",
"Administration and writing",
"Wrote Subh al-A'sha, a huge guide for state secretaries."
],
[
"Ibn Khuzayma",
"837–923",
"Hadith",
"Compiled Sahih Ibn Khuzayma, with a strict approach to authenticity."
],
[
"Al-Wahidi",
"d. 1076",
"Tafsir",
"Wrote Asbab al-Nuzul on the reasons for revelation."
],
[
"Zayd ibn Thabit",
"c.611–665",
"Qur'an compilation",
"Companion who led the compilation of the Qur'an under Abu Bakr and 'Uthman."
],
[
"Sa'id ibn al-Musayyab",
"c.637–715",
"Fiqh",
"Leading tabi'i jurist of Madina, one of the \"seven jurists\"."
],
[
"Al-Marghinani",
"1135–1197",
"Fiqh",
"Wrote al-Hidaya, a major Hanafi text."
],
[
"Abu Kamil",
"c.850–930",
"Algebra",
"Egyptian mathematician who built on al-Khwarizmi's algebra."
],
[
"Al-Hajj Umar Tall",
"c.1797–1864",
"Scholar and reformer",
"West African scholar who led a major reform movement."
],
[
"Mahmud Shaltut",
"1893–1963",
"Fiqh and reform",
"Grand Imam of al-Azhar who reformed its curriculum."
],
[
"Hafez",
"c.1315–1390",
"Poetry",
"Persian poet whose ghazals are still widely read."
],
[
"Ibn al-Athir",
"1160–1233",
"History",
"Wrote al-Kamil fi al-Tarikh, a major history of the Islamic world."
],
[
"Abu al-'Ala' al-Ma'arri",
"973–1057",
"Poetry and philosophy",
"Blind Syrian poet who wrote Luzumiyyat."
],
[
"Al-Amidi",
"1156–1233",
"Usul al-fiqh",
"Wrote al-Ihkam fi Usul al-Ahkam."
],
[
"Muhammad ibn Abd al-Karim al-Maghili",
"c.1440–1505",
"Fiqh",
"North African scholar who advised rulers in West Africa."
],
[
"Abbas al-'Aqqad",
"1889–1964",
"Writer",
"Egyptian writer who wrote the 'Abqariyyat series on great figures."
],
[
"Sibawayh",
"c.760–796",
"Arabic grammar",
"Wrote al-Kitab, the foundation of Arabic grammar."
],
[
"Ibn 'Aqil",
"1040–1119",
"Fiqh and theology",
"Baghdad Hanbali scholar who wrote Kitab al-Funun."
],
[
"Al-Qifti",
"1172–1248",
"Biography",
"Wrote Tarikh al-Hukama', a history of learned men."
],
[
"Ibn Daqiq al-'Id",
"1228–1302",
"Fiqh and hadith",
"Egyptian scholar known for his commentary on al-Arba'in."
],
[
"Mahmud Kati",
"1468–1593",
"History",
"Timbuktu scholar who wrote Tarikh al-Fattash."
],
[
"Ibn Rustah",
"d. c.913",
"Geography",
"Wrote al-A'laq al-Nafisa, which includes geography and history."
],
[
"Al-Hariri of Basra",
"1054–1122",
"Literature",
"Wrote the Maqamat, a classic of Arabic literature."
],
[
"Al-Farabi",
"c.872–950",
"Philosophy and music",
"Known as the \"Second Teacher\" after Aristotle; wrote on music theory."
],
[
"Ibn 'Asakir",
"1105–1176",
"History and hadith",
"Wrote Tarikh Dimashq, a huge history of Damascus."
],
[
"Said Nursi",
"1877–1960",
"Theology",
"Turkish scholar who wrote the Risale-i Nur collection."
],
[
"Ibn Abi Shayba",
"775–849",
"Hadith",
"Compiled al-Musannaf, an early collection of reports."
],
[
"Ibn al-Shatir",
"1304–1375",
"Astronomy",
"Damascus astronomer whose planetary models were mathematically close to Copernicus's."
],
[
"Al-Baladhuri",
"d. c.892",
"History",
"Wrote Futuh al-Buldan, a history of conquests."
],
[
"'Abd al-Ghani al-Nabulusi",
"1641–1731",
"Sufism and writing",
"Damascus scholar who wrote over 200 works."
],
[
"Mustafa Sadiq al-Rafi'i",
"1880–1937",
"Arabic literature",
"Egyptian writer who wrote I'jaz al-Qur'an and Wahy al-Qalam."
],
[
"Al-Mizzi",
"1256–1341",
"Hadith",
"Compiled Tahdhib al-Kamal on hadith narrators."
],
[
"Al-Maqqari",
"c.1577–1632",
"History",
"Wrote Nafh al-Tib, a rich history of Muslim Andalusia."
],
[
"Al-'Umari",
"1301–1349",
"Geography",
"Wrote Masalik al-Absar and described Mali and Mansa Musa."
],
[
"Fazlur Rahman Khan",
"1929–1982",
"Structural engineering",
"Engineer who developed the tubular design behind modern skyscrapers."
],
[
"Ibn Sahl",
"c.940–1000",
"Optics",
"Described the law of refraction in his work on burning mirrors and lenses."
],
[
"Ibn al-Mulaqqin",
"1323–1401",
"Fiqh and hadith",
"Cairo scholar who wrote many commentaries."
],
[
"Hasan al-'Attar",
"1766–1835",
"Al-Azhar and reform",
"Grand Imam of al-Azhar who encouraged the study of the sciences."
],
[
"Rashid Rida",
"1865–1935",
"Reform and tafsir",
"Syrian-Egyptian scholar who edited al-Manar and continued the tafsir of Abduh."
],
[
"Karima al-Marwaziyya",
"c.970–1070",
"Hadith",
"Woman scholar of Makkah who was an important transmitter of Sahih al-Bukhari."
],
[
"Abd al-Qahir al-Jurjani",
"d. 1078",
"Rhetoric",
"Wrote Dala'il al-I'jaz and Asrar al-Balagha on Arabic rhetoric."
],
[
"Ibn Battuta's companion Ibn Juzayy al-Kalbi",
"1321–1356",
"Writer",
"Wrote down the Rihla from Ibn Battuta's dictation."
],
[
"Ali al-Qushji",
"1403–1474",
"Astronomy",
"Samarkand astronomer who worked at Istanbul and wrote on astronomy."
],
[
"Ibn Khaldun",
"1332–1406",
"History and sociology",
"His Muqaddimah is a founding work of social science."
],
[
"Yahya ibn Ma'in",
"775–848",
"Hadith criticism",
"Leading scholar in evaluating narrators of hadith."
],
[
"Ibn al-Haytham",
"965–c.1040",
"Optics",
"His Book of Optics explained vision and stressed experiments."
],
[
"Abu al-Wafa al-Buzjani",
"940–998",
"Mathematics",
"Worked on trigonometry and geometry constructions."
],
[
"Al-Farra'",
"761–822",
"Grammar and tafsir",
"Kufan grammarian who wrote Ma'ani al-Qur'an."
],
[
"Al-Shahrastani",
"1086–1153",
"Religions and sects",
"Wrote al-Milal wa al-Nihal on religions and sects."
],
[
"Al-Nayrizi",
"c.865–922",
"Mathematics and astronomy",
"Wrote commentaries on Euclid and works on astronomical instruments."
],
[
"Lubna of Cordoba",
"d. 984",
"Mathematics and literature",
"Andalusian scholar and secretary at the court of Cordoba."
],
[
"Maryam al-Astrulabi",
"10th century",
"Instrument making",
"A woman astrolabe maker in Aleppo, in the court of Sayf al-Dawla."
],
[
"Al-Waqidi",
"747–823",
"History",
"Wrote on the military expeditions of the Prophet ﷺ."
],
[
"Ibn al-Banna al-Marrakushi",
"1256–1321",
"Mathematics",
"Moroccan mathematician who wrote Talkhis A'mal al-Hisab."
],
[
"Ibn Ishaq",
"c.704–767",
"Sira",
"Early biographer of the Prophet ﷺ."
],
[
"Al-Shadhili",
"1196–1258",
"Sufism",
"Founder of the Shadhili path; lived in Alexandria."
],
[
"Ibn Faris",
"c.941–1004",
"Language",
"Wrote Maqayis al-Lugha, a dictionary of root meanings."
],
[
"Muhammad Mutawalli al-Sha'rawi",
"1911–1998",
"Tafsir and preaching",
"Egyptian scholar known for explaining the Qur'an to ordinary people."
],
[
"Al-Baqillani",
"c.950–1013",
"Theology",
"Wrote I'jaz al-Qur'an on the inimitability of the Qur'an."
],
[
"Ibn al-Khatib",
"1313–1374",
"History and medicine",
"Granada vizier, poet and physician who wrote on the plague."
],
[
"Ibn Qudama",
"1147–1223",
"Fiqh",
"Hanbali jurist who wrote al-Mughni."
],
[
"Al-Qadi 'Iyad",
"1083–1149",
"Fiqh and hadith",
"Moroccan scholar who wrote al-Shifa about the Prophet ﷺ."
],
[
"Shah Wali Allah al-Dihlawi",
"1703–1762",
"Hadith and reform",
"Delhi scholar who wrote Hujjat Allah al-Baligha."
],
[
"Al-Uqlidisi",
"10th century",
"Mathematics",
"Wrote early work on decimal fractions in Damascus."
],
[
"Farouk El-Baz",
"born 1938",
"Space science",
"Egyptian-American geologist who helped plan the Apollo lunar landings."
],
[
"Al-Juwayni (Imam al-Haramayn)",
"1028–1085",
"Fiqh and theology",
"Teacher of al-Ghazali and writer of al-Burhan."
],
[
"Abd al-Halim Mahmud",
"1910–1978",
"Sufism and fiqh",
"Grand Imam of al-Azhar known for his scholarship and simple life."
],
[
"Ibn Fadlan",
"10th century",
"Travel",
"Envoy who described the Volga Bulgars and the Rus."
],
[
"Al-Hamdani",
"c.893–945",
"Geography",
"Yemeni scholar who wrote on the geography and history of Arabia."
],
[
"Al-Zabidi",
"1732–1791",
"Language",
"Wrote Taj al-'Arus, a large commentary and dictionary."
],
[
"Ahmed Zewail",
"1946–2016",
"Chemistry",
"Egyptian scientist who won the 1999 Nobel Prize in Chemistry for femtochemistry."
],
[
"Abu 'Amr al-Dani",
"981–1053",
"Qira'at",
"Andalusian scholar who wrote al-Taysir on the readings."
],
[
"Abu al-Aswad al-Du'ali",
"d. 688",
"Language",
"Credited with early work on Arabic grammar and the first dots for vowels."
],
[
"Ibn Muqla",
"886–940",
"Calligraphy",
"Developed an early system of proportional calligraphy."
],
[
"Piri Reis",
"c.1470–1553",
"Cartography",
"Ottoman admiral who drew a famous world map in 1513."
],
[
"Ibn Zamrak",
"1333–1393",
"Poetry",
"Poet whose verses decorate the walls of the Alhambra."
],
[
"Harun al-Rashid's physician Jibril ibn Bakhtishu'",
"d. 828",
"Medicine",
"Court physician who founded a family of physicians."
],
[
"Dhu al-Nun al-Misri",
"c.796–861",
"Sufism",
"Egyptian Sufi who is said to have studied hieroglyphs."
],
[
"Al-Raghib al-Isfahani",
"d. c.1108",
"Language and tafsir",
"Wrote al-Mufradat fi Gharib al-Qur'an."
],
[
"Ibn Hisham al-Ansari",
"1309–1360",
"Grammar",
"Egyptian grammarian who wrote Mughni al-Labib."
],
[
"Ibn al-Awwam",
"12th century",
"Agriculture",
"Wrote Kitab al-Filaha, an agricultural encyclopedia of Seville."
],
[
"Ibn al-Jawzi",
"1116–1201",
"Hadith, history, preaching",
"Baghdad scholar who wrote hundreds of books."
],
[
"Al-Mubarrad",
"826–898",
"Language",
"Basran scholar who wrote al-Kamil on language and literature."
],
[
"Al-Birjandi",
"d. 1528",
"Astronomy",
"Persian astronomer who wrote commentary on al-Tusi."
],
[
"Al-Nawawi",
"1233–1277",
"Hadith and fiqh",
"Wrote Riyad al-Salihin and the Forty Hadith."
],
[
"Al-Fudayl ibn 'Iyad",
"c.725–803",
"Zuhd",
"Former highwayman who became a scholar and ascetic."
],
[
"Al-Hasan ibn Muhammad al-Wazzan (Leo Africanus)",
"c.1494–c.1554",
"Geography",
"Granada-born geographer who described Africa to Europeans."
],
[
"Al-Qadi al-Nu'man",
"d. 974",
"Fiqh",
"Fatimid judge who wrote Da'a'im al-Islam."
],
[
"Qatada ibn Di'ama",
"c.680–736",
"Tafsir and hadith",
"Blind scholar of Basra with exceptional memory."
],
[
"Askia Muhammad",
"c.1442–1538",
"Ruler and patron",
"Songhai ruler who supported scholars in Timbuktu and Gao."
],
[
"Sinan the Architect",
"c.1489–1588",
"Architecture",
"Chief Ottoman architect who designed the Süleymaniye and Selimiye mosques."
],
[
"Ibn al-Wafid",
"997–1074",
"Medicine",
"Toledo physician and pharmacologist."
],
[
"Al-Sarakhsi",
"d. c.1090",
"Fiqh",
"Wrote al-Mabsut while in prison."
],
[
"Yunus Emre",
"c.1238–c.1320",
"Poetry",
"Turkish Sufi poet known for his simple, loving verse."
],
[
"Ibn Hubal al-Baghdadi",
"1121–1213",
"Medicine",
"Wrote Kitab al-Mukhtar fi al-Tibb, a collection of medical cases."
],
[
"Abd al-Razzaq al-San'ani",
"744–827",
"Hadith",
"Yemeni scholar who compiled the Musannaf."
],
[
"Shaykh Ahmadu Bamba",
"1853–1927",
"Spirituality and education",
"Senegalese scholar who founded the Muridiyya path."
],
[
"Abu Hurayra",
"c.603–679",
"Hadith",
"Companion who narrated the most hadith."
],
[
"Layth ibn Sa'd",
"713–791",
"Fiqh and hadith",
"Egyptian jurist whom al-Shafi'i praised for his knowledge."
],
[
"Abd al-Latif al-Baghdadi",
"1162–1231",
"Medicine and history",
"Observed the Egyptian famine and wrote about Egypt."
],
[
"Hasan al-Basri",
"642–728",
"Zuhd and preaching",
"Tabi'i of Basra known for his sermons on the afterlife."
],
[
"Rifa'a al-Tahtawi",
"1801–1873",
"Education and translation",
"Egyptian scholar who led the translation movement of the 19th century."
],
[
"Al-Fayruzabadi",
"1329–1414",
"Language",
"Wrote al-Qamus al-Muhit, a famous dictionary."
],
[
"Ahmad Sirhindi",
"1564–1624",
"Reform and Sufism",
"Indian scholar known as \"Mujaddid Alf Thani\"."
],
[
"Ibn Hazm",
"994–1064",
"Fiqh and literature",
"Andalusian scholar who wrote al-Muhalla and Tawq al-Hamama."
],
[
"Ibn 'Abidin",
"1784–1836",
"Fiqh",
"Damascus Hanafi scholar who wrote Radd al-Muhtar."
],
[
"Al-Sijzi",
"c.945–c.1020",
"Mathematics",
"Worked on geometry and astrolabe design."
],
[
"Abdullah ibn al-Mubarak",
"736–797",
"Hadith and zuhd",
"Scholar, merchant and mujahid known for his generosity."
],
[
"Abdullah ibn 'Abbas",
"619–687",
"Tafsir",
"Cousin of the Prophet ﷺ; called \"the interpreter of the Qur'an\"."
],
[
"Abu Hanifa",
"699–767",
"Fiqh",
"Founder of the Hanafi school and a teacher with great focus on reasoning."
],
[
"Magdi Yacoub",
"born 1935",
"Heart surgery",
"Egyptian heart surgeon who founded the Aswan Heart Centre."
],
[
"Al-Khatib al-Baghdadi",
"1002–1071",
"Hadith and history",
"Wrote Tarikh Baghdad and works on the methods of hadith."
],
[
"Katip Çelebi",
"1609–1657",
"Bibliography and geography",
"Ottoman scholar who wrote Kashf al-Zunun and Jihannuma."
],
[
"Ibn Battuta",
"1304–1369",
"Travel",
"Travelled for about 30 years and wrote the Rihla about his journeys."
],
[
"Al-Tirmidhi",
"824–892",
"Hadith",
"Compiled al-Jami', which includes comments on the grading of hadith."
],
[
"Al-Dhahabi",
"1274–1348",
"History and hadith",
"Wrote Siyar A'lam al-Nubala and Tarikh al-Islam."
],
[
"Usman dan Fodio",
"1754–1817",
"Reform and education",
"Scholar and reformer who founded the Sokoto Caliphate."
],
[
"Ibn 'Ashur",
"1879–1973",
"Tafsir and maqasid",
"Tunisian scholar who wrote al-Tahrir wa al-Tanwir."
],
[
"Al-Ramli",
"1514–1596",
"Fiqh",
"Egyptian Shafi'i scholar who wrote Nihayat al-Muhtaj."
],
[
"'Urwa ibn al-Zubayr",
"c.643–713",
"Hadith and history",
"Nephew of 'A'isha who recorded early reports about the Prophet's ﷺ life."
],
[
"Muhammad Iqbal",
"1877–1938",
"Poetry and philosophy",
"Poet-philosopher from South Asia who wrote The Reconstruction of Religious Thought in Islam."
],
[
"Ibn al-Bawwab",
"d. 1022",
"Calligraphy",
"Baghdad calligrapher who refined the cursive scripts."
],
[
"Shaykh Ahmad ibn Majid al-Najdi",
"d. c.1500",
"Navigation",
"Wrote on sea navigation using the stars and compass."
],
[
"Nafi' (mawla of Ibn 'Umar)",
"d. c.735",
"Hadith",
"Student of Ibn 'Umar; narrator in the \"golden chain\" with Malik."
],
[
"Ibn Rushd al-Jadd (the grandfather)",
"1058–1126",
"Fiqh",
"Cordoba judge and Maliki scholar."
],
[
"Al-Qarafi",
"c.1228–1285",
"Fiqh and usul",
"Egyptian Maliki scholar who wrote al-Furuq."
],
[
"Ishaq ibn 'Imran",
"d. c.907",
"Medicine",
"Physician in Qayrawan, known for his works on melancholia."
],
[
"Abdullah ibn 'Umar",
"c.610–693",
"Hadith",
"Companion known for closely following the Prophet's ﷺ example."
],
[
"Al-Junayd al-Baghdadi",
"d. 910",
"Sufism",
"Baghdad scholar known for his balanced approach to tasawwuf."
],
[
"Ibn Sina (Avicenna)",
"980–1037",
"Medicine",
"His Canon of Medicine was a standard medical textbook for centuries."
],
[
"Ibn Hajar al-Haytami",
"1504–1567",
"Fiqh",
"Makkan Shafi'i scholar who wrote Tuhfat al-Muhtaj."
],
[
"Abu 'Ubayd al-Qasim ibn Sallam",
"770–838",
"Language, hadith and fiqh",
"Wrote Gharib al-Hadith and Kitab al-Amwal."
],
[
"Al-Battani",
"c.858–929",
"Astronomy",
"Measured the solar year and the precession of the equinoxes with high accuracy."
],
[
"Badi' al-Zaman al-Hamadhani",
"969–1007",
"Literature",
"Creator of the maqama genre."
],
[
"Al-Baghawi",
"1044–1122",
"Tafsir and hadith",
"Wrote Ma'alim al-Tanzil and Masabih al-Sunna."
],
[
"Al-Khujandi",
"c.940–1000",
"Astronomy",
"Built a large sextant for astronomical observations in Rayy."
],
[
"Ibn Butlan",
"d. 1066",
"Medicine",
"Wrote the Tacuinum Sanitatis, a health almanac."
],
[
"Al-Jazari",
"1136–1206",
"Engineering",
"Wrote a book on ingenious mechanical devices, with crank-driven machines and automata."
],
[
"Mirim Chelebi",
"d. 1525",
"Astronomy",
"Ottoman astronomer and mathematician in Edirne."
],
[
"Al-Farghani (Alfraganus)",
"9th century",
"Astronomy",
"His astronomy book was widely read in Europe."
],
[
"Al-Alusi",
"1802–1854",
"Tafsir",
"Baghdad scholar who wrote Ruh al-Ma'ani."
],
[
"Al-Tahawi",
"853–933",
"Fiqh and 'aqida",
"Egyptian scholar known for al-'Aqida al-Tahawiyya."
],
[
"Ibn al-Jazzar",
"c.895–979",
"Medicine",
"Tunisian physician who wrote Zad al-Musafir, a handbook for travellers."
],
[
"Ibn Rushd (Averroes)",
"1126–1198",
"Philosophy and law",
"Wrote commentaries on Aristotle and the fiqh book Bidayat al-Mujtahid."
],
[
"Al-Shafi'i",
"767–820",
"Fiqh",
"Founder of the Shafi'i school; wrote al-Risala, the first book on usul al-fiqh."
],
[
"Muhammad al-Shaybani",
"749–805",
"Fiqh",
"Student of Abu Hanifa who recorded much of the Hanafi school."
],
[
"Abu Hamid al-Isfara'ini",
"d. 1016",
"Fiqh",
"Baghdad Shafi'i scholar and teacher."
],
[
"Al-Tabarani",
"873–971",
"Hadith",
"Wrote al-Mu'jam al-Kabir and other large hadith collections."
],
[
"Al-Qasim al-Shatibi",
"1144–1194",
"Qira'at",
"Wrote al-Shatibiyya, a poem on the readings."
],
[
"Ibn Sab'in",
"1217–1269",
"Philosophy",
"Andalusian philosopher and Sufi."
],
[
"Ibn Abi al-Dunya",
"823–894",
"Zuhd and adab",
"Baghdad scholar who wrote many short books on ethics and the heart."
],
[
"Ibn Jinni",
"c.932–1002",
"Language",
"Wrote al-Khasa'is on the philosophy of Arabic."
],
[
"Ibn Jubayr",
"1145–1217",
"Travel",
"Andalusian traveller who left a vivid account of his Hajj journey."
],
[
"Abu Shama",
"1203–1267",
"History and fiqh",
"Damascus scholar who wrote al-Rawdatayn."
],
[
"Al-'Ayni",
"1361–1451",
"Hadith",
"Wrote 'Umdat al-Qari, another major commentary on al-Bukhari."
],
[
"Al-Jalal al-Mahalli",
"1389–1459",
"Tafsir and fiqh",
"Began Tafsir al-Jalalayn, later finished by al-Suyuti."
],
[
"Ibn Khurradadhbih",
"c.820–911",
"Geography",
"Wrote one of the earliest Arabic geographical works on routes and the postal system."
],
[
"Al-Zubayr ibn Bakkar",
"788–870",
"Genealogy",
"Wrote on Quraysh genealogy and history."
],
[
"Umm al-Darda' al-Sughra",
"d. c.700",
"Fiqh and hadith",
"Tabi'iyya who taught men and women in Damascus and Jerusalem."
],
[
"'Asim ibn Abi al-Najud",
"d. 745",
"Qira'at",
"Reciter whose narration through Hafs is widely used."
],
[
"Al-Qastallani",
"1448–1517",
"Hadith",
"Wrote Irshad al-Sari, a commentary on al-Bukhari."
],
[
"Al-Kuhi",
"10th century",
"Mathematics",
"Studied conic sections and geometry in Baghdad."
],
[
"Ibn Lubban",
"c.971–1029",
"Mathematics",
"Wrote on Indian arithmetic."
],
[
"Al-Bayhaqi",
"994–1066",
"Hadith and fiqh",
"Compiled al-Sunan al-Kubra and many other works."
],
[
"Mansa Musa",
"c.1280–1337",
"Ruler and patron",
"Mali ruler whose Hajj became famous and who supported learning in Timbuktu."
],
[
"Ibn al-Qayyim",
"1292–1350",
"Theology and spirituality",
"Student of Ibn Taymiyya; wrote Zad al-Ma'ad."
],
[
"Al-Jahiz",
"776–868",
"Literature and natural history",
"Wrote Kitab al-Hayawan (Book of Animals) and many essays."
],
[
"Mustafa al-Maraghi",
"1881–1945",
"Al-Azhar and reform",
"Grand Imam of al-Azhar who pushed for modernization."
],
[
"Ibn al-Quff",
"1233–1286",
"Surgery",
"Syrian surgeon who wrote a major book on surgery."
],
[
"Al-Ma'mun",
"786–833",
"Ruler and patron",
"Abbasid caliph who supported the Bayt al-Hikma in Baghdad."
],
[
"Ibn al-'Arabi al-Maliki",
"1076–1148",
"Fiqh and tafsir",
"Andalusian judge who wrote Ahkam al-Qur'an."
],
[
"Abu Dharr al-Ghifari",
"d. 652",
"Zuhd",
"Early Companion known for his honesty and simple life."
],
[
"Ahmad Baba al-Timbukti",
"1556–1627",
"Fiqh and history",
"Scholar of Timbuktu who wrote more than 40 books."
],
[
"Ibn Khallikan",
"1211–1282",
"Biography",
"Wrote Wafayat al-A'yan, a famous biographical dictionary."
],
[
"Ibn Shihab al-Zuhri",
"c.670–742",
"Hadith",
"Early scholar who compiled hadith at the order of the caliph."
],
[
"Al-Mutanabbi",
"915–965",
"Poetry",
"One of the greatest Arabic poets."
],
[
"Aisha bint Muhammad al-Maqdisiyya",
"1296–1347",
"Hadith",
"Palestinian scholar who taught hadith in Damascus."
],
[
"Ahmad ibn Hanbal",
"780–855",
"Fiqh and hadith",
"Founder of the Hanbali school; compiled the Musnad."
],
[
"Jalal al-Din Rumi",
"1207–1273",
"Poetry and Sufism",
"Persian poet who wrote the Masnavi."
],
[
"Al-Qushayri",
"986–1072",
"Sufism and tafsir",
"Wrote al-Risala al-Qushayriyya."
],
[
"Al-Jabarti",
"1753–1825",
"History",
"Egyptian historian who documented the French campaign in Egypt."
],
[
"Abu Yusuf",
"731–798",
"Fiqh",
"Student of Abu Hanifa and Chief Judge; wrote Kitab al-Kharaj."
],
[
"Ibn Juljul",
"943–after 994",
"Medicine",
"Cordoba physician who wrote on the drugs of Dioscorides."
],
[
"Al-Jawhari",
"d. c.1003",
"Language",
"Wrote al-Sihah, an important Arabic dictionary."
],
[
"Ibn al-Nadim",
"d. c.995",
"Bibliography",
"Wrote al-Fihrist, a catalogue of books in Baghdad."
],
[
"Ibn 'Atiyya",
"1088–1147",
"Tafsir",
"Andalusian judge who wrote al-Muharrar al-Wajiz."
],
[
"Al-Daraqutni",
"918–995",
"Hadith",
"Baghdad hadith scholar famous for his critiques."
],
[
"Ibn Majid",
"c.1432–c.1500",
"Navigation",
"Arab navigator who wrote detailed sailing manuals for the Indian Ocean."
],
[
"Al-Maturidi",
"c.853–944",
"Theology",
"Founder of the Maturidi school; wrote Ta'wilat Ahl al-Sunna."
],
[
"Ibn 'Ata' Allah al-Iskandari",
"c.1259–1309",
"Sufism",
"Alexandrian scholar who wrote al-Hikam al-'Ata'iyya."
],
[
"Ikhwan al-Safa",
"10th century",
"Encyclopedia",
"Anonymous group in Basra who wrote the Rasa'il, an encyclopedia of sciences."
],
[
"Sanad ibn 'Ali",
"d. c.864",
"Astronomy",
"Baghdad astronomer and mathematician."
],
[
"Al-Mas'udi",
"c.896–956",
"History and geography",
"Called the \"Herodotus of the Arabs\"; wrote Muruj al-Dhahab."
],
[
"Al-Hajjaj ibn Yusuf ibn Matar",
"c.786–833",
"Translation",
"Translated Euclid's Elements into Arabic."
],
[
"Al-Subki (Taqi al-Din)",
"1284–1355",
"Fiqh",
"Shafi'i judge in Damascus who wrote many legal works."
],
[
"Al-Sakhawi",
"1428–1497",
"Hadith and history",
"Student of Ibn Hajar; wrote al-Daw' al-Lami'."
],
[
"Al-Zamakhshari",
"1075–1144",
"Tafsir and language",
"Wrote al-Kashshaf, known for its Arabic language insights."
],
[
"Al-Shaykh Muhammad 'Illaysh",
"1802–1882",
"Fiqh",
"Egyptian Maliki scholar who supported Urabi."
],
[
"Sa'di of Shiraz",
"c.1210–1291",
"Poetry",
"Persian poet who wrote Gulistan and Bustan."
],
[
"Al-Baydawi",
"d. c.1319",
"Tafsir",
"His tafsir Anwar al-Tanzil is widely studied."
],
[
"Sutayta al-Mahamali",
"d. 987",
"Mathematics and hadith",
"Baghdad woman scholar known for her work in mathematics and Islamic sciences."
],
[
"Fakhr al-Din al-Razi",
"1149–1209",
"Tafsir and theology",
"Wrote Mafatih al-Ghayb, a large tafsir."
],
[
"Ibn al-Faqih",
"10th century",
"Geography",
"Wrote Mukhtasar Kitab al-Buldan."
],
[
"Al-Khalil ibn Ahmad al-Farahidi",
"718–786",
"Language",
"Wrote Kitab al-'Ayn, the first Arabic dictionary, and founded prosody ('arud)."
],
[
"Ibn Taymiyya",
"1263–1328",
"Theology and fiqh",
"Damascus scholar who wrote hundreds of books and fatawa."
],
[
"Abu Hayyan al-Andalusi",
"1256–1344",
"Tafsir and grammar",
"Andalusian scholar who taught in Cairo and wrote al-Bahr al-Muhit."
],
[
"Ibn al-Nafis",
"1213–1288",
"Medicine",
"Described the lesser (pulmonary) circulation of blood."
],
[
"Al-Ya'qubi",
"d. c.897",
"History and geography",
"Wrote a history and a geography of the Islamic world."
],
[
"Yaqut al-Musta'simi",
"d. 1298",
"Calligraphy",
"Baghdad calligrapher who perfected the six scripts."
],
[
"Kamal al-Din al-Farisi",
"1267–1319",
"Optics",
"Explained the rainbow using an experiment with a glass sphere."
]
];
