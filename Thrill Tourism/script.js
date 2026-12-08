/* Thrill Tourism: trek finder, trail map, altitude chart, season planner,
   trek match and trek details for treks across the Indian Himalaya, Nepal
   and Tibet. Animations use Motion (motion.dev) when it has
   loaded and the visitor hasn't asked for reduced motion. */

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
            lat: 27.93, lng: 86.86, maxAlt: 5535, days: 18, km: 160, difficulty: 'hard',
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

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTH_NOTES = [
    'Deep winter. High trails are snowbound. Kedarkantha, Brahmatal and Dayara are the classic snow treks, and the Chadar ice walk opens in Zanskar.',
    'Still winter, with heavy snow above about 3,000 m. Chadar and the snow treks of Uttarakhand carry on; Poon Hill in Nepal stays clear and cold.',
    'Snow melts on the lower trails. Spring arrives in Nepal and Sikkim, and the rhododendron forests start to flower.',
    'Spring. Rhododendrons flower from Sikkim to the Annapurnas, and the Everest region gets busy. Mid-altitude Himalayan treks open.',
    'Peak spring season in Nepal and the eastern Himalaya. Most Indian trails are open, though high passes can still hold old snow.',
    'Long days and open passes. The monsoon reaches Sikkim, Nepal and Uttarakhand late in the month, so Ladakh and Kashmir open up.',
    'Monsoon. Landslides and swollen streams in Uttarakhand, Himachal, Sikkim and Nepal. Head for rain-shadow Ladakh, Zanskar, Spiti and Tibet, the Valley of Flowers in bloom, or the Amarnath yatra in Kashmir.',
    'Monsoon continues. Kashmir, Ladakh, Spiti and Tibet are at their best; check road conditions before you travel elsewhere.',
    'After the monsoon: clear skies and green meadows. The best month for high passes in India, and the autumn season begins in Nepal.',
    'Crisp, clear weather everywhere. Peak season in Nepal and Sikkim, and excellent for passes and lakes before the first snow.',
    'Cold nights and clear days. Lower trails and Nepal tea-house treks are still good; high passes start to close.',
    'Winter sets in. Keep to lower trails such as Kedarkantha, Brahmatal, Poon Hill and Sandakphu, and expect snow and short days.'
];
const PACK_BASE = [
    'Broken-in trekking boots', 'Rain shell jacket', 'Fleece or warm mid-layer', 'Down or synthetic jacket',
    'Headlamp and spare batteries', 'Water bottle and purification', 'Sunscreen and sunglasses',
    'First-aid kit and your medicines', 'Trail snacks', 'Bag to carry rubbish back down',
    'Photo ID and printed permits'
];
const PACK_HIGH = ['Warm hat and gloves', 'Trekking poles'];
const PACK_SNOW = ['Microspikes or gaiters for snow', 'Sleeping bag rated below freezing'];
const DIFF_LEVEL = { easy: 1, moderate: 2, hard: 3 };
const DIFF_LABEL = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard' };
const AMS_ALT = 2500;
const NOW_MONTH = new Date().getMonth() + 1;
const MAX_DAYS = Math.max(...TREKS.map(t => t.days));
const MAX_ALT = Math.max(...TREKS.map(t => t.maxAlt));

/* ---------- Motion ---------- */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const M = (!reduceMotion && window.Motion) ? window.Motion : null;
const EASE = [0.2, 0.8, 0.2, 1];

function animateIn(targets, keyframes, options = {}) {
    if (!M) return null;
    return M.animate(targets, keyframes, { duration: 0.6, ease: EASE, ...options });
}

/* ---------- Helpers ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const fmt = n => Math.round(n).toLocaleString('en-US');
const byId = id => TREKS.find(t => t.id === id);

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}

function monthRange(months) {
    // Turn [3,4,5,6,9,10] into "Mar–Jun, Sep–Oct" (wrapping round the year).
    const set = new Set(months);
    if (set.size === 12) return 'All year';
    let start = 1;
    while (set.has(start) && start <= 12) start++;
    const parts = [];
    let run = null;
    for (let i = 0; i < 12; i++) {
        const m = ((start - 1 + i) % 12) + 1;
        if (set.has(m)) {
            if (!run) run = [m, m]; else run[1] = m;
        } else if (run) {
            parts.push(run); run = null;
        }
    }
    if (run) parts.push(run);
    return parts.map(([a, b]) => a === b ? MONTHS[a - 1] : `${MONTHS[a - 1]}–${MONTHS[b - 1]}`).join(', ');
}

function distanceKm(a, b) {
    const toRad = d => d * Math.PI / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
}

function storageGet(key, fallback) {
    try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
    } catch (e) {
        return fallback;
    }
}

function storageSet(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        // Storage can be blocked (private mode). Choices then last for this visit only.
    }
}

/* ---------- Generated trek artwork ----------
   Each trek gets its own mountain scene, seeded by its id, so cards look
   different without needing a photo for every trail. Higher treks get
   snow caps; lakes, hot springs and passes get a small detail. */

let artCount = 0;

function seeded(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
        h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
        h = (h << 13) | (h >>> 19);
    }
    return () => {
        h = Math.imul(h ^ (h >>> 16), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        h ^= h >>> 16;
        return (h >>> 0) / 4294967296;
    };
}

const SKIES = [
    ['#0f2b33', '#3f7480', '#f2c08f'], // dawn
    ['#123a4a', '#5f98a8', '#d9ecef'], // clear day
    ['#1a2433', '#5a5a7a', '#f0a27a'], // dusk
    ['#0b201c', '#2f6157', '#cfe3d6']  // valley morning
];

function ridgePoints(rand, w, base, amp, rough, steps = 6) {
    let pts = [base + (rand() - 0.5) * amp, base + (rand() - 0.5) * amp];
    let disp = amp;
    for (let s = 0; s < steps; s++) {
        const next = [];
        for (let i = 0; i < pts.length - 1; i++) {
            next.push(pts[i], (pts[i] + pts[i + 1]) / 2 + (rand() - 0.5) * disp);
        }
        next.push(pts[pts.length - 1]);
        pts = next;
        disp *= rough;
    }
    const step = w / (pts.length - 1);
    return pts.map((y, i) => [i * step, y]);
}

function pathFrom(points, w, h) {
    return `M0 ${h} ` + points.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ` L${w} ${h} Z`;
}

