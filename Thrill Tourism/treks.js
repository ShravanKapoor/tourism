/* Thrill Tourism trek data, shared by the main page (script.js) and the
   trek page generator (tools/build-trek-pages.mjs). */

/* ======================================================================
   Trek data. Add or edit a trek here and every section updates.
   Altitudes, distances and coordinates are approximate.
   months: 1 = January … 12 = December, the usual trekking window.
   ====================================================================== */
const TREKS = [
    ...inArea('Himachal Pradesh', 'India', [
        {
            id: 'triund', name: 'Triund', short: 'Triund',
            region: 'Dharamshala', base: 'McLeod Ganj', mapQuery: 'Triund, Himachal Pradesh',
            lat: 32.259, lng: 76.355, maxAlt: 2850, days: 2, km: 18, difficulty: 'easy',
            months: [3, 4, 5, 6, 9, 10, 11, 12], tags: ['ridge', 'meadow'],
            route: ['McLeod Ganj', 'Galu Devi Temple', 'Magic View Café', 'Triund ridge'],
            summary: 'A short, steep climb to a grassy ridge facing the Dhauladhar range. The classic first overnight trek in Himachal.'
        },
        {
            id: 'kareri-lake', name: 'Kareri Lake', short: 'Kareri',
            region: 'Dharamshala', base: 'Kareri village', mapQuery: 'Kareri Lake, Himachal Pradesh',
            lat: 32.318, lng: 76.28, maxAlt: 2934, days: 3, km: 26, difficulty: 'easy',
            months: [4, 5, 6, 9, 10, 11], tags: ['lake', 'forest'],
            route: ['Kareri village', 'Reoti', 'Kareri Lake'],
            summary: 'Follows a mountain stream through oak and pine forest to a shallow lake fed by Dhauladhar snowmelt.'
        },
        {
            id: 'prashar-lake', name: 'Prashar Lake', short: 'Prashar',
            region: 'Mandi', base: 'Baggi', mapQuery: 'Prashar Lake, Mandi',
            lat: 31.754, lng: 77.101, maxAlt: 2730, days: 2, km: 16, difficulty: 'easy',
            months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], tags: ['lake', 'temple'],
            route: ['Baggi', 'Forest trail', 'Prashar Lake'],
            summary: 'A meadow lake with a floating island and a three-tiered pagoda temple, with views over the Dhauladhar and Pir Panjal. Good in winter snow too.'
        },
        {
            id: 'serolsar-lake', name: 'Jalori Pass to Serolsar Lake', short: 'Serolsar',
            region: 'Tirthan & Banjar', base: 'Jalori Pass', mapQuery: 'Jalori Pass, Himachal Pradesh',
            lat: 31.53, lng: 77.37, maxAlt: 3120, days: 1, km: 10, difficulty: 'easy',
            months: [4, 5, 6, 9, 10, 11], tags: ['lake', 'forest'],
            route: ['Jalori Pass', 'Oak forest trail', 'Serolsar Lake'],
            summary: 'A gentle day walk from the top of Jalori Pass through oak forest to a small sacred lake.'
        },
        {
            id: 'kheerganga', name: 'Kheerganga', short: 'Kheerganga',
            region: 'Parvati Valley', base: 'Barshaini', mapQuery: 'Kheerganga, Himachal Pradesh',
            lat: 31.996, lng: 77.51, maxAlt: 2960, days: 2, km: 24, difficulty: 'easy',
            months: [4, 5, 6, 9, 10, 11], tags: ['hot-spring', 'meadow'],
            route: ['Barshaini', 'Nakthan', 'Rudranag waterfall', 'Kheerganga'],
            summary: 'Village and forest trails up the Parvati Valley to open meadows with a natural hot spring at the top.'
        },
        {
            id: 'churdhar', name: 'Churdhar Peak', short: 'Churdhar',
            region: 'Near Shimla', base: 'Nohradhar', mapQuery: 'Churdhar, Himachal Pradesh',
            lat: 30.87, lng: 77.46, maxAlt: 3647, days: 2, km: 36, difficulty: 'moderate',
            months: [4, 5, 6, 9, 10, 11], tags: ['summit', 'temple'],
            route: ['Nohradhar', 'Jamnala', 'Teesri', 'Churdhar summit'],
            summary: 'The highest peak of the outer Himalaya, topped by a Shirgul Maharaj shrine. The closest big summit to Shimla and Chandigarh.'
        },
        {
            id: 'chandrakhani-pass', name: 'Chandrakhani Pass', short: 'Chandrakhani',
            region: 'Kullu Valley', base: 'Rumsu', mapQuery: 'Chandrakhani Pass, Himachal Pradesh',
            lat: 32.09, lng: 77.24, maxAlt: 3660, days: 3, km: 22, difficulty: 'moderate',
            months: [5, 6, 9, 10], tags: ['pass', 'ridge'],
            route: ['Naggar', 'Rumsu', 'Chandrakhani Pass', 'Malana'],
            summary: 'A ridge walk above Naggar with wide views of the Pir Panjal and Parvati ranges, descending to the village of Malana.'
        },
        {
            id: 'beas-kund', name: 'Beas Kund', short: 'Beas Kund',
            region: 'Manali', base: 'Solang', mapQuery: 'Beas Kund, Himachal Pradesh',
            lat: 32.37, lng: 77.08, maxAlt: 3700, days: 3, km: 16, difficulty: 'moderate',
            months: [5, 6, 9, 10], tags: ['lake', 'glacier'],
            route: ['Solang', 'Dhundi', 'Bakarthach', 'Beas Kund'],
            summary: 'The glacial source of the Beas river, in a bowl beneath Hanuman Tibba and the Seven Sisters peaks.'
        },
        {
            id: 'bhrigu-lake', name: 'Bhrigu Lake', short: 'Bhrigu',
            region: 'Manali', base: 'Gulaba', mapQuery: 'Bhrigu Lake, Himachal Pradesh',
            lat: 32.285, lng: 77.226, maxAlt: 4235, days: 4, km: 26, difficulty: 'moderate',
            months: [5, 6, 9, 10], tags: ['lake', 'meadow'],
            route: ['Gulaba', 'Jonker Thatch', 'Rola Kholi', 'Bhrigu Lake'],
            summary: 'Wide alpine meadows climb to a high lake that often stays frozen into early summer.'
        },
        {
            id: 'hampta-pass', name: 'Hampta Pass', short: 'Hampta',
            region: 'Manali', base: 'Jobra', mapQuery: 'Hampta Pass, Himachal Pradesh',
            lat: 32.26, lng: 77.36, maxAlt: 4270, days: 5, km: 26, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['pass', 'valley'],
            route: ['Jobra', 'Chika', 'Balu ka Ghera', 'Hampta Pass', 'Shea Goru', 'Chatru'],
            summary: 'A crossover from the green Kullu valley into the stark rain-shadow desert of Lahaul. One of the few treks that works in the monsoon.'
        },
        {
            id: 'indrahar-pass', name: 'Indrahar Pass', short: 'Indrahar',
            region: 'Dharamshala', base: 'McLeod Ganj', mapQuery: 'Indrahar Pass, Himachal Pradesh',
            lat: 32.33, lng: 76.38, maxAlt: 4342, days: 4, km: 35, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['pass', 'ridge'],
            route: ['McLeod Ganj', 'Triund', 'Lahesh Caves', 'Indrahar Pass'],
            summary: 'Carries on past Triund over boulder fields to a pass on the Dhauladhar crest, looking down into the Chamba valley.'
        },
        {
            id: 'pin-parvati-pass', name: 'Pin Parvati Pass', short: 'Pin Parvati',
            region: 'Parvati Valley', base: 'Barshaini', mapQuery: 'Pin Parvati Pass, Himachal Pradesh',
            lat: 31.95, lng: 77.83, maxAlt: 5319, days: 11, km: 110, difficulty: 'hard',
            months: [7, 8, 9], tags: ['pass', 'glacier'],
            route: ['Barshaini', 'Kheerganga', 'Tunda Bhuj', 'Thakur Kuan', 'Odi Thach', 'Mantalai Lake', 'Pin Parvati Pass', 'Mud'],
            summary: 'A long, expedition-style crossing from the Parvati Valley over glaciers into the Pin Valley of Spiti. For experienced trekkers with a guide.'
        },
        {
            id: 'sar-pass', name: 'Sar Pass', short: 'Sar Pass',
            region: 'Parvati Valley', base: 'Kasol', mapQuery: 'Sar Pass, Himachal Pradesh',
            lat: 32.05, lng: 77.37, maxAlt: 4220, days: 5, km: 48, difficulty: 'moderate',
            months: [5, 6, 9, 10], tags: ['pass', 'meadow', 'forest'],
            route: ['Kasol', 'Grahan', 'Min Thach', 'Nagaru', 'Sar Pass', 'Biskeri Thach', 'Barshaini'],
            summary: 'A classic first snow-pass trek above the Parvati Valley, with a long slide down the far side of the pass and camps in forest clearings.'
        },
        {
            id: 'buran-ghati', name: 'Buran Ghati', short: 'Buran Ghati',
            region: 'Shimla district', base: 'Janglik', mapQuery: 'Buran Ghati, Himachal Pradesh',
            lat: 31.38, lng: 78.02, maxAlt: 4578, days: 7, km: 37, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['pass', 'meadow', 'forest'],
            route: ['Janglik', 'Dayara', 'Litham', 'Dhunda', 'Buran Ghati', 'Munirang', 'Barua'],
            summary: 'Huge meadows and a steep snow wall at the top of the pass, finished with a rappel down into the Kinnaur valley.'
        },
        {
            id: 'shrikhand-mahadev', name: 'Shrikhand Mahadev', short: 'Shrikhand',
            region: 'Kullu district', base: 'Jaon', mapQuery: 'Shrikhand Mahadev',
            lat: 31.49, lng: 77.55, maxAlt: 5227, days: 5, km: 64, difficulty: 'hard',
            months: [7], tags: ['temple', 'summit', 'lake'],
            route: ['Jaon', 'Singhad', 'Thachru', 'Kali Ghati', 'Bhim Dwar', 'Parvati Bagh', 'Nain Sarovar', 'Shrikhand Mahadev'],
            summary: 'One of the toughest pilgrim treks in India, climbing to a rock shrine at over 5,200 m. Only open during the July yatra, with registration.'
        },
        {
            id: 'manimahesh-lake', name: 'Manimahesh Lake', short: 'Manimahesh',
            region: 'Chamba', base: 'Hadsar', mapQuery: 'Manimahesh Lake',
            lat: 32.396, lng: 76.636, maxAlt: 4080, days: 3, km: 26, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['lake', 'temple'],
            route: ['Hadsar', 'Dhancho', 'Gauri Kund', 'Manimahesh Lake'],
            summary: 'A sacred lake below Manimahesh Kailash. Thousands of pilgrims walk here during the yatra in August and September.'
        },
        {
            id: 'thamsar-pass', name: 'Bir to Bara Bhangal over Thamsar Pass', short: 'Thamsar',
            region: 'Kangra', base: 'Billing', mapQuery: 'Thamsar Pass',
            lat: 32.17, lng: 76.85, maxAlt: 4665, days: 8, km: 70, difficulty: 'hard',
            months: [6, 9, 10], tags: ['pass', 'valley'],
            route: ['Billing', 'Rajgunda', 'Plachak', 'Panhartu', 'Thamsar Pass', 'Marhi', 'Bara Bhangal'],
            summary: 'From the paragliding hills of Bir over the Dhauladhar to Bara Bhangal, one of the most remote villages in Himachal.'
        },
        {
            id: 'bijli-mahadev', name: 'Bijli Mahadev', short: 'Bijli Mahadev',
            region: 'Kullu', base: 'Chansari', mapQuery: 'Bijli Mahadev Temple',
            lat: 31.928, lng: 77.178, maxAlt: 2460, days: 1, km: 6, difficulty: 'easy',
            months: [3, 4, 5, 6, 9, 10, 11, 12], tags: ['temple', 'ridge'],
            route: ['Chansari', 'Bijli Mahadev temple'],
            summary: 'A short, steep walk through pine forest to a hilltop temple with a view over the Kullu and Parvati valleys.'
        },
        {
            id: 'lamkhaga-pass', name: 'Lamkhaga Pass', short: 'Lamkhaga',
            region: 'Kinnaur to Harsil', base: 'Chitkul', mapQuery: 'Lamkhaga Pass',
            lat: 31.27, lng: 78.58, maxAlt: 5282, days: 8, km: 75, difficulty: 'hard',
            months: [6, 9, 10], tags: ['pass', 'glacier', 'valley'],
            route: ['Chitkul', 'Rani Kanda', 'Nithal Thach', 'Lamkhaga Pass', 'Jalandhari Gad', 'Harsil'],
            summary: 'A high, remote crossing from Chitkul, the last village in the Baspa valley, over to Harsil in Uttarakhand. Near the border, so permits are needed on both sides.'
        },
        {
            id: 'kalihani-pass', name: 'Kalihani Pass', short: 'Kalihani',
            region: 'Manali to Bara Bhangal', base: 'Manali', mapQuery: 'Kalihani Pass',
            lat: 32.21, lng: 76.98, maxAlt: 4725, days: 7, km: 65, difficulty: 'hard',
            months: [6, 9, 10], tags: ['pass', 'meadow', 'glacier'],
            route: ['Manali', 'Lamadugh', 'Riyali Thach', 'Kalihani base', 'Kalihani Pass', 'Bara Bhangal'],
            summary: 'From the hills behind Manali through high shepherds\' meadows and over a glaciated pass to the isolated village of Bara Bhangal.'
        },
        {
            id: 'kugti-pass', name: 'Kugti Pass', short: 'Kugti Pass',
            region: 'Bharmour to Lahaul', base: 'Kugti', mapQuery: 'Kugti Pass',
            lat: 32.6, lng: 76.73, maxAlt: 5040, days: 6, km: 55, difficulty: 'hard',
            months: [6, 7, 9], tags: ['pass', 'temple', 'valley'],
            route: ['Kugti', 'Kartik Swami temple', 'Kugti Pass base', 'Kugti Pass', 'Lahaul (Chandrabhaga valley)'],
            summary: 'An old Gaddi shepherds\' route from the Budhil valley past the Kartik Swami temple and over the Pir Panjal into Lahaul.'
        },
        {
            id: 'kinner-kailash', name: 'Kinner Kailash Yatra', short: 'Kinner Kailash',
            region: 'Kinnaur', base: 'Tangling', mapQuery: 'Kinner Kailash',
            lat: 31.53, lng: 78.38, maxAlt: 4800, days: 3, km: 28, difficulty: 'hard',
            months: [7, 8], tags: ['temple', 'lake', 'summit'],
            route: ['Tangling', 'Ganesh Park', 'Parvati Kund', 'Kinner Kailash Shivling'],
            summary: 'A very steep pilgrim climb from the Sutlej valley to a tall natural rock pillar facing the Kinner Kailash range. The yatra season is short, in July and August.'
        }
    ]),

    ...inArea('Uttarakhand', 'India', [
        {
            id: 'kedarkantha', name: 'Kedarkantha', short: 'Kedarkantha',
            region: 'Uttarkashi', base: 'Sankri', mapQuery: 'Kedarkantha, Uttarakhand',
            lat: 31.023, lng: 78.171, maxAlt: 3800, days: 5, km: 20, difficulty: 'easy',
            months: [12, 1, 2, 3, 4], tags: ['summit', 'forest'],
            route: ['Sankri', 'Juda ka Talab', 'Kedarkantha Base', 'Kedarkantha summit'],
            summary: 'The best-known winter trek in India: pine forest, a frozen pond and a short summit push with a view over Swargarohini and Bandarpoonch.'
        },
        {
            id: 'har-ki-dun', name: 'Har Ki Dun', short: 'Har Ki Dun',
            region: 'Uttarkashi', base: 'Sankri', mapQuery: 'Har Ki Dun, Uttarakhand',
            lat: 31.148, lng: 78.419, maxAlt: 3566, days: 7, km: 47, difficulty: 'moderate',
            months: [4, 5, 6, 9, 10, 11], tags: ['valley', 'meadow'],
            route: ['Sankri', 'Taluka', 'Osla', 'Kalkattiyadhar', 'Har Ki Dun'],
            summary: 'A cradle-shaped valley below the Swargarohini peaks, reached through old wooden villages along the Supin river.'
        },
        {
            id: 'valley-of-flowers', name: 'Valley of Flowers', short: 'V. of Flowers',
            region: 'Chamoli', base: 'Govindghat', mapQuery: 'Valley of Flowers National Park',
            lat: 30.728, lng: 79.605, maxAlt: 3658, days: 4, km: 38, difficulty: 'easy',
            months: [7, 8, 9], tags: ['meadow', 'valley', 'temple'],
            route: ['Govindghat', 'Ghangaria', 'Valley of Flowers', 'Hemkund Sahib (optional, 4,329 m)'],
            summary: 'A UNESCO World Heritage valley that bursts into hundreds of kinds of wildflower during the monsoon. Hemkund Sahib lake is a steep side trip.'
        },
        {
            id: 'brahmatal', name: 'Brahmatal', short: 'Brahmatal',
            region: 'Chamoli', base: 'Lohajung', mapQuery: 'Brahmatal, Uttarakhand',
            lat: 30.152, lng: 79.627, maxAlt: 3734, days: 6, km: 24, difficulty: 'moderate',
            months: [12, 1, 2, 3], tags: ['lake', 'ridge'],
            route: ['Lohajung', 'Bekaltal', 'Brahmatal lake', 'Brahmatal top'],
            summary: 'A winter ridge walk past two frozen lakes, facing Trishul and Nanda Ghunti the whole way.'
        },
        {
            id: 'chandrashila', name: 'Tungnath & Chandrashila', short: 'Chandrashila',
            region: 'Rudraprayag', base: 'Chopta', mapQuery: 'Chandrashila, Uttarakhand',
            lat: 30.493, lng: 79.218, maxAlt: 4000, days: 2, km: 10, difficulty: 'easy',
            months: [3, 4, 5, 6, 9, 10, 11, 12], tags: ['summit', 'temple'],
            route: ['Chopta', 'Tungnath temple', 'Chandrashila summit'],
            summary: 'A paved path to Tungnath, the highest Shiva temple in the world, then a short scramble to a 4,000 m summit facing Nanda Devi and Chaukhamba.'
        },
        {
            id: 'dayara-bugyal', name: 'Dayara Bugyal', short: 'Dayara',
            region: 'Uttarkashi', base: 'Raithal', mapQuery: 'Dayara Bugyal, Uttarakhand',
            lat: 30.852, lng: 78.553, maxAlt: 3408, days: 4, km: 21, difficulty: 'easy',
            months: [10, 11, 12, 1, 2, 3, 4, 5], tags: ['meadow', 'forest'],
            route: ['Raithal', 'Gui', 'Dayara Bugyal', 'Bakaria Top'],
            summary: 'Some of the widest high meadows in India, green in autumn and deep in snow in winter, with the Gangotri peaks on the skyline.'
        },
        {
            id: 'rupin-pass', name: 'Rupin Pass', short: 'Rupin Pass',
            region: 'Uttarkashi to Kinnaur', base: 'Dhaula', mapQuery: 'Rupin Pass',
            lat: 31.29, lng: 78.16, maxAlt: 4650, days: 8, km: 52, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['pass', 'valley', 'forest'],
            route: ['Dhaula', 'Sewa', 'Jhaka', 'Saruwas Thach', 'Dhanderas Thach', 'Upper Waterfall', 'Rupin Pass', 'Ronti Gad', 'Sangla'],
            summary: 'Hanging villages, a three-tier waterfall and a snow gully to the pass, crossing from Uttarakhand into the Kinnaur valley of Himachal.'
        },
        {
            id: 'bali-pass', name: 'Bali Pass', short: 'Bali Pass',
            region: 'Uttarkashi', base: 'Sankri', mapQuery: 'Bali Pass, Uttarakhand',
            lat: 31.03, lng: 78.48, maxAlt: 4950, days: 8, km: 60, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['pass', 'valley'],
            route: ['Sankri', 'Taluka', 'Seema', 'Ruinsara Tal', 'Odari', 'Bali Pass', 'Lower Dhamni', 'Yamunotri'],
            summary: 'A high crossing from the Har Ki Dun area past Ruinsara lake to Yamunotri, with Swargarohini and Bandarpoonch close by.'
        },
        {
            id: 'kuari-pass', name: 'Kuari Pass', short: 'Kuari Pass',
            region: 'Chamoli', base: 'Dhak', mapQuery: 'Kuari Pass, Uttarakhand',
            lat: 30.5, lng: 79.65, maxAlt: 3640, days: 6, km: 33, difficulty: 'easy',
            months: [10, 11, 12, 1, 2, 3, 4], tags: ['pass', 'meadow', 'forest'],
            route: ['Dhak', 'Gulling', 'Tali', 'Kuari Pass', 'Khullara'],
            summary: 'The old Curzon Trail: oak forest and open meadows to a pass facing Nanda Devi, Dronagiri and the Garhwal giants.'
        },
        {
            id: 'pangarchulla', name: 'Pangarchulla Peak', short: 'Pangarchulla',
            region: 'Chamoli', base: 'Dhak', mapQuery: 'Pangarchulla Peak',
            lat: 30.54, lng: 79.62, maxAlt: 4590, days: 6, km: 35, difficulty: 'hard',
            months: [3, 4, 5], tags: ['summit', 'meadow'],
            route: ['Dhak', 'Gulling', 'Khullara', 'Pangarchulla Base', 'Pangarchulla summit'],
            summary: 'A real summit climb on snow and boulders, beyond Kuari Pass, with a wide view of Nanda Devi and Kamet.'
        },
        {
            id: 'gaumukh-tapovan', name: 'Gaumukh & Tapovan', short: 'Tapovan',
            region: 'Uttarkashi', base: 'Gangotri', mapQuery: 'Tapovan, Gangotri',
            lat: 30.91, lng: 79.1, maxAlt: 4463, days: 6, km: 46, difficulty: 'moderate',
            months: [5, 6, 9, 10], tags: ['glacier', 'meadow', 'temple'],
            route: ['Gangotri', 'Chirbasa', 'Bhojbasa', 'Gaumukh', 'Tapovan'],
            summary: 'To the snout of the Gangotri glacier, the source of the Ganga, and the meadow of Tapovan at the foot of Shivling. Daily permits are limited.'
        },
        {
            id: 'nag-tibba', name: 'Nag Tibba', short: 'Nag Tibba',
            region: 'Tehri Garhwal', base: 'Pantwari', mapQuery: 'Nag Tibba, Uttarakhand',
            lat: 30.58, lng: 78.14, maxAlt: 3022, days: 2, km: 16, difficulty: 'easy',
            months: [10, 11, 12, 1, 2, 3, 4, 5, 6], tags: ['summit', 'forest'],
            route: ['Pantwari', 'Goat Village', 'Nag Tibba base', 'Nag Tibba summit'],
            summary: 'The easiest high viewpoint near Mussoorie and Dehradun: a weekend climb to a summit facing Bandarpoonch and the Gangotri peaks.'
        },
        {
            id: 'kedarnath', name: 'Kedarnath', short: 'Kedarnath',
            region: 'Rudraprayag', base: 'Gaurikund', mapQuery: 'Kedarnath Temple',
            lat: 30.735, lng: 79.067, maxAlt: 3583, days: 2, km: 32, difficulty: 'easy',
            months: [5, 6, 9, 10], tags: ['temple', 'valley'],
            route: ['Gaurikund', 'Jungle Chatti', 'Bhimbali', 'Linchauli', 'Kedarnath'],
            summary: 'The paved pilgrim path to the Kedarnath temple, one of the Char Dham, beneath the Kedarnath peaks. The temple opens from about May to November.'
        },
        {
            id: 'pindari-glacier', name: 'Pindari Glacier', short: 'Pindari',
            region: 'Bageshwar', base: 'Loharkhet', mapQuery: 'Pindari Glacier',
            lat: 30.27, lng: 80.0, maxAlt: 3660, days: 6, km: 90, difficulty: 'moderate',
            months: [4, 5, 6, 9, 10, 11], tags: ['glacier', 'valley', 'forest'],
            route: ['Loharkhet', 'Dhakuri', 'Khati', 'Dwali', 'Phurkia', 'Zero Point'],
            summary: 'The classic Kumaon trek, through villages and forest to the zero point of the Pindari glacier below Nanda Kot.'
        },
        {
            id: 'satopanth-tal', name: 'Satopanth Tal', short: 'Satopanth',
            region: 'Chamoli', base: 'Mana', mapQuery: 'Satopanth Lake',
            lat: 30.8, lng: 79.38, maxAlt: 4600, days: 5, km: 44, difficulty: 'hard',
            months: [6, 9, 10], tags: ['lake', 'glacier', 'temple'],
            route: ['Mana', 'Laxmi Van', 'Chakrateerth', 'Satopanth Tal'],
            summary: 'Beyond the last village of Mana along the Alaknanda glacier to a triangular sacred lake below Chaukhamba.'
        },
        {
            id: 'roopkund', name: 'Roopkund', short: 'Roopkund',
            region: 'Chamoli', base: 'Lohajung', mapQuery: 'Roopkund',
            lat: 30.262, lng: 79.732, maxAlt: 5029, days: 8, km: 53, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['lake', 'meadow', 'ridge'],
            route: ['Lohajung', 'Didna', 'Ali Bugyal', 'Bedni Bugyal', 'Pathar Nachauni', 'Bhagwabasa', 'Roopkund', 'Junargali'],
            summary: 'The "mystery lake", with old skeletons in its ice, below Trishul. Camping on the Ali and Bedni meadows has been restricted since 2019 and the trek has been closed in some seasons, so check with the forest department first.'
        },
        {
            id: 'kalindi-khal', name: 'Kalindi Khal', short: 'Kalindi Khal',
            region: 'Gangotri to Badrinath', base: 'Gangotri', mapQuery: 'Kalindi Khal',
            lat: 30.87, lng: 79.27, maxAlt: 5947, days: 14, km: 100, difficulty: 'hard',
            months: [6, 9], tags: ['pass', 'glacier', 'lake'],
            route: ['Gangotri', 'Bhojbasa', 'Nandanvan', 'Vasuki Tal', 'Khara Pathar', 'Sweta glacier', 'Kalindi Base', 'Kalindi Khal', 'Arwa Tal', 'Ghastoli', 'Badrinath'],
            summary: 'One of the highest and hardest trekking passes in India: from Gangotri across the glaciers to Badrinath. Rope work and full expedition support are needed.'
        },
        {
            id: 'kedartal', name: 'Kedartal', short: 'Kedartal',
            region: 'Uttarkashi', base: 'Gangotri', mapQuery: 'Kedartal',
            lat: 30.86, lng: 79.0, maxAlt: 4750, days: 6, km: 36, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['lake', 'glacier'],
            route: ['Gangotri', 'Bhoj Kharak', 'Kedar Kharak', 'Kedartal'],
            summary: 'A steep climb from Gangotri along the Kedar Ganga to a glacial lake under Thalay Sagar and Bhrigupanth. Exposed and loose in places.'
        },
        {
            id: 'dodital-darwa', name: 'Dodital & Darwa Pass', short: 'Dodital',
            region: 'Uttarkashi', base: 'Sangamchatti', mapQuery: 'Dodital Lake',
            lat: 30.87, lng: 78.53, maxAlt: 4150, days: 5, km: 46, difficulty: 'moderate',
            months: [4, 5, 6, 9, 10, 11], tags: ['lake', 'pass', 'forest'],
            route: ['Sangamchatti', 'Agoda', 'Bebra', 'Dodital', 'Darwa Pass'],
            summary: 'Oak and rhododendron forest to a trout lake at Dodital, then up to Darwa Pass for a close view of Bandarpoonch.'
        },
        {
            id: 'phulara-ridge', name: 'Phulara Ridge', short: 'Phulara',
            region: 'Govind Pashu Vihar', base: 'Sankri', mapQuery: 'Phulara Ridge',
            lat: 31.04, lng: 78.23, maxAlt: 3700, days: 5, km: 30, difficulty: 'moderate',
            months: [5, 6, 9, 10, 11], tags: ['ridge', 'meadow', 'forest'],
            route: ['Sankri', 'Pushtara', 'Phulara Ridge', 'Sankri'],
            summary: 'A rare ridge walk: for most of a day you walk along a grassy crest with Swargarohini and the Har Ki Dun peaks in view.'
        },
        {
            id: 'milam-glacier', name: 'Milam Glacier', short: 'Milam',
            region: 'Johar valley, Pithoragarh', base: 'Munsiyari', mapQuery: 'Milam Glacier',
            lat: 30.47, lng: 80.1, maxAlt: 3900, days: 8, km: 100, difficulty: 'moderate',
            months: [5, 6, 9, 10], tags: ['glacier', 'valley'],
            route: ['Munsiyari', 'Lilam', 'Bugdiyar', 'Rilkot', 'Martoli', 'Milam', 'Milam glacier'],
            summary: 'Along the Gori Ganga gorge to the old trading villages of the Johar valley and the snout of the Milam glacier. Needs an Inner Line Permit from Munsiyari.'
        }
    ]),

    ...inArea('Jammu & Kashmir', 'India', [
        {
            id: 'kashmir-great-lakes', name: 'Kashmir Great Lakes', short: 'Great Lakes',
            region: 'Sonamarg', base: 'Sonamarg', mapQuery: 'Gadsar Lake, Kashmir',
            lat: 34.402, lng: 75.067, maxAlt: 4200, days: 7, km: 75, difficulty: 'moderate',
            months: [7, 8, 9], tags: ['lake', 'pass', 'meadow'],
            route: ['Sonamarg', 'Nichnai', 'Vishansar Lake', 'Gadsar Pass', 'Satsar', 'Gangabal', 'Naranag'],
            summary: 'Seven alpine lakes, three passes and endless meadows. Often called the most beautiful trek in India.'
        },
        {
            id: 'tarsar-marsar', name: 'Tarsar Marsar', short: 'Tarsar',
            region: 'Pahalgam', base: 'Aru', mapQuery: 'Tarsar Lake, Kashmir',
            lat: 34.143, lng: 75.153, maxAlt: 4000, days: 7, km: 48, difficulty: 'moderate',
            months: [7, 8, 9], tags: ['lake', 'meadow'],
            route: ['Aru', 'Lidderwat', 'Shekwas', 'Tarsar Lake', 'Sundersar Lake', 'Marsar viewpoint'],
            summary: 'Twin turquoise lakes above the Lidder valley, with easy riverside camps in between.'
        },
        {
            id: 'amarnath', name: 'Amarnath Yatra', short: 'Amarnath',
            region: 'Pahalgam', base: 'Chandanwari', mapQuery: 'Amarnath Cave',
            lat: 34.215, lng: 75.501, maxAlt: 4276, days: 4, km: 46, difficulty: 'moderate',
            months: [7, 8], tags: ['temple', 'pass', 'lake'],
            route: ['Chandanwari', 'Pissu Top', 'Sheshnag Lake', 'Mahagunas Pass', 'Panchtarni', 'Amarnath Cave', 'Baltal'],
            summary: 'The Pahalgam pilgrim route to the ice lingam of the Amarnath cave, past Sheshnag lake and over Mahagunas Pass. Open only during the yatra in July and August, with compulsory registration and a health certificate.'
        },
        {
            id: 'kolahoi-glacier', name: 'Kolahoi Glacier', short: 'Kolahoi',
            region: 'Pahalgam', base: 'Aru', mapQuery: 'Kolahoi Glacier',
            lat: 34.2, lng: 75.27, maxAlt: 3800, days: 4, km: 40, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['glacier', 'meadow', 'valley'],
            route: ['Aru', 'Lidderwat', 'Satlanjan', 'Kolahoi Glacier'],
            summary: 'Up the Lidder valley past shepherd huts to the snout of the Kolahoi glacier, below the sharp pyramid of Kolahoi peak.'
        },
        {
            id: 'tulian-lake', name: 'Tulian Lake', short: 'Tulian',
            region: 'Pahalgam', base: 'Pahalgam', mapQuery: 'Tulian Lake',
            lat: 33.99, lng: 75.37, maxAlt: 3684, days: 2, km: 32, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['lake', 'meadow'],
            route: ['Pahalgam', 'Baisaran meadow', 'Dhabiyan', 'Tulian Lake'],
            summary: 'A steep climb above Pahalgam through the Baisaran meadow to a high lake that holds floating ice well into summer.'
        },
        {
            id: 'gangabal-lake', name: 'Naranag to Gangabal Lake', short: 'Gangabal',
            region: 'Ganderbal', base: 'Naranag', mapQuery: 'Gangabal Lake',
            lat: 34.43, lng: 74.93, maxAlt: 3570, days: 3, km: 30, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['lake', 'meadow'],
            route: ['Naranag', 'Butsheri', 'Trunkhal', 'Nundkol Lake', 'Gangabal Lake'],
            summary: 'A relentless climb from the ancient temples of Naranag to the twin lakes of Nundkol and Gangabal below the Harmukh glaciers.'
        },
        {
            id: 'mahadev-peak', name: 'Mahadev Peak', short: 'Mahadev',
            region: 'Srinagar', base: 'Fakir Gujri', mapQuery: 'Mahadev Peak, Srinagar',
            lat: 34.13, lng: 74.98, maxAlt: 3966, days: 1, km: 16, difficulty: 'hard',
            months: [5, 6, 7, 8, 9, 10], tags: ['summit'],
            route: ['Fakir Gujri', 'Lidwas', 'Mahadev summit'],
            summary: 'The peak that looms over Srinagar: a long, steep day climb above Dachigam with views over Dal Lake and the Pir Panjal.'
        },
        {
            id: 'thajiwas-glacier', name: 'Thajiwas Glacier', short: 'Thajiwas',
            region: 'Sonamarg', base: 'Sonamarg', mapQuery: 'Thajiwas Glacier',
            lat: 34.27, lng: 75.33, maxAlt: 3050, days: 1, km: 8, difficulty: 'easy',
            months: [5, 6, 7, 8, 9, 10], tags: ['glacier', 'meadow'],
            route: ['Sonamarg', 'Thajiwas meadow', 'Thajiwas Glacier'],
            summary: 'A gentle half-day walk from Sonamarg through pine and meadow to a glacier that keeps its snow through the summer.'
        },
        {
            id: 'vaishno-devi', name: 'Vaishno Devi & Bhairon Ghati', short: 'Vaishno Devi',
            region: 'Reasi', base: 'Katra', mapQuery: 'Vaishno Devi Bhawan',
            lat: 33.03, lng: 74.948, maxAlt: 2017, days: 1, km: 28, difficulty: 'easy',
            months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], tags: ['temple'],
            route: ['Katra', 'Banganga', 'Ardhkuwari', 'Vaishno Devi Bhawan', 'Bhairon Ghati'],
            summary: 'One of the most-walked mountain paths in India: a paved pilgrim trail from Katra to the cave shrine of Mata Vaishno Devi, open all year, day and night. A yatra registration slip is required.'
        },
        {
            id: 'konsarnag', name: 'Konsarnag Lake', short: 'Konsarnag',
            region: 'Kulgam', base: 'Aharbal', mapQuery: 'Konsarnag Lake',
            lat: 33.51, lng: 74.77, maxAlt: 3800, days: 4, km: 40, difficulty: 'moderate',
            months: [7, 8, 9], tags: ['lake', 'meadow'],
            route: ['Aharbal', 'Kongwatan', 'Mahinag', 'Konsarnag Lake'],
            summary: 'Past the Aharbal waterfall and up through Pir Panjal meadows to a long glacial lake that stays partly frozen into summer.'
        },
        {
            id: 'warwan-valley', name: 'Warwan Valley', short: 'Warwan',
            region: 'Kishtwar to Pahalgam', base: 'Inshan', mapQuery: 'Warwan Valley',
            lat: 33.77, lng: 75.48, maxAlt: 4500, days: 7, km: 70, difficulty: 'hard',
            months: [7, 8, 9], tags: ['valley', 'meadow', 'pass'],
            route: ['Inshan', 'Sukhnoi', 'Warwan meadows', 'Lonvilad Gali', 'Aru (Pahalgam)'],
            summary: 'One of the most remote valleys in Kashmir: days of unbroken meadows and shepherd camps, then a glacier pass over to Aru near Pahalgam.'
        },
        {
            id: 'kailash-kund', name: 'Kailash Kund', short: 'Kailash Kund',
            region: 'Bhaderwah, Doda', base: 'Bhaderwah', mapQuery: 'Kailash Kund, Bhaderwah',
            lat: 32.9, lng: 75.8, maxAlt: 4400, days: 3, km: 35, difficulty: 'moderate',
            months: [7, 8], tags: ['lake', 'temple'],
            route: ['Bhaderwah', 'Kailash Kund'],
            summary: 'A sacred high lake of the Vasuki Nag above Bhaderwah, visited by thousands on the August yatra and quiet the rest of the short summer.'
        },
        {
            id: 'alpather-lake', name: 'Alpather Lake', short: 'Alpather',
            region: 'Gulmarg', base: 'Gulmarg', mapQuery: 'Alpather Lake',
            lat: 34.02, lng: 74.34, maxAlt: 3850, days: 1, km: 13, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['lake', 'meadow'],
            route: ['Gulmarg', 'Kongdori', 'Alpather Lake'],
            summary: 'A glacial lake below Apharwat peak, frozen until early summer, reached by a steep walk above Gulmarg. Close to the Line of Control, so access can be restricted.'
        }
    ]),

    ...inArea('Ladakh', 'India', [
        {
            id: 'markha-valley', name: 'Markha Valley', short: 'Markha',
            region: 'Hemis National Park', base: 'Chilling', mapQuery: 'Markha, Ladakh',
            lat: 33.84, lng: 77.47, maxAlt: 5260, days: 7, km: 75, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['pass', 'valley', 'temple'],
            route: ['Chilling', 'Skiu', 'Markha', 'Hankar', 'Nimaling', 'Kongmaru La', 'Chogdo'],
            summary: 'The classic Ladakh trek: river crossings, gompas and homestays, then the 5,260 m Kongmaru La below Kang Yatse.'
        },
        {
            id: 'sham-valley', name: 'Sham Valley', short: 'Sham Valley',
            region: 'Lower Ladakh', base: 'Likir', mapQuery: 'Hemis Shukpachan, Ladakh',
            lat: 34.27, lng: 77.2, maxAlt: 3874, days: 3, km: 25, difficulty: 'easy',
            months: [4, 5, 6, 7, 8, 9, 10], tags: ['valley', 'temple'],
            route: ['Likir', 'Yangthang', 'Hemis Shukpachan', 'Temisgam'],
            summary: 'The "baby trek" of Ladakh: low passes between monastery villages with homestays every night. A good way to acclimatise.'
        },
        {
            id: 'rumtse-tso-moriri', name: 'Rumtse to Tso Moriri', short: 'Tso Moriri',
            region: 'Changthang', base: 'Rumtse', mapQuery: 'Tso Moriri, Ladakh',
            lat: 32.9, lng: 78.31, maxAlt: 5400, days: 8, km: 90, difficulty: 'hard',
            months: [7, 8, 9], tags: ['lake', 'pass'],
            route: ['Rumtse', 'Kyamar', 'Tisaling', 'Pangunagu (Tso Kar)', 'Nuruchan', 'Gyama', 'Korzok, Tso Moriri'],
            summary: 'A high, remote crossing of the Changthang plateau past nomad camps and wild asses to the deep blue Tso Moriri.'
        },
        {
            id: 'lamayuru-chilling', name: 'Lamayuru to Chilling', short: 'Lamayuru',
            region: 'Sham & Zanskar range', base: 'Lamayuru', mapQuery: 'Lamayuru Monastery',
            lat: 34.1, lng: 76.95, maxAlt: 4950, days: 5, km: 70, difficulty: 'hard',
            months: [6, 7, 8, 9], tags: ['pass', 'temple', 'valley'],
            route: ['Lamayuru', 'Prinkiti La', 'Wanla', 'Hinju', 'Konze La', 'Sumdo Chenmo', 'Dungdung La', 'Chilling'],
            summary: 'From the moonland around Lamayuru monastery over two high passes to the Zanskar river, with homestays in tiny villages.'
        },
        {
            id: 'kang-yatse-2', name: 'Kang Yatse II', short: 'Kang Yatse II',
            region: 'Markha Valley', base: 'Chilling', mapQuery: 'Kang Yatse',
            lat: 33.78, lng: 77.61, maxAlt: 6250, days: 9, km: 70, difficulty: 'hard',
            months: [7, 8, 9], tags: ['summit', 'glacier', 'valley'],
            route: ['Chilling', 'Skiu', 'Markha', 'Hankar', 'Nimaling', 'Kang Yatse Base Camp', 'Kang Yatse II summit'],
            summary: 'The Markha Valley trek with a summit at the end: a non-technical but very high climb on snow from Nimaling. Needs crampons, a guide and an Indian Mountaineering Foundation permit.'
        },
        {
            id: 'lasermo-la', name: 'Phyang to Hunder over Lasermo La', short: 'Lasermo La',
            region: 'Leh to Nubra', base: 'Phyang', mapQuery: 'Lasermo La',
            lat: 34.4, lng: 77.45, maxAlt: 5438, days: 6, km: 60, difficulty: 'hard',
            months: [7, 8, 9], tags: ['pass', 'valley'],
            route: ['Phyang', 'Phyang Phu', 'Lasermo La base', 'Lasermo La', 'Hunder Dok', 'Hunder'],
            summary: 'From Phyang monastery near Leh over the Ladakh range to the sand dunes and Bactrian camels of Hunder in the Nubra valley.'
        },
        {
            id: 'stok-la', name: 'Zingchen to Stok over Stok La', short: 'Stok La',
            region: 'Hemis National Park', base: 'Zingchen', mapQuery: 'Stok La',
            lat: 33.98, lng: 77.45, maxAlt: 4850, days: 3, km: 25, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['pass', 'valley'],
            route: ['Zingchen', 'Rumbak', 'Mankorma', 'Stok La', 'Stok'],
            summary: 'A short pass crossing through Hemis National Park, from the Rumbak gorge to Stok village and its palace. A good acclimatisation trek near Leh.'
        },
        {
            id: 'rumbak-snow-leopard', name: 'Rumbak Snow Leopard Trek', short: 'Snow Leopard',
            region: 'Hemis National Park', base: 'Zingchen', mapQuery: 'Rumbak, Hemis National Park',
            lat: 34.03, lng: 77.41, maxAlt: 4000, days: 6, km: 30, difficulty: 'moderate',
            months: [1, 2, 3], tags: ['valley', 'ridge'],
            route: ['Zingchen', 'Rumbak', 'Husing valley', 'Tarbuns', 'Rumbak'],
            summary: 'A winter trek in the Rumbak and Husing valleys with spotters, looking for snow leopards, blue sheep and Ladakh urial. Nights fall to around -20 °C.'
        }
    ]),

    ...inArea('Zanskar', 'India', [
        {
            id: 'chadar', name: 'Chadar (frozen river)', short: 'Chadar',
            region: 'Zanskar gorge', base: 'Leh', mapQuery: 'Nerak, Zanskar',
            lat: 33.78, lng: 77.1, maxAlt: 3400, days: 8, km: 62, difficulty: 'hard',
            months: [1, 2], tags: ['river', 'valley'],
            route: ['Leh (acclimatise)', 'Shingra Koma', 'Tibb cave', 'Nerak frozen waterfall'],
            summary: 'A walk on the frozen Zanskar river through a deep gorge at -20 °C, sleeping in caves and tents. Only possible in the coldest weeks.'
        },
        {
            id: 'shingo-la', name: 'Darcha to Padum over Shingo La', short: 'Shingo La',
            region: 'Lahaul to Zanskar', base: 'Darcha', mapQuery: 'Shingo La',
            lat: 32.86, lng: 77.27, maxAlt: 5091, days: 9, km: 120, difficulty: 'hard',
            months: [7, 8, 9], tags: ['pass', 'temple', 'valley'],
            route: ['Darcha', 'Palamo', 'Zanskar Sumdo', 'Lakhang', 'Shingo La', 'Kargyak', 'Purne', 'Phugtal Monastery', 'Padum'],
            summary: 'An old trade route from Lahaul into the heart of Zanskar, passing Phugtal, a monastery built into a cliff cave.'
        },
        {
            id: 'lamayuru-padum', name: 'Lamayuru to Padum', short: 'Lamayuru–Padum',
            region: 'Zanskar', base: 'Lamayuru', mapQuery: 'Singge La, Zanskar',
            lat: 33.85, lng: 76.85, maxAlt: 5050, days: 10, km: 150, difficulty: 'hard',
            months: [7, 8, 9], tags: ['pass', 'temple', 'valley'],
            route: ['Lamayuru', 'Wanla', 'Photoksar', 'Sirsir La', 'Singge La', 'Lingshed', 'Hanumil', 'Pishu', 'Karsha', 'Padum'],
            summary: 'The great Zanskar traverse: a chain of high passes linking Lamayuru to Padum past Lingshed and Karsha monasteries.'
        },
        {
            id: 'phuktal', name: 'Phuktal Monastery', short: 'Phuktal',
            region: 'Lungnak valley', base: 'Purne', mapQuery: 'Phuktal Monastery',
            lat: 33.2443, lng: 77.18, maxAlt: 3850, days: 2, km: 16, difficulty: 'easy',
            months: [6, 7, 8, 9], tags: ['temple', 'valley'],
            route: ['Purne', 'Lungnak river trail', 'Phuktal Gompa', 'Purne'],
            summary: 'A walk along the Lungnak river to Phuktal, a monastery built into a cave in a cliff face more than 600 years ago.'
        },
        {
            id: 'umasi-la', name: 'Padum to Kishtwar over Umasi La', short: 'Umasi La',
            region: 'Zanskar to Paddar', base: 'Padum', mapQuery: 'Umasi La',
            lat: 33.38, lng: 76.47, maxAlt: 5340, days: 7, km: 75, difficulty: 'hard',
            months: [7, 8, 9], tags: ['pass', 'glacier'],
            route: ['Padum', 'Ating', 'Bardan', 'Umasi La base', 'Umasi La', 'Machail', 'Gulabgarh'],
            summary: 'An old traders\' route over a glaciated pass from Zanskar down into the Paddar valley of Kishtwar. Ropes and an experienced guide are needed.'
        },
        {
            id: 'kang-la-miyar', name: 'Miyar Valley over Kang La', short: 'Kang La',
            region: 'Lahaul to Zanskar', base: 'Changut', mapQuery: 'Kang La, Zanskar',
            lat: 33.02, lng: 76.8, maxAlt: 5450, days: 10, km: 110, difficulty: 'hard',
            months: [7, 8, 9], tags: ['pass', 'glacier', 'valley', 'meadow'],
            route: ['Changut', 'Miyar valley', 'Miyar glacier', 'Kang La', 'Ating'],
            summary: 'Up the flowered Miyar valley in Lahaul, along the Miyar glacier and over the Kang La into Zanskar. Long glacier days with crevasses.'
        }
    ]),

    ...inArea('Spiti', 'India', [
        {
            id: 'pin-bhaba-pass', name: 'Pin Bhaba Pass', short: 'Pin Bhaba',
            region: 'Kinnaur to Pin Valley', base: 'Kafnu', mapQuery: 'Pin Bhaba Pass',
            lat: 31.88, lng: 78.01, maxAlt: 4915, days: 6, km: 50, difficulty: 'hard',
            months: [6, 7, 8, 9], tags: ['pass', 'valley'],
            route: ['Kafnu', 'Mulling', 'Karah', 'Phutsirang', 'Pin Bhaba Pass', 'Mud'],
            summary: 'A dramatic crossover from the green forests of Kinnaur to the bare, colourful desert of the Pin Valley.'
        },
        {
            id: 'dhankar-lake', name: 'Dhankar Lake', short: 'Dhankar',
            region: 'Spiti Valley', base: 'Dhankar', mapQuery: 'Dhankar Lake, Spiti',
            lat: 32.093, lng: 78.222, maxAlt: 4140, days: 1, km: 5, difficulty: 'easy',
            months: [5, 6, 7, 8, 9, 10], tags: ['lake', 'temple'],
            route: ['Dhankar Monastery', 'Dhankar Lake'],
            summary: 'A short, breathless climb from a cliff-top monastery to a small lake facing the Manirang peaks. Best after a few days in Spiti.'
        },
        {
            id: 'parang-la', name: 'Parang La', short: 'Parang La',
            region: 'Spiti to Changthang', base: 'Kibber', mapQuery: 'Parang La',
            lat: 32.53, lng: 78.13, maxAlt: 5580, days: 8, km: 90, difficulty: 'hard',
            months: [7, 8, 9], tags: ['pass', 'glacier', 'lake'],
            route: ['Kibber', 'Dumla', 'Thaltak', 'Borochen', 'Parang La', 'Datang Yongma', 'Kiangdom', 'Korzok, Tso Moriri'],
            summary: 'An ancient trade route from Spiti over a glacier pass and down the long Pare Chu valley to Tso Moriri.'
        },
        {
            id: 'chandratal', name: 'Chandratal Lake', short: 'Chandratal',
            region: 'Lahaul & Spiti', base: 'Batal', mapQuery: 'Chandratal Lake',
            lat: 32.48, lng: 77.62, maxAlt: 4300, days: 2, km: 18, difficulty: 'easy',
            months: [6, 7, 8, 9], tags: ['lake', 'meadow'],
            route: ['Batal', 'Chandratal Lake'],
            summary: 'The crescent "moon lake" on a high plateau near Kunzum La, a short walk with camps under some of the darkest skies in India.'
        },
        {
            id: 'langza-komic', name: 'Langza, Hikkim & Komic', short: 'Langza',
            region: 'Spiti Valley', base: 'Langza', mapQuery: 'Langza, Spiti',
            lat: 32.25, lng: 78.1, maxAlt: 4587, days: 3, km: 20, difficulty: 'easy',
            months: [5, 6, 7, 8, 9, 10], tags: ['valley', 'temple'],
            route: ['Langza', 'Hikkim', 'Komic'],
            summary: 'A walk between some of the highest villages in the world: the Buddha of Langza, the post office at Hikkim and the monastery at Komic.'
        },
        {
            id: 'kanamo-peak', name: 'Kanamo Peak', short: 'Kanamo',
            region: 'Spiti Valley', base: 'Kibber', mapQuery: 'Kanamo Peak',
            lat: 32.37, lng: 78.07, maxAlt: 5964, days: 4, km: 30, difficulty: 'hard',
            months: [7, 8, 9], tags: ['summit'],
            route: ['Kibber', 'Kanamo Base', 'Kanamo summit'],
            summary: 'A non-technical but very high trekking summit above Kibber. Only for fit, well-acclimatised trekkers with a guide.'
        },
        {
            id: 'spiti-left-bank', name: 'Spiti Left Bank', short: 'Left Bank',
            region: 'Spiti Valley', base: 'Dhankar', mapQuery: 'Demul, Spiti',
            lat: 32.19, lng: 78.17, maxAlt: 4500, days: 4, km: 40, difficulty: 'moderate',
            months: [6, 7, 8, 9, 10], tags: ['valley', 'temple', 'ridge'],
            route: ['Dhankar', 'Lhalung', 'Demul', 'Komic', 'Langza'],
            summary: 'Village to village along the high left bank of the Spiti river, staying in homestays and visiting old monasteries at Lhalung and Komic.'
        },
        {
            id: 'baralacha-chandratal', name: 'Baralacha La to Chandratal', short: 'Baralacha',
            region: 'Lahaul & Spiti', base: 'Baralacha La', mapQuery: 'Baralacha La',
            lat: 32.6, lng: 77.5, maxAlt: 4890, days: 4, km: 45, difficulty: 'moderate',
            months: [7, 8, 9], tags: ['lake', 'pass', 'valley'],
            route: ['Baralacha La', 'Tokpo Yongma', 'Tokpo Gongma', 'Chandratal Lake'],
            summary: 'Down the open valley of the young Chandra river, with cold stream crossings, to finish at Chandratal lake.'
        },
        {
            id: 'kibber-ki', name: 'Kibber to Ki via Gete', short: 'Kibber–Ki',
            region: 'Spiti Valley', base: 'Kibber', mapQuery: 'Gete, Spiti',
            lat: 32.31, lng: 78.04, maxAlt: 4300, days: 1, km: 12, difficulty: 'easy',
            months: [5, 6, 7, 8, 9, 10], tags: ['temple', 'valley'],
            route: ['Kibber', 'Gete', 'Tashigang', 'Ki Monastery'],
            summary: 'An easy day linking some of the highest villages in Spiti and ending at Ki Monastery. Good for acclimatising before higher treks.'
        }
    ]),

    ...inArea('Sikkim & Darjeeling', 'India', [
        {
            id: 'goecha-la', name: 'Goecha La', short: 'Goecha La',
            region: 'Khangchendzonga National Park', base: 'Yuksom', mapQuery: 'Goecha La, Sikkim',
            lat: 27.6, lng: 88.18, maxAlt: 4600, days: 10, km: 90, difficulty: 'hard',
            months: [4, 5, 10, 11], tags: ['pass', 'lake', 'summit'],
            route: ['Yuksom', 'Sachen', 'Tshoka', 'Dzongri', 'Thansing', 'Lamuney', 'Samiti Lake', 'Goecha La viewpoint'],
            summary: 'Face to face with Kangchenjunga, the world\'s third-highest mountain. Most groups turn at the first viewpoint (about 4,600 m); the pass itself (about 4,940 m) is often closed.'
        },
        {
            id: 'dzongri', name: 'Dzongri', short: 'Dzongri',
            region: 'Khangchendzonga National Park', base: 'Yuksom', mapQuery: 'Dzongri, Sikkim',
            lat: 27.52, lng: 88.2, maxAlt: 4170, days: 6, km: 50, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11], tags: ['summit', 'meadow', 'forest'],
            route: ['Yuksom', 'Sachen', 'Tshoka', 'Dzongri', 'Dzongri top'],
            summary: 'Rhododendron forest and yak meadows to a sunrise viewpoint over Kangchenjunga and Pandim. The shorter half of Goecha La.'
        },
        {
            id: 'sandakphu', name: 'Sandakphu & Phalut', short: 'Sandakphu',
            region: 'Singalila National Park', base: 'Manebhanjan', mapQuery: 'Sandakphu',
            lat: 27.106, lng: 88.003, maxAlt: 3636, days: 6, km: 65, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11, 12], tags: ['ridge', 'summit'],
            route: ['Manebhanjan', 'Tumling', 'Kalipokhri', 'Sandakphu', 'Sabargram', 'Phalut', 'Gorkhey'],
            summary: 'A ridge walk on the India–Nepal border with four of the five highest mountains in view: Everest, Kangchenjunga, Lhotse and Makalu.'
        },
        {
            id: 'hilley-barsey', name: 'Hilley to Barsey', short: 'Barsey',
            region: 'West Sikkim', base: 'Hilley', mapQuery: 'Barsey Rhododendron Sanctuary',
            lat: 27.13, lng: 88.1, maxAlt: 3000, days: 1, km: 8, difficulty: 'easy',
            months: [3, 4, 5, 10, 11], tags: ['forest', 'ridge'],
            route: ['Hilley', 'Barsey Rhododendron Sanctuary', 'Guras Kunj'],
            summary: 'An easy forest walk that turns red and pink when the rhododendrons flower in spring, with Kangchenjunga at the end.'
        },
        {
            id: 'sikkim-monastery', name: 'Sikkim Monastery Trek', short: 'Monasteries',
            region: 'West Sikkim', base: 'Yuksom', mapQuery: 'Tashiding Monastery',
            lat: 27.3, lng: 88.25, maxAlt: 2100, days: 3, km: 40, difficulty: 'easy',
            months: [3, 4, 5, 10, 11, 12], tags: ['temple', 'forest'],
            route: ['Yuksom', 'Tashiding', 'Pemayangtse', 'Pelling'],
            summary: 'Village and forest paths linking the old monasteries of West Sikkim, with Kangchenjunga on the skyline.'
        },
        {
            id: 'green-lake', name: 'Green Lake (Kangchenjunga NE face)', short: 'Green Lake',
            region: 'North Sikkim', base: 'Lachen', mapQuery: 'Green Lake, Sikkim',
            lat: 27.77, lng: 88.28, maxAlt: 4935, days: 12, km: 110, difficulty: 'hard',
            months: [4, 5, 10], tags: ['lake', 'glacier', 'valley'],
            route: ['Lachen', 'Zema', 'Tallem', 'Jakthang', 'Yabuk', 'Rest Camp', 'Green Lake'],
            summary: 'Up the Zemu glacier to the meadows below the north-east face of Kangchenjunga. A restricted area: it needs special permission from the Sikkim government and is often closed.'
        },
        {
            id: 'rachela', name: 'Neora Valley to Rachela', short: 'Rachela',
            region: 'Kalimpong', base: 'Lava', mapQuery: 'Rachela Pass',
            lat: 27.13, lng: 88.8, maxAlt: 3150, days: 3, km: 30, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11], tags: ['forest', 'ridge'],
            route: ['Lava', 'Neora Valley National Park', 'Rachela Dara'],
            summary: 'Through the dense, wet forest of Neora Valley National Park, home of the red panda, to a ridge on the Sikkim and Bhutan borders with Kangchenjunga in view. Needs a park permit.'
        }
    ]),

    ...inArea('Nepal', 'Nepal', [
        {
            id: 'everest-base-camp', name: 'Everest Base Camp', short: 'Everest BC',
            region: 'Khumbu', base: 'Lukla', mapQuery: 'Everest Base Camp, Nepal',
            lat: 28.003, lng: 86.853, maxAlt: 5545, days: 12, km: 130, difficulty: 'hard',
            months: [3, 4, 5, 10, 11], tags: ['glacier', 'summit', 'temple'],
            route: ['Lukla', 'Phakding', 'Namche Bazaar', 'Tengboche', 'Dingboche', 'Lobuche', 'Gorak Shep', 'Everest Base Camp', 'Kala Patthar'],
            summary: 'Through Sherpa villages and monasteries to the foot of the Khumbu Icefall, with sunrise on Everest from Kala Patthar (5,545 m).'
        },
        {
            id: 'gokyo-lakes', name: 'Gokyo Lakes & Gokyo Ri', short: 'Gokyo',
            region: 'Khumbu', base: 'Lukla', mapQuery: 'Gokyo Ri, Nepal',
            lat: 27.962, lng: 86.683, maxAlt: 5357, days: 12, km: 92, difficulty: 'hard',
            months: [3, 4, 5, 10, 11], tags: ['lake', 'summit', 'glacier'],
            route: ['Lukla', 'Namche Bazaar', 'Dole', 'Machhermo', 'Gokyo', 'Gokyo Ri'],
            summary: 'A quieter Everest-region trek to a chain of turquoise lakes beside the Ngozumpa glacier. Gokyo Ri has one of the best views of Everest.'
        },
        {
            id: 'annapurna-base-camp', name: 'Annapurna Base Camp', short: 'Annapurna BC',
            region: 'Annapurna', base: 'Nayapul', mapQuery: 'Annapurna Base Camp, Nepal',
            lat: 28.531, lng: 83.878, maxAlt: 4130, days: 9, km: 110, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11], tags: ['glacier', 'hot-spring', 'forest'],
            route: ['Nayapul', 'Ghandruk', 'Chhomrong', 'Bamboo', 'Deurali', 'Machhapuchhre Base Camp', 'Annapurna Base Camp'],
            summary: 'Into the Annapurna Sanctuary, a ring of 7,000 m and 8,000 m peaks, with tea-house stops and the Jhinu hot springs on the way down.'
        },
        {
            id: 'annapurna-circuit', name: 'Annapurna Circuit', short: 'Ann. Circuit',
            region: 'Annapurna', base: 'Besisahar', mapQuery: 'Thorong La, Nepal',
            lat: 28.794, lng: 83.938, maxAlt: 5416, days: 14, km: 160, difficulty: 'hard',
            months: [3, 4, 5, 10, 11], tags: ['pass', 'valley', 'temple'],
            route: ['Besisahar', 'Chame', 'Pisang', 'Manang', 'Yak Kharka', 'Thorong Phedi', 'Thorong La', 'Muktinath', 'Jomsom'],
            summary: 'Round the Annapurna massif from rice terraces to the dry Tibetan-style Manang valley, over the 5,416 m Thorong La.'
        },
        {
            id: 'poon-hill', name: 'Ghorepani Poon Hill', short: 'Poon Hill',
            region: 'Annapurna', base: 'Nayapul', mapQuery: 'Poon Hill, Nepal',
            lat: 28.4, lng: 83.689, maxAlt: 3210, days: 4, km: 45, difficulty: 'easy',
            months: [10, 11, 12, 1, 2, 3, 4, 5], tags: ['summit', 'forest'],
            route: ['Nayapul', 'Tikhedhunga', 'Ghorepani', 'Poon Hill', 'Tadapani', 'Ghandruk'],
            summary: 'A short tea-house trek through rhododendron forest to a famous sunrise over Dhaulagiri and Annapurna South.'
        },
        {
            id: 'langtang-valley', name: 'Langtang Valley', short: 'Langtang',
            region: 'Langtang', base: 'Syabrubesi', mapQuery: 'Kyanjin Gompa, Nepal',
            lat: 28.211, lng: 85.562, maxAlt: 4773, days: 7, km: 65, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11], tags: ['valley', 'summit', 'temple'],
            route: ['Syabrubesi', 'Lama Hotel', 'Langtang village', 'Kyanjin Gompa', 'Kyanjin Ri'],
            summary: 'The closest big valley to Kathmandu: Tamang villages, yak cheese and glaciers, topped by Kyanjin Ri at 4,773 m.'
        },
        {
            id: 'manaslu-circuit', name: 'Manaslu Circuit', short: 'Manaslu',
            region: 'Gorkha', base: 'Soti Khola', mapQuery: 'Larkya La, Nepal',
            lat: 28.67, lng: 84.55, maxAlt: 5106, days: 14, km: 177, difficulty: 'hard',
            months: [3, 4, 5, 9, 10, 11], tags: ['pass', 'valley', 'temple'],
            route: ['Soti Khola', 'Jagat', 'Deng', 'Namrung', 'Samagaon', 'Samdo', 'Dharmasala', 'Larkya La', 'Bimthang', 'Dharapani'],
            summary: 'A wilder, quieter circuit round the world\'s eighth-highest mountain, crossing the Larkya La. A restricted area, so a permit and guide are required.'
        },
        {
            id: 'kanchenjunga-base-camp', name: 'Kanchenjunga Base Camp', short: 'Kangchen. BC',
            region: 'Taplejung', base: 'Taplejung', mapQuery: 'Pang Pema, Nepal',
            lat: 27.79, lng: 88.06, maxAlt: 5143, days: 20, km: 220, difficulty: 'hard',
            months: [3, 4, 5, 10, 11], tags: ['glacier', 'valley'],
            route: ['Taplejung', 'Sekathum', 'Amjilosa', 'Gyabla', 'Ghunsa', 'Kambachen', 'Lhonak', 'Pang Pema'],
            summary: 'A long, remote trek to the north face of the world\'s third-highest mountain. A restricted area: a special permit and guide are required.'
        },
        {
            id: 'upper-mustang', name: 'Upper Mustang', short: 'Mustang',
            region: 'Mustang', base: 'Jomsom', mapQuery: 'Lo Manthang',
            lat: 29.18, lng: 83.96, maxAlt: 4000, days: 12, km: 120, difficulty: 'moderate',
            months: [3, 4, 5, 6, 7, 8, 9, 10, 11], tags: ['valley', 'temple'],
            route: ['Jomsom', 'Kagbeni', 'Chele', 'Ghiling', 'Tsarang', 'Lo Manthang'],
            summary: 'The walled city of Lo Manthang and red cliffs full of caves, in the rain shadow so it can be walked in the monsoon. Needs an expensive restricted-area permit.'
        },
        {
            id: 'mardi-himal', name: 'Mardi Himal', short: 'Mardi Himal',
            region: 'Annapurna', base: 'Kande', mapQuery: 'Mardi Himal Base Camp',
            lat: 28.47, lng: 83.92, maxAlt: 4500, days: 6, km: 40, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11], tags: ['ridge', 'forest'],
            route: ['Kande', 'Forest Camp', 'Low Camp', 'High Camp', 'Mardi Himal Base Camp'],
            summary: 'A quieter ridge trek straight up towards Machhapuchhre, through rhododendron forest to a base camp under the Fishtail.'
        },
        {
            id: 'three-passes', name: 'Everest Three Passes', short: 'Three Passes',
            region: 'Khumbu', base: 'Lukla', mapQuery: 'Kongma La, Nepal',
            lat: 27.93, lng: 86.86, maxAlt: 5545, days: 18, km: 160, difficulty: 'hard',
            months: [4, 5, 10, 11], tags: ['pass', 'glacier', 'lake'],
            route: ['Lukla', 'Namche Bazaar', 'Kongma La', 'Everest Base Camp', 'Cho La', 'Gokyo', 'Renjo La', 'Namche Bazaar'],
            summary: 'The toughest Everest-region circuit, crossing Kongma La, Cho La and Renjo La and taking in Everest Base Camp and Gokyo.'
        },
        {
            id: 'tsum-valley', name: 'Tsum Valley', short: 'Tsum',
            region: 'Gorkha', base: 'Soti Khola', mapQuery: 'Mu Gompa, Nepal',
            lat: 28.6, lng: 85.07, maxAlt: 3700, days: 14, km: 110, difficulty: 'moderate',
            months: [3, 4, 5, 9, 10, 11], tags: ['valley', 'temple'],
            route: ['Soti Khola', 'Jagat', 'Lokpa', 'Chumling', 'Chhokangparo', 'Mu Gompa'],
            summary: 'A hidden Buddhist valley near the Tibetan border, with mani walls and monasteries. A restricted area: permit and guide required.'
        },
        {
            id: 'makalu-base-camp', name: 'Makalu Base Camp', short: 'Makalu BC',
            region: 'Makalu Barun', base: 'Num', mapQuery: 'Makalu Base Camp',
            lat: 27.87, lng: 87.08, maxAlt: 4870, days: 16, km: 150, difficulty: 'hard',
            months: [4, 5, 10, 11], tags: ['valley', 'glacier', 'forest'],
            route: ['Num', 'Seduwa', 'Tashigaon', 'Khongma', 'Shipton La', 'Langmale', 'Makalu Base Camp'],
            summary: 'Through deep forest and over Shipton La into the Barun valley, to the foot of Makalu, the fifth-highest mountain.'
        },
        {
            id: 'dhaulagiri-circuit', name: 'Dhaulagiri Circuit', short: 'Dhaulagiri',
            region: 'Myagdi', base: 'Darbang', mapQuery: 'French Pass, Nepal',
            lat: 28.76, lng: 83.46, maxAlt: 5360, days: 16, km: 150, difficulty: 'hard',
            months: [4, 5, 9, 10], tags: ['pass', 'glacier'],
            route: ['Darbang', 'Italian Base Camp', 'Dhaulagiri Base Camp', 'French Pass', 'Hidden Valley', 'Dhampus Pass', 'Marpha'],
            summary: 'A serious glacier circuit round Dhaulagiri, crossing French Pass and Hidden Valley. Tents and an experienced crew are needed.'
        },
        {
            id: 'gosaikunda', name: 'Gosaikunda Lakes', short: 'Gosaikunda',
            region: 'Langtang', base: 'Dhunche', mapQuery: 'Gosaikunda Lake',
            lat: 28.083, lng: 85.414, maxAlt: 4610, days: 6, km: 60, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11], tags: ['lake', 'pass', 'temple'],
            route: ['Dhunche', 'Sing Gompa', 'Laurebina', 'Gosaikunda', 'Laurebina La', 'Ghopte'],
            summary: 'Sacred alpine lakes on the way from Langtang towards Helambu, with a crossing of the Laurebina La.'
        },
        {
            id: 'rara-lake', name: 'Rara Lake', short: 'Rara',
            region: 'Mugu', base: 'Jumla', mapQuery: 'Rara Lake',
            lat: 29.53, lng: 82.09, maxAlt: 3500, days: 7, km: 80, difficulty: 'moderate',
            months: [4, 5, 6, 9, 10, 11], tags: ['lake', 'forest'],
            route: ['Jumla', 'Chere Chaur', 'Sinja', 'Ghurchi Lagna', 'Rara Lake'],
            summary: 'Nepal\'s biggest lake, ringed by pine forest in the far west, far from the busy trekking regions.'
        },
        {
            id: 'mera-peak', name: 'Mera Peak', short: 'Mera Peak',
            region: 'Hinku valley', base: 'Lukla', mapQuery: 'Mera Peak',
            lat: 27.71, lng: 86.87, maxAlt: 6476, days: 16, km: 110, difficulty: 'hard',
            months: [4, 5, 10, 11], tags: ['summit', 'glacier'],
            route: ['Lukla', 'Zatrwa La', 'Kothe', 'Thaknak', 'Khare', 'Mera High Camp', 'Mera Peak summit'],
            summary: 'Nepal\'s highest trekking peak: a long glacier climb with a view of five 8,000 m peaks, Everest included. Needs a climbing permit, crampons and a guide.'
        },
        {
            id: 'island-peak', name: 'Island Peak (Imja Tse)', short: 'Island Peak',
            region: 'Khumbu', base: 'Lukla', mapQuery: 'Island Peak',
            lat: 27.92, lng: 86.94, maxAlt: 6189, days: 18, km: 130, difficulty: 'hard',
            months: [4, 5, 10, 11], tags: ['summit', 'glacier'],
            route: ['Lukla', 'Namche Bazaar', 'Tengboche', 'Dingboche', 'Chhukung', 'Island Peak Base Camp', 'Island Peak summit'],
            summary: 'A popular first Himalayan summit in the Everest region, climbed on fixed ropes with a ladder or two across crevasses. Needs a climbing permit and guide.'
        },
        {
            id: 'upper-dolpo', name: 'Upper Dolpo to Shey Gompa', short: 'Upper Dolpo',
            region: 'Dolpa', base: 'Juphal', mapQuery: 'Shey Gompa',
            lat: 29.37, lng: 83.15, maxAlt: 5360, days: 21, km: 190, difficulty: 'hard',
            months: [5, 6, 7, 8, 9, 10], tags: ['pass', 'temple', 'lake'],
            route: ['Juphal', 'Ringmo', 'Phoksundo Lake', 'Kang La', 'Shey Gompa', 'Saldang', 'Do Tarap', 'Juphal'],
            summary: 'The route of The Snow Leopard: past Phoksundo Lake and over high passes to the Crystal Mountain and the ancient monastery at Shey. An expensive restricted-area permit is required.'
        },
        {
            id: 'nar-phu', name: 'Nar Phu Valley', short: 'Nar Phu',
            region: 'Annapurna', base: 'Koto', mapQuery: 'Phu, Nepal',
            lat: 28.75, lng: 84.25, maxAlt: 5320, days: 10, km: 100, difficulty: 'hard',
            months: [3, 4, 5, 9, 10, 11], tags: ['valley', 'pass', 'temple'],
            route: ['Koto', 'Meta', 'Kyang', 'Phu', 'Nar', 'Kang La', 'Ngawal'],
            summary: 'A hidden side valley of the Annapurna Circuit with medieval stone villages, crossing Kang La to rejoin the circuit. A restricted area: permit and guide required.'
        },
        {
            id: 'phoksundo', name: 'Shey Phoksundo Lake', short: 'Phoksundo',
            region: 'Lower Dolpo', base: 'Juphal', mapQuery: 'Phoksundo Lake',
            lat: 29.2, lng: 82.95, maxAlt: 3611, days: 8, km: 70, difficulty: 'moderate',
            months: [4, 5, 6, 9, 10, 11], tags: ['lake', 'valley', 'temple'],
            route: ['Juphal', 'Dunai', 'Chhepka', 'Ringmo', 'Phoksundo Lake'],
            summary: 'To Nepal\'s deepest lake, an unreal turquoise, past Nepal\'s highest waterfall to the Bon village of Ringmo. Needs a Lower Dolpo permit.'
        },
        {
            id: 'khopra-danda', name: 'Khopra Danda', short: 'Khopra',
            region: 'Annapurna', base: 'Nayapul', mapQuery: 'Khopra Danda',
            lat: 28.48, lng: 83.69, maxAlt: 3660, days: 7, km: 55, difficulty: 'moderate',
            months: [3, 4, 5, 10, 11], tags: ['ridge', 'lake', 'meadow'],
            route: ['Nayapul', 'Ghorepani', 'Swanta', 'Chistibung', 'Khopra Danda', 'Khayer Lake (optional)', 'Tadapani'],
            summary: 'A quieter alternative to Poon Hill, on community lodges up to a ridge facing Dhaulagiri and Annapurna South, with a side trip to holy Khayer Lake (about 4,500 m).'
        },
        {
            id: 'pikey-peak', name: 'Pikey Peak', short: 'Pikey',
            region: 'Solukhumbu', base: 'Dhap', mapQuery: 'Pikey Peak',
            lat: 27.56, lng: 86.58, maxAlt: 4065, days: 5, km: 45, difficulty: 'easy',
            months: [3, 4, 5, 10, 11, 12], tags: ['summit', 'ridge', 'temple'],
            route: ['Dhap', 'Jhapre', 'Pikey Base Camp', 'Pikey Peak', 'Junbesi', 'Phaplu'],
            summary: 'A short, quiet trek in the lower Everest region to a summit with a wide view from Kanchenjunga to Everest, through Sherpa villages.'
        },
        {
            id: 'helambu', name: 'Helambu', short: 'Helambu',
            region: 'Langtang National Park', base: 'Sundarijal', mapQuery: 'Tharepati, Nepal',
            lat: 28.02, lng: 85.52, maxAlt: 3690, days: 6, km: 70, difficulty: 'easy',
            months: [3, 4, 5, 10, 11, 12], tags: ['ridge', 'forest', 'temple'],
            route: ['Sundarijal', 'Chisapani', 'Kutumsang', 'Tharepati', 'Melamchi Gaon'],
            summary: 'Starts on the edge of Kathmandu and climbs through rhododendron forest and Hyolmo villages to Tharepati, with Langtang peaks in view.'
        },
        {
            id: 'tamang-heritage', name: 'Tamang Heritage Trail', short: 'Tamang Trail',
            region: 'Rasuwa', base: 'Syabrubesi', mapQuery: 'Gatlang, Nepal',
            lat: 28.2, lng: 85.3, maxAlt: 3165, days: 6, km: 60, difficulty: 'easy',
            months: [3, 4, 5, 10, 11, 12], tags: ['temple', 'ridge', 'hot-spring'],
            route: ['Syabrubesi', 'Gatlang', 'Tatopani', 'Nagthali', 'Thuman', 'Briddim'],
            summary: 'Homestays in Tamang villages near the Tibet border, with natural hot springs at Tatopani and a Langtang view from Nagthali.'
        }
    ]),

    ...inArea('Bhutan', 'Bhutan', [
        {
            id: 'druk-path', name: 'Druk Path', short: 'Druk Path',
            region: 'Paro to Thimphu', base: 'Paro', mapQuery: 'Jimilang Tsho, Bhutan',
            lat: 27.53, lng: 89.53, maxAlt: 4235, days: 6, km: 54, difficulty: 'moderate',
            months: [3, 4, 5, 9, 10, 11], tags: ['lake', 'ridge', 'temple'],
            route: ['Paro (National Museum)', 'Jele Dzong', 'Jangchulakha', 'Jimilang Tsho', 'Simkota Tsho', 'Phajoding', 'Thimphu'],
            summary: 'The classic Bhutan trek: an old trade path over the ridge between Paro and Thimphu, past dzongs, high lakes and views of Gangkar Puensum.'
        },
        {
            id: 'jomolhari', name: 'Jomolhari Trek', short: 'Jomolhari',
            region: 'Paro', base: 'Drukgyel Dzong', mapQuery: 'Jangothang, Bhutan',
            lat: 27.82, lng: 89.3, maxAlt: 4870, days: 9, km: 95, difficulty: 'hard',
            months: [4, 5, 6, 9, 10, 11], tags: ['pass', 'valley', 'temple'],
            route: ['Drukgyel Dzong', 'Shana', 'Thangthangkha', 'Jangothang', 'Nyile La', 'Lingshi', 'Shodu', 'Barshong', 'Dodena'],
            summary: 'Up the Paro Chhu to the base camp below Jomolhari, then over Nyile La to Lingshi Dzong and down to Thimphu. Yak herders\' country.'
        },
        {
            id: 'laya-gasa', name: 'Laya Gasa Trek', short: 'Laya Gasa',
            region: 'Paro to Gasa', base: 'Drukgyel Dzong', mapQuery: 'Laya, Bhutan',
            lat: 28.06, lng: 89.69, maxAlt: 5005, days: 14, km: 215, difficulty: 'hard',
            months: [4, 5, 6, 9, 10], tags: ['pass', 'valley', 'hot-spring'],
            route: ['Drukgyel Dzong', 'Jangothang', 'Lingshi', 'Chebisa', 'Robluthang', 'Sinche La', 'Limithang', 'Laya', 'Koina', 'Gasa hot springs'],
            summary: 'Past Jomolhari and over a string of high passes to Laya, a village known for its conical bamboo hats, finishing at the Gasa hot springs.'
        },
        {
            id: 'snowman', name: 'Snowman Trek', short: 'Snowman',
            region: 'Lunana', base: 'Drukgyel Dzong', mapQuery: 'Thanza, Lunana, Bhutan',
            lat: 28.07, lng: 90.23, maxAlt: 5320, days: 25, km: 340, difficulty: 'hard',
            months: [9, 10], tags: ['pass', 'glacier', 'lake', 'valley'],
            route: ['Drukgyel Dzong', 'Jangothang', 'Lingshi', 'Laya', 'Rodophu', 'Gangla Karchung La', 'Thanza', 'Rinchen Zoe La', 'Tshochena', 'Sephu'],
            summary: 'One of the hardest treks in the world: about 25 days through remote Lunana with many passes above 5,000 m. Only possible in a short autumn window, and snow often closes it.'
        },
        {
            id: 'dagala', name: 'Dagala Thousand Lakes', short: 'Dagala Lakes',
            region: 'Thimphu', base: 'Genekha', mapQuery: 'Dagala, Bhutan',
            lat: 27.27, lng: 89.6, maxAlt: 4520, days: 6, km: 48, difficulty: 'moderate',
            months: [4, 5, 9, 10], tags: ['lake', 'meadow', 'pass'],
            route: ['Genekha', 'Gur', 'Labatamba', 'Panka', 'Talakha', 'Chamgang'],
            summary: 'A quiet trek south of Thimphu among dozens of small high lakes, with a view along the whole Bhutan Himalaya on a clear day.'
        },
        {
            id: 'bumthang-owl', name: 'Bumthang Owl Trek', short: 'Owl Trek',
            region: 'Bumthang', base: 'Menchugang', mapQuery: 'Bumthang, Bhutan',
            lat: 27.58, lng: 90.73, maxAlt: 3870, days: 3, km: 30, difficulty: 'easy',
            months: [3, 4, 5, 9, 10, 11, 12], tags: ['forest', 'temple', 'ridge'],
            route: ['Menchugang', 'Drangela', 'Kitiphu', 'Jakar Dzong'],
            summary: 'A short trek in central Bhutan through village and blue-pine forest, where owls call at night, ending above Jakar Dzong.'
        },
        {
            id: 'tigers-nest', name: 'Tiger\'s Nest (Paro Taktsang)', short: 'Tiger\'s Nest',
            region: 'Paro', base: 'Ramthangkha', mapQuery: 'Paro Taktsang',
            lat: 27.4916, lng: 89.3634, maxAlt: 3120, days: 1, km: 9, difficulty: 'easy',
            months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], tags: ['temple', 'forest'],
            route: ['Ramthangkha car park', 'Cafeteria viewpoint', 'Paro Taktsang'],
            summary: 'The famous monastery on a cliff 900 m above the Paro valley: a steep half-day hike through pine forest to the temple door.'
        },
        {
            id: 'merak-sakteng', name: 'Merak–Sakteng Trek', short: 'Merak–Sakteng',
            region: 'Trashigang', base: 'Chaling', mapQuery: 'Merak, Bhutan',
            lat: 27.33, lng: 91.95, maxAlt: 4150, days: 4, km: 50, difficulty: 'moderate',
            months: [3, 4, 5, 9, 10, 11], tags: ['valley', 'pass', 'temple'],
            route: ['Chaling', 'Mindrula', 'Merak', 'Nachung La', 'Miksa Teng', 'Sakteng', 'Joenkhar'],
            summary: 'Through the eastern Bhutan home of the semi-nomadic Brokpa people, linking the villages of Merak and Sakteng over Nachung La.'
        },
        {
            id: 'bumdra', name: 'Bumdra Trek', short: 'Bumdra',
            region: 'Paro', base: 'Sang Choekor', mapQuery: 'Bumdra Monastery',
            lat: 27.51, lng: 89.37, maxAlt: 3800, days: 2, km: 16, difficulty: 'moderate',
            months: [3, 4, 5, 9, 10, 11, 12], tags: ['temple', 'ridge', 'meadow'],
            route: ['Sang Choekor', 'Choe Tse Lhakhang', 'Bumdra camp', 'Tiger\'s Nest', 'Ramthangkha'],
            summary: 'An overnight trek to camp beside a cliff-side monastery high above Paro, coming down the next day by way of Tiger\'s Nest.'
        },
        {
            id: 'gangtey', name: 'Gangtey Trek', short: 'Gangtey',
            region: 'Phobjikha valley', base: 'Gangtey', mapQuery: 'Gangtey Monastery',
            lat: 27.46, lng: 90.17, maxAlt: 3480, days: 3, km: 35, difficulty: 'moderate',
            months: [3, 4, 5, 9, 10, 11], tags: ['valley', 'forest', 'temple'],
            route: ['Gangtey', 'Gogona', 'Khotokha', 'Tikke Zampa'],
            summary: 'From the wide glacial Phobjikha valley, winter home of the black-necked crane, through forest and over low passes past remote villages.'
        },
        {
            id: 'dur-hot-springs', name: 'Dur Hot Springs Trek', short: 'Dur Tsachu',
            region: 'Bumthang', base: 'Dur', mapQuery: 'Dur Tsachu, Bhutan',
            lat: 27.85, lng: 90.85, maxAlt: 4700, days: 8, km: 80, difficulty: 'hard',
            months: [4, 5, 9, 10], tags: ['hot-spring', 'lake', 'pass'],
            route: ['Dur', 'Juli La', 'Dur Tsachu', 'Dur'],
            summary: 'A long route into the wilds north of Bumthang, over high passes and past lakes to soak in the remote Dur hot springs.'
        },
        {
            id: 'rodang-la', name: 'Rodang La Trek', short: 'Rodang La',
            region: 'Bumthang to Trashiyangtse', base: 'Bumthang', mapQuery: 'Rodang La',
            lat: 27.65, lng: 91.15, maxAlt: 4160, days: 10, km: 120, difficulty: 'hard',
            months: [4, 5, 9, 10, 11], tags: ['pass', 'forest', 'valley'],
            route: ['Bumthang', 'Ngang Lhakhang', 'Rodang La', 'Trashiyangtse'],
            summary: 'The old trade route from central to eastern Bhutan, with one of the steepest descents in the country into the Kurtoe region.'
        },
        {
            id: 'saga-la', name: 'Saga La Trek', short: 'Saga La',
            region: 'Haa to Paro', base: 'Haa', mapQuery: 'Saga La, Bhutan',
            lat: 27.4, lng: 89.3, maxAlt: 3800, days: 2, km: 25, difficulty: 'moderate',
            months: [3, 4, 5, 9, 10, 11], tags: ['pass', 'forest', 'temple'],
            route: ['Haa', 'Talung', 'Saga La', 'Paro (Drukgyel)'],
            summary: 'A short crossing of the ridge between the quiet Haa valley and Paro, through rhododendron forest with Jomolhari in view from the pass.'
        },
        {
            id: 'nabji-korphu', name: 'Nabji Korphu Trail', short: 'Nabji Korphu',
            region: 'Trongsa', base: 'Riotala', mapQuery: 'Nabji, Bhutan',
            lat: 27.15, lng: 90.48, maxAlt: 1600, days: 6, km: 60, difficulty: 'easy',
            months: [1, 2, 3, 4, 10, 11, 12], tags: ['forest', 'temple', 'valley'],
            route: ['Riotala', 'Nabji', 'Korphu', 'Nimshong'],
            summary: 'A low, warm winter trek run by the local community, through Jigme Singye Wangchuck National Park, home of the golden langur, staying in Monpa villages.'
        }
    ]),

    ...inArea('Arunachal Pradesh', 'India', [
        {
            id: 'talle-valley', name: 'Talle Valley', short: 'Talle Valley',
            region: 'Ziro, Lower Subansiri', base: 'Pange', mapQuery: 'Talle Valley Wildlife Sanctuary',
            lat: 27.62, lng: 93.92, maxAlt: 2400, days: 3, km: 32, difficulty: 'moderate',
            months: [10, 11, 12, 1, 2, 3, 4], tags: ['forest', 'valley'],
            route: ['Ziro', 'Pange', 'Talle Valley'],
            summary: 'From the rice fields of the Apatani plateau at Ziro into the fir and bamboo forest of the Talle Valley sanctuary. Go with a local guide.'
        },
        {
            id: 'namdapha', name: 'Namdapha: Deban to Firmbase', short: 'Namdapha',
            region: 'Changlang', base: 'Deban', mapQuery: 'Namdapha National Park',
            lat: 27.5, lng: 96.5, maxAlt: 600, days: 6, km: 60, difficulty: 'moderate',
            months: [10, 11, 12, 1, 2, 3], tags: ['forest', 'valley'],
            route: ['Deban', 'Hornbill', 'Haldibari', 'Bulbulia', 'Firmbase'],
            summary: 'A low rainforest trek in one of India\'s largest national parks, with hornbills, gibbons and river crossings. Leeches after rain; a park permit and guide are required.'
        },
        {
            id: 'mechuka', name: 'Mechuka Valley Walks', short: 'Mechuka',
            region: 'Shi Yomi', base: 'Mechuka', mapQuery: 'Mechuka, Arunachal Pradesh',
            lat: 28.6, lng: 94.12, maxAlt: 2300, days: 3, km: 25, difficulty: 'easy',
            months: [3, 4, 5, 10, 11], tags: ['valley', 'temple', 'meadow'],
            route: ['Mechuka', 'Samten Yongcha Monastery', 'Dorjeeling village', 'Siyom river'],
            summary: 'Gentle walks around a wide Himalayan valley near the Tibet border, to a centuries-old hilltop monastery and Memba villages.'
        }
    ]),

    ...inArea('Gilgit-Baltistan', 'Pakistan', [
        {
            id: 'k2-base-camp', name: 'K2 Base Camp & Gondogoro La', short: 'K2 Base Camp',
            region: 'Baltoro, Karakoram', base: 'Askole', mapQuery: 'K2 Base Camp',
            lat: 35.84, lng: 76.51, maxAlt: 5585, days: 16, km: 170, difficulty: 'hard',
            months: [6, 7, 8], tags: ['glacier', 'pass'],
            route: ['Askole', 'Jhola', 'Paiju', 'Urdukas', 'Goro II', 'Concordia', 'K2 Base Camp', 'Ali Camp', 'Gondogoro La', 'Hushe'],
            summary: 'Up the Baltoro glacier to Concordia, where K2, Broad Peak and the Gasherbrums stand together, then out over the Gondogoro La on fixed ropes. If the pass is closed, return the way you came.'
        },
        {
            id: 'snow-lake-hispar', name: 'Snow Lake & Hispar La', short: 'Snow Lake',
            region: 'Biafo & Hispar glaciers', base: 'Askole', mapQuery: 'Snow Lake, Karakoram',
            lat: 35.98, lng: 75.78, maxAlt: 5151, days: 18, km: 120, difficulty: 'hard',
            months: [6, 7, 8], tags: ['glacier', 'pass'],
            route: ['Askole', 'Namla', 'Mango', 'Baintha', 'Karpogoro', 'Snow Lake', 'Hispar La', 'Hispar', 'Nagar'],
            summary: 'A long glacier traverse up the Biafo to the ice basin of Snow Lake and over the Hispar La: one of the longest glacier journeys outside the polar regions. Rope and crevasse skills needed.'
        },
        {
            id: 'fairy-meadows', name: 'Fairy Meadows & Nanga Parbat Base Camp', short: 'Fairy Meadows',
            region: 'Diamer', base: 'Tato', mapQuery: 'Fairy Meadows',
            lat: 35.39, lng: 74.58, maxAlt: 3967, days: 3, km: 30, difficulty: 'easy',
            months: [6, 7, 8, 9], tags: ['meadow', 'glacier', 'forest'],
            route: ['Raikot Bridge', 'Tato', 'Fairy Meadows', 'Beyal Camp', 'Nanga Parbat Base Camp'],
            summary: 'A jeep ride to Tato, then a walk up to the pine meadows facing the Raikot face of Nanga Parbat, and on along the glacier to base camp.'
        },
        {
            id: 'rupal-face', name: 'Nanga Parbat Rupal Face', short: 'Rupal Face',
            region: 'Astore', base: 'Tarashing', mapQuery: 'Rupal Valley',
            lat: 35.15, lng: 74.65, maxAlt: 3700, days: 4, km: 36, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['valley', 'glacier', 'meadow'],
            route: ['Tarashing', 'Rupal village', 'Herrligkoffer Base Camp', 'Latobo', 'Shaigiri'],
            summary: 'Into the Rupal valley beneath the south face of Nanga Parbat, one of the highest mountain walls on Earth, camping in shepherds\' meadows.'
        },
        {
            id: 'rakaposhi-base-camp', name: 'Rakaposhi Base Camp', short: 'Rakaposhi BC',
            region: 'Nagar', base: 'Minapin', mapQuery: 'Rakaposhi Base Camp',
            lat: 36.15, lng: 74.53, maxAlt: 3500, days: 2, km: 20, difficulty: 'moderate',
            months: [5, 6, 7, 8, 9, 10], tags: ['glacier', 'meadow'],
            route: ['Minapin', 'Hapakun', 'Tagafari', 'Rakaposhi Base Camp'],
            summary: 'A steep climb from Minapin to the Tagafari meadow on the edge of the Minapin glacier, right under the north face of Rakaposhi.'
        },
        {
            id: 'rush-lake', name: 'Rush Lake', short: 'Rush Lake',
            region: 'Nagar', base: 'Hoper', mapQuery: 'Rush Lake, Nagar',
            lat: 36.17, lng: 74.87, maxAlt: 4694, days: 5, km: 40, difficulty: 'hard',
            months: [6, 7, 8, 9], tags: ['lake', 'glacier'],
            route: ['Hoper', 'Hopar glacier', 'Barpu', 'Phahi Phari', 'Chidin Harai', 'Rush Lake'],
            summary: 'Along the Barpu glacier to one of the highest alpine lakes in the world, with views of Spantik and the Batura peaks.'
        },
        {
            id: 'patundas', name: 'Patundas Meadows', short: 'Patundas',
            region: 'Upper Hunza (Gojal)', base: 'Passu', mapQuery: 'Patundas, Passu',
            lat: 36.47, lng: 74.82, maxAlt: 4200, days: 3, km: 30, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['meadow', 'glacier', 'ridge'],
            route: ['Passu', 'Passu glacier', 'Patundas'],
            summary: 'Above the Passu glacier to a high grazing plateau with a view down onto the Batura and Passu glaciers and the Passu Cones.'
        },
        {
            id: 'shimshal-pass', name: 'Shimshal Pass', short: 'Shimshal Pass',
            region: 'Upper Hunza (Gojal)', base: 'Shimshal', mapQuery: 'Shimshal Pass',
            lat: 36.44, lng: 75.8, maxAlt: 4735, days: 7, km: 70, difficulty: 'hard',
            months: [6, 7, 8], tags: ['pass', 'valley', 'lake'],
            route: ['Shimshal', 'Gar-e-Sar', 'Arbab Purien', 'Shuijerab', 'Shimshal Pass', 'Shuwert'],
            summary: 'The summer route of the Shimshal yak herders to their high pastures on the Pamir, with lakes at the pass.'
        },
        {
            id: 'naltar-lakes', name: 'Naltar Lakes', short: 'Naltar',
            region: 'Gilgit', base: 'Naltar', mapQuery: 'Naltar Valley',
            lat: 36.2, lng: 74.19, maxAlt: 3100, days: 2, km: 24, difficulty: 'easy',
            months: [5, 6, 7, 8, 9, 10], tags: ['lake', 'forest'],
            route: ['Naltar Bala', 'Satrangi Lake', 'Blue Lake', 'Bashkiri Lake'],
            summary: 'Pine forest and a chain of clear, coloured lakes in the Naltar valley above Gilgit. An easy introduction to the region.'
        },
        {
            id: 'ultar-meadow', name: 'Ultar Meadow', short: 'Ultar',
            region: 'Hunza', base: 'Karimabad', mapQuery: 'Ultar Meadow',
            lat: 36.33, lng: 74.67, maxAlt: 3300, days: 1, km: 10, difficulty: 'moderate',
            months: [5, 6, 7, 8, 9, 10], tags: ['meadow', 'glacier'],
            route: ['Karimabad', 'Baltit Fort', 'Ultar Nala', 'Ultar Meadow'],
            summary: 'From Baltit Fort in Karimabad up the Ultar gorge to a shepherd\'s meadow under the Ultar glacier and Ladyfinger Peak.'
        }
    ]),

    ...inArea('Khyber Pakhtunkhwa', 'Pakistan', [
        {
            id: 'ansoo-lake', name: 'Saiful Muluk to Ansoo Lake', short: 'Ansoo Lake',
            region: 'Kaghan Valley', base: 'Naran', mapQuery: 'Ansoo Lake',
            lat: 34.85, lng: 73.72, maxAlt: 4245, days: 2, km: 24, difficulty: 'hard',
            months: [7, 8], tags: ['lake', 'meadow'],
            route: ['Naran', 'Lake Saiful Muluk', 'Ansoo Lake'],
            summary: 'From the well-known Lake Saiful Muluk up to Ansoo Lake, a high tarn shaped like a teardrop. Only snow-free in high summer.'
        },
        {
            id: 'kumrat-katora', name: 'Kumrat to Katora Lake', short: 'Katora Lake',
            region: 'Upper Dir', base: 'Thal', mapQuery: 'Katora Lake, Kumrat',
            lat: 35.45, lng: 72.18, maxAlt: 3500, days: 3, km: 30, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['lake', 'meadow', 'forest'],
            route: ['Thal', 'Kumrat valley', 'Jahaz Banda', 'Katora Lake'],
            summary: 'Through the deodar forest of Kumrat to the Jahaz Banda meadows and on to a bowl-shaped lake under the Hindu Kush.'
        },
        {
            id: 'makra-peak', name: 'Makra Peak', short: 'Makra Peak',
            region: 'Kaghan Valley', base: 'Shogran', mapQuery: 'Makra Peak',
            lat: 34.6, lng: 73.5, maxAlt: 3885, days: 2, km: 18, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['summit', 'meadow'],
            route: ['Shogran', 'Siri Paye', 'Makra Peak'],
            summary: 'From the meadows of Siri Paye above Shogran to a summit looking across the Kaghan valley and towards Nanga Parbat.'
        },
        {
            id: 'mushkpuri', name: 'Mushkpuri Top', short: 'Mushkpuri',
            region: 'Galyat', base: 'Dunga Gali', mapQuery: 'Mushkpuri Top',
            lat: 34.07, lng: 73.4, maxAlt: 2800, days: 1, km: 8, difficulty: 'easy',
            months: [3, 4, 5, 6, 9, 10, 11], tags: ['summit', 'forest'],
            route: ['Dunga Gali', 'Mushkpuri Top'],
            summary: 'A short forest walk from Dunga Gali to an open summit above the hill stations of the Galyat, near Islamabad.'
        }
    ]),

    ...inArea('Azad Kashmir', 'Pakistan', [
        {
            id: 'ratti-gali', name: 'Ratti Gali Lake', short: 'Ratti Gali',
            region: 'Neelum Valley', base: 'Dowarian', mapQuery: 'Ratti Gali Lake',
            lat: 34.83, lng: 74.06, maxAlt: 3700, days: 2, km: 24, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['lake', 'meadow'],
            route: ['Dowarian', 'Ratti Gali base camp', 'Ratti Gali Lake'],
            summary: 'A glacial lake ringed by snowy peaks and flower meadows above the Neelum valley. Most people take a jeep to base camp and walk the last stretch.'
        },
        {
            id: 'chitta-katha', name: 'Chitta Katha Lake', short: 'Chitta Katha',
            region: 'Neelum Valley', base: 'Kel', mapQuery: 'Chitta Katha Lake',
            lat: 34.93, lng: 74.47, maxAlt: 4100, days: 4, km: 40, difficulty: 'hard',
            months: [7, 8], tags: ['lake', 'meadow', 'glacier'],
            route: ['Kel', 'Domel', 'Utli Domel', 'Chitta Katha Lake'],
            summary: 'A steep climb from Kel through the Domel meadows to a high lake below Hari Parbat peak, often with snow on its banks in midsummer.'
        },
        {
            id: 'shounter-lake', name: 'Shounter Lake', short: 'Shounter',
            region: 'Neelum Valley', base: 'Kel', mapQuery: 'Shounter Lake',
            lat: 34.96, lng: 74.38, maxAlt: 3100, days: 2, km: 28, difficulty: 'moderate',
            months: [6, 7, 8, 9], tags: ['lake', 'valley'],
            route: ['Kel', 'Shounter valley', 'Shounter Lake'],
            summary: 'Up the Shounter valley from Kel to a quiet lake in a wide green bowl, on the old route towards the Shounter Pass and Astore.'
        },
        {
            id: 'arang-kel', name: 'Arang Kel', short: 'Arang Kel',
            region: 'Neelum Valley', base: 'Kel', mapQuery: 'Arang Kel',
            lat: 34.82, lng: 74.37, maxAlt: 2500, days: 1, km: 4, difficulty: 'easy',
            months: [5, 6, 7, 8, 9, 10], tags: ['meadow', 'forest'],
            route: ['Kel', 'Neelum river footbridge', 'Arang Kel'],
            summary: 'A short, steep climb (or a cable car) from Kel to a village of wooden houses on a meadow high above the river.'
        },
        {
            id: 'ganga-choti', name: 'Ganga Choti', short: 'Ganga Choti',
            region: 'Bagh', base: 'Sudhan Gali', mapQuery: 'Ganga Choti',
            lat: 34.06, lng: 73.77, maxAlt: 3050, days: 1, km: 10, difficulty: 'easy',
            months: [4, 5, 6, 7, 8, 9, 10], tags: ['summit', 'meadow'],
            route: ['Sudhan Gali', 'Ganga Choti summit'],
            summary: 'A day hike from Sudhan Gali to an open summit with a view over the Pir Panjal and, on a clear day, Nanga Parbat.'
        }
    ]),

    ...inArea('Tibet', 'Tibet', [
        {
            id: 'kailash-kora', name: 'Mount Kailash Kora', short: 'Kailash',
            region: 'Ngari', base: 'Darchen', mapQuery: 'Mount Kailash',
            lat: 31.09, lng: 81.33, maxAlt: 5630, days: 3, km: 52, difficulty: 'hard',
            months: [5, 6, 7, 8, 9], tags: ['pass', 'temple'],
            route: ['Darchen', 'Dirapuk Monastery', 'Drolma La', 'Zuthulphuk Monastery', 'Darchen'],
            summary: 'The pilgrim circuit of Mount Kailash, sacred to Hindus, Buddhists, Jains and Bon. The 5,630 m Drolma La is the high point.'
        },
        {
            id: 'everest-north', name: 'Tingri to Everest North Base Camp', short: 'Everest N.',
            region: 'Shigatse', base: 'Old Tingri', mapQuery: 'Everest North Base Camp',
            lat: 28.141, lng: 86.851, maxAlt: 5200, days: 4, km: 70, difficulty: 'hard',
            months: [4, 5, 9, 10], tags: ['glacier', 'pass', 'temple'],
            route: ['Old Tingri', 'Lungthang', 'Lamna La', 'Zommug', 'Rongbuk Monastery', 'Everest North Base Camp'],
            summary: 'Across the high Tibetan plateau to Rongbuk, the highest monastery in the world, and the full north face of Everest.'
        },
        {
            id: 'ganden-samye', name: 'Ganden to Samye', short: 'Ganden–Samye',
            region: 'Lhasa', base: 'Ganden Monastery', mapQuery: 'Ganden Monastery',
            lat: 29.6, lng: 91.5, maxAlt: 5250, days: 4, km: 80, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['pass', 'temple', 'lake'],
            route: ['Ganden Monastery', 'Hepu', 'Shuga La', 'Yamalung Hermitage', 'Samye Monastery'],
            summary: 'A pilgrim trail between two great monasteries, over two high passes and past nomad camps and small lakes.'
        },
        {
            id: 'manasarovar-kora', name: 'Lake Manasarovar Kora', short: 'Manasarovar',
            region: 'Ngari', base: 'Hor Qu', mapQuery: 'Lake Manasarovar',
            lat: 30.67, lng: 81.47, maxAlt: 4590, days: 4, km: 90, difficulty: 'moderate',
            months: [5, 6, 7, 8, 9], tags: ['lake', 'temple'],
            route: ['Hor Qu', 'Chiu Gompa', 'Langbona', 'Trugo Gompa', 'Hor Qu'],
            summary: 'A walk round the holy lake beside Mount Kailash, stopping at small monasteries on the shore.'
        },
        {
            id: 'tsurphu-yangpachen', name: 'Tsurphu to Yangpachen', short: 'Tsurphu',
            region: 'Lhasa', base: 'Tsurphu Monastery', mapQuery: 'Tsurphu Monastery',
            lat: 29.9, lng: 90.55, maxAlt: 5300, days: 4, km: 60, difficulty: 'hard',
            months: [5, 6, 9, 10], tags: ['pass', 'temple'],
            route: ['Tsurphu Monastery', 'Leten', 'Lasar La', 'Bartso', 'Yangpachen'],
            summary: 'From the seat of the Karmapa over high passes and nomad pastures to the hot springs of Yangpachen.'
        },
        {
            id: 'kangshung-face', name: 'Everest Kangshung (East) Face', short: 'Kangshung',
            region: 'Shigatse', base: 'Kharta', mapQuery: 'Kangshung Face',
            lat: 28.0, lng: 87.1, maxAlt: 5330, days: 10, km: 110, difficulty: 'hard',
            months: [5, 9, 10], tags: ['pass', 'glacier', 'lake'],
            route: ['Kharta', 'Shao La', 'Langma La', 'Kangshung Base Camp'],
            summary: 'One of the most beautiful and least visited treks in Tibet, over Langma La to the wild east face of Everest.'
        },
        {
            id: 'namtso', name: 'Namtso Lake & Tashi Dor', short: 'Namtso',
            region: 'Damxung', base: 'Tashi Dor', mapQuery: 'Namtso Lake',
            lat: 30.8, lng: 90.85, maxAlt: 4750, days: 2, km: 15, difficulty: 'moderate',
            months: [5, 6, 7, 8, 9, 10], tags: ['lake', 'temple'],
            route: ['Tashi Dor', 'Tashi Dor kora', 'Hermitage caves', 'Tashi Dor'],
            summary: 'A kora round the Tashi Dor headland on Namtso, one of the highest salt lakes in the world, past meditation caves and prayer flags with the Nyenchen Tanglha range behind.'
        },
        {
            id: 'lhamo-latso', name: 'Lhamo La-tso Oracle Lake', short: 'Lhamo La-tso',
            region: 'Gyatsa', base: 'Chokorgyel', mapQuery: 'Lhamo La-tso',
            lat: 29.15, lng: 92.38, maxAlt: 5300, days: 2, km: 20, difficulty: 'hard',
            months: [5, 6, 7, 8, 9, 10], tags: ['lake', 'temple', 'ridge'],
            route: ['Chokorgyel Monastery', 'Lhamo La-tso viewpoint ridge'],
            summary: 'The sacred "oracle lake" where searches for a new Dalai Lama look for visions. A steep climb from Chokorgyel to a ridge above the lake. Needs extra permits and is sometimes closed.'
        }
    ])
];

