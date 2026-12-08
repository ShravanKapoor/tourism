/* Typical day-by-day itineraries, used by the trek pages.
   Each day: [what you do, where you sleep (m), the day's high point (m) if higher].
   "start" is where you sleep the night before day 1. Altitudes are approximate;
   real itineraries vary with the operator, the weather and how you acclimatise. */
const ITINERARIES = {
    "triund": { start: 2080, days: [
        ["McLeod Ganj to Triund via Galu Devi temple", 2850],
        ["Sunrise on the ridge, then down to McLeod Ganj", 2080, 2850]
    ] },
    "kareri-lake": { start: 1850, days: [
        ["Kareri village to Reoti", 2450],
        ["Reoti to Kareri Lake", 2934],
        ["Back down to Kareri village", 1850]
    ] },
    "prashar-lake": { start: 2000, days: [
        ["Baggi to Prashar Lake through the forest", 2730],
        ["Down to Baggi", 2000]
    ] },
    "serolsar-lake": { start: 2700, days: [
        ["Jalori Pass to Serolsar Lake and back, sleep in Shoja", 2700, 3120]
    ] },
    "kheerganga": { start: 2150, days: [
        ["Barshaini to Kheerganga via Nakthan and Rudranag", 2960],
        ["Hot spring in the morning, back to Barshaini", 2150]
    ] },
    "churdhar": { start: 2100, days: [
        ["Nohradhar to the Churdhar temple camp", 3500],
        ["Sunrise on Churdhar summit, down to Nohradhar", 2100, 3647]
    ] },
    "chandrakhani-pass": { start: 2050, days: [
        ["Rumsu to the Nagruni meadows", 3000],
        ["Up to a camp near the Chandrakhani ridge", 3450, 3660],
        ["Over the pass and down to Malana", 2650, 3660]
    ] },
    "beas-kund": { start: 2480, days: [
        ["Solang to Bakarthach via Dhundi", 3300],
        ["Day trip to Beas Kund, back to Bakarthach", 3300, 3700],
        ["Down to Solang", 2480]
    ] },
    "bhrigu-lake": { start: 2900, days: [
        ["Gulaba to Jonker Thatch", 3350],
        ["Jonker Thatch to Rola Kholi", 3800],
        ["Day trip to Bhrigu Lake, back to Rola Kholi", 3800, 4235],
        ["Down to Gulaba", 2900]
    ] },
    "hampta-pass": { start: 3000, days: [
        ["Jobra to Chika", 3100],
        ["Chika to Balu ka Ghera", 3600],
        ["Over Hampta Pass to Shea Goru", 3850, 4270],
        ["Shea Goru to Chatru", 3300],
        ["Visit Chandratal if open, drive back to Manali", 2050]
    ] },
    "indrahar-pass": { start: 2080, days: [
        ["McLeod Ganj to Triund", 2850],
        ["Triund to Lahesh Caves", 3550],
        ["Indrahar Pass and back to Lahesh Caves", 3550, 4342],
        ["Down to McLeod Ganj", 2080]
    ] },
    "pin-parvati-pass": { start: 2150, days: [
        ["Barshaini to Kheerganga", 2960],
        ["Kheerganga to Tunda Bhuj", 3300],
        ["Tunda Bhuj to Thakur Kuan", 3550],
        ["Thakur Kuan to Odi Thach", 3800],
        ["Odi Thach to Mantalai Lake", 4100],
        ["Mantalai to Pin Parvati base camp", 4600],
        ["Rest and acclimatisation at base camp", 4600, 4900],
        ["Over Pin Parvati Pass to the Pin valley side", 4400, 5319],
        ["Down the Pin valley to a camp", 4000],
        ["Camp to Mud village", 3750],
        ["Rest in Mud, drive towards Kaza", 3800]
    ] },
    "sar-pass": { start: 1640, days: [
        ["Kasol to Grahan", 2350],
        ["Grahan to Min Thach", 3400],
        ["Min Thach to Nagaru", 3800],
        ["Over Sar Pass to Biskeri Thach", 3400, 4220],
        ["Biskeri Thach to Barshaini", 2150]
    ] },
    "buran-ghati": { start: 2700, days: [
        ["Janglik to Dayara", 3350],
        ["Dayara to Litham", 3550],
        ["Acclimatisation walk to Chandranahan lake", 3550, 4250],
        ["Litham to Dhunda", 4000],
        ["Over Buran Ghati, rappel down to Munirang", 3850, 4578],
        ["Munirang to Barua", 2650],
        ["Drive back to Shimla", 2200]
    ] },
    "shrikhand-mahadev": { start: 1950, days: [
        ["Jaon to Thachru via Singhad", 3400],
        ["Thachru over Kali Ghati to Bhim Dwar", 3500, 3900],
        ["Summit day to Shrikhand Mahadev, back to Bhim Dwar", 3500, 5227],
        ["Bhim Dwar to Thachru", 3400, 3900],
        ["Down to Jaon", 1950]
    ] },
    "manimahesh-lake": { start: 2280, days: [
        ["Hadsar to Dhancho", 2850],
        ["Dhancho to Manimahesh Lake via Gauri Kund", 4080],
        ["Down to Hadsar", 2280]
    ] },
    "thamsar-pass": { start: 2400, days: [
        ["Billing to Rajgunda", 2500],
        ["Rajgunda to Plachak", 2800],
        ["Plachak to Panhartu", 3450],
        ["Panhartu to Thamsar base", 3900],
        ["Over Thamsar Pass to Marhi", 3400, 4665],
        ["Marhi to Bara Bhangal", 2500],
        ["Rest day in Bara Bhangal", 2500],
        ["Walk out down the Ravi valley", 2200]
    ] },
    "bijli-mahadev": { start: 2000, days: [
        ["Chansari to Bijli Mahadev temple and back", 2000, 2460]
    ] },
    "lamkhaga-pass": { start: 3450, days: [
        ["Chitkul to Rani Kanda", 3600],
        ["Rani Kanda to Nithal Thach", 3950],
        ["Nithal Thach to Lamkhaga base", 4400],
        ["Acclimatisation day at base", 4400, 4700],
        ["Over Lamkhaga Pass to a glacier camp", 4500, 5282],
        ["Down to Jalandhari Gad", 3700],
        ["Jalandhari Gad to a forest camp", 3000],
        ["Forest camp to Harsil", 2620]
    ] },
    "kalihani-pass": { start: 2050, days: [
        ["Manali to Lamadugh", 3100],
        ["Lamadugh to Riyali Thach", 3500],
        ["Riyali Thach to Kalihani base", 4000],
        ["Over Kalihani Pass to a camp", 3900, 4725],
        ["Down towards the Ravi valley", 3300],
        ["Down to Bara Bhangal", 2500],
        ["Rest day in Bara Bhangal", 2500]
    ] },
    "kugti-pass": { start: 2600, days: [
        ["Kugti to the Kartik Swami temple", 3400],
        ["Temple to Alyas camp", 3900],
        ["Alyas to Kugti Pass base", 4400],
        ["Over Kugti Pass to the Lahaul side", 4000, 5040],
        ["Down to a village in the Chandrabhaga valley", 3200],
        ["Drive to Keylong", 3080]
    ] },
    "kinner-kailash": { start: 2800, days: [
        ["Tangling to Ganesh Park", 3500],
        ["To Parvati Kund and the Shivling, back to Ganesh Park", 3500, 4800],
        ["Down to Tangling", 2800]
    ] },
    "kedarkantha": { start: 1950, days: [
        ["Sankri to Juda ka Talab", 2800],
        ["Juda ka Talab to Kedarkantha base", 3400],
        ["Summit Kedarkantha, down to Hargaon", 3100, 3800],
        ["Hargaon to Sankri", 1950],
        ["Drive back to Dehradun", 640]
    ] },
    "har-ki-dun": { start: 1950, days: [
        ["Drive to Taluka, walk to Pauni Garaat", 2500],
        ["Pauni Garaat to Kalkattiyadhar via Osla", 2900],
        ["Kalkattiyadhar to Har Ki Dun", 3566],
        ["Explore Har Ki Dun and Maninda Tal", 3566],
        ["Har Ki Dun to Osla", 2500],
        ["Osla to Taluka", 2100],
        ["Drive back to Sankri", 1950]
    ] },
    "valley-of-flowers": { start: 1830, days: [
        ["Govindghat to Ghangaria", 3050],
        ["Day in the Valley of Flowers, back to Ghangaria", 3050, 3658],
        ["Optional climb to Hemkund Sahib (4,329 m), back to Ghangaria", 3050, 4329],
        ["Down to Govindghat", 1830]
    ] },
    "brahmatal": { start: 2300, days: [
        ["Lohajung to Bekaltal", 2900],
        ["Bekaltal to Brahmatal lake camp", 3300],
        ["Brahmatal top and back to camp", 3300, 3734],
        ["Brahmatal to Daldum", 3000],
        ["Daldum to Lohajung", 2300],
        ["Drive out to Kathgodam", 550]
    ] },
    "chandrashila": { start: 2680, days: [
        ["Chopta to Tungnath and Chandrashila, back to Chopta", 2680, 4000],
        ["Spare morning for a clear sunrise climb", 2680]
    ] },
    "dayara-bugyal": { start: 2150, days: [
        ["Raithal to Gui", 2900],
        ["Gui to Dayara Bugyal", 3400],
        ["Walk to Bakaria Top, back to Dayara", 3400, 3408],
        ["Down to Raithal", 2150]
    ] },
    "rupin-pass": { start: 1550, days: [
        ["Dhaula to Sewa", 1900],
        ["Sewa to Jhaka", 2650],
        ["Jhaka to Saruwas Thach", 3300],
        ["Saruwas Thach to Dhanderas Thach", 3550],
        ["Dhanderas Thach to the upper waterfall camp", 4000],
        ["Waterfall camp to Rupin Pass high camp", 4350],
        ["Over Rupin Pass to Ronti Gad", 4000, 4650],
        ["Ronti Gad to Sangla", 2700]
    ] },
    "bali-pass": { start: 1950, days: [
        ["Sankri to Seema via Taluka", 2560],
        ["Seema to Rainbasera", 3100],
        ["Rainbasera to Ruinsara Tal", 3550],
        ["Ruinsara Tal to Odari", 3900],
        ["Odari to Bali Pass base", 4400],
        ["Over Bali Pass to Lower Dhamni", 3600, 4950],
        ["Lower Dhamni to Yamunotri", 3290],
        ["Yamunotri to Janki Chatti", 2650]
    ] },
    "kuari-pass": { start: 1900, days: [
        ["Dhak to Gulling", 2950],
        ["Gulling to Tali", 3350],
        ["Acclimatisation walk above Tali", 3350, 3500],
        ["Over Kuari Pass to Khullara", 3300, 3640],
        ["Khullara down to Dhak", 1900],
        ["Drive back to Rishikesh", 400]
    ] },
    "pangarchulla": { start: 1900, days: [
        ["Dhak to Gulling", 2950],
        ["Gulling to Khullara", 3300],
        ["Rest and acclimatisation at Khullara", 3300, 3500],
        ["Summit Pangarchulla, back to Khullara", 3300, 4590],
        ["Khullara down to Dhak", 1900],
        ["Spare day for bad weather", 1900]
    ] },
    "gaumukh-tapovan": { start: 3415, days: [
        ["Rest and acclimatise in Gangotri", 3415],
        ["Gangotri to Bhojbasa via Chirbasa", 3800],
        ["Past Gaumukh to Tapovan", 4463],
        ["Explore Tapovan under Shivling", 4463],
        ["Tapovan to Bhojbasa", 3800],
        ["Bhojbasa to Gangotri", 3415]
    ] },
    "nag-tibba": { start: 1350, days: [
        ["Pantwari to Nag Tibba base", 2900],
        ["Summit at sunrise, down to Pantwari", 1350, 3022]
    ] },
    "kedarnath": { start: 1980, days: [
        ["Gaurikund to Kedarnath", 3583],
        ["Temple at dawn, down to Gaurikund", 1980, 3583]
    ] },
    "pindari-glacier": { start: 1750, days: [
        ["Loharkhet to Dhakuri", 2680],
        ["Dhakuri to Khati", 2210],
        ["Khati to Dwali", 2575],
        ["Dwali to Phurkia", 3260],
        ["Zero Point and back to Dwali", 2575, 3660],
        ["Dwali to Khati", 2210]
    ] },
    "satopanth-tal": { start: 3200, days: [
        ["Mana to Laxmi Van", 3800],
        ["Laxmi Van to Chakrateerth", 4350],
        ["Chakrateerth to Satopanth Tal", 4600],
        ["Satopanth Tal to Laxmi Van", 3800],
        ["Laxmi Van to Mana", 3200]
    ] },
    "roopkund": { start: 2300, days: [
        ["Lohajung to Didna", 2450],
        ["Didna to Ali Bugyal", 3400],
        ["Ali Bugyal to Bedni Bugyal", 3550],
        ["Bedni Bugyal to Pathar Nachauni", 3800],
        ["Pathar Nachauni to Bhagwabasa", 4300],
        ["Roopkund and Junargali, back to Pathar Nachauni", 3800, 5029],
        ["Pathar Nachauni to Wan", 2450],
        ["Wan to Lohajung", 2300]
    ] },
    "kalindi-khal": { start: 3415, days: [
        ["Rest and acclimatise in Gangotri", 3415],
        ["Gangotri to Bhojbasa", 3800],
        ["Bhojbasa to Nandanvan", 4340],
        ["Acclimatisation day at Nandanvan", 4340, 4600],
        ["Nandanvan to Vasuki Tal", 4900],
        ["Vasuki Tal to Khara Pathar", 5480],
        ["Khara Pathar to the Sweta glacier", 5500],
        ["Sweta glacier to Kalindi base", 5590],
        ["Over Kalindi Khal to Rajparav", 5000, 5947],
        ["Rajparav to Arwa Tal", 3980],
        ["Arwa Tal to Ghastoli", 3750],
        ["Ghastoli to Badrinath", 3100],
        ["Spare day for weather", 3100],
        ["Spare day for weather", 3100]
    ] },
    "kedartal": { start: 3415, days: [
        ["Rest and acclimatise in Gangotri", 3415],
        ["Gangotri to Bhoj Kharak", 3780],
        ["Bhoj Kharak to Kedar Kharak", 4270],
        ["Kedar Kharak to Kedartal", 4750],
        ["Kedartal to Bhoj Kharak", 3780],
        ["Bhoj Kharak to Gangotri", 3415]
    ] },
    "dodital-darwa": { start: 1350, days: [
        ["Sangamchatti to Agoda", 2250],
        ["Agoda to Dodital via Bebra", 3050],
        ["Darwa Pass and back to Dodital", 3050, 4150],
        ["Dodital to Agoda", 2250],
        ["Agoda to Sangamchatti", 1350]
    ] },
    "phulara-ridge": { start: 1950, days: [
        ["Sankri to Pushtara", 3100],
        ["Explore the Pushtara meadows", 3100, 3300],
        ["Along Phulara Ridge to a camp", 3350, 3700],
        ["Down to Sankri", 1950],
        ["Drive back to Dehradun", 640]
    ] },
    "milam-glacier": { start: 2200, days: [
        ["Munsiyari to Lilam", 1850],
        ["Lilam to Bugdiyar", 2450],
        ["Bugdiyar to Rilkot", 3100],
        ["Rilkot to Milam via Martoli", 3400],
        ["Milam glacier snout and back to Milam", 3400, 3900],
        ["Milam to Rilkot", 3100],
        ["Rilkot to Bugdiyar", 2450],
        ["Bugdiyar to Munsiyari", 2200]
    ] },
    "kashmir-great-lakes": { start: 2700, days: [
        ["Sonamarg to Nichnai", 3500],
        ["Over Nichnai Pass to Vishansar Lake", 3650, 4100],
        ["Over Gadsar Pass to Gadsar Lake", 3600, 4200],
        ["Gadsar to Satsar", 3600],
        ["Over Zaj Pass to the Gangabal twin lakes", 3500, 4100],
        ["Rest day at Gangabal", 3500],
        ["Gangabal down to Naranag", 2250]
    ] },
    "tarsar-marsar": { start: 2400, days: [
        ["Aru to Lidderwat", 2800],
        ["Lidderwat to Shekwas", 3400],
        ["Shekwas to Tarsar Lake", 3800],
        ["Over Tarsar pass to Sundersar", 3800, 4000],
        ["Marsar viewpoint and back to Sundersar", 3800, 4000],
        ["Sundersar to Lidderwat", 2800],
        ["Lidderwat to Aru", 2400]
    ] },
    "amarnath": { start: 2900, days: [
        ["Chandanwari over Pissu Top to Sheshnag", 3600],
        ["Over Mahagunas Pass to Panchtarni", 3650, 4276],
        ["Panchtarni to the Amarnath cave, down to Baltal", 2800, 3880],
        ["Drive back to Srinagar", 1600]
    ] },
    "kolahoi-glacier": { start: 2400, days: [
        ["Aru to Lidderwat", 2800],
        ["Lidderwat to Satlanjan", 3200],
        ["Kolahoi glacier and back to Lidderwat", 2800, 3800],
        ["Lidderwat to Aru", 2400]
    ] },
    "tulian-lake": { start: 2200, days: [
        ["Pahalgam to Dhabiyan via Baisaran", 3100],
        ["Tulian Lake and back to Pahalgam", 2200, 3684]
    ] },
    "gangabal-lake": { start: 2250, days: [
        ["Naranag to Trunkhal via Butsheri", 3100],
        ["Trunkhal to Gangabal and Nundkol", 3570],
        ["Gangabal down to Naranag", 2250]
    ] },
    "mahadev-peak": { start: 2200, days: [
        ["Fakir Gujri to Mahadev summit and back", 2200, 3966]
    ] },
    "thajiwas-glacier": { start: 2700, days: [
        ["Sonamarg to Thajiwas glacier and back", 2700, 3050]
    ] },
    "vaishno-devi": { start: 875, days: [
        ["Katra to the Bhawan and Bhairon Ghati, back to Katra", 875, 2017]
    ] },
    "konsarnag": { start: 2200, days: [
        ["Aharbal to Kongwatan", 2900],
        ["Kongwatan to Mahinag", 3500],
        ["Konsarnag Lake and back to Mahinag", 3500, 3800],
        ["Mahinag to Aharbal", 2200]
    ] },
    "warwan-valley": { start: 2400, days: [
        ["Inshan to Sukhnoi", 2600],
        ["Sukhnoi to a camp in the Warwan meadows", 3000],
        ["Up the valley to the high meadows", 3400],
        ["High meadows to Lonvilad Gali base", 3900],
        ["Over Lonvilad Gali to a camp", 3600, 4500],
        ["Down towards Aru", 3000],
        ["Into Aru", 2400]
    ] },
    "kailash-kund": { start: 1600, days: [
        ["Bhaderwah to a high camp", 3200],
        ["Kailash Kund and back to camp", 3200, 4400],
        ["Down to Bhaderwah", 1600]
    ] },
    "alpather-lake": { start: 2650, days: [
        ["Gulmarg to Alpather Lake via Kongdori and back", 2650, 3850]
    ] },
    "markha-valley": { start: 3250, days: [
        ["Chilling to Skiu", 3400],
        ["Skiu to Markha", 3700],
        ["Markha to Thochuntse via Hankar", 4150],
        ["Thochuntse to Nimaling", 4700],
        ["Rest day at Nimaling", 4700, 5000],
        ["Over Kongmaru La to Chogdo", 3800, 5260],
        ["Chogdo to Shang Sumdo, drive to Leh", 3500]
    ] },
    "sham-valley": { start: 3500, days: [
        ["Likir to Yangthang", 3600, 3700],
        ["Yangthang to Hemis Shukpachan", 3650, 3750],
        ["Hemis Shukpachan to Temisgam", 3200, 3874]
    ] },
    "rumtse-tso-moriri": { start: 4250, days: [
        ["Rumtse to Kyamar", 4500],
        ["Kyamar to Tisaling", 4950, 5000],
        ["Tisaling to Pangunagu at Tso Kar", 4550, 5250],
        ["Pangunagu to Nuruchan", 4700],
        ["Nuruchan to Rajung Karu", 4900, 4950],
        ["Rajung Karu to Gyama", 5000],
        ["Over Yalung Nyau La to Korzok Phu", 4800, 5400],
        ["Korzok Phu to Korzok on Tso Moriri", 4550]
    ] },
    "lamayuru-chilling": { start: 3510, days: [
        ["Over Prinkiti La to Wanla", 3250, 3750],
        ["Wanla to Hinju", 3750],
        ["Over Konze La to Sumdo Chenmo", 3850, 4950],
        ["Sumdo Chenmo to Chachatse", 4300],
        ["Over Dungdung La to Chilling", 3250, 4700]
    ] },
    "kang-yatse-2": { start: 3250, days: [
        ["Chilling to Skiu", 3400],
        ["Skiu to Markha", 3700],
        ["Markha to Hankar", 4000],
        ["Hankar to Thochuntse", 4150],
        ["Thochuntse to Nimaling", 4700],
        ["Rest and acclimatisation at Nimaling", 4700, 5000],
        ["Nimaling to Kang Yatse base camp", 5000],
        ["Summit Kang Yatse II, back to Nimaling", 4700, 6250],
        ["Over Kongmaru La to Chogdo", 3800, 5260]
    ] },
    "lasermo-la": { start: 3550, days: [
        ["Phyang to a camp in the Phyang Phu valley", 4000],
        ["Up the valley to a high camp", 4400],
        ["High camp to Lasermo La base", 4850],
        ["Over Lasermo La to a camp in Nubra", 4600, 5438],
        ["Down to Hunder Dok", 3900],
        ["Hunder Dok to Hunder", 3100]
    ] },
    "stok-la": { start: 3400, days: [
        ["Zingchen to Rumbak", 3900],
        ["Rumbak to Mankorma", 4350],
        ["Over Stok La to Stok village", 3600, 4850]
    ] },
    "rumbak-snow-leopard": { start: 3400, days: [
        ["Zingchen to Husing in the Rumbak valley", 3900],
        ["Snow leopard tracking with spotters", 3900, 4000],
        ["Tracking in the Husing valley", 3900, 4000],
        ["Tracking around Tarbuns", 3900, 4000],
        ["Last tracking day near Rumbak", 3900],
        ["Walk out to Zingchen, drive to Leh", 3500]
    ] },
    "chadar": { start: 3500, days: [
        ["Rest and acclimatise in Leh", 3500],
        ["Rest and acclimatise in Leh", 3500],
        ["Medical check in Leh", 3500],
        ["Drive to Shingra Koma, walk on the ice to Gyalpo", 3150],
        ["Gyalpo to Tibb cave", 3250],
        ["Tibb cave to Nerak frozen waterfall", 3400],
        ["Nerak to Tibb cave", 3250],
        ["Back to Shingra Koma, drive to Leh", 3500]
    ] },
    "shingo-la": { start: 3360, days: [
        ["Darcha to Palamo", 3600],
        ["Palamo to Zanskar Sumdo", 3850],
        ["Zanskar Sumdo to Lakhang", 4450],
        ["Over Shingo La to Lakong", 4350, 5091],
        ["Lakong to Kargyak", 4150],
        ["Kargyak to Kuru", 3800],
        ["Kuru to Purne", 3700],
        ["Day trip to Phugtal monastery", 3700, 3850],
        ["Purne to Padum", 3600]
    ] },
    "lamayuru-padum": { start: 3510, days: [
        ["Over Prinkiti La to Wanla", 3250, 3750],
        ["Wanla to Hanupatta", 3750],
        ["Over Sirsir La to Photoksar", 4150, 4850],
        ["Photoksar to Singge La base", 4600],
        ["Over Singge La to Lingshed", 4000, 5050],
        ["Lingshed to a camp below Hanuma La", 4200],
        ["Over Hanuma La to Hanumil", 3450, 4700],
        ["Hanumil to Pishu", 3450],
        ["Pishu to Karsha", 3600],
        ["Karsha to Padum", 3600]
    ] },
    "phuktal": { start: 3700, days: [
        ["Purne to Phuktal Gompa", 3850],
        ["Back to Purne", 3700]
    ] },
    "umasi-la": { start: 3600, days: [
        ["Drive to Ating, walk up to a camp", 4100],
        ["Camp to Umasi La base", 4600],
        ["Rest and acclimatisation at base", 4600, 4900],
        ["Over Umasi La to a glacier camp", 4000, 5340],
        ["Down to a camp in the Paddar valley", 3300],
        ["Camp to Machail", 2800],
        ["Machail to Gulabgarh", 1900]
    ] },
    "kang-la-miyar": { start: 3300, days: [
        ["Changut up the Miyar valley", 3500],
        ["Through the flower meadows", 3800],
        ["To the Miyar glacier snout", 4000],
        ["Onto the glacier", 4400],
        ["Up the Miyar glacier", 4800],
        ["Upper glacier to Kang La base", 5100],
        ["Over Kang La to a camp on the Zanskar side", 4800, 5450],
        ["Down the glacier", 4300],
        ["Down to Ating", 3900],
        ["Drive to Padum", 3600]
    ] },
    "pin-bhaba-pass": { start: 2400, days: [
        ["Kafnu to Mulling", 3250],
        ["Mulling to Karah", 3500],
        ["Karah to Phutsirang", 4150],
        ["Over Pin Bhaba Pass to Baldur", 4100, 4915],
        ["Baldur to Mud", 3750],
        ["Drive from Mud to Kaza", 3800]
    ] },
    "dhankar-lake": { start: 3900, days: [
        ["Dhankar Monastery to Dhankar Lake and back", 3900, 4140]
    ] },
    "parang-la": { start: 4270, days: [
        ["Kibber to Dumla", 4200],
        ["Dumla to Thaltak", 4600],
        ["Thaltak to Borochen", 5000],
        ["Over Parang La to Karsha Gongma", 4800, 5580],
        ["Along the Pare Chu to a camp", 4650],
        ["Camp to Norbu Sumdo", 4550],
        ["Norbu Sumdo to Kiangdom", 4600],
        ["Kiangdom to Korzok on Tso Moriri", 4550]
    ] },
    "chandratal": { start: 3950, days: [
        ["Batal to Chandratal Lake", 4300],
        ["Around the lake, back to Batal", 3950, 4300]
    ] },
    "langza-komic": { start: 4400, days: [
        ["Langza to Hikkim", 4400, 4500],
        ["Hikkim to Komic", 4587],
        ["Komic back to Langza, drive to Kaza", 3800, 4587]
    ] },
    "kanamo-peak": { start: 4270, days: [
        ["Kibber to Kanamo base", 4900],
        ["Rest and acclimatisation at base", 4900, 5200],
        ["Summit Kanamo, back to base", 4900, 5964],
        ["Down to Kibber", 4270]
    ] },
    "spiti-left-bank": { start: 3900, days: [
        ["Dhankar to Lhalung", 3650, 4100],
        ["Lhalung to Demul", 4300],
        ["Demul to Komic", 4500],
        ["Komic to Langza", 4400, 4500]
    ] },
    "baralacha-chandratal": { start: 4300, days: [
        ["Baralacha La to Tokpo Yongma", 4500, 4890],
        ["Tokpo Yongma to Tokpo Gongma", 4400],
        ["Tokpo Gongma to Chandratal", 4300],
        ["Chandratal to Batal", 3950]
    ] },
    "kibber-ki": { start: 4270, days: [
        ["Kibber to Ki Monastery via Gete and Tashigang", 4270, 4300]
    ] },
    "goecha-la": { start: 1780, days: [
        ["Yuksom to Sachen", 2200],
        ["Sachen to Tshoka", 3000],
        ["Tshoka to Dzongri", 4000],
        ["Rest day, sunrise from Dzongri top", 4000, 4170],
        ["Dzongri to Thansing", 3900],
        ["Thansing to Lamuney", 4200],
        ["Goecha La viewpoint, back to Thansing", 3900, 4600],
        ["Thansing to Tshoka", 3000],
        ["Tshoka to Yuksom", 1780],
        ["Spare day for weather", 1780]
    ] },
    "dzongri": { start: 1780, days: [
        ["Yuksom to Sachen", 2200],
        ["Sachen to Tshoka", 3000],
        ["Tshoka to Dzongri", 4000],
        ["Sunrise from Dzongri top, rest at Dzongri", 4000, 4170],
        ["Dzongri to Tshoka", 3000],
        ["Tshoka to Yuksom", 1780]
    ] },
    "sandakphu": { start: 2050, days: [
        ["Manebhanjan to Tumling", 2970],
        ["Tumling to Kalipokhri", 3100],
        ["Kalipokhri to Sandakphu", 3636],
        ["Along the ridge to Phalut via Sabargram", 3600],
        ["Phalut to Gorkhey", 2300],
        ["Gorkhey to Rimbik", 2000]
    ] },
    "hilley-barsey": { start: 2700, days: [
        ["Hilley to Barsey and back", 2700, 3000]
    ] },
    "sikkim-monastery": { start: 1780, days: [
        ["Yuksom to Tashiding", 1500],
        ["Tashiding to Pemayangtse", 2085],
        ["Pemayangtse to Pelling", 2100]
    ] },
    "green-lake": { start: 2750, days: [
        ["Drive to Zema, walk to Tallem", 3300],
        ["Tallem to Jakthang", 3800],
        ["Jakthang to Yabuk", 4250],
        ["Acclimatisation day at Yabuk", 4250, 4500],
        ["Yabuk to Rest Camp", 4600],
        ["Rest Camp to Green Lake", 4935],
        ["Explore Green Lake and the Zemu glacier", 4935],
        ["Green Lake to Yabuk", 4250],
        ["Yabuk to Jakthang", 3800],
        ["Jakthang to Tallem", 3300],
        ["Tallem to Lachen", 2750],
        ["Spare day for weather", 2750]
    ] },
    "rachela": { start: 2350, days: [
        ["Lava into Neora Valley to a forest camp", 2700],
        ["Up to Rachela Dara, back to camp", 2700, 3150],
        ["Back to Lava", 2350]
    ] },
    "everest-base-camp": { start: 2860, days: [
        ["Lukla to Phakding", 2610],
        ["Phakding to Namche Bazaar", 3440],
        ["Rest day in Namche", 3440, 3880],
        ["Namche to Tengboche", 3860],
        ["Tengboche to Dingboche", 4410],
        ["Rest day in Dingboche", 4410, 5080],
        ["Dingboche to Lobuche", 4940],
        ["To Gorak Shep and Everest Base Camp", 5160, 5364],
        ["Kala Patthar at dawn, down to Pheriche", 4240, 5545],
        ["Pheriche to Namche", 3440],
        ["Namche to Lukla", 2860],
        ["Spare day for the Lukla flight", 2860]
    ] },
    "gokyo-lakes": { start: 2860, days: [
        ["Lukla to Phakding", 2610],
        ["Phakding to Namche Bazaar", 3440],
        ["Rest day in Namche", 3440, 3880],
        ["Namche to Dole", 4040],
        ["Dole to Machhermo", 4470],
        ["Machhermo to Gokyo", 4790],
        ["Gokyo Ri at dawn, back to Gokyo", 4790, 5357],
        ["Walk to the fourth and fifth lakes", 4790, 5000],
        ["Gokyo to Dole", 4040],
        ["Dole to Namche", 3440],
        ["Namche to Lukla", 2860],
        ["Spare day for the Lukla flight", 2860]
    ] },
    "annapurna-base-camp": { start: 1070, days: [
        ["Nayapul to Ghandruk", 1940],
        ["Ghandruk to Chhomrong", 2170],
        ["Chhomrong to Bamboo", 2310],
        ["Bamboo to Deurali", 3230],
        ["Deurali to Annapurna Base Camp via MBC", 4130],
        ["ABC sunrise, down to Bamboo", 2310, 4130],
        ["Bamboo to Jhinu Danda hot springs", 1780],
        ["Jhinu Danda to Nayapul, drive to Pokhara", 820],
        ["Spare day", 820]
    ] },
    "annapurna-circuit": { start: 760, days: [
        ["Drive to Chame", 2670],
        ["Chame to Upper Pisang", 3300],
        ["Upper Pisang to Manang via Ghyaru", 3540, 3730],
        ["Rest day in Manang", 3540, 4000],
        ["Manang to Yak Kharka", 4050],
        ["Yak Kharka to Thorong Phedi", 4450],
        ["Over Thorong La to Muktinath", 3800, 5416],
        ["Muktinath to Jomsom via Kagbeni", 2720],
        ["Jomsom to Marpha", 2670],
        ["Marpha to Kalopani", 2530],
        ["Kalopani to Tatopani", 1190],
        ["Tatopani to Ghorepani", 2860],
        ["Poon Hill at dawn, on to Tadapani", 2630, 3210],
        ["Tadapani to Nayapul", 1070]
    ] },
    "poon-hill": { start: 1070, days: [
        ["Nayapul to Tikhedhunga", 1540],
        ["Tikhedhunga to Ghorepani", 2860],
        ["Poon Hill at dawn, on to Tadapani", 2630, 3210],
        ["Tadapani to Ghandruk", 1940]
    ] },
    "langtang-valley": { start: 1460, days: [
        ["Syabrubesi to Lama Hotel", 2470],
        ["Lama Hotel to Langtang village", 3430],
        ["Langtang village to Kyanjin Gompa", 3870],
        ["Kyanjin Ri, back to Kyanjin Gompa", 3870, 4773],
        ["Kyanjin Gompa to Lama Hotel", 2470],
        ["Lama Hotel to Syabrubesi", 1460],
        ["Spare day", 1460]
    ] },
    "manaslu-circuit": { start: 710, days: [
        ["Soti Khola to Machha Khola", 930],
        ["Machha Khola to Jagat", 1340],
        ["Jagat to Deng", 1860],
        ["Deng to Namrung", 2630],
        ["Namrung to Lho", 3180],
        ["Lho to Samagaon", 3530],
        ["Rest day in Samagaon", 3530, 4400],
        ["Samagaon to Samdo", 3860],
        ["Rest day in Samdo", 3860, 4200],
        ["Samdo to Dharmasala", 4460],
        ["Over Larkya La to Bimthang", 3720, 5106],
        ["Bimthang to Tilije", 2300],
        ["Tilije to Dharapani", 1860],
        ["Drive out", 800]
    ] },
    "kanchenjunga-base-camp": { start: 1820, days: [
        ["Drive to Sekathum", 1650],
        ["Sekathum to Amjilosa", 2510],
        ["Amjilosa to Gyabla", 2730],
        ["Gyabla to Ghunsa", 3595],
        ["Rest day in Ghunsa", 3595],
        ["Ghunsa to Kambachen", 4050],
        ["Rest day in Kambachen", 4050],
        ["Kambachen to Lhonak", 4780],
        ["Lhonak to Pang Pema (north base camp)", 5143],
        ["Explore Pang Pema", 5143],
        ["Pang Pema to Kambachen", 4050],
        ["Kambachen to Ghunsa", 3595],
        ["Ghunsa to Sele Le", 4290],
        ["Over Sele La and Mirgin La to Tseram", 3870, 4663],
        ["Oktang (south base camp) viewpoint, back to Ramche", 4580, 4730],
        ["Ramche to Tortong", 2995],
        ["Tortong to Yamphudin", 2080],
        ["Yamphudin to Khebang", 1910],
        ["Drive to Taplejung", 1820],
        ["Spare day", 1820]
    ] },
    "upper-mustang": { start: 2720, days: [
        ["Jomsom to Kagbeni", 2810],
        ["Kagbeni to Chele", 3050],
        ["Chele to Syangboche", 3475],
        ["Syangboche to Ghami", 3520],
        ["Ghami to Tsarang", 3560],
        ["Tsarang to Lo Manthang", 3840],
        ["Explore Lo Manthang and the cave villages", 3840, 4000],
        ["Lo Manthang to Dhakmar via Ghar Gompa", 3810],
        ["Dhakmar to Ghiling", 3570],
        ["Ghiling to Chhusang", 2980],
        ["Chhusang to Jomsom", 2720],
        ["Spare day for the Jomsom flight", 2720]
    ] },
    "mardi-himal": { start: 1770, days: [
        ["Kande to Forest Camp via Australian Camp", 2520],
        ["Forest Camp to Low Camp", 2990],
        ["Low Camp to High Camp", 3580],
        ["Mardi Himal Base Camp, back to Low Camp", 2990, 4500],
        ["Low Camp to Siding village", 1750],
        ["Drive to Pokhara", 820]
    ] },
    "three-passes": { start: 2860, days: [
        ["Lukla to Phakding", 2610],
        ["Phakding to Namche Bazaar", 3440],
        ["Rest day in Namche", 3440, 3880],
        ["Namche to Tengboche", 3860],
        ["Tengboche to Dingboche", 4410],
        ["Rest day in Dingboche", 4410, 5000],
        ["Dingboche to Chhukung", 4730],
        ["Over Kongma La to Lobuche", 4940, 5535],
        ["To Gorak Shep and Everest Base Camp", 5160, 5364],
        ["Kala Patthar, then on to Dzongla", 4830, 5545],
        ["Over Cho La to Thangnak", 4700, 5420],
        ["Thangnak to Gokyo", 4790],
        ["Gokyo Ri, rest at Gokyo", 4790, 5357],
        ["Over Renjo La to Lungden", 4380, 5360],
        ["Lungden to Thame", 3820],
        ["Thame to Namche", 3440],
        ["Namche to Lukla", 2860],
        ["Spare day for the Lukla flight", 2860]
    ] },
    "tsum-valley": { start: 710, days: [
        ["Soti Khola to Machha Khola", 930],
        ["Machha Khola to Jagat", 1340],
        ["Jagat to Lokpa", 2240],
        ["Lokpa to Chumling", 2386],
        ["Chumling to Chhokangparo", 3031],
        ["Chhokangparo to Nile", 3361],
        ["Nile to Mu Gompa", 3700],
        ["Explore Mu Gompa", 3700],
        ["Mu Gompa to Chhokangparo", 3031],
        ["Chhokangparo to Lokpa", 2240],
        ["Lokpa to Jagat", 1340],
        ["Jagat to Machha Khola", 930],
        ["Machha Khola to Soti Khola", 710],
        ["Drive out", 1350]
    ] },
    "makalu-base-camp": { start: 1560, days: [
        ["Num to Seduwa", 1540],
        ["Seduwa to Tashigaon", 2100],
        ["Tashigaon to Khongma Danda", 3500],
        ["Rest day at Khongma", 3500],
        ["Over Shipton La to Dobato", 3500, 4200],
        ["Dobato to Yangle Kharka", 3600],
        ["Yangle Kharka to Langmale", 4410],
        ["Langmale to Makalu Base Camp", 4870],
        ["Explore base camp", 4870],
        ["Base camp to Yangle Kharka", 3600],
        ["Yangle Kharka to Dobato", 3500],
        ["Over Shipton La to Khongma", 3500, 4200],
        ["Khongma to Tashigaon", 2100],
        ["Tashigaon to Seduwa", 1540],
        ["Seduwa to Num", 1560],
        ["Drive out", 1560]
    ] },
    "dhaulagiri-circuit": { start: 1110, days: [
        ["Darbang to Dharapani", 1560],
        ["Dharapani to Muri", 1850],
        ["Muri to Boghara", 2080],
        ["Boghara to Dobang", 2520],
        ["Dobang to Sallaghari", 3110],
        ["Sallaghari to Italian Base Camp", 3660],
        ["Rest day at Italian Base Camp", 3660],
        ["Italian Base Camp to the glacier camp", 4200],
        ["Glacier camp to Dhaulagiri Base Camp", 4740],
        ["Rest day at base camp", 4740],
        ["Over French Pass to Hidden Valley", 5050, 5360],
        ["Rest day in Hidden Valley", 5050],
        ["Over Dhampus Pass to Yak Kharka", 3680, 5240],
        ["Yak Kharka to Marpha", 2670],
        ["Marpha to Jomsom", 2720],
        ["Spare day for the Jomsom flight", 2720]
    ] },
    "gosaikunda": { start: 1960, days: [
        ["Dhunche to Sing Gompa", 3330],
        ["Sing Gompa to Laurebina", 3910],
        ["Laurebina to Gosaikunda", 4380],
        ["Over Laurebina La to Ghopte", 3430, 4610],
        ["Ghopte to Kutumsang via Tharepati", 2470, 3690],
        ["Kutumsang to Chisapani", 2165]
    ] },
    "rara-lake": { start: 2370, days: [
        ["Jumla to Chere Chaur", 3050],
        ["Chere Chaur to the Sinja valley", 2440],
        ["Over Ghurchi Lagna to Pina", 2400, 3456],
        ["Pina to Rara Lake", 2990],
        ["Around the lake and up Murma Top", 2990, 3500],
        ["Rara to Talcha airstrip", 2700],
        ["Spare day for the flight", 2700]
    ] },
    "mera-peak": { start: 2860, days: [
        ["Lukla to Chutanga", 3050],
        ["Over Zatrwa La to Thuli Kharka", 4300, 4610],
        ["Thuli Kharka to Kothe", 3600],
        ["Rest day in Kothe", 3600, 4000],
        ["Kothe to Thaknak", 4350],
        ["Thaknak to Khare", 5000],
        ["Rest and climbing practice at Khare", 5000, 5300],
        ["Khare to Mera La", 5350],
        ["Mera La to Mera High Camp", 5780],
        ["Summit Mera Peak, back to Khare", 5000, 6476],
        ["Spare summit day", 5000],
        ["Khare to Kothe", 3600],
        ["Kothe to Thuli Kharka", 4300],
        ["Over Zatrwa La to Lukla", 2860, 4610],
        ["Spare day for the Lukla flight", 2860],
        ["Spare day for the Lukla flight", 2860]
    ] },
    "island-peak": { start: 2860, days: [
        ["Lukla to Phakding", 2610],
        ["Phakding to Namche Bazaar", 3440],
        ["Rest day in Namche", 3440, 3880],
        ["Namche to Tengboche", 3860],
        ["Tengboche to Dingboche", 4410],
        ["Rest day in Dingboche", 4410, 5080],
        ["Dingboche to Lobuche", 4940],
        ["To Gorak Shep and Everest Base Camp", 5160, 5364],
        ["Kala Patthar, then down to Chhukung", 4730, 5545],
        ["Rest day in Chhukung", 4730],
        ["Chhukung to Island Peak Base Camp", 5090],
        ["Climbing training at base camp", 5090],
        ["Summit Island Peak, back to Chhukung", 4730, 6189],
        ["Spare summit day", 4730],
        ["Chhukung to Tengboche", 3860],
        ["Tengboche to Namche", 3440],
        ["Namche to Lukla", 2860],
        ["Spare day for the Lukla flight", 2860]
    ] },
    "upper-dolpo": { start: 2475, days: [
        ["Juphal to Dunai", 2140],
        ["Dunai to Chhepka", 2720],
        ["Chhepka to Amchi Hospital", 3110],
        ["On to Ringmo on Phoksundo Lake", 3600],
        ["Rest day at Phoksundo", 3600],
        ["Along the Phoksundo Khola to a camp", 3750],
        ["Up to Phoksundo Bhanjyang", 4400],
        ["Over Kang La to Shey Gompa", 4390, 5360],
        ["Rest day at Shey Gompa", 4390],
        ["Over Saldang La to Namgung", 4360, 5200],
        ["Namgung to Saldang", 3770],
        ["Saldang to Yangze", 4000],
        ["Yangze to Sibu", 3940],
        ["Sibu to Jeng La base", 4900],
        ["Over Jeng La to Tokyu", 4200, 5090],
        ["Tokyu to Do Tarap", 4040],
        ["Do Tarap down the Tarap valley", 3000],
        ["Down to Khanigaon", 2550],
        ["Khanigaon to Dunai", 2140],
        ["Dunai to Juphal", 2475],
        ["Spare day for the Juphal flight", 2475]
    ] },
    "nar-phu": { start: 2600, days: [
        ["Koto to Meta", 3560],
        ["Meta to Kyang", 3840],
        ["Kyang to Phu", 4080],
        ["Rest day in Phu", 4080, 4300],
        ["Phu to Nar Phedi", 3490],
        ["Nar Phedi to Nar", 4110],
        ["Rest day in Nar", 4110],
        ["Nar to Kang La Phedi", 4530],
        ["Over Kang La to Ngawal", 3660, 5320],
        ["Ngawal to Manang", 3540]
    ] },
    "phoksundo": { start: 2475, days: [
        ["Juphal to Dunai", 2140],
        ["Dunai to Chhepka", 2720],
        ["Chhepka to Rechi", 3010],
        ["Rechi to Ringmo on Phoksundo Lake", 3600],
        ["Explore the lake and Ringmo", 3600, 3611],
        ["Ringmo to Chhepka", 2720],
        ["Chhepka to Dunai", 2140],
        ["Dunai to Juphal", 2475]
    ] },
    "khopra-danda": { start: 1070, days: [
        ["Nayapul to Tikhedhunga", 1540],
        ["Tikhedhunga to Ghorepani", 2860],
        ["Poon Hill at dawn, on to Swanta", 2270, 3210],
        ["Swanta to Chistibung", 2990],
        ["Chistibung to Khopra Danda", 3660],
        ["Optional day trip to Khayer Lake (about 4,500 m)", 3660, 4500],
        ["Khopra down to Swanta", 2270]
    ] },
    "pikey-peak": { start: 2900, days: [
        ["Dhap to Jhapre", 2850],
        ["Jhapre to Pikey Base Camp", 3640],
        ["Pikey Peak at dawn, down to Junbesi", 2675, 4065],
        ["Junbesi to Phaplu", 2470],
        ["Drive out", 2470]
    ] },
    "helambu": { start: 1460, days: [
        ["Sundarijal to Chisapani", 2165],
        ["Chisapani to Kutumsang", 2470],
        ["Kutumsang to Tharepati", 3690],
        ["Tharepati to Melamchi Gaon", 2530],
        ["Melamchi Gaon to Tarkeghyang", 2600],
        ["Tarkeghyang down to Timbu, drive out", 1400]
    ] },
    "tamang-heritage": { start: 1460, days: [
        ["Syabrubesi to Gatlang", 2240],
        ["Gatlang to Tatopani hot springs", 2600],
        ["Tatopani to Nagthali", 3165],
        ["Nagthali to Thuman", 2340],
        ["Thuman to Briddim", 2229],
        ["Briddim to Syabrubesi", 1460]
    ] },
    "druk-path": { start: 2250, days: [
        ["Paro to Jele Dzong", 3480],
        ["Jele Dzong to Jangchulakha", 3780],
        ["Jangchulakha to Jimilang Tsho", 3880],
        ["Jimilang Tsho to Simkota Tsho", 4110],
        ["Over the Phume La to Phajoding", 3870, 4235],
        ["Phajoding down to Thimphu", 2320]
    ] },
    "jomolhari": { start: 2580, days: [
        ["Drukgyel Dzong to Shana", 2870],
        ["Shana to Thangthangkha", 3610],
        ["Thangthangkha to Jangothang", 4080],
        ["Rest day at Jangothang", 4080, 4500],
        ["Over Nyile La to Lingshi", 4010, 4870],
        ["Over Yeli La to Shodu", 4080, 4820],
        ["Shodu to Barshong", 3600],
        ["Barshong to Dolam Kencho", 3320],
        ["Dolam Kencho to Dodena", 2600]
    ] },
    "laya-gasa": { start: 2580, days: [
        ["Drukgyel Dzong to Shana", 2870],
        ["Shana to Thangthangkha", 3610],
        ["Thangthangkha to Jangothang", 4080],
        ["Rest day at Jangothang", 4080, 4500],
        ["Over Nyile La to Lingshi", 4010, 4870],
        ["Lingshi to Chebisa", 3880],
        ["Over Gobu La to Shomuthang", 4220, 4410],
        ["Over Jare La to Robluthang", 4160, 4785],
        ["Over Sinche La to Limithang", 4140, 5005],
        ["Limithang to Laya", 3840],
        ["Rest day in Laya", 3840],
        ["Laya to Koina", 3050],
        ["Over Bari La to Gasa hot springs", 2240, 3740],
        ["Gasa, drive to Punakha", 1250]
    ] },
    "snowman": { start: 2580, days: [
        ["Drukgyel Dzong to Shana", 2870],
        ["Shana to Thangthangkha", 3610],
        ["Thangthangkha to Jangothang", 4080],
        ["Rest day at Jangothang", 4080, 4500],
        ["Over Nyile La to Lingshi", 4010, 4870],
        ["Lingshi to Chebisa", 3880],
        ["Over Gobu La to Shomuthang", 4220, 4410],
        ["Over Jare La to Robluthang", 4160, 4785],
        ["Over Sinche La to Limithang", 4140, 5005],
        ["Limithang to Laya", 3840],
        ["Rest day in Laya", 3840],
        ["Laya to Rodophu", 4160],
        ["Over Tsimo La to Narethang", 4900],
        ["Over Gangla Karchung La to Tarina", 3970, 5120],
        ["Tarina to Woche", 3940],
        ["Over Keche La to Lhedi", 3700, 4650],
        ["Lhedi to Thanza", 4150],
        ["Rest day in Thanza", 4150],
        ["Thanza to Tshochena", 4970, 5100],
        ["Over Loju La to Jichu Dramo", 5050, 5140],
        ["Over Rinchen Zoe La to Chukarpo", 4600, 5320],
        ["Chukarpo to Thampe Tsho", 4300],
        ["Over Thampe La to Maurothang", 3610, 4600],
        ["Maurothang to Sephu", 2600],
        ["Spare day for weather", 2600]
    ] },
    "dagala": { start: 2800, days: [
        ["Genekha to Gur", 3290],
        ["Gur to Labatamba", 4300],
        ["Explore the lakes around Labatamba", 4300, 4520],
        ["Labatamba to Panka", 4000],
        ["Panka to Talakha", 3080],
        ["Talakha to Chamgang", 2500]
    ] },
    "bumthang-owl": { start: 2600, days: [
        ["Menchugang to Drangela", 3100],
        ["Up to Kitiphu, back to Drangela", 3100, 3870],
        ["Down to Jakar Dzong", 2600]
    ] },
    "tigers-nest": { start: 2250, days: [
        ["Ramthangkha to Paro Taktsang and back", 2250, 3120]
    ] },
    "merak-sakteng": { start: 2200, days: [
        ["Chaling to Mindrula", 2800],
        ["Mindrula to Merak", 3500],
        ["Over Nachung La to Miksa Teng", 2850, 4150],
        ["Miksa Teng to Sakteng", 3020]
    ] },
    "bumdra": { start: 2800, days: [
        ["Sang Choekor to Bumdra camp", 3800],
        ["Down via Tiger's Nest to Paro", 2250, 3800]
    ] },
    "gangtey": { start: 2900, days: [
        ["Gangtey over Tsele La to Gogona", 3100, 3480],
        ["Gogona to Khotokha", 2800, 3400],
        ["Khotokha down to Tikke Zampa", 1400]
    ] },
    "dur-hot-springs": { start: 2750, days: [
        ["Dur to a camp up the Chamkhar Chhu", 3120],
        ["Up the valley to a forest camp", 3300],
        ["To a camp below Juli La", 3850],
        ["Over Juli La to the Dur hot springs", 3400, 4700],
        ["Rest day at the hot springs", 3400],
        ["Back over the pass to the high camp", 3850, 4700],
        ["Down the valley", 3120],
        ["Back to Dur", 2750]
    ] },
    "rodang-la": { start: 2600, days: [
        ["Bumthang to Ngang Lhakhang", 2800],
        ["Ngang Lhakhang to a camp below Phokpey La", 3500],
        ["Over Phokpey La to a valley camp", 3300, 3920],
        ["To a camp below Rodang La", 3700],
        ["Over Rodang La, down to Sang Sang", 2700, 4160],
        ["Through the Kurtoe forests", 2400],
        ["Down to Khaine Lhakhang", 1800],
        ["Khaine Lhakhang to Tangmachu", 1600],
        ["Along the valley towards Trashiyangtse", 1700],
        ["Into Trashiyangtse", 1850]
    ] },
    "saga-la": { start: 2700, days: [
        ["Haa to a camp below Saga La", 3300],
        ["Over Saga La to Drukgyel", 2580, 3800]
    ] },
    "nabji-korphu": { start: 1200, days: [
        ["Riotala to Nabji", 1300],
        ["Nabji to Korphu", 1500, 1600],
        ["Korphu to Nimshong", 1300],
        ["Rest day in Nimshong", 1300],
        ["Nimshong to a forest camp", 1100],
        ["Down to the road head", 700]
    ] },
    "talle-valley": { start: 1700, days: [
        ["Pange to a camp in Talle Valley", 2400],
        ["Explore Talle Valley", 2400],
        ["Back to Ziro", 1700]
    ] },
    "namdapha": { start: 350, days: [
        ["Deban to Hornbill", 400],
        ["Hornbill to Haldibari", 450],
        ["Haldibari to Bulbulia", 500],
        ["Bulbulia to Firmbase", 600],
        ["Firmbase to Bulbulia", 500],
        ["Bulbulia to Deban", 350]
    ] },
    "mechuka": { start: 1830, days: [
        ["Walk to Samten Yongcha monastery and back", 1830, 2300],
        ["Walk to Dorjeeling village", 1900],
        ["Along the Siyom river", 1830]
    ] },
    "k2-base-camp": { start: 3050, days: [
        ["Askole to Jhola", 3200],
        ["Jhola to Paiju", 3450],
        ["Rest day at Paiju", 3450],
        ["Paiju to Khoburtse", 3800],
        ["Khoburtse to Urdukas", 4050],
        ["Urdukas to Goro II", 4300],
        ["Goro II to Concordia", 4600],
        ["Concordia to K2 Base Camp", 5135],
        ["K2 Base Camp to Concordia", 4600],
        ["Concordia to Ali Camp", 5000],
        ["Over Gondogoro La to Khuspang", 4700, 5585],
        ["Khuspang to Saicho", 3400],
        ["Saicho to Hushe", 3050],
        ["Drive to Skardu", 2230],
        ["Spare day for weather", 2230],
        ["Spare day for weather", 2230]
    ] },
    "snow-lake-hispar": { start: 3050, days: [
        ["Askole to Namla", 3500],
        ["Namla to Mango", 3800],
        ["Mango to Baintha", 4050],
        ["Rest day at Baintha", 4050],
        ["Baintha to Marpogoro", 4300],
        ["Marpogoro to Karpogoro", 4600],
        ["Karpogoro to Snow Lake", 4900],
        ["Rest day at Snow Lake", 4900],
        ["Snow Lake to Hispar La base", 5100],
        ["Over Hispar La to Khanibasa", 4500, 5151],
        ["Khanibasa to Jutmaru", 4100],
        ["Jutmaru to Bitanmal", 3700],
        ["Bitanmal to Hispar village", 3400],
        ["Hispar to Nagar", 2400],
        ["Spare day for weather", 2400],
        ["Spare day for weather", 2400],
        ["Spare day for weather", 2400],
        ["Spare day for weather", 2400]
    ] },
    "fairy-meadows": { start: 2600, days: [
        ["Tato to Fairy Meadows", 3300],
        ["Beyal and Nanga Parbat Base Camp, back to Fairy Meadows", 3300, 3967],
        ["Down to Tato", 2600]
    ] },
    "rupal-face": { start: 2900, days: [
        ["Tarashing to Herrligkoffer Base Camp", 3550],
        ["Herrligkoffer Base Camp to Latobo", 3600],
        ["Shaigiri and back to Latobo", 3600, 3700],
        ["Latobo to Tarashing", 2900]
    ] },
    "rakaposhi-base-camp": { start: 2000, days: [
        ["Minapin to Tagafari", 3300],
        ["Base camp viewpoint, down to Minapin", 2000, 3500]
    ] },
    "rush-lake": { start: 2790, days: [
        ["Hoper to Barpu", 3300],
        ["Barpu to Phahi Phari", 3650],
        ["Phahi Phari to Chidin Harai", 4100],
        ["Rush Lake and back to Chidin Harai", 4100, 4694],
        ["Down to Hoper", 2790]
    ] },
    "patundas": { start: 2450, days: [
        ["Passu up beside the Passu glacier", 3300],
        ["Up to Patundas", 4200],
        ["Down to Passu", 2450]
    ] },
    "shimshal-pass": { start: 3100, days: [
        ["Shimshal to Gar-e-Sar", 3600],
        ["Gar-e-Sar to Arbab Purien", 4100],
        ["Arbab Purien to Shuijerab", 4350],
        ["Shuijerab to Shimshal Pass", 4700, 4735],
        ["Explore the pass and its lakes", 4700, 4735],
        ["Back to Arbab Purien", 4100],
        ["Down to Shimshal", 3100]
    ] },
    "naltar-lakes": { start: 2900, days: [
        ["Naltar Bala to the lakes", 3000, 3100],
        ["Back to Naltar", 2900]
    ] },
    "ultar-meadow": { start: 2400, days: [
        ["Karimabad to Ultar Meadow and back", 2400, 3300]
    ] },
    "ansoo-lake": { start: 2400, days: [
        ["Naran to Lake Saiful Muluk", 3224],
        ["Ansoo Lake and back to Naran", 2400, 4245]
    ] },
    "kumrat-katora": { start: 2300, days: [
        ["Kumrat valley to Jahaz Banda", 3100],
        ["Katora Lake and back to Jahaz Banda", 3100, 3500],
        ["Down to Thal", 2300]
    ] },
    "makra-peak": { start: 2360, days: [
        ["Shogran to Siri Paye", 3000],
        ["Makra Peak and back to Shogran", 2360, 3885]
    ] },
    "mushkpuri": { start: 2350, days: [
        ["Dunga Gali to Mushkpuri Top and back", 2350, 2800]
    ] },
    "ratti-gali": { start: 2000, days: [
        ["Dowarian to Ratti Gali base camp", 3300],
        ["Ratti Gali Lake, back to Dowarian", 2000, 3700]
    ] },
    "chitta-katha": { start: 2100, days: [
        ["Kel to Domel", 2800],
        ["Domel to Utli Domel", 3300],
        ["Chitta Katha Lake and back to Utli Domel", 3300, 4100],
        ["Down to Kel", 2100]
    ] },
    "shounter-lake": { start: 2100, days: [
        ["Kel up the Shounter valley to the lake", 3100],
        ["Back to Kel", 2100]
    ] },
    "arang-kel": { start: 2100, days: [
        ["Kel to Arang Kel and back", 2100, 2500]
    ] },
    "ganga-choti": { start: 2100, days: [
        ["Sudhan Gali to Ganga Choti and back", 2100, 3050]
    ] },
    "kailash-kora": { start: 4670, days: [
        ["Darchen to Dirapuk Monastery", 4900],
        ["Over Drolma La to Zuthulphuk Monastery", 4790, 5630],
        ["Zuthulphuk back to Darchen", 4670]
    ] },
    "everest-north": { start: 4300, days: [
        ["Old Tingri to Lungthang", 4500],
        ["Over Lamna La to Zommug", 4850, 5150],
        ["Zommug to Rongbuk Monastery", 4980],
        ["To Everest North Base Camp, back to Rongbuk", 4980, 5200]
    ] },
    "ganden-samye": { start: 4300, days: [
        ["Ganden Monastery to Hepu", 4450],
        ["Over Shuga La to the Tsotup Chu", 4600, 5250],
        ["Down to Yamalung Hermitage", 4000],
        ["Yamalung to Samye Monastery", 3550]
    ] },
    "manasarovar-kora": { start: 4590, days: [
        ["Hor Qu to Chiu Gompa", 4590],
        ["Chiu Gompa to Langbona", 4590],
        ["Langbona to Trugo Gompa", 4590],
        ["Trugo Gompa back to Hor Qu", 4590]
    ] },
    "tsurphu-yangpachen": { start: 4300, days: [
        ["Tsurphu Monastery to Leten", 4600],
        ["Over Lasar La to Bartso", 4800, 5300],
        ["Bartso to a nomad camp", 4600],
        ["Down to Yangpachen", 4300]
    ] },
    "kangshung-face": { start: 3700, days: [
        ["Kharta to a valley camp", 4100],
        ["To a camp below Shao La", 4600],
        ["Over Shao La to Lhundrubling", 4200, 4970],
        ["Lhundrubling to Joksam", 4350],
        ["Joksam to Pethang Ringmo", 4850],
        ["Pethang Ringmo to Kangshung Base Camp", 5000],
        ["Explore below the east face", 5000],
        ["Back to Pethang Ringmo", 4850],
        ["Over Langma La to a lake camp", 4700, 5330],
        ["Down to Kharta", 3700]
    ] },
    "namtso": { start: 4718, days: [
        ["Tashi Dor kora round the headland", 4718, 4750],
        ["Hermitage caves at dawn, drive back towards Lhasa", 3650, 4750]
    ] },
    "lhamo-latso": { start: 4500, days: [
        ["Rest and acclimatise at Chokorgyel Monastery", 4500],
        ["Climb to the ridge above the lake, back to Chokorgyel", 4500, 5300]
    ] }
};