function trekArt(trek, { w = 320, h = 180 } = {}) {
    const rand = seeded(trek.id);
    const uid = `a${++artCount}`;
    const sky = SKIES[Math.floor(rand() * SKIES.length)];
    const high = trek.maxAlt >= 3600;
    const snowLine = h * (high ? 0.42 : 0.3);

    // The tallest ridge peaks higher for higher treks.
    const peakLift = Math.min(1, (trek.maxAlt - 2500) / 2800);
    const far = ridgePoints(rand, w, h * (0.5 - peakLift * 0.18), h * 0.5, 0.55);
    const mid = ridgePoints(rand, w, h * 0.66, h * 0.28, 0.5);
    const near = ridgePoints(rand, w, h * 0.82, h * 0.14, 0.55);

    // Snow caps: a ragged band that hugs the far ridge wherever it rises
    // above the snow line.
    let snow = '';
    if (high) {
        const depth = h * 0.1;
        const lower = far.map(([x, y]) => [x, y < snowLine ? Math.min(y + depth * (0.5 + rand() * 0.8), snowLine + depth * 0.4) : y]);
        snow = `<path d="M${far.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} L${lower.reverse().map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z" fill="#f4f8f8"/>`;
    }

    let detail = '';
    if (trek.tags.includes('lake')) {
        detail = `<ellipse cx="${(w * 0.64).toFixed(0)}" cy="${(h * 0.9).toFixed(0)}" rx="${(w * 0.2).toFixed(0)}" ry="${(h * 0.045).toFixed(1)}" fill="#9fd3e0" opacity=".9"/>`;
    } else if (trek.tags.includes('hot-spring')) {
        detail = [0, 1, 2].map(i => `<path d="M${w * 0.46 + i * 12} ${h * 0.92} q6 -10 0 -20 q-6 -10 0 -20" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`).join('');
    }

    // A flag on the highest point of the far ridge.
    const top = far.reduce((a, b) => (b[1] < a[1] ? b : a));
    const flag = `<g transform="translate(${top[0].toFixed(1)} ${top[1].toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="-14" stroke="#13201c" stroke-width="1.5"/>
        <path d="M0 -14 L10 -11 L0 -8 Z" fill="#ff5b1f"/></g>`;

    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs><linearGradient id="${uid}s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/>
        </linearGradient></defs>
        <rect width="${w}" height="${h}" fill="url(#${uid}s)"/>
        <circle cx="${(w * (0.2 + rand() * 0.6)).toFixed(0)}" cy="${(h * 0.28).toFixed(0)}" r="${(h * 0.09).toFixed(1)}" fill="#fff3dc" opacity=".85"/>
        <path d="${pathFrom(far, w, h)}" fill="#9fb9b8"/>
        ${snow}
        ${flag}
        <path d="${pathFrom(mid, w, h)}" fill="#557a72"/>
        <path d="${pathFrom(near, w, h)}" fill="#1f4239"/>
        ${detail}
    </svg>`;
}

/* ======================================================================
   State
   ====================================================================== */

const state = {
    query: '',
    difficulty: 'all',
    maxDays: MAX_DAYS,
    month: 0,
    region: 'all',
    sort: 'alt-desc',
    savedOnly: false,
    shown: 0,
    userPos: null,
    favourites: new Set(storageGet('tt-favourites', [])),
    packed: storageGet('tt-packed', {})
};

function saveFavourites() {
    storageSet('tt-favourites', [...state.favourites]);
}

function toggleFavourite(id) {
    if (state.favourites.has(id)) state.favourites.delete(id); else state.favourites.add(id);
    saveFavourites();
}

/* ======================================================================
   Trek finder
   ====================================================================== */

const els = {
    grid: $('#trekGrid'),
    search: $('#search'),
    maxDays: $('#maxDays'),
    maxDaysOut: $('#maxDaysOut'),
    month: $('#month'),
    region: $('#region'),
    sort: $('#sort'),
    resultCount: $('#resultCount'),
    empty: $('#emptyState'),
    savedOnly: $('#savedOnly'),
    savedCount: $('#savedCount'),
    locationMessage: $('#locationMessage'),
    more: $('#showMore')
};

// Cards are shown a page at a time; the map and count always cover the whole list.
const PAGE = 16;

function fillFinderOptions() {
    MONTH_NAMES.forEach((name, i) => els.month.add(new Option(name, i + 1)));
    AREA_ORDER.forEach(a => els.region.add(new Option(`${a} (${TREKS.filter(t => t.area === a).length})`, a)));
    els.maxDays.max = MAX_DAYS;
    els.maxDays.value = MAX_DAYS;
    els.maxDays.defaultValue = MAX_DAYS;
}

function filteredTreks() {
    const q = state.query.trim().toLowerCase();
    let list = TREKS.filter(t => {
        if (state.savedOnly && !state.favourites.has(t.id)) return false;
        if (state.difficulty !== 'all' && t.difficulty !== state.difficulty) return false;
        if (t.days > state.maxDays) return false;
        if (state.month && !t.months.includes(state.month)) return false;
        if (state.region !== 'all' && t.area !== state.region) return false;
        if (q && !`${t.name} ${t.region} ${t.area} ${t.country} ${t.base} ${t.route.join(' ')} ${t.tags.join(' ')}`.toLowerCase().includes(q)) return false;
        return true;
    }).map(t => ({ ...t, distance: state.userPos ? distanceKm(state.userPos, t) : undefined }));

    const sorters = {
        'alt-desc': (a, b) => b.maxAlt - a.maxAlt,
        'alt-asc': (a, b) => a.maxAlt - b.maxAlt,
        'days-asc': (a, b) => a.days - b.days || a.maxAlt - b.maxAlt,
        name: (a, b) => a.name.localeCompare(b.name),
        distance: (a, b) => (a.distance ?? 0) - (b.distance ?? 0)
    };
    return list.sort(sorters[state.sort] || sorters['alt-desc']);
}

function seasonStrip(months, large = false) {
    return MONTHS.map((m, i) => {
        const on = months.includes(i + 1);
        const now = i + 1 === NOW_MONTH;
        return `<span class="${on ? 'on' : ''}${now ? ' now' : ''}" title="${MONTH_NAMES[i]}${on ? ': good' : ''}">${large ? m[0] : ''}</span>`;
    }).join('');
}

function cardHtml(t) {
    const fav = state.favourites.has(t.id);
    const distance = t.distance !== undefined
        ? `<span class="distance"><i class="bi bi-cursor-fill" aria-hidden="true"></i> ~${fmt(t.distance)} km away</span>` : '';
    return `
    <article class="trek-card" data-id="${t.id}">
        <div class="trek-art">
            ${trekArt(t)}
            <span class="pill ${t.difficulty}">${DIFF_LABEL[t.difficulty]}</span>
            <span class="trek-alt-badge">${fmt(t.maxAlt)}<small> m</small></span>
        </div>
        <button type="button" class="fav-btn" data-action="fav" aria-pressed="${fav}"
            aria-label="${fav ? 'Remove' : 'Save'} ${escapeHtml(t.name)}">
            <i class="bi bi-heart${fav ? '-fill' : ''}" aria-hidden="true"></i>
        </button>
        <div class="trek-body">
            <p class="trek-region"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${escapeHtml(t.region)}, ${escapeHtml(t.area)}</p>
            <h3 class="trek-name"><button type="button" class="trek-open" data-action="open">${escapeHtml(t.name)}</button></h3>
            <p class="trek-facts">
                <span><b>${t.days}</b> day${t.days > 1 ? 's' : ''}</span>
                <span><b>~${t.km}</b> km</span>
                <span>${monthRange(t.months)}</span>
                ${distance}
            </p>
            <div class="season-strip" aria-label="Best months: ${monthRange(t.months)}">${seasonStrip(t.months)}</div>
        </div>
    </article>`;
}

let firstFinderRender = true;

function renderFinder() {
    const list = filteredTreks();
    state.shown = Math.max(state.shown, PAGE);
    els.grid.innerHTML = list.slice(0, state.shown).map(cardHtml).join('');
    updateShowMore(list.length);
    els.empty.hidden = list.length > 0;
    els.savedCount.textContent = state.favourites.size;
    els.savedOnly.setAttribute('aria-pressed', state.savedOnly);
    const nearest = state.sort === 'distance' && state.userPos ? ', nearest first' : '';
    els.resultCount.textContent = `${list.length} of ${TREKS.length} treks${nearest}`;

    const cards = $$('.trek-card', els.grid);
    if (M && cards.length) {
        if (firstFinderRender) {
            // Hold the cards until the grid scrolls into view, then stagger them in.
            M.inView(els.grid, () => {
                animateIn($$('.trek-card', els.grid), { opacity: [0, 1], y: [40, 0] },
                    { delay: M.stagger(0.07), duration: 0.7 });
            }, { amount: 0.1 });
        } else {
            animateIn(cards, { opacity: [0, 1], y: [16, 0], scale: [0.97, 1] },
                { delay: M.stagger(0.035), duration: 0.45 });
        }
    }
    firstFinderRender = false;
    cards.forEach(addTilt);
    updateMap(list);
}

function updateShowMore(total) {
    const left = total - state.shown;
    els.more.hidden = left <= 0;
    if (left > 0) els.more.querySelector('span').textContent = `Show ${Math.min(left, PAGE)} more (${left} left)`;
}

function showMore() {
    const list = filteredTreks();
    const from = state.shown;
    state.shown += PAGE;
    els.grid.insertAdjacentHTML('beforeend', list.slice(from, state.shown).map(cardHtml).join(''));
    const cards = $$('.trek-card', els.grid).slice(from);
    if (M) animateIn(cards, { opacity: [0, 1], y: [24, 0] }, { delay: M.stagger(0.04), duration: 0.5 });
    cards.forEach(addTilt);
    updateShowMore(list.length);
    if (cards.length) cards[0].querySelector('.trek-open').focus({ preventScroll: true });
}

function addTilt(card) {
    if (!M || !window.matchMedia('(hover: hover)').matches) return;
    card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        M.animate(card, { rotateY: x * 8, rotateX: -y * 8, transformPerspective: 900 },
            { type: 'spring', stiffness: 260, damping: 22 });
    });
    card.addEventListener('pointerleave', () => {
        M.animate(card, { rotateY: 0, rotateX: 0 }, { type: 'spring', stiffness: 200, damping: 20 });
    });
}

function readFinder() {
    state.query = els.search.value;
    state.difficulty = $('input[name="difficulty"]:checked').value;
    state.maxDays = Number(els.maxDays.value);
    state.month = Number(els.month.value);
    state.region = els.region.value;
    state.sort = els.sort.value;
    state.shown = PAGE;
    els.maxDaysOut.textContent = state.maxDays;
}

function resetFinder() {
    $('#finder').reset();
    state.savedOnly = false;
    if (state.userPos) els.sort.value = 'distance';
    readFinder();
    renderFinder();
}

function bindFinder() {
    $('#finder').addEventListener('input', () => { readFinder(); renderFinder(); });
    $('#finder').addEventListener('submit', e => e.preventDefault());
    els.savedOnly.addEventListener('click', () => { state.savedOnly = !state.savedOnly; state.shown = PAGE; renderFinder(); });
    els.more.addEventListener('click', showMore);
    $('#resetFilters').addEventListener('click', resetFinder);
    $('#emptyReset').addEventListener('click', resetFinder);

    els.grid.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const trek = byId(btn.closest('[data-id]').dataset.id);
        if (btn.dataset.action === 'fav') {
            toggleFavourite(trek.id);
            const fav = state.favourites.has(trek.id);
            btn.setAttribute('aria-pressed', fav);
            btn.setAttribute('aria-label', `${fav ? 'Remove' : 'Save'} ${trek.name}`);
            btn.innerHTML = `<i class="bi bi-heart${fav ? '-fill' : ''}" aria-hidden="true"></i>`;
            els.savedCount.textContent = state.favourites.size;
            if (M) M.animate(btn, { scale: [1, 1.35, 1] }, { duration: 0.35 });
            if (state.savedOnly) renderFinder();
        } else {
            openTrek(trek, btn);
        }
    });
}

/* ======================================================================
   Altitude chart
   ====================================================================== */

let chartArea = 'all';
let chartSeen = false;

function renderChartTabs() {
    const tabs = $('#chartTabs');
    tabs.innerHTML = ['all', ...AREA_ORDER].map(a => `
        <button type="button" class="chip" data-area="${escapeHtml(a)}" aria-pressed="${a === chartArea}">
            ${a === 'all' ? 'All regions' : escapeHtml(a)}</button>`).join('');
    tabs.addEventListener('click', e => {
        const b = e.target.closest('[data-area]');
        if (!b || b.dataset.area === chartArea) return;
        chartArea = b.dataset.area;
        $$('[data-area]', tabs).forEach(x => x.setAttribute('aria-pressed', x === b));
        renderChart(true);
    });
}

function renderChart(animate = false) {
    const svg = $('#altChart');
    const treks = TREKS.filter(t => chartArea === 'all' || t.area === chartArea).sort((a, b) => a.maxAlt - b.maxAlt);
    const top = 30, bottom = 380, left = 50, right = 20, maxY = Math.ceil(MAX_ALT / 1000) * 1000;
    // Wide enough that every peak stays readable; the chart scrolls sideways when needed.
    const step = Math.max((1000 - left - right) / treks.length, 46);
    const W = left + right + step * treks.length;
    const tilt = step < 90;
    const H = tilt ? 470 : 440;
    const y = alt => bottom - (alt / maxY) * (bottom - top);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.minWidth = W > 1000 ? `${W * 0.8}px` : '';
    svg.style.maxWidth = treks.length < 5 ? '720px' : '';
    svg.classList.toggle('dense', step < 62);

    const grid = Array.from({ length: maxY / 1000 + 1 }, (_, i) => i * 1000).map(v =>
        `<line x1="${left}" x2="${W - right}" y1="${y(v)}" y2="${y(v)}"/><text x="${left - 8}" y="${y(v) + 4}" text-anchor="end">${v ? fmt(v) : '0 m'}</text>`).join('');

    const peaks = treks.map((t, i) => {
        const cx = left + step * (i + 0.5);
        const half = Math.min(step * 0.62, 70);
        const py = y(t.maxAlt);
        const capY = py + (bottom - py) * 0.18;
        const capHalf = half * 0.18;
        const cap = t.maxAlt >= 4000
            ? `<path d="M${cx - capHalf} ${capY} L${cx} ${py} L${cx + capHalf} ${capY} Z" fill="#f4f8f8" class="cap"/>` : '';
        const label = tilt
            ? `<text class="label" x="${cx + 4}" y="${bottom + 30}" text-anchor="end" transform="rotate(-40 ${cx + 4} ${bottom + 30})">${escapeHtml(t.short)}</text>`
            : `<text class="label" x="${cx}" y="${bottom + 32}" text-anchor="middle">${escapeHtml(t.short)}</text>`;
        return `<g class="peak" data-id="${t.id}" tabindex="0" role="button"
                aria-label="${escapeHtml(t.name)}, ${escapeHtml(t.area)}, ${fmt(t.maxAlt)} metres, ${DIFF_LABEL[t.difficulty]}. Open details.">
            <path d="M${cx - half} ${bottom} L${cx} ${py} L${cx + half} ${bottom} Z" fill="${i % 2 ? '#3f6b61' : '#4c7b70'}"/>
            ${cap}
            <text class="peak-value" x="${cx}" y="${py - 8}" text-anchor="middle">${fmt(t.maxAlt)}</text>
            <circle cx="${cx}" cy="${bottom + 14}" r="4" style="fill:var(--${t.difficulty})"/>
            ${label}
        </g>`;
    }).join('');

    const where = chartArea === 'all' ? 'all regions' : chartArea;
    svg.innerHTML = `<title id="altChartTitle">Highest point of each trek in ${escapeHtml(where)}, from ${fmt(treks[0].maxAlt)} m to ${fmt(treks[treks.length - 1].maxAlt)} m</title>
        <g class="grid">${grid}</g>
        <g class="peaks">${peaks}</g>
        <g class="ams"><line x1="${left}" x2="${W - right}" y1="${y(AMS_ALT)}" y2="${y(AMS_ALT)}"/>
            <text x="${left + 8}" y="${y(AMS_ALT) - 8}">2,500 m · altitude sickness possible above</text></g>`;

    const tip = $('#chartTip');
    const wrap = svg.parentElement;
    tip.hidden = true;
    wrap.scrollLeft = 0;
    const show = g => {
        const t = byId(g.dataset.id);
        $$('.peak.active', svg).forEach(p => p.classList.remove('active'));
        g.classList.add('active');
        const r = g.querySelector('path').getBoundingClientRect();
        const wr = wrap.getBoundingClientRect();
        tip.innerHTML = `<b>${escapeHtml(t.name)}</b>${fmt(t.maxAlt)} m · ${t.days} day${t.days > 1 ? 's' : ''} · ${DIFF_LABEL[t.difficulty]}<br>${escapeHtml(t.area)}`;
        tip.style.left = `${r.left + r.width / 2 - wr.left + wrap.scrollLeft}px`;
        tip.style.top = `${r.top - wr.top}px`;
        tip.hidden = false;
    };
    const hide = g => { g.classList.remove('active'); tip.hidden = true; };
    $$('.peak', svg).forEach(g => {
        g.addEventListener('pointerenter', () => show(g));
        g.addEventListener('pointerleave', () => hide(g));
        g.addEventListener('focus', () => show(g));
        g.addEventListener('blur', () => hide(g));
        g.addEventListener('click', () => openTrek(byId(g.dataset.id), g));
        g.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTrek(byId(g.dataset.id), g); }
        });
    });

    if (M) {
        // Peaks rise from the ground when the chart scrolls into view, and
        // again whenever you switch region.
        const shapes = $$('.peak path', svg);
        shapes.forEach(p => { p.style.transformBox = 'fill-box'; p.style.transformOrigin = '50% 100%'; });
        const dense = svg.classList.contains('dense');
        const rise = (speed = 1) => {
            animateIn(shapes, { scaleY: [0, 1] }, { delay: M.stagger(0.06 / speed), duration: 0.9 / speed });
            if (!dense) animateIn($$('.peak-value', svg), { opacity: [0, 1] }, { delay: M.stagger(0.06 / speed, { startDelay: 0.5 / speed }) });
            animateIn($('.ams', svg), { opacity: [0, 1] }, { delay: 1.1 / speed, duration: 0.8 });
        };
        if (animate || chartSeen) {
            rise(treks.length > 16 ? 2.5 : 1.4);
        } else {
            if (!dense) $$('.peak-value', svg).forEach(v => { v.style.opacity = 0; });
            M.animate(shapes, { scaleY: 0 }, { duration: 0 }); // flat until the chart is in view
            M.inView(svg, () => { chartSeen = true; rise(treks.length > 16 ? 2 : 1); }, { amount: 0.2 });
        }
    }
}

/* ======================================================================
   Season planner
   ====================================================================== */

function renderMonths() {
    const wrap = $('#months');
    const counts = MONTHS.map((_, i) => TREKS.filter(t => t.months.includes(i + 1)).length);
    const max = Math.max(...counts);
    wrap.innerHTML = MONTHS.map((m, i) => `
        <button type="button" class="month-btn" role="tab" id="month-${i + 1}" data-month="${i + 1}"
            aria-selected="false" aria-controls="seasonPanel" tabindex="-1">
            <span class="bar" style="height:${(counts[i] / max) * 100}%"></span>
            <span class="lbl">${m}</span><small>${counts[i]} trek${counts[i] === 1 ? '' : 's'}</small>
        </button>`).join('');
    wrap.addEventListener('click', e => {
        const b = e.target.closest('.month-btn');
        if (b) selectMonth(Number(b.dataset.month), true);
    });
    wrap.addEventListener('keydown', e => {
        const cur = Number($('.month-btn[aria-selected="true"]', wrap).dataset.month);
        const delta = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (delta) {
            e.preventDefault();
            selectMonth(((cur - 1 + delta + 12) % 12) + 1, true);
            $('.month-btn[aria-selected="true"]', wrap).focus();
        }
    });
    if (M) {
        M.inView(wrap, () => animateIn($$('.bar', wrap), { scaleY: [0, 1] }, { delay: M.stagger(0.04), duration: 0.8 }), { amount: 0.4 });
    }
    selectMonth(NOW_MONTH, false);

    $('#seasonList').addEventListener('click', e => {
        const b = e.target.closest('[data-id]');
        if (b) openTrek(byId(b.dataset.id), b);
    });
}

function selectMonth(month, animate) {
    $$('.month-btn').forEach(b => {
        const on = Number(b.dataset.month) === month;
        b.setAttribute('aria-selected', on);
        b.tabIndex = on ? 0 : -1;
    });
    $('#seasonPanel').setAttribute('aria-labelledby', `month-${month}`);
    const list = TREKS.filter(t => t.months.includes(month)).sort((a, b) => a.maxAlt - b.maxAlt);
    const now = month === NOW_MONTH ? ' (this month)' : '';
    $('#seasonNote').innerHTML = `<strong>${MONTH_NAMES[month - 1]}${now}.</strong> ${escapeHtml(MONTH_NOTES[month - 1])}`;
    $('#seasonList').innerHTML = list.length
        ? list.map(t => `<li><button type="button" data-id="${t.id}"><span class="dot ${t.difficulty}" aria-hidden="true"></span>${escapeHtml(t.name)} <span class="mono">${fmt(t.maxAlt)} m</span></button></li>`).join('')
        : '<li>No treks on this list are usually open this month.</li>';
    if (animate) animateIn($$('#seasonList li'), { opacity: [0, 1], x: [-12, 0] }, { delay: M ? M.stagger(0.04) : 0, duration: 0.35 });
}

/* ======================================================================
   Trek match quiz
   ====================================================================== */

const QUESTIONS = [
    {
        key: 'level', q: 'How much trekking have you done?', options: [
            { v: 1, icon: 'bi-emoji-smile', t: 'This would be my first trek', s: 'Happy walking, new to the mountains' },
            { v: 2, icon: 'bi-signpost-2', t: 'A few treks already', s: 'Comfortable with long, steep days' },
            { v: 3, icon: 'bi-snow2', t: 'I have crossed high passes', s: 'Fine with snow, boulders and altitude' }
        ]
    },
    {
        key: 'days', q: 'How many days can you spend on the trail?', options: [
            { v: 2, icon: 'bi-calendar-event', t: 'A weekend', s: '1 to 2 days' },
            { v: 7, icon: 'bi-calendar-week', t: 'About a week', s: '3 to 7 days' },
            { v: 28, icon: 'bi-calendar-range', t: 'Two weeks or more', s: 'Up to four weeks' }
        ]
    },
    {
        key: 'where', q: 'Where would you like to go?', options: [
            { v: 'India', icon: 'bi-geo-alt', t: 'Indian Himalaya', s: 'Kashmir and Ladakh to Sikkim and Arunachal' },
            { v: 'Nepal', icon: 'bi-geo-alt', t: 'Nepal', s: 'Everest, Annapurna, Langtang, Manaslu' },
            { v: 'Tibet', icon: 'bi-geo-alt', t: 'Tibet', s: 'Kailash, Everest north side, old monastery trails' },
            { v: 'Bhutan', icon: 'bi-geo-alt', t: 'Bhutan', s: 'Druk Path, Jomolhari, the Snowman' },
            { v: 'Pakistan', icon: 'bi-geo-alt', t: 'Pakistan', s: 'K2, Nanga Parbat, Hunza, Kaghan' },
            { v: 'any', icon: 'bi-globe-asia-australia', t: 'Anywhere', s: 'Surprise me' }
        ]
    },
    {
        key: 'want', q: 'What do you most want to reach?', options: [
            { v: 'lake', icon: 'bi-water', t: 'A mountain lake', s: 'Camp by still water' },
            { v: 'pass', icon: 'bi-flag', t: 'A high pass', s: 'Cross from one valley to the next' },
            { v: 'summit', icon: 'bi-triangle', t: 'A summit or ridge view', s: 'Big views in every direction' },
            { v: 'meadow', icon: 'bi-tree', t: 'Meadows and hot springs', s: 'Green slopes and easy camps' }
        ]
    }
];

const quiz = { step: 0, answers: {} };

function scoreTrek(t, a) {
    const diff = DIFF_LEVEL[t.difficulty];
    let score = 10 - 5 * Math.max(0, diff - a.level) - 1.5 * Math.max(0, a.level - diff);
    score += t.days <= a.days ? 4 - 0.4 * (a.days - t.days) : -6 * (t.days - a.days);
    const wants = { lake: ['lake'], pass: ['pass'], summit: ['summit', 'ridge'], meadow: ['meadow', 'hot-spring'] }[a.want];
    if (t.tags.some(tag => wants.includes(tag))) score += 5;
    if (a.where && a.where !== 'any' && t.country !== a.where) score -= 20;
    if (t.months.includes(NOW_MONTH)) score += 0.5;
    return score;
}

function renderQuiz(direction = 1) {
    const stage = $('#quizStage');
    $('#quizBar').style.transform = `scaleX(${quiz.step / QUESTIONS.length})`;

    if (quiz.step < QUESTIONS.length) {
        const q = QUESTIONS[quiz.step];
        stage.innerHTML = `
            <p class="quiz-step">Question ${quiz.step + 1} of ${QUESTIONS.length}</p>
            <p class="quiz-q" id="quizQ">${q.q}</p>
            <div class="quiz-options" role="group" aria-labelledby="quizQ">
                ${q.options.map(o => `<button type="button" class="quiz-option" data-v="${o.v}">
                    <i class="bi ${o.icon}" aria-hidden="true"></i><span><b>${o.t}</b><small>${o.s}</small></span></button>`).join('')}
            </div>
            ${quiz.step ? '<button type="button" class="btn btn-ghost" id="quizBack" style="margin-top:1rem"><i class="bi bi-arrow-left" aria-hidden="true"></i> Back</button>' : ''}`;
    } else {
        const ranked = TREKS.map(t => ({ t, s: scoreTrek(t, quiz.answers) })).sort((a, b) => b.s - a.s);
        const best = ranked[0].t;
        const alts = ranked.slice(1, 3).map(r => r.t);
        stage.innerHTML = `
            <div class="quiz-result">
                <p class="quiz-step">Your match</p>
                <div class="quiz-pick">
                    <div class="mini-art">${trekArt(best, { w: 280, h: 175 })}</div>
                    <div>
                        <span class="pill ${best.difficulty}">${DIFF_LABEL[best.difficulty]}</span>
                        <h4>${escapeHtml(best.name)}</h4>
                        <p>${escapeHtml(best.area)} · ${best.days} day${best.days > 1 ? 's' : ''} · up to ${fmt(best.maxAlt)} m · best ${monthRange(best.months)}</p>
                    </div>
                </div>
                <p class="quiz-alts">Also worth a look:
                    ${alts.map(t => `<button type="button" class="chip" data-id="${t.id}">${escapeHtml(t.name)}</button>`).join('')}</p>
                <div class="quiz-actions">
                    <button type="button" class="btn btn-signal" data-id="${best.id}">View ${escapeHtml(best.name)}</button>
                    <button type="button" class="btn btn-ghost" id="quizRestart"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Start over</button>
                </div>
            </div>`;
        if (M) animateIn($('.quiz-pick', stage), { scale: [0.92, 1], opacity: [0, 1] }, { type: 'spring', stiffness: 260, damping: 18 });
    }
    if (M) animateIn(stage, { opacity: [0, 1], x: [40 * direction, 0] }, { duration: 0.4 });
}

function bindQuiz() {
    $('#quizStage').addEventListener('click', e => {
        const opt = e.target.closest('.quiz-option');
        const open = e.target.closest('[data-id]');
        if (opt) {
            const q = QUESTIONS[quiz.step];
            quiz.answers[q.key] = isNaN(opt.dataset.v) ? opt.dataset.v : Number(opt.dataset.v);
            quiz.step++;
            renderQuiz(1);
            $('#quizStage button')?.focus({ preventScroll: true });
        } else if (e.target.closest('#quizBack')) {
            quiz.step--;
            renderQuiz(-1);
        } else if (e.target.closest('#quizRestart')) {
            quiz.step = 0;
            quiz.answers = {};
            renderQuiz(-1);
        } else if (open) {
            openTrek(byId(open.dataset.id), open);
        }
    });
    renderQuiz();
}

/* ======================================================================
   Map
   ====================================================================== */

/* Leaflet draws a zoomable terrain map with a pin for every trek. If
   Leaflet can't load, a simple drawn map of the same pins is shown instead. */

const mapState = {
    map: null,
    markers: new Map(),
    user: null,
    region: null,
    visible: TREKS,
    selected: null
};

function mapLinkUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function setMapCaption(text) {
    $('#mapCaption').textContent = text;
}

function popupHtml(t) {
    return `<div class="map-popup">
        <span class="pill ${t.difficulty}">${DIFF_LABEL[t.difficulty]}</span>
        <b>${escapeHtml(t.name)}</b>
        <span>${escapeHtml(t.region)}, ${escapeHtml(t.area)}</span>
        <span class="mono">${fmt(t.maxAlt)} m · ${t.days} day${t.days > 1 ? 's' : ''} · ${monthRange(t.months)}</span>
        <button type="button" class="btn btn-signal btn-sm" data-open="${t.id}">View trek</button>
    </div>`;
}

function pinHtml(t) {
    return `<span class="pin-wrap"><span class="pin ${t.difficulty}"><i class="bi bi-triangle-fill" aria-hidden="true"></i></span></span>`;
}

function initMap() {
    const el = $('#trekMap');
    if (window.L) {
        initLeaflet(el);
    } else {
        el.classList.add('schematic');
        renderSchematic(el);
    }
    renderAreaChips();
    mapState.region = state.region;
    setMapCaption(`${TREKS.length} treks across ${AREA_ORDER.length} regions. Pick a region to zoom in, or click a pin for the trek.`);
    $('#mapList').addEventListener('click', e => {
        const b = e.target.closest('[data-id]');
        if (b) showTrekOnMap(byId(b.dataset.id), false);
    });
    // Buttons inside a map popup open the trek.
    el.addEventListener('click', e => {
        const b = e.target.closest('[data-open]');
        if (b) openTrek(byId(b.dataset.open), b);
    });
}

function initLeaflet(el) {
    const L = window.L;
    const map = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.5, minZoom: 4, worldCopyJump: false });
    mapState.map = map;
    const terrain = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        maxZoom: 17,
        attribution: 'Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Style &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
    }).addTo(map);
    const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    L.control.layers({ Terrain: terrain, Streets: streets }, null, { position: 'topright' }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);

    // Scroll-wheel zoom only once you've clicked into the map, so the page
    // keeps scrolling normally. On touch screens one finger scrolls the page
    // until you tap the map; pinch-zoom always works.
    map.on('click focus', () => map.scrollWheelZoom.enable());
    map.on('mouseout blur', () => map.scrollWheelZoom.disable());
    if (window.matchMedia('(pointer: coarse)').matches) {
        map.dragging.disable();
        el.classList.add('locked');
        map.on('click', () => { map.dragging.enable(); el.classList.remove('locked'); });
    }

    TREKS.forEach(t => {
        const marker = L.marker([t.lat, t.lng], {
            icon: L.divIcon({ className: 'trek-pin', html: pinHtml(t), iconSize: [28, 28], iconAnchor: [14, 26], popupAnchor: [0, -24] }),
            title: t.name,
            alt: `${t.name}, ${DIFF_LABEL[t.difficulty]}`,
            riseOnHover: true
        });
        marker.bindPopup(popupHtml(t), { minWidth: 200 });
        marker.bindTooltip(t.name, { direction: 'top', offset: [0, -24] });
        marker.on('popupopen', () => selectTrekInList(t.id));
        marker.addTo(map);
        mapState.markers.set(t.id, marker);
    });
    // Smaller pins when zoomed out, so neighbouring treks don't hide each other.
    const sizePins = () => el.classList.toggle('far', map.getZoom() < 7);
    map.on('zoomend', sizePins);
    map.fitBounds(L.latLngBounds(TREKS.map(t => [t.lat, t.lng])), { padding: [30, 30] });
    sizePins();
}

/* ---------- Fallback: a drawn map without tiles ---------- */

const SCHEMATIC = { w: 1000, h: 520, lon: [71.2, 97.2], lat: [26.2, 37.6] };

function project(lat, lng) {
    const { w, h, lon, lat: la } = SCHEMATIC;
    return [((lng - lon[0]) / (lon[1] - lon[0])) * w, ((la[1] - lat) / (la[1] - la[0])) * h];
}

function renderSchematic(el) {
    const { w, h } = SCHEMATIC;
    // The main Himalayan crest, roughly, as a guide line.
    const crest = [[35.3, 73.6], [34.3, 75.4], [33.2, 76.6], [32.3, 77.7], [31.2, 78.6], [30.4, 79.9], [29.8, 81], [29.1, 82.5],
        [28.6, 84], [28.2, 85.6], [27.95, 86.9], [27.75, 88.2], [27.9, 89.6], [27.85, 91], [27.8, 92.5], [28.3, 94], [28.6, 95.5], [28.3, 96.8]];
    const line = crest.map(([la, lo], i) => `${i ? 'L' : 'M'}${project(la, lo).map(v => v.toFixed(1)).join(' ')}`).join(' ');
    const labels = [['TIBET (CHINA)', 32.4, 86], ['NEPAL', 29.35, 82.6], ['INDIA', 27.4, 78.5], ['BHUTAN', 26.75, 90.2], ['PAKISTAN', 31.2, 73.4], ['ARUNACHAL', 27.05, 94.4]]
        .map(([n, la, lo]) => { const [x, y] = project(la, lo); return `<text class="country" x="${x}" y="${y}">${n}</text>`; }).join('');
    const grid = [74, 78, 82, 86, 90, 94].map(lo => { const [x] = project(30, lo); return `<line x1="${x}" x2="${x}" y1="0" y2="${h}"/>`; }).join('')
        + [28, 30, 32, 34, 36].map(la => { const [, y] = project(la, 80); return `<line x1="0" x2="${w}" y1="${y}" y2="${y}"/>`; }).join('');
    const pins = TREKS.map(t => {
        const [x, y] = project(t.lat, t.lng);
        return `<g class="s-pin ${t.difficulty}" data-id="${t.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" tabindex="0" role="button"
            aria-label="${escapeHtml(t.name)}, ${escapeHtml(t.area)}, ${fmt(t.maxAlt)} metres. Open details.">
            <title>${escapeHtml(t.name)} · ${fmt(t.maxAlt)} m</title>
            <circle r="13" class="halo"/><circle r="7"/></g>`;
    }).join('');
    el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="group" aria-label="Simplified map of the treks">
        <rect width="${w}" height="${h}" class="land"/>
        <g class="s-grid">${grid}</g>
        <path d="${line}" class="crest"/>
        ${labels}
        <g class="s-pins">${pins}</g>
    </svg>
    <p class="schematic-note">Simplified map. Pins are approximate; open a trek for directions.</p>`;
    el.addEventListener('click', e => {
        const g = e.target.closest('.s-pin');
        if (g) openTrek(byId(g.dataset.id), g);
    });
    el.addEventListener('keydown', e => {
        const g = e.target.closest('.s-pin');
        if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openTrek(byId(g.dataset.id), g); }
    });
}