function inArea(area, country, list) {
    return list.map(t => ({ ...t, area, country }));
}

// Regions in map order (west to east), with a note on permits and access.
// Rules change, so the dialog asks people to check before they travel.
const AREAS = {
    'Jammu & Kashmir': 'Carry photo ID: there are security checks along many routes. The Amarnath and Vaishno Devi yatras need registration. Weather turns fast on the high passes, so go with a registered operator.',
    'Ladakh': 'Spend two or three days in Leh (about 3,500 m) before you start. Areas near the border need an Inner Line Permit.',
    'Zanskar': 'Acclimatise in Leh first. Chadar runs only while the river is frozen solid and must be booked through a registered operator, with a medical check in Leh.',
    'Himachal Pradesh': 'Some routes cross national parks or high passes that need a forest department permit. Glacier crossings should be done with a registered guide.',
    'Spiti': 'Spend a couple of nights in Kaza (about 3,800 m) before high routes. Routes towards Tso Moriri run near the border and may need an Inner Line Permit.',
    'Uttarakhand': 'Treks in national parks and sanctuaries need a forest department permit and entry fee, usually arranged by your trek operator.',
    'Nepal': 'Treks need a national park or conservation area permit. Foreign trekkers are generally required to go with a licensed guide, and restricted areas such as Manaslu need a special permit.',
    'Tibet': 'Foreign visitors need a Tibet Travel Permit through a licensed Tibetan tour operator and must travel with a guide. Kailash and Everest need further permits.',
    'Sikkim & Darjeeling': 'Khangchendzonga National Park needs a park permit and a registered guide; foreign nationals also need a Restricted Area Permit. Singalila (Sandakphu) needs a park permit and local guide.',
    'Bhutan': 'Treks must be booked through a licensed Bhutanese tour operator and done with a guide. Visitors pay a Sustainable Development Fee for each night; Indian citizens pay a much lower rate. Fees change, so check before you book.',
    'Arunachal Pradesh': 'Indian citizens need an Inner Line Permit, and foreign nationals a Protected Area Permit. National parks such as Namdapha need a separate entry permit, and remote routes should be done with a local guide.',
    'Gilgit-Baltistan': 'Administered by Pakistan and also claimed by India. You need a Pakistani visa, which Indian citizens rarely get for tourism. Restricted zones such as the Baltoro (K2) and Snow Lake need a trekking permit through a licensed Pakistani operator.',
    'Khyber Pakhtunkhwa': 'You need a Pakistani visa, which Indian citizens rarely get for tourism. Some valleys ask foreign visitors to register with the police, so check current security advice before you go.',
    'Azad Kashmir': 'Administered by Pakistan as Azad Jammu & Kashmir and also claimed by India. You need a Pakistani visa, which Indian citizens rarely get for tourism. The Neelum valley runs along the Line of Control, so foreign visitors may need a No Objection Certificate. Check current security advice before you go.'
};
const AREA_ORDER = Object.keys(AREAS);

/* Packing checklist: everyone, plus extra items for high and snowy treks. */
const PACK_BASE = [
    'Broken-in trekking boots', 'Rain shell jacket', 'Fleece or warm mid-layer', 'Down or synthetic jacket',
    'Headlamp and spare batteries', 'Water bottle and purification', 'Sunscreen and sunglasses',
    'First-aid kit and your medicines', 'Trail snacks', 'Bag to carry rubbish back down',
    'Photo ID and printed permits'
];
const PACK_HIGH = ['Warm hat and gloves', 'Trekking poles'];
const PACK_SNOW = ['Microspikes or gaiters for snow', 'Sleeping bag rated below freezing'];