/* ---------- Keeping the map in step with the finder ---------- */

function renderAreaChips() {
    const wrap = $('#areaChips');
    wrap.innerHTML = ['all', ...AREA_ORDER].map(a => `
        <button type="button" class="chip" data-area="${escapeHtml(a)}" aria-pressed="${state.region === a}">
            ${a === 'all' ? 'All regions' : escapeHtml(a)}
            <small>${a === 'all' ? TREKS.length : TREKS.filter(t => t.area === a).length}</small></button>`).join('');
    wrap.addEventListener('click', e => {
        const b = e.target.closest('[data-area]');
        if (!b) return;
        els.region.value = b.dataset.area;
        readFinder();
        renderFinder();
    });
}

function updateMap(list) {
    if (!$('#mapList')) return;
    mapState.visible = list;
    const ids = new Set(list.map(t => t.id));

    if (mapState.map) {
        mapState.markers.forEach((marker, id) => {
            const on = ids.has(id);
            if (on && !mapState.map.hasLayer(marker)) marker.addTo(mapState.map);
            if (!on && mapState.map.hasLayer(marker)) marker.remove();
        });
    } else {
        $$('.s-pin').forEach(g => g.classList.toggle('off', !ids.has(g.dataset.id)));
    }

    $$('#areaChips [data-area]').forEach(b => b.setAttribute('aria-pressed', b.dataset.area === state.region));

    // Side list, grouped by region.
    const groups = AREA_ORDER.map(a => [a, list.filter(t => t.area === a).sort((x, y) => x.name.localeCompare(y.name))])
        .filter(([, items]) => items.length);
    $('#mapList').innerHTML = groups.map(([a, items]) => `
        <li class="map-group"><span>${escapeHtml(a)}</span></li>
        ${items.map(t => `<li><button type="button" data-id="${t.id}" aria-pressed="${t.id === mapState.selected}">
            <span class="dot ${t.difficulty}" aria-hidden="true"></span>${escapeHtml(t.name)}
            <span class="mono">${fmt(t.maxAlt)} m</span></button></li>`).join('')}`).join('')
        || '<li class="map-empty">No trek matches the finder\'s filters.</li>';
    $('#mapCount').textContent = `${list.length} trek${list.length === 1 ? '' : 's'} on the map`;

    if (state.region !== mapState.region) {
        mapState.region = state.region;
        const area = state.region === 'all' ? TREKS : TREKS.filter(t => t.area === state.region);
        fitMapTo(area);
        setMapCaption(state.region === 'all'
            ? `${TREKS.length} treks across ${AREA_ORDER.length} regions. Pick a region to zoom in, or click a pin for the trek.`
            : `${state.region}: ${AREAS[state.region]}`);
    }
}

function fitMapTo(treks, maxZoom = 9) {
    const map = mapState.map;
    if (!map || !treks.length) return;
    const bounds = window.L.latLngBounds(treks.map(t => [t.lat, t.lng]));
    if (mapState.user && state.sort === 'distance') bounds.extend(mapState.user.getLatLng());
    if (M) map.flyToBounds(bounds, { padding: [40, 40], maxZoom, duration: 1.1 });
    else map.fitBounds(bounds, { padding: [40, 40], maxZoom, animate: false });
}

function selectTrekInList(id) {
    mapState.selected = id;
    $$('#mapList button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
    const t = byId(id);
    setMapCaption(`${t.name}: ${t.days} day${t.days > 1 ? 's' : ''} from ${t.base}, ${t.region}, ${t.area}. Highest point ${fmt(t.maxAlt)} m.`);
}

function showTrekOnMap(trek, scroll = true) {
    selectTrekInList(trek.id);
    if (scroll) $('#map').scrollIntoView();
    const map = mapState.map;
    if (map) {
        const marker = mapState.markers.get(trek.id);
        if (!map.hasLayer(marker)) marker.addTo(map); // show it even if the filters hide it
        const go = () => marker.openPopup();
        if (M) {
            map.once('moveend', go);
            map.flyTo([trek.lat, trek.lng], 10, { duration: 1.4 });
        } else {
            map.setView([trek.lat, trek.lng], 10, { animate: false });
            go();
        }
    } else {
        $$('.s-pin').forEach(g => g.classList.toggle('active', g.dataset.id === trek.id));
        const pin = $(`.s-pin[data-id="${trek.id}"]`);
        pin?.parentNode.appendChild(pin); // draw on top
        if (M && pin) animateIn(pin.querySelector('.halo'), { scale: [1, 2.2, 1] }, { duration: 0.8 });
    }
}

function showUserOnMap(pos) {
    const map = mapState.map;
    if (!map) return;
    if (mapState.user) mapState.user.remove();
    mapState.user = window.L.circleMarker([pos.lat, pos.lng], {
        radius: 9, color: '#fff', weight: 3, fillColor: '#2c7be5', fillOpacity: 1
    }).bindTooltip('You are here', { direction: 'top', permanent: false }).addTo(map);
    const nearest = [...TREKS].sort((a, b) => distanceKm(pos, a) - distanceKm(pos, b)).slice(0, 4);
    fitMapTo(nearest, 8);
}

/* ======================================================================
   Near me
   ====================================================================== */

function showLocationMessage(text) {
    els.locationMessage.textContent = text;
    els.locationMessage.hidden = !text;
}

function setNearMeBusy(busy) {
    $$('.js-near-me').forEach(btn => {
        btn.dataset.label ??= btn.innerHTML;
        btn.disabled = busy;
        btn.innerHTML = busy ? '<i class="bi bi-hourglass-split" aria-hidden="true"></i><span class="hide-sm"> Locating…</span>' : btn.dataset.label;
    });
}

function nearMe() {
    showLocationMessage('');
    if (!('geolocation' in navigator) || !window.isSecureContext) {
        showLocationMessage('Your browser can\'t share your location on this page. "Near me" needs a secure (https) address.');
        $('#treks').scrollIntoView();
        return;
    }
    setNearMeBusy(true);
    navigator.geolocation.getCurrentPosition(pos => {
        setNearMeBusy(false);
        state.userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const opt = $('option[value="distance"]', els.sort);
        opt.disabled = false;
        opt.textContent = 'Nearest first';
        els.sort.value = 'distance';
        readFinder();
        renderFinder();
        showUserOnMap(state.userPos);
        $('#treks').scrollIntoView();
    }, err => {
        setNearMeBusy(false);
        showLocationMessage(err.code === err.PERMISSION_DENIED
            ? 'Location access is blocked. Allow it in your browser settings to sort treks by distance.'
            : 'We couldn\'t find your location. Please try again.');
        $('#treks').scrollIntoView();
    }, { timeout: 10000, maximumAge: 300000 });
}

/* ======================================================================
   Trek details dialog
   ====================================================================== */

const dlg = $('#trekDialog');
let returnFocus = null;
let currentTrek = null;

function packList(t) {
    let items = [...PACK_BASE];
    if (t.maxAlt >= 3600) items = items.concat(PACK_HIGH);
    if (t.maxAlt >= 4000 || t.difficulty === 'hard') items = items.concat(PACK_SNOW);
    return items;
}

function renderPack(t) {
    const done = new Set(state.packed[t.id] || []);
    const items = packList(t);
    $('#dlgPack').innerHTML = items.map((item, i) => `
        <li><label><input type="checkbox" id="pack-${t.id}-${i}" data-item="${escapeHtml(item)}" ${done.has(item) ? 'checked' : ''}>
        <span>${escapeHtml(item)}</span></label></li>`).join('');
    updatePackProgress(t);
}

function updatePackProgress(t) {
    const total = packList(t).length;
    const done = (state.packed[t.id] || []).length;
    $('#packCount').textContent = `${done} of ${total} packed`;
    $('#packBar').style.transform = `scaleX(${total ? done / total : 0})`;
}

function paintDialogFav(t) {
    const fav = state.favourites.has(t.id);
    const btn = $('#dlgFav');
    btn.innerHTML = `<i class="bi bi-heart${fav ? '-fill' : ''}" aria-hidden="true" style="color:var(--signal)"></i> ${fav ? 'Saved' : 'Save trek'}`;
    btn.setAttribute('aria-pressed', fav);
}

function openTrek(t, opener) {
    currentTrek = t;
    returnFocus = opener || document.activeElement;
    $('#dlgArt').innerHTML = trekArt(t, { w: 760, h: 332 });
    const pill = $('#dlgDifficulty');
    pill.className = `pill ${t.difficulty}`;
    pill.textContent = DIFF_LABEL[t.difficulty];
    $('#dlgTitle').textContent = t.name;
    $('#dlgRegion').textContent = `${t.region}, ${t.area} · trailhead: ${t.base}`;
    $('#dlgStats').innerHTML = [
        ['High point', `${fmt(t.maxAlt)} m`],
        ['Days', t.days],
        ['Distance', `~${t.km} km`],
        ['Best', monthRange(t.months)]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('#dlgSummary').textContent = t.summary;
    const ams = $('#dlgAms');
    ams.hidden = t.maxAlt < 3000;
    ams.textContent = `This trek climbs to ${fmt(t.maxAlt)} m. Go up slowly, drink plenty of water and turn back if headache or nausea get worse.`;
    $('#dlgRoute').innerHTML = t.route.map(s => `<li>${escapeHtml(s)}</li>`).join('');
    $('#dlgSeason').innerHTML = seasonStrip(t.months, true);
    $('#dlgPermit').textContent = `${AREAS[t.area]} Rules change, so check the latest before you travel.`;
    $('#dlgDirections').href = mapLinkUrl(t.mapQuery);
    paintDialogFav(t);
    renderPack(t);

    dlg.showModal();
    dlg.scrollTop = 0;
    if (M) {
        animateIn(dlg, { opacity: [0, 1], scale: [0.94, 1], y: [24, 0] }, { type: 'spring', stiffness: 300, damping: 26 });
        animateIn($$('#dlgRoute li'), { opacity: [0, 1], x: [-14, 0] }, { delay: M.stagger(0.07, { startDelay: 0.2 }), duration: 0.35 });
        animateIn($$('#dlgStats div'), { opacity: [0, 1], y: [12, 0] }, { delay: M.stagger(0.05, { startDelay: 0.1 }), duration: 0.35 });
    }
}

function closeTrek() {
    if (!dlg.open) return;
    dlg.close();
}

function bindDialog() {
    $('#dlgClose').addEventListener('click', closeTrek);
    dlg.addEventListener('click', e => { if (e.target === dlg) closeTrek(); });
    dlg.addEventListener('close', () => {
        if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
    });
    $('#dlgFav').addEventListener('click', () => {
        toggleFavourite(currentTrek.id);
        paintDialogFav(currentTrek);
        renderFinder();
    });
    $('#dlgMap').addEventListener('click', () => {
        const t = currentTrek;
        returnFocus = null;
        closeTrek();
        showTrekOnMap(t);
    });
    $('#dlgPack').addEventListener('change', e => {
        const box = e.target;
        const t = currentTrek;
        const done = new Set(state.packed[t.id] || []);
        if (box.checked) done.add(box.dataset.item); else done.delete(box.dataset.item);
        state.packed[t.id] = [...done];
        storageSet('tt-packed', state.packed);
        updatePackProgress(t);
    });
}

/* ======================================================================
   Page motion: hero parallax, counters, reveals, scroll progress, altimeter
   ====================================================================== */

function fillHeroStats() {
    const stats = { statTreks: TREKS.length, statHigh: MAX_ALT, statRegions: AREA_ORDER.length };
    Object.entries(stats).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.dataset.to = value;
        el.textContent = fmt(value);
    });
}

function setupHero() {
    const hero = $('#hero');
    const layers = $$('.hero-scene .layer');
    if (!M) return;

    let scrollY = 0, px = 0, py = 0;
    const apply = () => {
        layers.forEach(l => {
            const d = Number(l.dataset.depth);
            l.style.transform = `translate(${(px * d * 60).toFixed(1)}px, ${(scrollY * d * 260 + py * d * 20).toFixed(1)}px)`;
        });
    };
    M.scroll(progress => { scrollY = progress; apply(); }, { target: hero, offset: ['start start', 'end start'] });
    if (window.matchMedia('(hover: hover)').matches) {
        hero.addEventListener('pointermove', e => {
            const r = hero.getBoundingClientRect();
            const tx = (e.clientX - r.left) / r.width - 0.5;
            const ty = (e.clientY - r.top) / r.height - 0.5;
            M.animate(px, tx, { duration: 0.8, ease: 'easeOut', onUpdate: v => { px = v; apply(); } });
            M.animate(py, ty, { duration: 0.8, ease: 'easeOut', onUpdate: v => { py = v; apply(); } });
        });
    }

    // Count the hero stats up from zero.
    $$('.hero .count').forEach(el => {
        const to = Number(el.dataset.to);
        el.textContent = '0';
        M.animate(0, to, { duration: 1.8, delay: 1, ease: EASE, onUpdate: v => { el.textContent = fmt(v); } });
    });
}

function setupReveals() {
    if (!M) return;
    M.inView('.section-head, .finder, .chart-tabs, .chart-wrap, .season-panel, .quiz, .note, .area-chips, .map-layout, .host-inner', el => {
        animateIn(el, { opacity: [0, 1], y: [36, 0] }, { duration: 0.8 });
    }, { amount: 0.15 });
}

function setupScrollProgress() {
    const bar = $('.scroll-progress');
    const value = $('#altimeterValue');
    const low = 1000, high = MAX_ALT;
    const update = p => {
        bar.style.transform = `scaleX(${p})`;
        value.textContent = fmt(low + (high - low) * p);
    };
    if (M) {
        M.scroll(update);
    } else {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - innerHeight;
            update(max > 0 ? scrollY / max : 0);
        };
        addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }
}

function setupNav() {
    const nav = $('#mainNav');
    const toggle = $('#menuToggle');
    const setOpen = open => {
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open);
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        toggle.innerHTML = `<i class="bi bi-${open ? 'x-lg' : 'list'}" aria-hidden="true"></i>`;
        if (open && M) animateIn($$('a', nav), { opacity: [0, 1], x: [-10, 0] }, { delay: M.stagger(0.04), duration: 0.3 });
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); } });

    // Highlight the section you're reading.
    const links = $$('a', nav);
    const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
}

/* ======================================================================
   Start
   ====================================================================== */

fillFinderOptions();
readFinder();
bindFinder();
initMap();
renderFinder();
renderChartTabs();
renderChart();
renderMonths();
bindQuiz();
bindDialog();
fillHeroStats();
setupHero();
setupReveals();
setupScrollProgress();
setupNav();
$$('.js-near-me').forEach(b => b.addEventListener('click', nearMe));
