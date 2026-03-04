
        // Enhanced State data with districts and attractions
        const statesData = [
            {
                name: "Tamil Nadu",
                description: "Land of ancient temples, rich culture, and beautiful hill stations. Tamil Nadu boasts a rich cultural heritage dating back thousands of years.",
                image: "tamilnadu.webp",
                districts: [
                    {
                        name: "Chennai",
                        // image: "madras.jpg",
                          "image": "madras.jpg",
"imageStyle": {
    "maxWidth": "100%",
    "height": "auto",
    "objectFit": "contain",
    "borderRadius": "12px",
    "margin": "1 auto",
    "display": "block"
},
                attractions: ["Marina Beach", "Kapaleeshwarar Temple", "San Thome Basilica", "Government Museum"],
                        description: "Chennai, the capital of Tamil Nadu, is a bustling metropolis that beautifully blends tradition and modernity. Known as the 'Gateway to South India', it's famous for its Marina Beach, temples, and filter coffee.",
                        bestTime: "November to February",
                        famousFor: "Beaches, temples, Carnatic music, filter coffee",
                        languages: "Tamil, English",
                        airport: "Chennai International Airport",
                        airportDistance: "7 km from city center",
                        railwayStations: "Chennai Central, Chennai Egmore",
                        gallery: [
                            "chennai gallery1.jpg",
                            "Kapaleeshwarar Temple 🙏🛕🍃__📍Mylapore Chennai Tamilnadu__Please do Follow _akhilkunnathsekharan for more chennai stories 🙏__Comment your fav _6.jpg",
                            "📍Government Museum Chennai__The Government Museum_ Chennai_ or the Madras Museum_ is a museum of human history and culture located in the Government Mus_1.jpg",
                            "_haveyoubeenhere __Day 02 - Guindy National Park__One of the smallest national parks_ the Guindy Park was originally a game reserve measuring over 500 hect_1.jpg"

                        ],
                        attractionsDetails: [
                            {
                                name: "Marina Beach",
                                image: "marina.jpeg",
                                description: "Marina Beach is a natural urban beach along the Bay of Bengal. It's the longest natural urban beach in the country and the second longest in the world."
                            },
                            {
                                name: "Kapaleeshwarar Temple",
                                image: "kapaleshwar temple.jpg",
                                description: "A temple of Shiva located in Mylapore. The temple's form dates back to the 7th century CE but was rebuilt in the 16th century by the Vijayanagar kings."
                            },
                            {
                                name: "San Thome Basilica",
                                image: "Standing tall in Chennai_ the Santhome Basilica is a sacred site built over the tomb of St. Thomas_ one of the twelve apostles of Jesus. A blend of histor_1.webp",
                                description: "A Roman Catholic minor basilica built over the tomb of Saint Thomas, one of the twelve apostles of Jesus. It's an important pilgrimage site for Christians."
                            }
                        ]
                    },
                   
                    {
    name: "Ariyalur",
    image: "ariyalur.jpg",
    attractions: ["Gangaikonda Cholapuram", "Karaivetti Bird Sanctuary", "Vettakudi-Karaivetti Bird Sanctuary", "Perambalur Fort Ruins"],
    description: "Ariyalur is a historically rich district known for its ancient temples and fossil deposits. It was once part of the Chola empire and houses architectural marvels like the Gangaikonda Cholapuram temple.",
    bestTime: "November to February",
    famousFor: "Gangaikonda Cholapuram, fossil fossils, lime stone industries",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "75 km from Ariyalur",
    railwayStations: "Ariyalur Railway Station",
    gallery: [
        "ariyakur gal-1.jpg",
        "ariyakur gal-2.jpg",
        "ariyakur gal-3 jpg.jpg",
        "ariyakur gal-4 jpg.jpg"

         
    ],
    attractionsDetails: [
        {
            name: "Gangaikonda Cholapuram",
            image: "Gangaikonda Cholapuram.jpg",
            description: "Built by Rajendra Chola I in the 11th century, this grand temple resembles the Brihadeeswarar Temple in Thanjavur and is a UNESCO World Heritage Site. It showcases Chola architecture at its finest."
        },
        {
            name: "Karaivetti Bird Sanctuary",
            image: "Karaivetti Bird Sanctuary.jpg",
            description: "A protected area and popular bird sanctuary in Ariyalur, known for hosting thousands of migratory birds during the winter season."
        },
        {
            name: "Ariyalur Fossil Sites",
            image: "fissil sites.jpg",
            description: "The region is famous for Cretaceous-period fossils and marine life impressions, attracting researchers and tourists interested in paleontology."
        }
    ]
},
{
    name: "Kanyakumari",
    image: "kany2.jpg",
    attractions: ["Vivekananda Rock Memorial", "Thiruvalluvar Statue", "Kanyakumari Beach", "Suchindram Temple"],
    description: "Kanyakumari, the southernmost tip of India, is where the Arabian Sea, Bay of Bengal, and Indian Ocean meet. It's a spiritual and scenic destination famous for sunrise, sunset, and cultural heritage.",
    bestTime: "October to March",
    famousFor: "Sunrise/sunset views, Vivekananda Rock, confluence of seas",
    languages: "Tamil, English",
    airport: "Trivandrum International Airport",
    airportDistance: "90 km from Kanyakumari",
    railwayStations: "Kanyakumari Railway Station",
    gallery: [
       "kanyakumari gallery-1.jpg",
       "kanyakumari gallery-2.jpg",
       "kanyakumari gallery-3.jpg",
       "kanyakumari gallery-4.jpg"
        ],
    attractionsDetails: [
        {
            name: "Vivekananda Rock Memorial",
            image: "Vivekananda Rock Memorial.jpg",
            description: "A sacred monument built in honor of Swami Vivekananda, located on a rock island. It symbolizes peace, meditation, and Indian spirituality."
        },
        {
            name: "Thiruvalluvar Statue",
            image: "kany2.jpg",
            description: "A towering 133-foot statue of the Tamil poet-saint Thiruvalluvar, symbolizing the 133 chapters of the Thirukkural."
        },
        {
            name: "Kanyakumari Beach",
            image: "Kanyakumari Beach.jpg",
            description: "The only beach in India where you can witness both sunrise and sunset over the ocean, framed by rocks and temples."
        },
        {
            name: "Suchindram Temple",
            image: "Suchindram Temple.jpg",
            description: "A unique temple dedicated to the Trimurti — Brahma, Vishnu, and Shiva. Famous for its intricate stone carvings and musical pillars."
        }
    ]
},
{
    name: "Chengalpattu",
    image: "Chengalpattu.png",
    attractions: ["Vedanthangal Bird Sanctuary", "Mahabalipuram", "Chengalpattu Lake", "Thirukalukundram Temple"],
    description: "Chengalpattu is a fast-developing district in Tamil Nadu known for its proximity to Chennai and historic sites like Mahabalipuram. It blends nature, heritage, and modern growth.",
    bestTime: "November to February",
    famousFor: "Bird sanctuary, Mahabalipuram temples, scenic lake",
    languages: "Tamil, English",
    airport: "Chennai International Airport",
    airportDistance: "40 km from Chengalpattu",
    railwayStations: "Chengalpattu Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/b6/Vedanthangal_Bird_Sanctuary_Birds.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e3/Mahabalipuram_Shore_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Chengalpattu_Lake.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e1/Vedanthangal_bird_sanctuary_view.jpg"
    ],
    attractionsDetails: [
        {
            name: "Vedanthangal Bird Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Vedanthangal_Bird_Sanctuary_Birds.jpg",
            description: "One of the oldest bird sanctuaries in India, Vedanthangal hosts thousands of migratory birds every year, including pelicans, herons, and egrets."
        },
        {
            name: "Mahabalipuram",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Mahabalipuram_Shore_Temple.jpg",
            description: "A UNESCO World Heritage site famous for its rock-cut temples and sculptures dating back to the Pallava dynasty. The Shore Temple and Five Rathas are architectural marvels."
        },
        {
            name: "Chengalpattu Lake",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Chengalpattu_Lake.jpg",
            description: "A large scenic lake offering a peaceful environment and a great spot for birdwatching and relaxation near the town."
        }
    ]
},
{
    name: "Kallakurichi",
    image: "sunset-mountains.jpg",
    attractions: ["Kalvarayan Hills", "Chinna Salem Fort", "Veeratteswarar Temple", "Periya Mariamman Temple"],
    description: "Kallakurichi is a scenic and culturally significant district in Tamil Nadu, known for its forested hills, tribal communities, and ancient temples. It is a gateway to the Eastern Ghats with nature and heritage blended together.",
    bestTime: "October to February",
    famousFor: "Kalvarayan Hills, agriculture, tribal culture",
    languages: "Tamil, English",
    airport: "Puducherry Airport",
    airportDistance: "110 km from Kallakurichi",
    railwayStations: "Chinna Salem Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/Kalvarayan_Hills.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6d/Kallakurichi_view.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tamilnadu_landscape.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/21/Indian_Tribal_Kids.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kalvarayan Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Kalvarayan_Hills.jpg",
            description: "A beautiful hill range that is part of the Eastern Ghats, ideal for nature lovers, trekkers, and those interested in exploring tribal cultures and waterfalls."
        },
        {
            name: "Chinna Salem Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Kallakurichi_view.jpg",
            description: "An old and historically significant fort that offers insights into the region’s strategic and colonial past."
        },
        {
            name: "Veeratteswarar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tamilnadu_landscape.jpg",
            description: "An ancient Shiva temple known for its unique architectural style and spiritual significance in the region."
        }
    ]
},
{
    name: "Kancheepuram",
    image: "kanchipuram.webp",
    attractions: ["Kailasanathar Temple", "Ekambareswarar Temple", "Kanchi Kamakshi Temple", "Varadharaja Perumal Temple"],
    description: "Kancheepuram, also known as the 'City of Thousand Temples', is one of the oldest and most sacred cities in India. It is famed for its Dravidian-style temples and exquisite silk sarees.",
    bestTime: "October to March",
    famousFor: "Silk sarees, ancient temples, religious tourism",
    languages: "Tamil, English",
    airport: "Chennai International Airport",
    airportDistance: "75 km from Kancheepuram",
    railwayStations: "Kanchipuram Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/3b/Kailasanathar_Temple_Kanchipuram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/aa/Ekambareswarar_temple_gopuram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/45/Kamakshi_Amman_Temple%2C_Kanchipuram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/Varadharaja_Perumal_Temple_Gopuram.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kailasanathar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Kailasanathar_Temple_Kanchipuram.jpg",
            description: "Built in the 8th century by the Pallava dynasty, this temple is the oldest structure in Kanchipuram and a fine example of early Dravidian architecture."
        },
        {
            name: "Ekambareswarar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Ekambareswarar_temple_gopuram.jpg",
            description: "One of the Pancha Bhoota Stalas representing the element Earth, this temple dedicated to Lord Shiva is known for its towering gopuram and sacred mango tree."
        },
        {
            name: "Kanchi Kamakshi Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/45/Kamakshi_Amman_Temple%2C_Kanchipuram.jpg",
            description: "A famous temple dedicated to Goddess Kamakshi, the divine mother. It is one of the 51 Shakti Peethas and a key pilgrimage site for Hindus."
        }
    ]
},
{
    name: "Karur",
    image: "karur.jpg",
    attractions: ["Pasupathieswarer Temple", "Mayanur Barrage", "Kalyana Venkataramana Swamy Temple", "Sri Kalyana Pasupatheswarar Temple"],
    description: "Karur is an ancient city situated on the banks of the River Amaravathi, known for its historical significance and thriving textile industries. It was once a flourishing trade center during the Sangam era.",
    bestTime: "November to February",
    famousFor: "Textile exports, temples, bus body building",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "90 km from Karur",
    railwayStations: "Karur Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/3e/Pasupatheeswarar_Temple%2C_Karur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ed/Karur_Municipal_Office.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/55/Karur_Kalyana_Venkataramana_Swamy_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Mayanur_barrage.jpg"
    ],
    attractionsDetails: [
        {
            name: "Pasupathieswarer Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Pasupatheeswarar_Temple%2C_Karur.jpg",
            description: "An ancient Shiva temple located in the heart of Karur, believed to be over 2000 years old. It features intricate carvings and rich religious significance."
        },
        {
            name: "Mayanur Barrage",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Mayanur_barrage.jpg",
            description: "A major dam across the River Cauvery, offering beautiful scenery and serving as a key irrigation structure in the region."
        },
        {
            name: "Kalyana Venkataramana Swamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/55/Karur_Kalyana_Venkataramana_Swamy_Temple.jpg",
            description: "A beautiful temple dedicated to Lord Vishnu, known for its festivals and peaceful ambience."
        }
    ]
},
{
    name: "Dharmapuri",
    image: "dharmaouri.jpg",
    attractions: ["Hogenakkal Falls", "Theerthamalai Temple", "Adhiyamankottai Fort", "Hanuman Theertham"],
    description: "Dharmapuri is a scenic district in Tamil Nadu known for its lush forests, hilly terrain, and the majestic Hogenakkal Falls. It is one of the oldest inhabited regions of South India.",
    bestTime: "October to March",
    famousFor: "Hogenakkal Falls, mangoes, medicinal baths",
    languages: "Tamil, Telugu, English",
    airport: "Kempegowda International Airport, Bengaluru",
    airportDistance: "145 km from Dharmapuri",
    railwayStations: "Dharmapuri Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/b4/Hogenakkal_Falls_Dharmapuri.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3b/Theerthamalai_Temple_Dharmapuri.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Hogenakkal_Coracles.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/18/Dharmapuri_Scenic.jpg"
    ],
    attractionsDetails: [
        {
            name: "Hogenakkal Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Hogenakkal_Falls_Dharmapuri.jpg",
            description: "Often referred to as the 'Niagara of India', Hogenakkal Falls is a major tourist attraction offering coracle rides and medicinal baths in the river."
        },
        {
            name: "Theerthamalai Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Theerthamalai_Temple_Dharmapuri.jpg",
            description: "A sacred temple located on a hill, known for its natural spring that flows throughout the year and is believed to have healing powers."
        },
        {
            name: "Adhiyamankottai Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Hogenakkal_Coracles.jpg",
            description: "An ancient fort and archaeological site, offering a glimpse into Dharmapuri’s rich history and strategic importance during earlier dynasties."
        }
    ]
},
{
    name: "Dindigul",
    image: "Dindigul.webp",
    attractions: ["Dindigul Fort", "Sirumalai Hills", "Thadikombu Perumal Temple", "Kodaikanal"],
    description: "Dindigul is a historic and culturally rich district in Tamil Nadu, known for its fort, pleasant hill stations, and the world-famous Dindigul locks and biryani.",
    bestTime: "October to March",
    famousFor: "Dindigul locks, biryani, Sirumalai hills, Kodaikanal",
    languages: "Tamil, English",
    airport: "Madurai International Airport",
    airportDistance: "70 km from Dindigul",
    railwayStations: "Dindigul Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Dindigul_fort_view.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/63/Sirumalai_Hills.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/01/Kodaikanal_valley.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/72/Thadikombu_Perumal_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Dindigul Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Dindigul_fort_view.jpg",
            description: "Built by Madurai Nayaks in the 17th century, the fort is located atop a rock hill and offers panoramic views of the city."
        },
        {
            name: "Sirumalai Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/63/Sirumalai_Hills.jpg",
            description: "A peaceful hill range near Dindigul, popular for trekking, natural beauty, and a pleasant climate year-round."
        },
        {
            name: "Thadikombu Perumal Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/72/Thadikombu_Perumal_Temple.jpg",
            description: "A beautiful temple dedicated to Lord Vishnu, known for its grand architecture and vibrant annual festivals."
        }
    ]
},
{
    name: "Erode",
    image: "aerial-drone-view-chisinau-sunset-moldova.jpg",
    attractions: ["Bhavani Sangameswarar Temple", "Vellode Bird Sanctuary", "Kodiveri Dam", "Periyar Memorial House"],
    description: "Erode is a major textile and turmeric hub in Tamil Nadu, located on the banks of the River Cauvery. It has a rich cultural heritage and a growing industrial presence.",
    bestTime: "November to February",
    famousFor: "Textiles, turmeric, ghee, Bhavani sarees",
    languages: "Tamil, English",
    airport: "Coimbatore International Airport",
    airportDistance: "90 km from Erode",
    railwayStations: "Erode Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/41/Bhavani_Sangameshwarar_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Kodiveri_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/67/Vellode_Bird_Sanctuary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/94/Periyar_E_V_Ramasamy_house.jpg"
    ],
    attractionsDetails: [
        {
            name: "Bhavani Sangameswarar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/41/Bhavani_Sangameshwarar_Temple.jpg",
            description: "Located at the confluence of Bhavani and Cauvery rivers, this ancient temple is dedicated to Lord Shiva and is a popular pilgrimage site."
        },
        {
            name: "Vellode Bird Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/67/Vellode_Bird_Sanctuary.jpg",
            description: "A peaceful sanctuary home to various migratory and native bird species, making it a favorite spot for birdwatchers and nature lovers."
        },
        {
            name: "Kodiveri Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Kodiveri_Dam.jpg",
            description: "A scenic dam built on the Bhavani River, popular for its natural surroundings, waterfalls, and boating activities."
        }
    ]
},
{
    name: "Namakkal",
    image: "Namakkal.jpg",
    attractions: ["Namakkal Fort", "Anjaneyar Temple", "Kolli Hills", "Namagiri Thayar Temple"],
    description: "Namakkal is a district rich in heritage and natural beauty, famous for its rock fort, ancient temples, and the scenic Kolli Hills. It is also a prominent poultry and transport hub in Tamil Nadu.",
    bestTime: "November to February",
    famousFor: "Anjaneyar Temple, Kolli Hills, poultry industry",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "95 km from Namakkal",
    railwayStations: "Namakkal Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/06/Namakkal_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/34/Namakkal_Anjaneyar_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e0/Kolli_Hills_Hairpin_Bends.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/c9/Namagiri_Thayar_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Namakkal Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/06/Namakkal_Fort.jpg",
            description: "Built in the 17th century on a monolithic rock, this fort offers panoramic views of the city and is a testament to Namakkal's strategic importance."
        },
        {
            name: "Anjaneyar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Namakkal_Anjaneyar_Temple.jpg",
            description: "Famous for housing one of the tallest Hanuman statues in India (18 feet), this temple draws thousands of devotees year-round."
        },
        {
            name: "Kolli Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Kolli_Hills_Hairpin_Bends.jpg",
            description: "A serene hill station with waterfalls, hairpin bends, and trekking spots, known for the Arapaleeswarar Temple and scenic beauty."
        }
    ]
},
{
    name: "Nagapattinam",
    image: "Nagapattinam.jpg",
    attractions: ["Velankanni Church", "Nagore Dargah", "Soundararajaperumal Temple", "Kodikkarai (Point Calimere)"],
    description: "Nagapattinam is a coastal district of Tamil Nadu with religious and ecological significance. It is known for the Velankanni Church, Nagore Dargah, and its protected coastal wildlife.",
    bestTime: "November to February",
    famousFor: "Velankanni pilgrimage, coastal temples, Point Calimere sanctuary",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "145 km from Nagapattinam",
    railwayStations: "Nagapattinam Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Velankanni_Church.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Nagore_Dargah.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e2/Soundararajaperumal_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Point_Calimere_Wildlife.jpg"
    ],
    attractionsDetails: [
        {
            name: "Velankanni Church",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Velankanni_Church.jpg",
            description: "One of the most visited Christian pilgrimage sites in India, this Basilica of Our Lady of Good Health is revered for miracles and faith."
        },
        {
            name: "Nagore Dargah",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Nagore_Dargah.jpg",
            description: "A prominent Islamic pilgrimage site in South India, this 16th-century dargah is visited by people of all faiths for blessings and healing."
        },
        {
            name: "Point Calimere (Kodikkarai)",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Point_Calimere_Wildlife.jpg",
            description: "A wildlife and bird sanctuary known for flamingos, blackbuck, and mangrove forests, offering a rich coastal ecosystem for eco-tourists."
        }
    ]
},
{
    name: "Nilgiris (Ooty)",
    image: "Ooty-min.jpg",
    attractions: ["Botanical Garden", "Ooty Lake", "Doddabetta Peak", "Nilgiri Mountain Railway"],
    description: "The Nilgiris, also known as the 'Blue Mountains', are home to Ooty — the Queen of Hill Stations. Known for tea plantations, cool climate, and colonial-era charm, it's a favorite among nature lovers.",
    bestTime: "April to June and September to November",
    famousFor: "Tea, cool climate, tourism, mountain train",
    languages: "Tamil, English, Badaga",
    airport: "Coimbatore International Airport",
    airportDistance: "90 km from Ooty",
    railwayStations: "Udhagamandalam (Ooty) Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/8/80/Ooty_Botanical_Garden.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/Ooty_Lake.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/ff/Doddabetta_Peak_view.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Nilgiri_Mountain_Railway.jpg"
    ],
    attractionsDetails: [
        {
            name: "Botanical Garden",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/80/Ooty_Botanical_Garden.jpg",
            description: "Spread over 55 acres, this garden features rare trees, colorful flowers, and a 20-million-year-old fossil tree."
        },
        {
            name: "Ooty Lake",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Ooty_Lake.jpg",
            description: "A serene artificial lake perfect for boating, surrounded by eucalyptus trees and scenic views."
        },
        {
            name: "Nilgiri Mountain Railway",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Nilgiri_Mountain_Railway.jpg",
            description: "A UNESCO World Heritage site, this toy train ride offers breathtaking views of the hills and valleys through tunnels and bridges."
        }
    ]
},
{
    name: "Perambalur",
    image: "Perambalur-1024x768.jpg",
    attractions: ["Ranjankudi Fort", "Sathanur Reservoir", "Siruvachur Mathurakali Amman Temple"],
    description: "Perambalur is a centrally located district in Tamil Nadu known for its agricultural land, limestone reserves, and historical Ranjankudi Fort. It is one of the youngest districts in the state.",
    bestTime: "November to February",
    famousFor: "Agriculture, limestone, historical fort",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "60 km from Perambalur",
    railwayStations: "Ariyalur Railway Station (nearest major station)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/d/d6/Ranjankudi_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bf/Siruvachur_Mathurakali_Amman.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a2/Perambalur_farmland.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1c/Sathanur_Reservoir_TN.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ranjankudi Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Ranjankudi_Fort.jpg",
            description: "A 17th-century fort built during the Nawab period, it played a role in the Carnatic Wars and offers scenic views and historical insights."
        },
        {
            name: "Siruvachur Mathurakali Amman Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Siruvachur_Mathurakali_Amman.jpg",
            description: "An ancient and powerful temple open only on specific days, attracting devotees from across Tamil Nadu."
        },
        {
            name: "Sathanur Reservoir",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Sathanur_Reservoir_TN.jpg",
            description: "A nearby reservoir area that supports irrigation and serves as a serene retreat for local visitors."
        }
    ]
},
{
    name: "Pudukkottai",
    image: "Pudukkottai.jpg",
    attractions: ["Thirumayam Fort", "Avudaiyarkoil Temple", "Sittanavasal Caves", "Brahadambal Temple"],
    description: "Pudukkottai is rich in archaeological and architectural heritage, known for rock-cut temples, forts, and prehistoric cave paintings. It was once a princely state during British India.",
    bestTime: "November to February",
    famousFor: "Forts, cave temples, ancient architecture",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "50 km from Pudukkottai",
    railwayStations: "Pudukkottai Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/13/Thirumayam_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b2/Avudaiyarkoil_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/13/Sittanavasal_Cave.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6d/Brahadambal_Temple_Pudukkottai.jpg"
    ],
    attractionsDetails: [
        {
            name: "Thirumayam Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/13/Thirumayam_Fort.jpg",
            description: "Built in the 17th century, this large fort is a blend of history and religious significance with rock-cut shrines and panoramic hilltop views."
        },
        {
            name: "Avudaiyarkoil Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Avudaiyarkoil_Temple.jpg",
            description: "A unique temple with intricate stone carvings, known for having no idol in the sanctum — representing the formless Shiva."
        },
        {
            name: "Sittanavasal Caves",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/13/Sittanavasal_Cave.jpg",
            description: "A rock-cut Jain monastery with murals dating back to the 7th century, this site is a rare combination of natural and historical wonder."
        }
    ]
},
{
    name: "Ramanathapuram",
    image: "Ramanathapuram.jpg",
    attractions: ["Rameswaram", "Ramanathaswamy Temple", "Pamban Bridge", "Devipattinam Navagraha Temple"],
    description: "Ramanathapuram, home to the island town of Rameswaram, is a spiritually and historically significant coastal district. It is one of the Char Dham pilgrimage sites and a hub for marine tourism.",
    bestTime: "October to March",
    famousFor: "Rameswaram temple, Pamban Bridge, pilgrimage",
    languages: "Tamil, English",
    airport: "Madurai International Airport",
    airportDistance: "170 km from Ramanathapuram / 180 km from Rameswaram",
    railwayStations: "Ramanathapuram, Rameswaram Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1a/Ramanathaswamy_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/9d/Pamban_Bridge.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d6/Rameswaram_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3e/Navagraha_Temple_Devipattinam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ramanathaswamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Ramanathaswamy_Temple.jpg",
            description: "One of the holiest Shiva temples in India, it is famous for its massive corridor — the longest of any Hindu temple in the world."
        },
        {
            name: "Pamban Bridge",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Pamban_Bridge.jpg",
            description: "India’s first sea bridge, it connects the mainland with Rameswaram Island and is an engineering marvel offering stunning sea views."
        },
        {
            name: "Devipattinam Navagraha Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Navagraha_Temple_Devipattinam.jpg",
            description: "A rare temple where the Navagrahas (nine celestial bodies) are worshipped in the sea. It’s believed to be visited by Lord Rama before his Lanka journey."
        }
    ]
},
{
    name: "Ranipet",
    image: "Ranipet.jpg",
    attractions: ["Amirthi Zoological Park", "Jalakandeswarar Temple", "Delhi Gate Arcot", "Vallimalai Subramanyar Temple"],
    description: "Ranipet, recently carved out from Vellore, is an emerging industrial hub known for leather exports and historic sites. It blends heritage, industry, and nature.",
    bestTime: "November to February",
    famousFor: "Leather industry, historical monuments, zoological park",
    languages: "Tamil, English",
    airport: "Chennai International Airport",
    airportDistance: "100 km from Ranipet",
    railwayStations: "Walajah Road Junction, Ranipet Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Amirthi_Zoological_Park_Vellore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/Jalakandeswarar_Temple_Vellore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/Delhi_Gate_Arcot.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8a/Vallimalai_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Amirthi Zoological Park",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Amirthi_Zoological_Park_Vellore.jpg",
            description: "A scenic forest zoo and picnic spot known for waterfalls, trekking paths, and wildlife, especially popular among families and school groups."
        },
        {
            name: "Jalakandeswarar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Jalakandeswarar_Temple_Vellore.jpg",
            description: "A historic temple inside the Vellore Fort, known for its intricate carvings, massive halls, and architectural beauty."
        },
        {
            name: "Delhi Gate, Arcot",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Delhi_Gate_Arcot.jpg",
            description: "A symbol of the historic Arcot region, this ancient gateway was built by the Nawabs of Arcot and witnessed several colonial battles."
        }
    ]
},
{
    name: "Salem",
    image: "Salem.webp",
    attractions: ["Yercaud", "1008 Lingam Temple", "Sugavaneshwarar Temple", "Kiliyur Falls"],
    description: "Salem is a major city in Tamil Nadu known for its steel production, mangoes, and scenic hill station Yercaud. It blends industrial strength with natural charm.",
    bestTime: "October to March",
    famousFor: "Steel, mangoes, Yercaud hills",
    languages: "Tamil, English",
    airport: "Salem Airport",
    airportDistance: "15 km from city center",
    railwayStations: "Salem Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/be/Yercaud_view_point.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5a/1008_Lingam_Temple_Salem.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e1/Sugavaneshwarar_Temple_Salem.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0b/Kiliyur_Falls.jpg"
    ],
    attractionsDetails: [
        {
            name: "Yercaud",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/be/Yercaud_view_point.jpg",
            description: "A serene hill station in the Shevaroy Hills known for its pleasant weather, coffee plantations, and viewpoints like Lady’s Seat and Pagoda Point."
        },
        {
            name: "1008 Lingam Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/1008_Lingam_Temple_Salem.jpg",
            description: "A spiritual site with 1008 Shiva lingams spread across a landscaped hilltop, offering peace and panoramic views."
        },
        {
            name: "Kiliyur Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Kiliyur_Falls.jpg",
            description: "Located near Yercaud, this waterfall cascades down 300 feet and is a popular monsoon destination surrounded by lush greenery."
        }
    ]
},
{
    name: "Sivaganga",
    image: "Sivaganga.jpg",
    attractions: ["Chettinad Mansions", "Pillayarpatti Karpaga Vinayagar Temple", "Sivaganga Palace", "Kundrakudi Murugan Temple"],
    description: "Sivaganga is a culturally rich district known for the opulent Chettinad region, heritage temples, and palatial mansions. It is steeped in history and architecture.",
    bestTime: "November to February",
    famousFor: "Chettinad cuisine, mansions, temples",
    languages: "Tamil, English",
    airport: "Madurai International Airport",
    airportDistance: "55 km from Sivaganga",
    railwayStations: "Sivaganga Railway Station, Karaikudi Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Chettinad_Mansion.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b6/Karpaga_Vinayagar_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0f/Sivaganga_Palace.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Kundrakudi_Murugan_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Chettinad Mansions",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Chettinad_Mansion.jpg",
            description: "Heritage homes built by wealthy Chettiars, featuring Burma teak, Italian tiles, and spacious courtyards. A must-see for architecture lovers."
        },
        {
            name: "Karpaga Vinayagar Temple, Pillayarpatti",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Karpaga_Vinayagar_Temple.jpg",
            description: "A famous rock-cut Ganesha temple with a 6-foot idol carved from a single stone, believed to be over 1600 years old."
        },
        {
            name: "Kundrakudi Murugan Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Kundrakudi_Murugan_Temple.jpg",
            description: "Located on a small hill, this scenic temple is dedicated to Lord Murugan and offers a peaceful spiritual experience."
        }
    ]
},
{
    name: "Tenkasi",
    image: "Tenkasi.webp",
    attractions: ["Kasi Viswanathar Temple", "Courtallam Falls", "Papanasam", "Manimuthar Dam"],
    description: "Tenkasi, known as the 'Varanasi of the South', is a scenic district filled with waterfalls, rivers, and lush hills, blending spiritual significance with natural beauty.",
    bestTime: "June to September (for waterfalls), November to February (for sightseeing)",
    famousFor: "Courtallam waterfalls, Kasi Viswanathar Temple, Western Ghats",
    languages: "Tamil, English",
    airport: "Tuticorin Airport",
    airportDistance: "100 km from Tenkasi",
    railwayStations: "Tenkasi Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f1/Kasi_Viswanathar_Temple_Tenkasi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f9/Courtallam_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4f/Manimuthar_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b8/Papanasam_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kasi Viswanathar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Kasi_Viswanathar_Temple_Tenkasi.jpg",
            description: "A grand temple dedicated to Lord Shiva, known for its majestic gopuram and religious importance, often compared to Kashi in the north."
        },
        {
            name: "Courtallam Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Courtallam_Waterfalls.jpg",
            description: "Famous for medicinal waters, these falls are a popular monsoon retreat with multiple cascades surrounded by greenery."
        },
        {
            name: "Papanasam",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Papanasam_Temple.jpg",
            description: "A sacred site near the Western Ghats with a temple and waterfall believed to wash away sins — hence the name 'Papanasam'."
        }
    ]
},
{
    name: "Thanjavur",
    image: "Thanjavur.webp",
    attractions: ["Brihadeeswarar Temple", "Thanjavur Maratha Palace", "Saraswathi Mahal Library", "Rajaraja Chola Art Gallery"],
    description: "Thanjavur, the cultural capital of Tamil Nadu, is known for its Chola architecture, classical arts, and the UNESCO-listed Brihadeeswarar Temple. It was once the seat of the mighty Chola dynasty.",
    bestTime: "November to February",
    famousFor: "Brihadeeswarar Temple, Tanjore paintings, Carnatic music",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "60 km from Thanjavur",
    railwayStations: "Thanjavur Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Brihadeeswarar_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/34/Thanjavur_Maratha_Palace.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5e/Saraswathi_Mahal_Library.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/RajaRaja_Chola_Art_Gallery.jpg"
    ],
    attractionsDetails: [
        {
            name: "Brihadeeswarar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Brihadeeswarar_Temple.jpg",
            description: "Built by Raja Raja Chola I in the 11th century, this UNESCO World Heritage site is a marvel of Chola architecture and spiritual devotion."
        },
        {
            name: "Thanjavur Maratha Palace",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Thanjavur_Maratha_Palace.jpg",
            description: "A historic palace complex featuring intricate architecture, royal halls, and rich heritage from the Maratha period in Thanjavur."
        },
        {
            name: "Saraswathi Mahal Library",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Saraswathi_Mahal_Library.jpg",
            description: "One of the oldest libraries in Asia, housing thousands of ancient manuscripts in palm leaves and paper on literature, medicine, and art."
        }
    ]
},
{
    name: "Theni",
    image: "Theni.webp",
    attractions: ["Meghamalai", "Vaigai Dam", "Suruli Falls", "Bodi Mettu"],
    description: "Theni is a picturesque district in the Western Ghats known for cardamom estates, tea gardens, and waterfalls. It serves as a tranquil getaway to nature.",
    bestTime: "November to March",
    famousFor: "Cardamom, tea, waterfalls, plantations",
    languages: "Tamil, English",
    airport: "Madurai International Airport",
    airportDistance: "85 km from Theni",
    railwayStations: "Theni Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/a/a4/Meghamalai.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e7/Vaigai_Dam_Theni.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4a/Suruli_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/02/Bodi_Mettu.jpg"
    ],
    attractionsDetails: [
        {
            name: "Meghamalai",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Meghamalai.jpg",
            description: "Also called the 'High Wavy Mountains', this misty hill range is known for its tea estates, wildlife, and cool climate."
        },
        {
            name: "Vaigai Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Vaigai_Dam_Theni.jpg",
            description: "A major dam across the Vaigai River that provides irrigation and power, featuring beautiful parks and fountains for visitors."
        },
        {
            name: "Suruli Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Suruli_Waterfalls.jpg",
            description: "A two-stage waterfall set amidst dense forest, popular for its medicinal value and scenic trekking routes nearby."
        }
    ]
},
{
    name: "Thoothukudi",
    image: "Thoothukudi.webp",
    attractions: ["Our Lady of Snows Basilica", "Tuticorin Beach", "Harbour & Port", "Kalugumalai Jain Caves"],
    description: "Thoothukudi (Tuticorin) is a port city on the Gulf of Mannar, known for pearl fishing, salt production, and maritime trade. It's also rich in religious heritage and colonial history.",
    bestTime: "November to February",
    famousFor: "Pearl fishing, port, salt pans, basilica",
    languages: "Tamil, English",
    airport: "Tuticorin Airport",
    airportDistance: "16 km from city center",
    railwayStations: "Tuticorin Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Our_Lady_of_Snows_Basilica_Thoothukudi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6a/Tuticorin_Beach.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e6/Tuticorin_Port_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Kalugumalai_Jain_Caves.jpg"
    ],
    attractionsDetails: [
        {
            name: "Our Lady of Snows Basilica",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Our_Lady_of_Snows_Basilica_Thoothukudi.jpg",
            description: "A 16th-century Catholic church, one of the oldest and most revered in Tamil Nadu, known for its annual feast that attracts thousands of devotees."
        },
        {
            name: "Tuticorin Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Tuticorin_Beach.jpg",
            description: "A peaceful coastline perfect for sunsets and walks, with local fishing activity adding charm to the setting."
        },
        {
            name: "Kalugumalai Jain Caves",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Kalugumalai_Jain_Caves.jpg",
            description: "Ancient rock-cut Jain temples and inscriptions dating back to the 8th century, highlighting Tamil Nadu’s religious diversity."
        }
    ]
},
{
    name: "Tiruchirappalli (Trichy)",
    image: "Tiruchirappalli (Trichy).jpg",
    attractions: ["Rockfort Temple", "Sri Ranganathaswamy Temple", "Jambukeswarar Temple", "Kallanai Dam"],
    description: "Trichy, located on the banks of the Cauvery River, is a cultural and educational hub known for ancient temples, engineering colleges, and its vibrant heritage.",
    bestTime: "November to February",
    famousFor: "Rockfort, Srirangam Temple, education, Kallanai Dam",
    languages: "Tamil, English",
    airport: "Tiruchirapalli International Airport",
    airportDistance: "5 km from city center",
    railwayStations: "Trichy Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/7/7a/Rockfort_Temple_Trichy.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Sri_Ranganathaswamy_Temple_Srirangam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/93/Jambukeswarar_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/28/Kallanai_Dam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Rockfort Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Rockfort_Temple_Trichy.jpg",
            description: "Perched on a massive rock, this temple complex offers panoramic views and houses both Shiva and Ganesha shrines."
        },
        {
            name: "Sri Ranganathaswamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Sri_Ranganathaswamy_Temple_Srirangam.jpg",
            description: "One of the largest functioning Hindu temples in the world, this Vishnu temple in Srirangam is an architectural and spiritual marvel."
        },
        {
            name: "Kallanai Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/28/Kallanai_Dam.jpg",
            description: "Built over 2,000 years ago by Chola king Karikalan, this ancient dam is still functional and a popular picnic spot."
        }
    ]
},
{
    name: "Tirunelveli",
    image: "Tirunelveli.jpg",
    attractions: ["Nellaiappar Temple", "Manimuthar Falls", "Papanasam Dam", "Agasthiyar Falls"],
    description: "Tirunelveli is one of the oldest cities in Tamil Nadu, famous for its historic temples, waterfalls, and the delicious Tirunelveli halwa. It is also a gateway to the Western Ghats.",
    bestTime: "October to February",
    famousFor: "Nellaiappar Temple, waterfalls, halwa, agriculture",
    languages: "Tamil, English",
    airport: "Tuticorin Airport",
    airportDistance: "45 km from Tirunelveli",
    railwayStations: "Tirunelveli Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1e/Nellaiappar_Temple_Tirunelveli.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8e/Manimuthar_Falls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3b/Papanasam_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6d/Agasthiyar_Falls.jpg"
    ],
    attractionsDetails: [
        {
            name: "Nellaiappar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Nellaiappar_Temple_Tirunelveli.jpg",
            description: "Dedicated to Lord Shiva, this ancient temple is known for its sprawling corridors, musical pillars, and religious festivals."
        },
        {
            name: "Manimuthar Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Manimuthar_Falls.jpg",
            description: "A serene waterfall in the Western Ghats, surrounded by forests, offering a refreshing experience during monsoon and winter."
        },
        {
            name: "Papanasam & Agasthiyar Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Agasthiyar_Falls.jpg",
            description: "A pair of sacred falls and dam area linked to mythology and eco-tourism, nestled in lush greenery near the Kalakkad reserve."
        }
    ]
},
{
    name: "Tirupathur",
    image: "Tirupathur.webp",
    attractions: ["Yelagiri Hills", "Jalagandeeswarar Temple", "Vainu Bappu Observatory", "Velavan Temple"],
    description: "Tirupathur is a serene district located near the Eastern Ghats, known for its proximity to the peaceful Yelagiri Hills and historical temples.",
    bestTime: "October to March",
    famousFor: "Yelagiri hill station, astronomy observatory, temples",
    languages: "Tamil, English",
    airport: "Bengaluru International Airport",
    airportDistance: "180 km from Tirupathur",
    railwayStations: "Tirupattur Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f1/Yelagiri_Hills_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2e/Jalagandeeswarar_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8a/Vainu_Bappu_Observatory.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f8/Velavan_Temple_Yelagiri.jpg"
    ],
    attractionsDetails: [
        {
            name: "Yelagiri Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Yelagiri_Hills_View.jpg",
            description: "A peaceful hill station ideal for trekking, boating, and nature stays, with pleasant climate and green valleys."
        },
        {
            name: "Jalagandeeswarar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Jalagandeeswarar_Temple.jpg",
            description: "A beautiful temple known for its stone carvings, located inside the Vellore Fort — a short distance from Tirupathur."
        },
        {
            name: "Vainu Bappu Observatory",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Vainu_Bappu_Observatory.jpg",
            description: "One of Asia’s largest observatories, located in Kavalur near Tirupathur, offering public night sky viewing on select days."
        }
    ]
},
{
    name: "Tiruppur",
    image: "Tiruppur.jpg",
    attractions: ["Tiruppur Kumaran Memorial", "Amaravathi Dam", "Thirumoorthy Hills", "Avinashi Temple"],
    description: "Tiruppur is known as the 'Knitwear Capital of India', contributing significantly to textile exports. It’s also home to scenic hills and spiritual landmarks.",
    bestTime: "November to February",
    famousFor: "Textile exports, knitwear industry, Thirumoorthy hills",
    languages: "Tamil, English",
    airport: "Coimbatore International Airport",
    airportDistance: "50 km from Tiruppur",
    railwayStations: "Tiruppur Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Tiruppur_Kumaran_Statue.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ea/Amaravathi_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/14/Thirumoorthy_Hills.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/89/Avinashi_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Tiruppur Kumaran Memorial",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Tiruppur_Kumaran_Statue.jpg",
            description: "A patriotic monument honoring freedom fighter Kumaran, who died holding the national flag during a protest."
        },
        {
            name: "Thirumoorthy Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/14/Thirumoorthy_Hills.jpg",
            description: "Scenic hills offering waterfalls, a temple, and trekking routes — popular among nature lovers and pilgrims."
        },
        {
            name: "Amaravathi Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Amaravathi_Dam.jpg",
            description: "A calm reservoir with boating and crocodile farm, nestled among the Thirumoorthy hills."
        }
    ]
},
{
    name: "Tiruvallur",
    image: "tiruvallur-district.jpg",
    attractions: ["Veeraraghava Perumal Temple", "Poondi Reservoir", "Pulicat Lake", "Dutch Fort (Pulicat)"],
    description: "Tiruvallur district borders Chennai and is known for its historic temples, serene reservoirs, and Pulicat Lake, one of India's largest brackish lagoons.",
    bestTime: "November to February",
    famousFor: "Pulicat Lake, temples, water reservoirs",
    languages: "Tamil, English",
    airport: "Chennai International Airport",
    airportDistance: "40 km from Tiruvallur",
    railwayStations: "Tiruvallur Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/be/Veeraraghava_Perumal_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0d/Poondi_Reservoir.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6b/Pulicat_Lake_Birds.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4e/Pulicat_Dutch_Fort.jpg"
    ],
    attractionsDetails: [
        {
            name: "Veeraraghava Perumal Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/be/Veeraraghava_Perumal_Temple.jpg",
            description: "An ancient temple dedicated to Lord Vishnu and one of the 108 Divya Desams, believed to have healing powers."
        },
        {
            name: "Poondi Reservoir",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Poondi_Reservoir.jpg",
            description: "A scenic dam that supplies water to Chennai; a peaceful spot for picnics and bird watching."
        },
        {
            name: "Pulicat Lake and Dutch Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Pulicat_Dutch_Fort.jpg",
            description: "A unique saltwater lagoon with a historic Dutch settlement, ideal for boating and flamingo sightings."
        }
    ]
},
{
    name: "Tiruvannamalai",
    image: "Tiruvannamalai.jpg",
    attractions: ["Arunachaleswarar Temple", "Ramana Ashram", "Gingee Fort", "Sathanur Dam"],
    description: "Tiruvannamalai is a sacred town nestled at the foot of Arunachala hill, revered for the Arunachaleswarar Temple and spiritual retreats. It is a key pilgrimage center in Tamil Nadu.",
    bestTime: "October to March",
    famousFor: "Spirituality, Arunachaleswarar Temple, Ramana Maharshi Ashram",
    languages: "Tamil, English",
    airport: "Chennai International Airport",
    airportDistance: "185 km from Tiruvannamalai",
    railwayStations: "Tiruvannamalai Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Arunachaleswarar_Temple_Tiruvannamalai.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/7a/Ramana_Ashram_Tiruvannamalai.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Gingee_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f8/Sathanur_Dam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Arunachaleswarar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Arunachaleswarar_Temple_Tiruvannamalai.jpg",
            description: "A grand Shiva temple and major pilgrimage site, especially famous for the Karthigai Deepam festival and Girivalam (hill circumambulation)."
        },
        {
            name: "Ramana Ashram",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Ramana_Ashram_Tiruvannamalai.jpg",
            description: "The spiritual retreat of Sri Ramana Maharshi, attracting seekers of peace and enlightenment from around the world."
        },
        {
            name: "Gingee Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Gingee_Fort.jpg",
            description: "An ancient hilltop fort known for its strategic layout, panoramic views, and rich military history."
        }
    ]
},
{
    name: "Tiruvarur",
    image: "Tiruvarur.jpg",
    attractions: ["Thyagaraja Temple", "Kamalaalayam Tank", "Sundarar Temple", "Tiruvarur Chariot Festival"],
    description: "Tiruvarur is a historic temple town known for its musical legacy, grand temple festivals, and association with Saint Thyagaraja. It's deeply rooted in classical Tamil culture.",
    bestTime: "November to February",
    famousFor: "Thyagaraja Temple, Carnatic music, temple chariot",
    languages: "Tamil, English",
    airport: "Tiruchirappalli International Airport",
    airportDistance: "110 km from Tiruvarur",
    railwayStations: "Tiruvarur Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e3/Thyagaraja_Temple_Tiruvarur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5e/Kamalalayam_Tank_Tiruvarur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/17/Tiruvarur_Temple_Chariot.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a0/Sundarar_Temple_Tiruvarur.jpg"
    ],
    attractionsDetails: [
        {
            name: "Thyagaraja Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Thyagaraja_Temple_Tiruvarur.jpg",
            description: "A vast temple complex dedicated to Lord Shiva in the form of Thyagaraja, known for musical traditions and architectural grandeur."
        },
        {
            name: "Kamalaalayam Tank",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Kamalalayam_Tank_Tiruvarur.jpg",
            description: "One of the largest temple tanks in India, located within the temple premises and known for its religious significance."
        },
        {
            name: "Tiruvarur Chariot Festival",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/17/Tiruvarur_Temple_Chariot.jpg",
            description: "Home to Asia’s largest temple chariot, this grand annual festival is a spectacular display of devotion and tradition."
        }
    ]
},
{
    name: "Vellore",
    image: "Vellore.jpg",
    attractions: ["Vellore Fort", "Jalakandeswarar Temple", "Golden Temple Sripuram", "Amirthi Forest and Zoo"],
    description: "Vellore is a historic city known for its formidable fort, top-tier medical institutions like CMC, and the dazzling Golden Temple. It blends heritage, healthcare, and spirituality.",
    bestTime: "November to February",
    famousFor: "Vellore Fort, Golden Temple, CMC Hospital",
    languages: "Tamil, English",
    airport: "Chennai International Airport",
    airportDistance: "130 km from Vellore",
    railwayStations: "Vellore Cantonment, Katpadi Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Vellore_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/Jalakandeswarar_Temple_Vellore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ed/Sripuram_Golden_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Amirthi_Zoological_Park_Vellore.jpg"
    ],
    attractionsDetails: [
        {
            name: "Vellore Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Vellore_Fort.jpg",
            description: "A 16th-century fort built by the Vijayanagara kings, featuring a moat, church, mosque, and temple — a symbol of unity."
        },
        {
            name: "Golden Temple Sripuram",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Sripuram_Golden_Temple.jpg",
            description: "A spiritual park and temple dedicated to Goddess Lakshmi, constructed entirely with gold leaf — a modern architectural marvel."
        },
        {
            name: "Amirthi Forest and Zoo",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Amirthi_Zoological_Park_Vellore.jpg",
            description: "A serene forest reserve and small zoo, ideal for nature walks and wildlife spotting."
        }
    ]
},
{
    name: "Viluppuram",
    image: "Viluppuram.jpg",
    attractions: ["Gingee Fort", "Mailam Murugan Temple", "Melmalayanur Temple", "Auroville (nearby)"],
    description: "Viluppuram is the largest district in Tamil Nadu by area, known for its historical forts, temples, and proximity to spiritual centers like Auroville and Pondicherry.",
    bestTime: "November to February",
    famousFor: "Gingee Fort, Mailam Temple, agriculture",
    languages: "Tamil, English",
    airport: "Puducherry Airport",
    airportDistance: "40 km from Viluppuram",
    railwayStations: "Villupuram Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Gingee_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Mailam_Murugan_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/17/Melmalayanur_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b9/Auroville_Matrimandir.jpg"
    ],
    attractionsDetails: [
        {
            name: "Gingee Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Gingee_Fort.jpg",
            description: "A majestic 13th-century hill fort complex also called the 'Troy of the East', known for its strategic military architecture."
        },
        {
            name: "Mailam Murugan Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Mailam_Murugan_Temple.jpg",
            description: "A sacred hill temple dedicated to Lord Muruga, offering panoramic views and drawing thousands during Panguni festival."
        },
        {
            name: "Auroville (nearby)",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Auroville_Matrimandir.jpg",
            description: "An experimental township focused on human unity and sustainable living, with the iconic golden Matrimandir at its center."
        }
    ]
},
{
    name: "Virudhunagar",
    image: "Virudhunagar.webp",
    attractions: ["Shenbaga Thoppu Dam", "Srivilliputhur Andal Temple", "Vembakottai Reservoir", "Pilavakkal Dam"],
    description: "Virudhunagar is known for its thriving matchstick and fireworks industries. It also boasts cultural temples and scenic dam sites.",
    bestTime: "November to February",
    famousFor: "Fireworks, match industries, Srivilliputhur Temple",
    languages: "Tamil, English",
    airport: "Madurai International Airport",
    airportDistance: "45 km from Virudhunagar",
    railwayStations: "Virudhunagar Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e1/Srivilliputhur_Andal_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d6/Shenbagathoppu_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/63/Vembakottai_Reservoir.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/70/Pilavakkal_Dam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Srivilliputhur Andal Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Srivilliputhur_Andal_Temple.jpg",
            description: "A towering temple dedicated to Goddess Andal and Lord Vishnu, famous for its iconic gopuram that is part of the Tamil Nadu state emblem."
        },
        {
            name: "Shenbaga Thoppu Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Shenbagathoppu_Dam.jpg",
            description: "A scenic spot surrounded by forest, ideal for nature outings and local picnics."
        },
        {
            name: "Pilavakkal Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/70/Pilavakkal_Dam.jpg",
            description: "A dual-purpose dam that supplies water and offers a quiet recreation area in a natural setting."
        }
    ]
},
{
    name: "Mayiladuthurai",
    image: "mayiladuthurai.jpg",
    attractions: ["Mayuranathaswamy Temple", "Tharangambadi (Tranquebar)", "Vaitheeswaran Koil", "Poompuhar Beach"],
    description: "Mayiladuthurai, carved out of Nagapattinam district, is rich in heritage temples, river-side charm, and coastal history with Dutch and Danish colonial influences.",
    bestTime: "November to February",
    famousFor: "Temples, Tamil heritage, Tranquebar beach town",
    languages: "Tamil, English",
    airport: "Tiruchirappalli International Airport",
    airportDistance: "150 km from Mayiladuthurai",
    railwayStations: "Mayiladuthurai Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/9/99/Mayuranathaswami_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e2/Tranquebar_Danish_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f2/Vaitheeswaran_Koil_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/36/Poompuhar_Beach.jpg"
    ],
    attractionsDetails: [
        {
            name: "Mayuranathaswamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/99/Mayuranathaswami_Temple.jpg",
            description: "A temple dedicated to Lord Shiva, known for its unique peacock legend and rich Chola-era architecture."
        },
        {
            name: "Tharangambadi (Tranquebar)",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Tranquebar_Danish_Fort.jpg",
            description: "A serene beach town with colonial history, featuring a Danish fort, churches, and calm shores."
        },
        {
            name: "Vaitheeswaran Koil",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Vaitheeswaran_Koil_Temple.jpg",
            description: "A famous temple dedicated to the god of healing (Lord Shiva as Vaidyanathar), drawing spiritual seekers and those interested in Naadi astrology."
        }
    ]
},

{
    name: "Krishnagiri",
    image: "Krishnagiri.jpg",
    attractions: ["Krishnagiri Dam", "Rajaji Memorial", "KRP Dam Park", "Thali Hills"],
    description: "Krishnagiri, located in the northwestern part of Tamil Nadu, is known for its scenic hills, mango orchards, and historical importance. It serves as a major mango export hub in South India.",
    bestTime: "November to March",
    famousFor: "Mangoes, granite, scenic hills",
    languages: "Tamil, Telugu, English",
    airport: "Kempegowda International Airport, Bengaluru",
    airportDistance: "90 km from Krishnagiri",
    railwayStations: "Krishnagiri does not have a major station; closest is Hosur Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/d/d7/Krishnagiri_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2b/KRP_Dam_Park.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/ae/Mangoes_in_Krishnagiri.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/58/Thally_Hills.jpg"
    ],
    attractionsDetails: [
        {
            name: "Krishnagiri Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Krishnagiri_Dam.jpg",
            description: "Built across the Thenpennai River, this dam is a scenic spot perfect for picnics and nature walks, surrounded by hills and greenery."
        },
        {
            name: "KRP Dam Park",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/KRP_Dam_Park.jpg",
            description: "A beautifully maintained park adjacent to the dam, ideal for families and children with boating and garden areas."
        },
        {
            name: "Thali Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/58/Thally_Hills.jpg",
            description: "Also known as 'Little England' due to its pleasant climate, Thali Hills is a serene and cool getaway in the Eastern Ghats."
        }
    ]
},


                    {
                        name: "Madurai",
                        image: "madurai.jpg",
                        attractions: ["Meenakshi Amman Temple", "Thirumalai Nayakkar Palace", "Gandhi Memorial Museum", "Vaigai Dam"],
                        description: "Madurai is one of the oldest continuously inhabited cities in the world, known as the 'Athens of the East'. It's famous for the magnificent Meenakshi Amman Temple and rich cultural heritage.",
                        bestTime: "October to March",
                        famousFor: "Meenakshi Temple, jasmine flowers, cultural heritage",
                        languages: "Tamil, English",
                        airport: "Madurai International Airport",
                        airportDistance: "12 km from city center",
                        railwayStations: "Madurai Junction",
                        gallery: [
                            "https://images.unsplash.com/photo-1585506942812-0b7c3a974b1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
                            "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1581852017103-68e8115e1e51?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1580337268230-5910e870f424?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Meenakshi Amman Temple",
                                image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A historic Hindu temple dedicated to Parvati (Meenakshi) and Shiva (Sundareswarar). The temple is famous for its 14 colorful gopurams (gateway towers) covered with thousands of stone statues."
                            },
                            {
                                name: "Thirumalai Nayakkar Palace",
                                image: "https://images.unsplash.com/photo-1581852017103-68e8115e1e51?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A 17th-century palace built by King Thirumalai Nayak. The palace is a classic fusion of Dravidian and Islamic styles of architecture."
                            },
                            {
                                name: "Gandhi Memorial Museum",
                                image: "https://images.unsplash.com/photo-1580337268230-5910e870f424?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A museum established in 1959 that showcases the life and work of Mahatma Gandhi. It houses a gallery of relics, photographs and illustrations related to Gandhi and the freedom struggle."
                            }
                        ]
                    },
                    {
                        name: "Coimbatore",
                        image: "coimbatore.jpg",
                        attractions: ["Marudhamalai Temple", "Black Thunder Water Park", "Siruvani Waterfalls", "VOC Park"],
                        description: "Coimbatore, known as the 'Manchester of South India', is a major industrial city surrounded by mountains. It's the gateway to the Nilgiris and a hub for textiles and engineering industries.",
                        bestTime: "September to March",
                        famousFor: "Textile industry, engineering, educational institutions",
                        languages: "Tamil, English",
                        airport: "Coimbatore International Airport",
                        airportDistance: "10 km from city center",
                        railwayStations: "Coimbatore Junction, Coimbatore North",
                        gallery: [
                            "https://images.unsplash.com/photo-1631538109912-6a2e1a6167d0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1581852017103-68e8115e1e51?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1580337268230-5910e870f424?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Marudhamalai Temple",
                                image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A famous hill temple dedicated to Lord Murugan, located about 12 km from Coimbatore. The temple is situated on a hill and offers panoramic views of the city."
                            },
                            {
                                name: "Black Thunder Water Park",
                                image: "https://images.unsplash.com/photo-1581852017103-68e8115e1e51?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "One of the largest water theme parks in India, located about 40 km from Coimbatore. It features numerous water rides, wave pools, and amusement park attractions."
                            },
                            {
                                name: "Siruvani Waterfalls",
                                image: "https://images.unsplash.com/photo-1580337268230-5910e870f424?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A beautiful waterfall located about 37 km from Coimbatore, known for its sweet-tasting water and scenic surroundings. The area is surrounded by dense forests."
                            }
                        ]
                    }
                ]
            },
            {
                name: "Kerala",
                description: "God's Own Country, known for its backwaters, beaches, and lush greenery. Kerala is famous for its Ayurvedic treatments and houseboat cruises.",
                image: "kerala.jpeg",
                districts: [
                    {
                        name: "Munnar",
                        image: "munnar.png",
                        attractions: ["Eravikulam National Park", "Tea Gardens", "Mattupetty Dam", "Echo Point"],
                        description: "Munnar is a picturesque hill station famous for its sprawling tea plantations, cool climate, and misty hills. It was once the summer resort of the British government in South India.",
                        bestTime: "September to May",
                        famousFor: "Tea plantations, scenic beauty, cool climate",
                        languages: "Malayalam, English",
                        airport: "Cochin International Airport",
                        airportDistance: "110 km from Munnar",
                        railwayStations: "Aluva, Ernakulam",
                        gallery: [
                            "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Eravikulam National Park",
                                image: "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A protected area that's home to the endangered Nilgiri Tahr. The park offers breathtaking views of rolling grasslands and shola forests."
                            },
                            {
                                name: "Tea Gardens",
                                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "Munnar is surrounded by vast tea plantations that create a spectacular landscape. Visitors can tour tea factories to see the tea-making process."
                            },
                            {
                                name: "Mattupetty Dam",
                                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A concrete gravity dam built on the Mattupetty River, known for its scenic beauty and the Indo-Swiss livestock project nearby."
                            }
                        ]
                    },
                    {
    name: "Thiruvananthapuram",
    image: "Thiruvananthapuram temple.jpg.jpg",
    attractions: ["Padmanabhaswamy Temple", "Kovalam Beach", "Napier Museum", "Ponmudi Hills"],
    description: "Thiruvananthapuram, the capital of Kerala, blends royal heritage, scenic beaches, hill stations, and spiritual grandeur. It is known for its temple architecture and natural beauty.",
    bestTime: "October to February",
    famousFor: "Padmanabhaswamy Temple, Kovalam Beach, hill stations",
    languages: "Malayalam, English",
    airport: "Trivandrum International Airport",
    airportDistance: "6 km from city center",
    railwayStations: "Thiruvananthapuram Central",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/14/Padmanabhaswamy_Temple_Thiruvananthapuram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/ff/Kovalam_Beach_Trivandrum.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/cd/Napier_Museum_Thiruvananthapuram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/54/Ponmudi_Hills.jpg"
    ],
    attractionsDetails: [
        {
            name: "Padmanabhaswamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/14/Padmanabhaswamy_Temple_Thiruvananthapuram.jpg",
            description: "One of the richest and most revered temples in the world, dedicated to Lord Vishnu in the reclining posture, known for its Dravidian-style architecture."
        },
        {
            name: "Kovalam Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Kovalam_Beach_Trivandrum.jpg",
            description: "A world-famous beach with a lighthouse, clean shores, and shallow waters ideal for swimming and relaxation."
        },
        {
            name: "Napier Museum",
            image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Napier_Museum_Thiruvananthapuram.jpg",
            description: "An architectural gem showcasing Kerala's rich heritage, housing bronze idols, ornaments, and ancient artifacts."
        },
        {
            name: "Ponmudi Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Ponmudi_Hills.jpg",
            description: "A scenic hill station with misty mountains, tea plantations, and trekking trails — perfect for a weekend escape."
        }
    ]
},
{
    name: "Kollam",
    image: "Kollam.jpg",
    attractions: ["Ashtamudi Lake", "Thangassery Lighthouse", "Palaruvi Waterfalls", "Thenmala Eco-Tourism"],
    description: "Kollam, once a bustling port city of the spice trade, is now a scenic backwater destination with a blend of culture, lakes, waterfalls, and eco-tourism experiences.",
    bestTime: "October to February",
    famousFor: "Backwaters, cashew industry, waterfalls",
    languages: "Malayalam, English",
    airport: "Trivandrum International Airport",
    airportDistance: "70 km from Kollam",
    railwayStations: "Kollam Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/c/c4/Ashtamudi_Lake_Kollam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bb/Thangassery_Lighthouse.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2a/Palaruvi_Waterfall_Kollam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e4/Thenmala_Eco_Tourism.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ashtamudi Lake",
            image: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Ashtamudi_Lake_Kollam.jpg",
            description: "A beautiful palm-shaped lake known for houseboat cruises, serene views, and birdlife — a gateway to Kerala’s backwaters."
        },
        {
            name: "Thangassery Lighthouse",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Thangassery_Lighthouse.jpg",
            description: "A historic 144-foot lighthouse built in the 19th century, offering a panoramic view of the Arabian Sea coastline."
        },
        {
            name: "Palaruvi Waterfalls",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Palaruvi_Waterfall_Kollam.jpg",
            description: "A 300-foot waterfall located in a forest setting, whose name means 'stream of milk' due to its white, foamy flow."
        }
    ]
},
{
    name: "Pathanamthitta",
    image: "Pathanamthitta-Kerala.jpeg",
    attractions: ["Sabarimala Temple", "Gavi Eco-Tourism", "Perunthenaruvi Waterfalls", "Aranmula Temple"],
    description: "Pathanamthitta is known as the ‘Pilgrim Capital of Kerala’ due to the world-renowned Sabarimala temple. It also offers tranquil forests, rivers, and heritage sites.",
    bestTime: "November to March",
    famousFor: "Sabarimala pilgrimage, forest eco-tourism, Aranmula Kannadi",
    languages: "Malayalam, English",
    airport: "Trivandrum International Airport",
    airportDistance: "110 km from Pathanamthitta",
    railwayStations: "Chengannur Railway Station (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/2e/Sabarimala_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Gavi_Kerala_Forest.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/14/Perunthenaruvi_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d7/Aranmula_Parthasarathy_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Sabarimala Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Sabarimala_Temple.jpg",
            description: "One of the largest annual pilgrimage sites in the world, dedicated to Lord Ayyappa, located deep in the forests of the Western Ghats."
        },
        {
            name: "Gavi Eco-Tourism",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Gavi_Kerala_Forest.jpg",
            description: "A pristine forest destination inside the Periyar Tiger Reserve, perfect for trekking, boating, and wildlife spotting."
        },
        {
            name: "Perunthenaruvi Waterfalls",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/14/Perunthenaruvi_Waterfalls.jpg",
            description: "A wide waterfall known for its beauty and power, located on the Pamba River — a serene escape into nature."
        }
    ]
},
{
    name: "Alappuzha",
    image: "Alappuzha.jpg",
    attractions: ["Alappuzha Backwaters", "Alappuzha Beach", "Kuttanad", "Ambalappuzha Sri Krishna Temple"],
    description: "Alappuzha, often called the 'Venice of the East', is famous for its intricate network of canals, houseboat cruises, paddy fields, and traditional boat races.",
    bestTime: "November to February",
    famousFor: "Backwaters, houseboats, boat races, coir industry",
    languages: "Malayalam, English",
    airport: "Cochin International Airport",
    airportDistance: "85 km from Alappuzha",
    railwayStations: "Alappuzha Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Alleppey_Backwaters.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/28/Alappuzha_Beach.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d6/Kuttanad_Rice_Fields.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/Ambalappuzha_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Alappuzha Backwaters",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Alleppey_Backwaters.jpg",
            description: "Enjoy a houseboat cruise through palm-lined canals, lakes, and lagoons that define the charm of Kerala."
        },
        {
            name: "Alappuzha Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/28/Alappuzha_Beach.jpg",
            description: "A historic beach with an old pier and lighthouse — perfect for sunset views and peaceful walks."
        },
        {
            name: "Ambalappuzha Sri Krishna Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Ambalappuzha_Temple.jpg",
            description: "A famous temple dedicated to Lord Krishna, known for its traditional architecture and delicious 'palpayasam' offering."
        }
    ]
},
{
    name: "Kottayam",
    image: "Kottayam.jpeg",
    attractions: ["Vembanad Lake", "Kumarakom Bird Sanctuary", "Thirunakkara Mahadeva Temple", "Elaveezha Poonchira"],
    description: "Kottayam is a land of lakes, letters, and latex — famous for its literacy, scenic backwaters, rubber plantations, and serene bird sanctuaries.",
    bestTime: "November to February",
    famousFor: "Literacy, backwaters, bird sanctuary, rubber plantations",
    languages: "Malayalam, English",
    airport: "Cochin International Airport",
    airportDistance: "90 km from Kottayam",
    railwayStations: "Kottayam Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/d/d5/Vembanad_Lake_Kumarakom.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/33/Kumarakom_Bird_Sanctuary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f2/Thirunakkara_Mahadeva_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Elaveezha_Poonchira_Kottayam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Vembanad Lake",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Vembanad_Lake_Kumarakom.jpg",
            description: "Kerala’s longest lake, offering houseboat cruises, birdwatching, and sunset views — part of the famed backwater circuit."
        },
        {
            name: "Kumarakom Bird Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/33/Kumarakom_Bird_Sanctuary.jpg",
            description: "A haven for migratory birds like Siberian storks and herons, this lush sanctuary is ideal for nature lovers and photographers."
        },
        {
            name: "Elaveezha Poonchira",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Elaveezha_Poonchira_Kottayam.jpg",
            description: "A misty hilltop destination with panoramic views, legends from the Mahabharata, and scenic sunrise/sunset points."
        }
    ]
},
{
    name: "Idukki",
    image: "Idukki.webp",
    attractions: ["Idukki Arch Dam", "Munnar", "Thekkady (Periyar Wildlife Sanctuary)", "Ramakkalmedu"],
    description: "Idukki is a high-range district famous for its hills, wildlife sanctuaries, spice plantations, and hydroelectric dams. It is home to Munnar and the Periyar Tiger Reserve.",
    bestTime: "October to May",
    famousFor: "Hill stations, spice plantations, Idukki dam, wildlife tourism",
    languages: "Malayalam, English",
    airport: "Cochin International Airport",
    airportDistance: "100–120 km from major attractions",
    railwayStations: "No major station; nearest is Kottayam or Aluva",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1d/Idukki_Arch_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/13/Munnar_Hills.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/90/Periyar_Wildlife_Sanctuary_Thekkady.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a7/Ramakkalmedu_View.jpg"
    ],
    attractionsDetails: [
        {
            name: "Idukki Arch Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Idukki_Arch_Dam.jpg",
            description: "One of Asia’s highest arch dams, nestled between two hills. It is a feat of engineering and a beautiful picnic spot."
        },
        {
            name: "Munnar",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/13/Munnar_Hills.jpg",
            description: "A picturesque hill station known for tea gardens, waterfalls, and cool climate. A top honeymoon and nature destination."
        },
        {
            name: "Thekkady (Periyar Wildlife Sanctuary)",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/90/Periyar_Wildlife_Sanctuary_Thekkady.jpg",
            description: "A popular wildlife sanctuary where you can go boating and spot elephants, wild boar, and a wide variety of birds."
        }
    ]
},
{
    name: "Ernakulam",
    image: "Ernakulam.avif",
    attractions: ["Fort Kochi", "Mattancherry Palace", "Marine Drive", "Cherai Beach"],
    description: "Ernakulam, home to the bustling city of Kochi (Cochin), is the commercial capital of Kerala. It's a vibrant mix of colonial history, backwaters, and modern urban culture.",
    bestTime: "October to March",
    famousFor: "Commercial hub, Fort Kochi, spice trade, IT industry",
    languages: "Malayalam, English",
    airport: "Cochin International Airport",
    airportDistance: "28 km from Ernakulam",
    railwayStations: "Ernakulam Junction, Ernakulam Town",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/b5/Fort_Kochi_Chinese_Fishing_Nets.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/12/Mattancherry_Palace_Kochi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e4/Marine_Drive_Kochi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/85/Cherai_Beach_Kochi.jpg"
    ],
    attractionsDetails: [
        {
            name: "Fort Kochi",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Fort_Kochi_Chinese_Fishing_Nets.jpg",
            description: "A historic quarter with colonial buildings, Chinese fishing nets, art cafés, and heritage walks reflecting Portuguese, Dutch, and British influences."
        },
        {
            name: "Mattancherry Palace",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/12/Mattancherry_Palace_Kochi.jpg",
            description: "Also known as the Dutch Palace, it features Kerala murals, royal artifacts, and the legacy of the Cochin Rajas."
        },
        {
            name: "Marine Drive",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Marine_Drive_Kochi.jpg",
            description: "A popular waterfront promenade with scenic views, shopping centers, and backwater boat rides."
        }
    ]
},
{
    name: "Thrissur",
    image: "Thrissur.jpg",
    attractions: ["Vadakkunnathan Temple", "Thrissur Pooram", "Shakthan Thampuran Palace", "Athirappilly Falls"],
    description: "Thrissur is known as the cultural capital of Kerala. It is famed for its grand Pooram festival, historic temples, waterfalls, and classical art traditions.",
    bestTime: "December to March",
    famousFor: "Thrissur Pooram, classical arts, temples, cultural festivals",
    languages: "Malayalam, English",
    airport: "Cochin International Airport",
    airportDistance: "55 km from Thrissur",
    railwayStations: "Thrissur Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/d/d9/Vadakkunnathan_Temple_Thrissur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b7/Thrissur_Pooram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f6/Shakthan_Thampuran_Palace.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/60/Athirappilly_Waterfalls.jpg"
    ],
    attractionsDetails: [
        {
            name: "Vadakkunnathan Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Vadakkunnathan_Temple_Thrissur.jpg",
            description: "A classic example of Kerala architecture and one of the oldest temples dedicated to Lord Shiva, located on a hillock in the city center."
        },
        {
            name: "Thrissur Pooram",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Thrissur_Pooram.jpg",
            description: "Kerala’s most vibrant and colorful temple festival with elephant processions, percussion music, and fireworks."
        },
        {
            name: "Athirappilly Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/60/Athirappilly_Waterfalls.jpg",
            description: "Often called the 'Niagara of India', these majestic waterfalls are surrounded by lush forest and film-shoot locations."
        }
    ]
},
{
    name: "Palakkad",
    image: "Palakkad.jpg",
    attractions: ["Palakkad Fort", "Silent Valley National Park", "Malampuzha Dam", "Nelliyampathy Hills"],
    description: "Palakkad is a scenic gateway to Kerala from Tamil Nadu, known for its paddy fields, historic fort, dams, and protected rainforests of the Western Ghats.",
    bestTime: "November to February",
    famousFor: "Palakkad Fort, Silent Valley, agriculture, classical music",
    languages: "Malayalam, Tamil, English",
    airport: "Coimbatore International Airport",
    airportDistance: "65 km from Palakkad",
    railwayStations: "Palakkad Junction, Palakkad Town",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/39/Palakkad_Fort_Kerala.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f0/Silent_Valley_National_Park.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1e/Malampuzha_Dam_Garden_Palakkad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/Nelliyampathy_Hills.jpg"
    ],
    attractionsDetails: [
        {
            name: "Palakkad Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/39/Palakkad_Fort_Kerala.jpg",
            description: "An 18th-century fort built by Hyder Ali, well-preserved with moat and ramparts — ideal for history and photography lovers."
        },
        {
            name: "Silent Valley National Park",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Silent_Valley_National_Park.jpg",
            description: "A pristine tropical rainforest home to rare species including the lion-tailed macaque — one of India's top biodiversity hotspots."
        },
        {
            name: "Malampuzha Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Malampuzha_Dam_Garden_Palakkad.jpg",
            description: "A picturesque dam and garden complex featuring boating, ropeway, sculptures, and a children's park."
        }
    ]
},
{
    name: "Malappuram",
    image: "Malappuram.jpg",
    attractions: ["Kottakkunnu", "Nilambur Teak Museum", "Thirunavaya Temple", "Kadalundi Bird Sanctuary"],
    description: "Malappuram, nestled between the Western Ghats and Arabian Sea, is a mix of rich history, natural beauty, Islamic culture, and teak forests.",
    bestTime: "November to February",
    famousFor: "Teak forests, Muslim heritage, sports enthusiasm",
    languages: "Malayalam, English",
    airport: "Calicut International Airport",
    airportDistance: "25 km from Malappuram",
    railwayStations: "Tirur, Angadipuram",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/47/Kottakkunnu_Malappuram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/49/Teak_Museum_Nilambur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/74/Thirunavaya_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/75/Kadalundi_Bird_Sanctuary.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kottakkunnu",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/47/Kottakkunnu_Malappuram.jpg",
            description: "A scenic hilltop park and historic site known as the 'Marine Drive of Malappuram', offering gardens and views."
        },
        {
            name: "Nilambur Teak Museum",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/49/Teak_Museum_Nilambur.jpg",
            description: "India’s first teak museum, highlighting the biological and historical significance of teak in the region."
        },
        {
            name: "Kadalundi Bird Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Kadalundi_Bird_Sanctuary.jpg",
            description: "A haven for migratory birds and estuarine biodiversity near the Arabian Sea."
        }
    ]
},
{
    name: "Kozhikode",
    image: "Kozhikode-Backwaters1.webp",
    attractions: ["Kozhikode Beach", "Mananchira Square", "Kappad Beach", "Beypore Port"],
    description: "Kozhikode, once the capital of the powerful Zamorins, is famous for its spice trade legacy, beaches, sweets, and as the landing place of Vasco da Gama.",
    bestTime: "October to March",
    famousFor: "Spice trade, Malabar cuisine, historic ports, sweets",
    languages: "Malayalam, English",
    airport: "Calicut International Airport",
    airportDistance: "28 km from Kozhikode",
    railwayStations: "Kozhikode Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e5/Kozhikode_Beach.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d7/Mananchira_Square_Kozhikode.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bb/Kappad_Beach_Kozhikode.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/76/Beypore_Port.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kozhikode Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Kozhikode_Beach.jpg",
            description: "A lively beach ideal for sunset views, with an old lighthouse and seafood stalls."
        },
        {
            name: "Kappad Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Kappad_Beach_Kozhikode.jpg",
            description: "The historic beach where Vasco da Gama first landed in India in 1498."
        },
        {
            name: "Beypore Port",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Beypore_Port.jpg",
            description: "An ancient shipbuilding port known for traditional wooden urus and maritime heritage."
        }
    ]
},
{
    name: "Wayanad",
    image: "wayanad.jpg",
    attractions: ["Edakkal Caves", "Banasura Sagar Dam", "Chembra Peak", "Wayanad Wildlife Sanctuary"],
    description: "Wayanad is a hill district rich in wildlife, trekking trails, waterfalls, and prehistoric caves, offering a blend of adventure and serenity in the Western Ghats.",
    bestTime: "October to May",
    famousFor: "Wildlife, trekking, spice plantations, waterfalls",
    languages: "Malayalam, English",
    airport: "Calicut International Airport",
    airportDistance: "100 km from Kalpetta (Wayanad HQ)",
    railwayStations: "Kozhikode (nearest major station)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/01/Edakkal_Caves_Wayanad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fd/Banasura_Sagar_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e9/Chembra_Peak_Wayanad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b0/Wayanad_Wildlife_Sanctuary_Elephant.jpg"
    ],
    attractionsDetails: [
        {
            name: "Edakkal Caves",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/01/Edakkal_Caves_Wayanad.jpg",
            description: "Caves with Neolithic petroglyphs dating back over 6,000 years — a blend of history and trekking adventure."
        },
        {
            name: "Chembra Peak",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Chembra_Peak_Wayanad.jpg",
            description: "The highest peak in Wayanad with a heart-shaped lake and stunning views — popular with trekkers."
        },
        {
            name: "Wayanad Wildlife Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Wayanad_Wildlife_Sanctuary_Elephant.jpg",
            description: "Part of the Nilgiri Biosphere Reserve, it shelters elephants, tigers, leopards, and rich birdlife."
        }
    ]
},
{
    name: "Kannur",
    image: "Kannur.avif",
    attractions: ["St. Angelo Fort", "Muzhappilangad Drive-in Beach", "Arakkal Museum", "Payyambalam Beach"],
    description: "Kannur, historically a trading hub, is rich in colonial forts, Theyyam rituals, scenic beaches, and unique drive-in coastlines.",
    bestTime: "October to March",
    famousFor: "Theyyam, forts, beaches, handloom",
    languages: "Malayalam, English",
    airport: "Kannur International Airport",
    airportDistance: "25 km from Kannur city",
    railwayStations: "Kannur Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/3c/St_Angelo_Fort_Kannur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f9/Muzhappilangad_Beach_Kannur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Arakkal_Museum_Kannur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/25/Payyambalam_Beach_Kannur.jpg"
    ],
    attractionsDetails: [
        {
            name: "St. Angelo Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/St_Angelo_Fort_Kannur.jpg",
            description: "A 16th-century seaside fort built by the Portuguese, later used by the Dutch and British — now a protected monument."
        },
        {
            name: "Muzhappilangad Drive-in Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Muzhappilangad_Beach_Kannur.jpg",
            description: "India’s longest drive-in beach — you can literally drive your vehicle along the shoreline!"
        },
        {
            name: "Arakkal Museum",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Arakkal_Museum_Kannur.jpg",
            description: "A museum dedicated to Kerala’s only Muslim royal family, the Arakkal dynasty."
        }
    ]
},
{
    name: "Kasaragod",
    image: "Kasaragod.jpg",
    attractions: ["Bekal Fort", "Chandragiri Fort", "Ananthapura Lake Temple", "Ranipuram Hills"],
    description: "Kasaragod, Kerala’s northernmost district, is known for its majestic forts, hill stations, unique lake temples, and pristine beaches.",
    bestTime: "November to February",
    famousFor: "Bekal Fort, temples, multilingual culture, serene coasts",
    languages: "Malayalam, Tulu, Kannada, English",
    airport: "Mangalore International Airport",
    airportDistance: "65 km from Kasaragod",
    railwayStations: "Kasaragod Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f1/Bekal_Fort_Kasaragod.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0e/Chandragiri_Fort_Kasaragod.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/48/Ananthapura_Lake_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d5/Ranipuram_Hills_Kasaragod.jpg"
    ],
    attractionsDetails: [
        {
            name: "Bekal Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Bekal_Fort_Kasaragod.jpg",
            description: "One of the largest and best-preserved forts in Kerala, offering stunning ocean views and historical significance."
        },
        {
            name: "Ananthapura Lake Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Ananthapura_Lake_Temple.jpg",
            description: "A unique 9th-century temple situated in the middle of a lake — believed to be the original seat of Ananthapadmanabha."
        },
        {
            name: "Ranipuram Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Ranipuram_Hills_Kasaragod.jpg",
            description: "Often called the 'Ooty of Kerala', it offers trekking trails, shola forests, and elephant sightings."
        }
    ]
},

                    {
                        name: "Alleppey",
                        image: "alleppey.jpg",
                        attractions: ["Alappuzha Beach", "Kuttanad Backwaters", "Krishnapuram Palace", "Houseboat Cruise"],
                        description: "Alleppey, also known as Alappuzha, is famous for its backwaters, beaches, and houseboat cruises. It's often called the 'Venice of the East' due to its intricate network of canals.",
                        bestTime: "November to February",
                        famousFor: "Backwaters, houseboats, beaches",
                        languages: "Malayalam, English",
                        airport: "Cochin International Airport",
                        airportDistance: "85 km from Alleppey",
                        railwayStations: "Alappuzha",
                        gallery: [
                            "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Houseboat Cruise",
                                image: "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A cruise on traditional Kerala houseboats (kettuvallams) through the backwaters is the highlight of any visit to Alleppey. These floating cottages offer a unique way to experience rural Kerala life."
                            },
                            {
                                name: "Alappuzha Beach",
                                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A beautiful beach with a 150-year-old pier extending into the sea. The beach is famous for its lighthouse and the annual Nehru Trophy Boat Race."
                            },
                            {
                                name: "Kuttanad Backwaters",
                                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "Known as the 'Rice Bowl of Kerala', this region is one of the few places in the world where farming is done below sea level. The backwaters offer stunning views of rural Kerala life."
                            }
                        ]
                    },
                    {
                        name: "Kochi",
                        image: "kochi.jpeg",
                        attractions: ["Fort Kochi", "Chinese Fishing Nets", "Jewish Synagogue", "Mattancherry Palace"],
                        description: "Kochi, also known as Cochin, is a vibrant port city with a rich history influenced by Portuguese, Dutch, and British colonial rule. It's known for its spice markets, colonial architecture, and cultural diversity.",
                        bestTime: "October to March",
                        famousFor: "Colonial history, spice trade, cultural diversity",
                        languages: "Malayalam, English",
                        airport: "Cochin International Airport",
                        airportDistance: "25 km from city center",
                        railwayStations: "Ernakulam Junction, Ernakulam Town",
                        gallery: [
                            "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Chinese Fishing Nets",
                                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "Iconic fishing nets introduced by Chinese traders in the 14th century. These cantilevered nets are a symbol of Kochi and offer a picturesque sight at sunset."
                            },
                            {
                                name: "Fort Kochi",
                                image: "https://images.unsplash.com/photo-1585322338293-54a1d5885a1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A charming neighborhood with colonial-era buildings, art galleries, and cafes. The area reflects Kochi's multicultural heritage with its European-style houses and churches."
                            },
                            {
                                name: "Jewish Synagogue",
                                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "The oldest active synagogue in the Commonwealth, built in 1568. It features beautiful hand-painted Chinese tiles and Belgian chandeliers."
                            }
                        ]
                    }
                ]
            },
            {
                name: "Pondicherry",
                description: "The French Riviera of the East, known for its serene beaches, colonial architecture, and spiritual vibe. Pondicherry offers a perfect blend of French charm and Indian culture.",
                image: "pondicherry.jpg",
                districts: [
                    {
    name: "Puducherry",
    image: "puducherry-sea-min.jpg",
    attractions: ["Promenade Beach", "Sri Aurobindo Ashram", "Auroville", "French Quarter"],
    description: "Puducherry is known for its French colonial charm, spiritual heritage, serene beaches, and vibrant cafés. It's a blend of Tamil and French cultures with a laid-back vibe.",
    bestTime: "October to March",
    famousFor: "French architecture, beaches, Aurobindo Ashram, Auroville",
    languages: "Tamil, French, English",
    airport: "Puducherry Airport",
    airportDistance: "6 km from city center",
    railwayStations: "Puducherry Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e2/Pondicherry_Beach_Promenade.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/56/Sri_Aurobindo_Ashram.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/66/Matrimandir_Auroville.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a3/French_Quarter_Pondicherry.jpg"
    ],
    attractionsDetails: [
        {
            name: "Promenade Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Pondicherry_Beach_Promenade.jpg",
            description: "A long scenic beachfront with colonial buildings, street cafés, and calm sea — perfect for evening strolls."
        },
        {
            name: "Sri Aurobindo Ashram",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Sri_Aurobindo_Ashram.jpg",
            description: "A spiritual community founded by Sri Aurobindo and The Mother, offering peace, meditation, and inspiration."
        },
        {
            name: "Auroville",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/66/Matrimandir_Auroville.jpg",
            description: "An experimental township promoting human unity, centered around the golden Matrimandir meditation dome."
        }
    ]
},

                    {
    name: "Karaikal",
    image: "Karaikal.jpg",
    attractions: ["Karaikal Beach", "Sri Saneeswara Bhagavan Temple", "Aayiram Kaliamman Temple", "Nagore Dargah (nearby)"],
    description: "Karaikal is a peaceful coastal enclave known for its religious shrines, cultural diversity, and spiritual tourism. It lies on the eastern coast, surrounded by Tamil Nadu.",
    bestTime: "November to February",
    famousFor: "Saneeswara temple, beach, spiritual tourism",
    languages: "Tamil, English",
    airport: "Tiruchirappalli International Airport (nearest)",
    airportDistance: "160 km from Karaikal",
    railwayStations: "Karaikal Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/42/Karaikal_Beach_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8e/Thirunallar_Saneeswaran_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/c3/Aayiram_Kaliamman_Karaikal.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Nagore_Dargah_Tamilnadu.jpg"
    ],
    attractionsDetails: [
        {
            name: "Karaikal Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/42/Karaikal_Beach_View.jpg",
            description: "A calm and less crowded beach with a lovely promenade — ideal for picnics and relaxation."
        },
        {
            name: "Sri Saneeswara Bhagavan Temple (Thirunallar)",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Thirunallar_Saneeswaran_Temple.jpg",
            description: "A highly revered temple dedicated to Lord Shani (Saturn) — one of the Navagraha temples in India."
        }
    ]
},
{
    name: "Mahe",
    image: "Mahe.jpg",
    attractions: ["Mahe River Walkway", "St. Theresa's Church", "Tagore Park", "Mahe Beach"],
    description: "Mahe is a tiny district on the west coast, surrounded by Kerala. It offers a mix of French heritage, colonial churches, and tranquil riverbanks.",
    bestTime: "October to February",
    famousFor: "Colonial history, Mahe River, duty-free liquor, French legacy",
    languages: "Malayalam, French, English",
    airport: "Kannur International Airport",
    airportDistance: "40 km from Mahe",
    railwayStations: "Mahe Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/6f/Mahe_River_Walk.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/71/St_Theresa_Church_Mahe.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4c/Tagore_Park_Mahe.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6e/Mahe_Beach_View.jpg"
    ],
    attractionsDetails: [
        {
            name: "Mahe River Walkway",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Mahe_River_Walk.jpg",
            description: "A scenic riverside path with colonial-style railings, trees, and stunning sunset views."
        },
        {
            name: "St. Theresa's Church",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/71/St_Theresa_Church_Mahe.jpg",
            description: "A beautiful 18th-century Roman Catholic church reflecting French architecture and religious history."
        }
    ]
},
                   {
    name: "Yanam",
    image: "Yanam.jpg",
    attractions: ["Yanam Riverfront", "Our Lady of Assumption Church", "Grand Mosque", "Rajiv Gandhi Beach"],
    description: "Yanam is a small coastal town in Andhra Pradesh with a unique blend of French legacy and Telugu culture, known for its scenic Godavari riverbanks.",
    bestTime: "November to February",
    famousFor: "Godavari riverfront, French legacy, cultural fusion",
    languages: "Telugu, French, English",
    airport: "Rajahmundry Airport",
    airportDistance: "80 km from Yanam",
    railwayStations: "Kakinada Town (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/37/Yanam_Riverfront_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f9/Our_Lady_of_Assumption_Church_Yanam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/ab/Yanam_Mosque.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/87/Yanam_Rajiv_Gandhi_Beach.jpg"
    ],
    attractionsDetails: [
        {
            name: "Yanam Riverfront",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/37/Yanam_Riverfront_View.jpg",
            description: "A well-maintained walkway along the Godavari River with sculptures, gardens, and peaceful views."
        },
        {
            name: "Our Lady of Assumption Church",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Our_Lady_of_Assumption_Church_Yanam.jpg",
            description: "A prominent Catholic church built during French rule, known for its white façade and calm interiors."
        }
    ]
}

                ]
            },
            {
                name: "Goa",
                description: "India's beach paradise, known for its sandy shores, nightlife, and Portuguese heritage. Goa offers a perfect mix of relaxation and adventure.",
                image: "goa.jpg",
                districts: [
                    {
                        name: "North Goa",
                        image: "nort-goa.jpg",
                        attractions: ["Calangute Beach", "Fort Aguada", "Anjuna Flea Market", "Chapora Fort"],
                        description: "North Goa is known for its vibrant beaches, bustling nightlife, and water sports. It's the more commercial and touristy part of Goa with a lively atmosphere.",
                        bestTime: "November to February",
                        famousFor: "Beaches, nightlife, water sports",
                        languages: "Konkani, English, Hindi",
                        airport: "Dabolim Airport",
                        airportDistance: "40 km from Calangute",
                        railwayStations: "Thivim",
                        gallery: [
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Calangute Beach",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "Known as the 'Queen of Beaches', Calangute is Goa's largest beach and most popular tourist destination. It offers water sports, shacks, and a vibrant atmosphere."
                            },
                            {
                                name: "Fort Aguada",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A well-preserved 17th-century Portuguese fort overlooking the Arabian Sea. The fort has a lighthouse and offers panoramic views of the coastline."
                            },
                            {
                                name: "Anjuna Flea Market",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A famous weekly market held every Wednesday where vendors sell clothes, jewelry, handicrafts, and more. The market has a hippie vibe with live music and food stalls."
                            }
                        ]
                    },
                    {
                        name: "South Goa",
                        image: "south goa.jpg",
                        attractions: ["Palolem Beach", "Colva Beach", "Basilica of Bom Jesus", "Dudhsagar Falls"],
                        description: "South Goa is more serene and less crowded than North Goa, with pristine beaches, luxury resorts, and historic churches. It's ideal for those seeking peace and relaxation.",
                        bestTime: "November to February",
                        famousFor: "Secluded beaches, heritage churches, nature",
                        languages: "Konkani, English, Hindi",
                        airport: "Dabolim Airport",
                        airportDistance: "25 km from Margao",
                        railwayStations: "Madgaon",
                        gallery: [
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Palolem Beach",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A crescent-shaped beach with calm waters, surrounded by coconut palms. Known for its scenic beauty, dolphin spotting trips, and beach huts."
                            },
                            {
                                name: "Basilica of Bom Jesus",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A UNESCO World Heritage Site that houses the mortal remains of St. Francis Xavier. The church is a fine example of Baroque architecture in India."
                            },
                            {
                                name: "Dudhsagar Falls",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A spectacular four-tiered waterfall on the Mandovi River, located on the Goa-Karnataka border. The falls are surrounded by lush forests and are accessible by jeep safari."
                            }
                        ]
                    },
                    {
                        name: "Panaji",
                        image: "Panaji.webp",
                        attractions: ["Fontainhas", "Dona Paula", "Miramar Beach", "Church of Our Lady of the Immaculate Conception"],
                        description: "Panaji (Panjim) is Goa's capital, known for its Portuguese-style architecture, relaxed pace, and riverside location. The city offers a blend of heritage and modernity.",
                        bestTime: "October to March",
                        famousFor: "Portuguese heritage, riverside charm, food",
                        languages: "Konkani, English, Hindi",
                        airport: "Dabolim Airport",
                        airportDistance: "30 km from Panaji",
                        railwayStations: "Karmali",
                        gallery: [
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        ],
                        attractionsDetails: [
                            {
                                name: "Fontainhas",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "Panaji's Latin Quarter, with narrow winding streets and colorful Portuguese-style houses. The area has a distinct Mediterranean feel with bakeries, cafes, and art galleries."
                            },
                            {
                                name: "Dona Paula",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A scenic viewpoint where the Mandovi and Zuari rivers meet the Arabian Sea. The area has a jetty, gardens, and is associated with a romantic local legend."
                            },
                            {
                                name: "Church of Our Lady of the Immaculate Conception",
                                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                                description: "A beautiful whitewashed church built in 1541, featuring a grand Baroque-style staircase and a prominent clock tower. It's one of Panaji's most recognizable landmarks."
                            }
                        ]
                    }
                ]
            },
            {
                name: " Telangana ",
                description: "India's youngest state, born in 2014, blends rich history with rapid modernization. Known for the bustling tech hub of Hyderabad, iconic Charminar, and aromatic Hyderabadi biryani, Telangana dazzles with its Deccan heritage, vibrant festivals like Bonalu, and thriving IT corridors. From the ancient Golconda Fort to the serene Hussain Sagar Lake, the state offers a dynamic mix of tradition and progress.",
                image: "telangana.jpg",
                districts: [
                    {
    name: "Adilabad",
    image: "adilabad.jpg",
    attractions: ["Kuntala Waterfall", "Basar Saraswathi Temple", "Pochera Falls", "Kala Ashram"],
    description: "Adilabad is a northern Telangana district known for its waterfalls, temples, and tribal culture. It borders Maharashtra and is rich in natural beauty.",
    bestTime: "October to March",
    famousFor: "Waterfalls, temples, tribal art",
    languages: "Telugu, Marathi, Gondi",
    airport: "Hyderabad Rajiv Gandhi International Airport",
    airportDistance: "300 km from Adilabad",
    railwayStations: "Adilabad Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Kuntala_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4a/Basar_Saraswathi_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e7/Pochera_Falls_Adilabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b6/Kala_Ashram_Adilabad.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kuntala Waterfall",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Kuntala_Waterfalls.jpg",
            description: "Telangana's highest waterfall, located in a forested region and a popular picnic spot."
        },
        {
            name: "Basar Saraswathi Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Basar_Saraswathi_Temple.jpg",
            description: "One of the two famous Saraswathi temples in India, frequented by students for blessings."
        }
    ]
},

{
    name: "Bhadradri Kothagudem",
    image: "bhadradri.jpg",
    attractions: ["Bhadrachalam Temple", "Kinnerasani Wildlife Sanctuary", "Papi Hills", "Coal Mines"],
    description: "Located in eastern Telangana, this district is known for the revered Bhadrachalam Rama Temple, coal mining, and lush forest reserves.",
    bestTime: "October to February",
    famousFor: "Rama Temple, coal mines, forest tourism",
    languages: "Telugu, English",
    airport: "Rajahmundry Airport (AP)",
    airportDistance: "110 km from Bhadrachalam",
    railwayStations: "Bhadrachalam Road Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f1/Bhadrachalam_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/17/Kinnerasani_Wildlife_Sanctuary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/79/Papi_Hills_Godavari.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/28/SCCL_Coal_Mine_Bhadradri.jpg"
    ],
    attractionsDetails: [
        {
            name: "Bhadrachalam Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Bhadrachalam_Temple.jpg",
            description: "An important pilgrimage site dedicated to Lord Rama on the banks of River Godavari."
        },
        {
            name: "Kinnerasani Wildlife Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/17/Kinnerasani_Wildlife_Sanctuary.jpg",
            description: "A rich biodiversity hotspot surrounding the Kinnerasani River and reservoir."
        }
    ]
},
{
    name: "Hyderabad",
    image: "hyderabad.jpg",
    attractions: ["Charminar", "Golconda Fort", "Hussain Sagar Lake", "Ramoji Film City"],
    description: "Hyderabad, the capital of Telangana, is a bustling tech hub and cultural center, blending ancient Islamic architecture with modern urban living.",
    bestTime: "October to February",
    famousFor: "Biryani, Charminar, pearls, IT hub",
    languages: "Telugu, Urdu, English",
    airport: "Rajiv Gandhi International Airport",
    airportDistance: "25 km from city center",
    railwayStations: "Hyderabad Deccan, Secunderabad, Kacheguda",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/45/Charminar_Hyderabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/db/Golconda_Fort_Hyderabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/7e/Hussain_Sagar_Lake_Hyderabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fd/Ramoji_Film_City_Hyderabad.jpg"
    ],
    attractionsDetails: [
        {
            name: "Charminar",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/45/Charminar_Hyderabad.jpg",
            description: "Iconic 16th-century monument and mosque with four minarets, surrounded by bustling markets."
        },
        {
            name: "Golconda Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/db/Golconda_Fort_Hyderabad.jpg",
            description: "A majestic fortress once known for diamond trade, with acoustical wonders and light shows."
        }
    ]
},
{
    name: "Jagtial",
    image: "jagtial.jpg",
    attractions: ["Jagtial Fort", "Kondagattu Anjaneya Swamy Temple", "Dhulikatta Buddhist Remains", "Mallaram Forest"],
    description: "Jagtial is known for its historic twin-moated fort, ancient temples, and archaeological sites reflecting Buddhist heritage.",
    bestTime: "October to February",
    famousFor: "Forts, temples, Buddhist sites",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "215 km from Jagtial",
    railwayStations: "Jagtial Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/9/99/Jagtial_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/32/Kondagattu_Anjaneya_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b7/Dhulikatta_Buddhist_Remains.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d0/Mallaram_Forest_Jagtial.jpg"
    ],
    attractionsDetails: [
        {
            name: "Jagtial Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/99/Jagtial_Fort.jpg",
            description: "An 18th-century fort built with moats and bastions in a unique Indo-European style."
        },
        {
            name: "Kondagattu Anjaneya Swamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/32/Kondagattu_Anjaneya_Temple.jpg",
            description: "A revered temple dedicated to Hanuman, nestled among the hills, attracting devotees year-round."
        }
    ]
},
{
    name: "Jangaon",
    image: "jangaon.jpg",
    attractions: ["Kesari Hanuman Temple (Palakurthi)", "Yadagirigutta Temple", "Antharam Waterfalls", "Kottha Reddy Fort"],
    description: "Jangaon is a historic district with peaceful temples and scenic waterfalls. It blends cultural heritage with serene natural landscapes.",
    bestTime: "October to February",
    famousFor: "Temples, waterfalls, heritage forts",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "95 km from Jangaon",
    railwayStations: "Jangaon Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/4c/Yadagirigutta_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/57/Antharam_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/17/Kottha_Reddy_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/9e/Kalabushana_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kesari Hanuman Temple (Palakurthi)",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Yadagirigutta_Temple.jpg",
            description: "A distinctive Hanuman temple perched on a hillock, known for its giant statue and panoramic views."
        },
        {
            name: "Antharam Waterfalls",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/57/Antharam_Waterfalls.jpg",
            description: "A hidden cascade surrounded by rocks and forest, ideal for nature escapes and picnics."
        }
    ]
},
{
    name: "Jayashankar Bhupalpally",
    image: "jayashankar.jpg",
    attractions: ["Kannepalli Temple", "Ramappa Temple (nearby in Mulugu)", "Kawal Wildlife Sanctuary", "Bheemuni Paadam"],
    description: "This forested district offers wildlife, spirituality, and lesser-known cultural spots—an adventure for nature lovers.",
    bestTime: "October to March",
    famousFor: "Wildlife, temples, waterfalls",
    languages: "Telugu, Gondi",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "180 km from Bhupalpally",
    railwayStations: "Bhupalpally Railway Station (limited)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/65/Kawal_Wildlife_Sanctuary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/30/Ramappa_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/71/Kannepalli_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8c/Bheemuni_Paadam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kawal Wildlife Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/65/Kawal_Wildlife_Sanctuary.jpg",
            description: "A dense forest reserve home to tigers, leopards, gaurs, and rich birdlife."
        },
        {
            name: "Ramappa Temple (nearby in Mulugu)",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/30/Ramappa_Temple.jpg",
            description: "A UNESCO World Heritage temple known for its exquisite Kakatiya-era carvings."
        }
    ]
},
{
    name: "Jogulamba Gadwal",
    image: "gadwal.jpg",
    attractions: ["Jogulamba Temple", "Gadwal Fort", "Basar Saraswathi Temple (nearby)", "Kabba-nur Reserve Forest"],
    description: "Centered around Gadwal town, this district mixes temple heritage with picturesque forts and forested scenery.",
    bestTime: "October to February",
    famousFor: "Jogulamba temple, forts, forests",
    languages: "Telugu, Kannada",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "250 km from Gadwal",
    railwayStations: "Gadwal Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/2d/Jogulamba_Temple_Gadwal.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/79/Gadwal_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4a/Basar_Saraswathi_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/ce/Kabba-nur_Forest.jpg"
    ],
    attractionsDetails: [
        {
            name: "Jogulamba Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Jogulamba_Temple_Gadwal.jpg",
            description: "One of the 18 Maha Shakti Peethas, this renowned temple draws devotees from across South India."
        },
        {
            name: "Gadwal Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Gadwal_Fort.jpg",
            description: "An impressive fort with bastions and moats built by the Gadwal Rajas."
        }
    ]
},
{
    name: "Kamareddy",
    image: "kamareddy.jpg",
    attractions: ["Kuntala Waterfalls (shared)", "Kakathiya Sita Rama Temple", "Manjira Dam", "Jalapatham Temple"],
    description: "This district features a mix of nature and spirituality, with scenic waterfalls, dams, and historic temples.",
    bestTime: "October to February",
    famousFor: "Waterfalls, dams, temples",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "160 km from Kamareddy",
    railwayStations: "Kamareddy Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Kuntala_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6f/Manjira_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/12/Kakathiya_Sita_Rama_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/9e/Jalapatham_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Manjira Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Manjira_Dam.jpg",
            description: "A scenic reservoir offering boating and lush surroundings near the Manjira River."
        },
        {
            name: "Kakathiya Sita Rama Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/12/Kakathiya_Sita_Rama_Temple.jpg",
            description: "A historic temple with classic Kakatiya architectural elements."
        }
    ]
},
{
    name: "Karimnagar",
    image: "karimnagar.jpg",
    attractions: ["Elgandal Fort", "Lower Manair Dam", "Ujwala Park", "Kondagattu Anjaneya Swamy Temple"],
    description: "Karimnagar is a cultural hub known for its forts, scenic dams, and beautiful temples. It is also a major center for granite and textile industries.",
    bestTime: "October to February",
    famousFor: "Forts, dams, temples, granite",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "170 km from Karimnagar",
    railwayStations: "Karimnagar Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/42/Elgandal_Fort_Karimnagar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5e/Lower_Manair_Dam_Karimnagar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6f/Ujwala_Park_Karimnagar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/32/Kondagattu_Anjaneya_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Elgandal Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/42/Elgandal_Fort_Karimnagar.jpg",
            description: "An ancient hilltop fort on the banks of the Manair River, offering panoramic views and historical ruins."
        },
        {
            name: "Lower Manair Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Lower_Manair_Dam_Karimnagar.jpg",
            description: "A picturesque spot and major water source that doubles as a popular local picnic destination."
        }
    ]
},
{
    name: "Khammam",
    image: "khammam.jpg",
    attractions: ["Khammam Fort", "Lakaram Lake", "Nelakondapalli", "Kusumanchi Temples"],
    description: "Khammam is a historical and cultural destination, famous for its fort, temples, and ancient Buddhist sites.",
    bestTime: "October to February",
    famousFor: "Fort, ancient temples, Buddhist heritage",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "200 km from Khammam",
    railwayStations: "Khammam Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/2c/Khammam_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/38/Lakaram_Lake_Khammam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b9/Nelakondapalli_Stupa_Khammam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d2/Kusumanchi_Temple_Khammam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Khammam Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Khammam_Fort.jpg",
            description: "A large fort that showcases both Islamic and Hindu architectural styles, located on a hill."
        },
        {
            name: "Nelakondapalli",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Nelakondapalli_Stupa_Khammam.jpg",
            description: "An important Buddhist archaeological site with a large stupa and relics from ancient times."
        }
    ]
},
{
    name: "Komaram Bheem Asifabad",
    image: "asifabad.jpg",
    attractions: ["Kawal Tiger Reserve", "Jainath Temple", "Sirpur Forest", "Komaram Bheem Memorial"],
    description: "Named after tribal leader Komaram Bheem, this district is covered with dense forests, rich wildlife, and cultural significance.",
    bestTime: "October to February",
    famousFor: "Tribal heritage, forests, wildlife",
    languages: "Telugu, Gondi, Marathi",
    airport: "Nagpur Airport (Maharashtra)",
    airportDistance: "190 km from Asifabad",
    railwayStations: "Asifabad Road Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Kawal_Tiger_Reserve.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Jainath_Temple_Adilabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/39/Sirpur_Forest_Telangana.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Komaram_Bheem_Memorial_Asifabad.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kawal Tiger Reserve",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Kawal_Tiger_Reserve.jpg",
            description: "One of the oldest tiger reserves in India, home to diverse flora and fauna."
        },
        {
            name: "Komaram Bheem Memorial",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Komaram_Bheem_Memorial_Asifabad.jpg",
            description: "A tribute to the tribal freedom fighter who fought for the rights of Adivasis against the Nizam rule."
        }
    ]
},
{
    name: "Mahabubabad",
    image: "mahabubabad.jpg",
    attractions: ["Bayyaram Mines", "Edubala Caves", "Pandavula Gutta", "Kuravi Veerabhadra Temple"],
    description: "Mahabubabad is a tribal-dominated district rich in minerals, ancient caves, and scenic hills. It's also known for its heritage temples.",
    bestTime: "October to February",
    famousFor: "Tribal culture, minerals, ancient caves",
    languages: "Telugu, Lambadi, Gondi",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "200 km from Mahabubabad",
    railwayStations: "Mahabubabad Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e2/Bayyaram_Mines_Telangana.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/17/Edubala_Caves.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8a/Pandavula_Gutta_Mahabubabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/63/Kuravi_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Pandavula Gutta",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Pandavula_Gutta_Mahabubabad.jpg",
            description: "A hill believed to be visited by the Pandavas, offering trekking and panoramic views."
        },
        {
            name: "Kuravi Veerabhadra Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/63/Kuravi_Temple.jpg",
            description: "A historic temple dedicated to Lord Veerabhadra, associated with legends from the Ramayana."
        }
    ]
},
{
    name: "Mahabubnagar",
    image: "mahabubnagar.jpg",
    attractions: ["Pillalamarri Banyan Tree", "Jurala Dam", "Gadwal Fort", "Koilsagar Dam"],
    description: "Mahabubnagar, once known as Palamoor, is rich in history and nature. It is home to ancient forts, massive dams, and a 700-year-old banyan tree.",
    bestTime: "October to February",
    famousFor: "Historic forts, large dams, ancient banyan tree",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "100 km from Mahabubnagar",
    railwayStations: "Mahabubnagar Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/29/Pillalamarri_Banyan_Tree.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/ab/Jurala_Dam_Mahabubnagar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2b/Gadwal_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Koilsagar_Dam.jpg"
    ],
    attractionsDetails: [
        {
            name: "Pillalamarri Banyan Tree",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/29/Pillalamarri_Banyan_Tree.jpg",
            description: "A 700-year-old banyan tree sprawling across 3 acres, offering a serene green canopy."
        },
        {
            name: "Jurala Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Jurala_Dam_Mahabubnagar.jpg",
            description: "A major irrigation and hydroelectric project on the Krishna River, surrounded by scenic views."
        }
    ]
},
{
    name: "Mancherial",
    image: "mancherial.jpg",
    attractions: ["Kawal Tiger Reserve", "Singareni Coal Mines", "Satnala Dam", "Sri Gudem Gutta Temple"],
    description: "Mancherial is an industrial district known for its coal mining operations and proximity to the lush Kawal Tiger Reserve.",
    bestTime: "October to February",
    famousFor: "Coal mining, tiger reserve, temples",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "270 km from Mancherial",
    railwayStations: "Mancherial Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Kawal_Tiger_Reserve.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d1/Singareni_Collieries.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/cf/Satnala_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/69/Gudem_Gutta_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kawal Tiger Reserve",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Kawal_Tiger_Reserve.jpg",
            description: "A protected forest area housing Bengal tigers, leopards, and diverse flora and fauna."
        },
        {
            name: "Singareni Coal Mines",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Singareni_Collieries.jpg",
            description: "One of India’s largest coal fields, vital for power generation and employment in the region."
        }
    ]
},
{
    name: "Medak",
    image: "medak.jpg",
    attractions: ["Medak Cathedral", "Medak Fort", "Pocharam Dam & Wildlife Sanctuary", "Edupayala Vana Durga Temple"],
    description: "Medak is a historically and architecturally rich district, home to one of Asia's largest churches and impressive natural landscapes.",
    bestTime: "October to February",
    famousFor: "Cathedral, forts, wildlife sanctuary",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "100 km from Medak",
    railwayStations: "Akanapet Railway Station (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/a/a6/Medak_Cathedral.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e1/Medak_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b2/Pocharam_Wildlife_Sanctuary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/63/Edupally_Temple_Medak.jpg"
    ],
    attractionsDetails: [
        {
            name: "Medak Cathedral",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Medak_Cathedral.jpg",
            description: "A stunning Gothic-style church built by the British in early 20th century; Asia’s largest cathedral."
        },
        {
            name: "Pocharam Wildlife Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Pocharam_Wildlife_Sanctuary.jpg",
            description: "A tranquil retreat near Pocharam Dam with lush greenery, birds, and wildlife."
        }
    ]
},
{
    name: "Medchal–Malkajgiri",
    image: "medchal.jpg",
    attractions: ["Shamirpet Lake", "Runway 9 Amusement Park", "Deer Park", "Keesaragutta Temple"],
    description: "Part of the Hyderabad metropolitan area, Medchal–Malkajgiri blends urban vibes with nature escapes and heritage sites.",
    bestTime: "October to February",
    famousFor: "Urban tourism, temples, parks",
    languages: "Telugu, Urdu, English",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "55 km from Medchal",
    railwayStations: "Malkajgiri, Bolarum, Medchal",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Shamirpet_Lake.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/28/Runway9_Hyderabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/9e/Keesaragutta_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6c/Deer_Park_Shamirpet.jpg"
    ],
    attractionsDetails: [
        {
            name: "Shamirpet Lake",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Shamirpet_Lake.jpg",
            description: "A peaceful lake perfect for picnics and birdwatching, often visited by Hyderabad residents."
        },
        {
            name: "Keesaragutta Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Keesaragutta_Temple.jpg",
            description: "A temple dedicated to Lord Shiva with ancient inscriptions and scenic surroundings."
        }
    ]
},
{
    name: "Mulugu",
    image: "mulugu.jpg",
    attractions: ["Ramappa Temple", "Bogatha Waterfalls", "Laknavaram Lake", "Medaram Jatara Site"],
    description: "Mulugu is a culturally and naturally rich district famous for the UNESCO-listed Ramappa Temple, scenic lakes, and tribal festivals like Sammakka-Sarakka Jatara.",
    bestTime: "October to February",
    famousFor: "Temples, waterfalls, tribal festivals",
    languages: "Telugu, Lambadi, Koya",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "250 km from Mulugu",
    railwayStations: "Warangal Junction (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/30/Ramappa_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e6/Bogatha_Waterfalls_Mulugu.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/66/Laknavaram_Lake.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/00/Medaram_Jatara.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ramappa Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/30/Ramappa_Temple.jpg",
            description: "A Kakatiya marvel and UNESCO World Heritage Site known for intricate sandstone carvings and floating bricks."
        },
        {
            name: "Bogatha Waterfalls",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Bogatha_Waterfalls_Mulugu.jpg",
            description: "Often called the 'Niagara of Telangana', it's a serene and scenic multi-tier waterfall."
        }
    ]
},
{
    name: "Nagarkurnool",
    image: "nagarkurnool.jpg",
    attractions: ["Srisailam Forest (Nallamala Hills)", "Mallela Theertham Waterfall", "Umamaheshwaram Temple", "Kadile Papahareshwar Temple"],
    description: "Nagarkurnool is a tranquil district with sacred temples, lush Nallamala forests, and beautiful waterfalls—a spiritual and natural getaway.",
    bestTime: "October to February",
    famousFor: "Temples, forest treks, waterfalls",
    languages: "Telugu, Lambadi",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "130 km from Nagarkurnool",
    railwayStations: "Jadcherla Station (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/63/Nallamala_Forest.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/36/Mallela_Theertham_Waterfall.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5a/Umamaheshwaram_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/db/Kadile_Papahareshwar_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Mallela Theertham Waterfall",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Mallela_Theertham_Waterfall.jpg",
            description: "A picturesque waterfall tucked inside Nallamala forests, believed to be visited by sages."
        },
        {
            name: "Umamaheshwaram Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Umamaheshwaram_Temple.jpg",
            description: "A temple dedicated to Lord Shiva nestled within the cool cliffs of Nallamala hills."
        }
    ]
},
{
    name: "Nalgonda",
    image: "nalgonda.jpg",
    attractions: ["Nagarjuna Sagar Dam", "Ethipothala Waterfall", "Yadagiri Gutta", "Bhongir Fort"],
    description: "Nalgonda offers a mix of ancient Buddhist history, massive dams, and hilltop forts. A historically rich and scenic destination.",
    bestTime: "October to March",
    famousFor: "Dams, waterfalls, forts, temples",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "105 km from Nalgonda",
    railwayStations: "Nalgonda Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Nagarjuna_Sagar_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/49/Ethipothala_Waterfall.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4c/Yadagirigutta_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Bhongir_Fort.jpg"
    ],
    attractionsDetails: [
        {
            name: "Nagarjuna Sagar Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Nagarjuna_Sagar_Dam.jpg",
            description: "One of the world’s largest masonry dams, built across the Krishna River with scenic views."
        },
        {
            name: "Bhongir Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Bhongir_Fort.jpg",
            description: "A fort built on a monolithic rock formation offering a panoramic view of the town."
        }
    ]
},
{
    name: "Narayanpet",
    image: "narayanpet.jpg",
    attractions: ["Narayanpet Fort", "Venkateshwara Swamy Temple", "Kodangal Forest", "Sri Swayambhu Lakshmi Narasimha Swamy Temple"],
    description: "Narayanpet is known for its unique handloom sarees, heritage temples, and quiet countryside charm.",
    bestTime: "October to February",
    famousFor: "Handloom sarees, temples, heritage sites",
    languages: "Telugu, Kannada",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "160 km from Narayanpet",
    railwayStations: "Narayanpet Road Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/5/55/Narayanpet_Sarees_Weaving.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2a/Narayanpet_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4d/Swayambhu_Lakshmi_Narasimha_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f0/Kodangal_Forest_View.jpg"
    ],
    attractionsDetails: [
        {
            name: "Narayanpet Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Narayanpet_Fort.jpg",
            description: "An ancient fort reflecting the region's princely past, located in the heart of the district."
        },
        {
            name: "Sri Swayambhu Lakshmi Narasimha Swamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Swayambhu_Lakshmi_Narasimha_Temple.jpg",
            description: "A peaceful hill temple dedicated to Lord Narasimha, offering scenic views and spiritual ambiance."
        }
    ]
},
{
    name: "Nirmal",
    image: "nirmal.jpg",
    attractions: ["Kuntala Waterfalls", "Pochera Waterfalls", "Nirmal Fort", "Kadili Temple"],
    description: "Nirmal is known for its scenic waterfalls and its famous traditional Nirmal paintings and toys. It is nestled amidst the Sahyadri hills with a cool and green environment.",
    bestTime: "October to February",
    famousFor: "Waterfalls, Nirmal paintings, handicrafts",
    languages: "Telugu, Urdu, Marathi",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "260 km from Nirmal",
    railwayStations: "Adilabad Railway Station (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Kuntala_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1d/Pochera_Waterfalls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4d/Nirmal_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/91/Kadili_Temple_Nirmal.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kuntala Waterfalls",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Kuntala_Waterfalls.jpg",
            description: "The highest waterfall in Telangana, formed by the Kadam River, surrounded by thick forests and rocks."
        },
        {
            name: "Pochera Waterfalls",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Pochera_Waterfalls.jpg",
            description: "A wide, multi-layered waterfall, less crowded and perfect for picnics and nature lovers."
        }
    ]
},
{
    name: "Nizamabad",
    image: "nizamabad.jpg",
    attractions: ["Nizamabad Fort", "Pocharam Reservoir", "Ali Sagar Park", "Dichpally Ramalayam Temple"],
    description: "A blend of heritage and nature, Nizamabad is a historic town once ruled by the Nizams and is known for temples, forts, and lakes.",
    bestTime: "October to February",
    famousFor: "Fort, temples, lakes",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "175 km from Nizamabad",
    railwayStations: "Nizamabad Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/3a/Nizamabad_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2d/Pocharam_Reservoir_Nizamabad.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5c/Ali_Sagar_Park.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/47/Dichpally_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Dichpally Ramalayam Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/47/Dichpally_Temple.jpg",
            description: "An 11th-century temple known for its intricate carvings and resemblance to Khajuraho architecture."
        },
        {
            name: "Pocharam Reservoir",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Pocharam_Reservoir_Nizamabad.jpg",
            description: "A serene water body surrounded by forest, ideal for birdwatching and nature walks."
        }
    ]
},
{
    name: "Peddapalli",
    image: "peddapalli.jpg",
    attractions: ["Ramagundam Dam", "Godavari River View", "Odela Temple", "Ramagundam Thermal Power Station"],
    description: "Peddapalli is an industrial hub known for the Ramagundam thermal power plant and its location by the scenic Godavari River.",
    bestTime: "October to February",
    famousFor: "Thermal power plant, river views, temples",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "230 km from Peddapalli",
    railwayStations: "Ramagundam, Peddapalli Railway Stations",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/07/Ramagundam_Thermal_Power_Plant.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/eb/Godavari_River_Telangana.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2e/Odela_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fc/Ramagundam_Dam_View.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ramagundam Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Ramagundam_Dam_View.jpg",
            description: "A major dam near the thermal plant with pleasant views and cool breezes from the Godavari."
        },
        {
            name: "Odela Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Odela_Temple.jpg",
            description: "A well-known temple dedicated to Lord Mallikarjuna Swamy, attracting pilgrims from surrounding areas."
        }
    ]
},
{
    name: "Peddapalli",
    image: "peddapalli.jpg",
    attractions: ["Ramagundam Dam", "Godavari River View", "Odela Temple", "Ramagundam Thermal Power Station"],
    description: "Peddapalli is an industrial hub known for the Ramagundam thermal power plant and its location by the scenic Godavari River.",
    bestTime: "October to February",
    famousFor: "Thermal power plant, river views, temples",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "230 km from Peddapalli",
    railwayStations: "Ramagundam, Peddapalli Railway Stations",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/07/Ramagundam_Thermal_Power_Plant.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/eb/Godavari_River_Telangana.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2e/Odela_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fc/Ramagundam_Dam_View.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ramagundam Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Ramagundam_Dam_View.jpg",
            description: "A major dam near the thermal plant with pleasant views and cool breezes from the Godavari."
        },
        {
            name: "Odela Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Odela_Temple.jpg",
            description: "A well-known temple dedicated to Lord Mallikarjuna Swamy, attracting pilgrims from surrounding areas."
        }
    ]
},
{
    name: "Rajanna Sircilla",
    image: "sircilla.jpg",
    attractions: ["Sircilla Textile Park", "Sri Raja Rajeshwara Swamy Temple", "Ellanthakunta Forest", "Vemulawada Temple (nearby)"],
    description: "Sircilla is known as the 'Textile Town' of Telangana due to its power loom industry. It also has scenic forests and revered temples.",
    bestTime: "October to February",
    famousFor: "Textile industry, temples, forests",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "160 km from Sircilla",
    railwayStations: "Sircilla (nearest major: Karimnagar Station)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/9/91/Sircilla_Textile_Park.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/da/Raja_Rajeshwara_Temple_Vemulawada.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5d/Ellanthakunta_Forest_Sircilla.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e4/Vemulawada_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Sri Raja Rajeshwara Swamy Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Raja_Rajeshwara_Temple_Vemulawada.jpg",
            description: "A famous Shiva temple in nearby Vemulawada, often called the 'Dakshina Kashi'."
        },
        {
            name: "Sircilla Textile Park",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Sircilla_Textile_Park.jpg",
            description: "A major center for textile production with hundreds of power looms and weaving units."
        }
    ]
},
{
    name: "Rangareddy",
    image: "rangareddy.jpg",
    attractions: ["Ananthagiri Hills", "Chilkur Balaji Temple", "Mrugavani National Park", "Ocean Park"],
    description: "Rangareddy surrounds Hyderabad and is a blend of urban outskirts and natural getaways like hills, lakes, and spiritual destinations.",
    bestTime: "October to February",
    famousFor: "Weekend getaways, hills, temples, amusement parks",
    languages: "Telugu, Urdu, English",
    airport: "Rajiv Gandhi International Airport (Shamshabad, within district)",
    airportDistance: "Within Rangareddy",
    railwayStations: "Lingampally, Shankarpalli, and Hyderabad stations",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/b4/Ananthagiri_Hills_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/71/Chilkur_Balaji_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mrugavani_National_Park.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2e/Ocean_Park_Hyderabad.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ananthagiri Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Ananthagiri_Hills_View.jpg",
            description: "A scenic hill station known for trekking, camping, and the Anantha Padmanabha Swamy temple."
        },
        {
            name: "Chilkur Balaji Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Chilkur_Balaji_Temple.jpg",
            description: "Also called 'Visa Balaji', this temple is famous for devotees seeking overseas travel blessings."
        }
    ]
},
{
    name: "Sangareddy",
    image: "sangareddy.jpg",
    attractions: ["Heritage Jail Museum", "Manjeera Reservoir", "Singur Dam", "Kethaki Sangameshwara Swamy Temple"],
    description: "Sangareddy is a growing industrial and heritage hub, famous for its unique jail museum and beautiful water bodies like Manjeera River.",
    bestTime: "October to February",
    famousFor: "Heritage jail, reservoirs, temples",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "70 km from Sangareddy",
    railwayStations: "Zaheerabad, Shankarpalli (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/42/Sangareddy_Jail_Museum.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f7/Manjeera_Reservoir.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5e/Singur_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ea/Kethaki_Sangameshwara_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Heritage Jail Museum",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/42/Sangareddy_Jail_Museum.jpg",
            description: "A unique museum where visitors can experience prison life for 24 hours in an old colonial jail."
        },
        {
            name: "Manjeera Reservoir",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Manjeera_Reservoir.jpg",
            description: "A serene lake popular for birdwatching, boating, and nature walks."
        }
    ]
},
{
    name: "Siddipet",
    image: "siddipet.jpg",
    attractions: ["Komati Cheruvu", "Koti Lingala Temple", "Ranganayaka Sagar Reservoir", "Sri Venkateshwara Swamy Temple (Kodur)"],
    description: "Siddipet is known for its clean townscapes, serene lakes, and newly built irrigation reservoirs that have transformed the local economy and tourism.",
    bestTime: "October to February",
    famousFor: "Lakes, temples, cleanliness",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "120 km from Siddipet",
    railwayStations: "Gajwel (nearest planned station), nearby: Kazipet",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/13/Komati_Cheruvu_Siddipet.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/dd/Koti_Lingala_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e6/Ranganayaka_Sagar_Reservoir.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f3/Kodur_Temple_Siddipet.jpg"
    ],
    attractionsDetails: [
        {
            name: "Komati Cheruvu",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/13/Komati_Cheruvu_Siddipet.jpg",
            description: "A beautifully developed lake with a suspension bridge, boating, and walking paths."
        },
        {
            name: "Ranganayaka Sagar Reservoir",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Ranganayaka_Sagar_Reservoir.jpg",
            description: "Part of the Kaleshwaram Project, offering scenic views and improving irrigation in the region."
        }
    ]
},
{
    name: "Suryapet",
    image: "suryapet.jpg",
    attractions: ["Phanigiri Buddhist Site", "Pillalamarri Temple", "Janapadu Dargah", "Kodad Science Center"],
    description: "Suryapet is a well-planned city with ancient Buddhist relics, temples, and a growing educational and urban landscape.",
    bestTime: "October to February",
    famousFor: "Buddhist sites, temples, cleanliness",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "140 km from Suryapet",
    railwayStations: "Suryapet (under construction, nearest: Nadikudi)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/41/Phanigiri_Buddhist_Site.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/35/Pillalamarri_Temple_Suryapet.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bb/Janapadu_Dargah_Suryapet.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/c0/Kodad_Science_Center.jpg"
    ],
    attractionsDetails: [
        {
            name: "Phanigiri Buddhist Site",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/41/Phanigiri_Buddhist_Site.jpg",
            description: "An important Buddhist archaeological site with stupas and viharas, dating back to 1st century CE."
        },
        {
            name: "Pillalamarri Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/35/Pillalamarri_Temple_Suryapet.jpg",
            description: "A 13th-century Kakatiya-style Shiva temple with beautiful carvings and stone architecture."
        }
    ]
},
{
    name: "Vikarabad",
    image: "vikarabad.jpg",
    attractions: ["Ananthagiri Hills", "Kotepally Reservoir", "Nagasamudram Lake", "Bugga Ramalingeswara Temple"],
    description: "Vikarabad is a beautiful hill region near Hyderabad known for its lush forests, trekking trails, lakes, and a tranquil climate.",
    bestTime: "July to February",
    famousFor: "Hills, trekking, lakes, temples",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "90 km from Vikarabad",
    railwayStations: "Vikarabad Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1e/Ananthagiri_Hills_Telangana.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fb/Kotepally_Reservoir_Boating.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ea/Nagasamudram_Lake.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/72/Bugga_Ramalingeswara_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ananthagiri Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Ananthagiri_Hills_Telangana.jpg",
            description: "A scenic hill station with forest trails, ancient temples, and great picnic spots."
        },
        {
            name: "Kotepally Reservoir",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Kotepally_Reservoir_Boating.jpg",
            description: "A popular spot for kayaking and boating surrounded by hills and greenery."
        }
    ]
},
{
    name: "Wanaparthy",
    image: "wanaparthy.jpg",
    attractions: ["Wanaparthy Palace", "Jetprole Temple", "Koilsagar Dam", "Srirangapur Temple"],
    description: "Wanaparthy is known for its royal history, ancient temples, and serene water bodies, offering a peaceful rural charm.",
    bestTime: "October to February",
    famousFor: "Royal palace, temples, dams",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "140 km from Wanaparthy",
    railwayStations: "Wanaparthy Road Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/c/c3/Wanaparthy_Palace.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4b/Jetprole_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Koilsagar_Dam_Wanaparthy.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ef/Srirangapur_Temple_Wanaparthy.jpg"
    ],
    attractionsDetails: [
        {
            name: "Wanaparthy Palace",
            image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Wanaparthy_Palace.jpg",
            description: "A historic palace built by the ruling dynasty of Wanaparthy Samsthanam showcasing Indo-European architecture."
        },
        {
            name: "Jetprole Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Jetprole_Temple.jpg",
            description: "A riverside Shiva temple believed to be built in the Kakatiya period."
        }
    ]
},
{
    name: "Warangal (Rural)",
    image: "warangalrural.jpg",
    attractions: ["Pakhal Lake", "Medaram Jatara Site", "Pakhal Wildlife Sanctuary", "Kaleshwaram Lift Canal"],
    description: "Warangal Rural district is dotted with forests, tribal hamlets, and cultural heritage like the famous Sammakka-Sarakka tribal festival.",
    bestTime: "October to February",
    famousFor: "Lakes, tribal festivals, sanctuaries",
    languages: "Telugu, Koya, Lambadi",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "200 km from Warangal Rural",
    railwayStations: "Warangal, Kazipet (nearby)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/7/72/Pakhal_Lake_Telangana.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f2/Medaram_Jatara_Crowd.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e9/Pakhal_Wildlife_Sanctuary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a6/Kaleshwaram_Project_Lift.jpg"
    ],
    attractionsDetails: [
        {
            name: "Pakhal Lake",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/72/Pakhal_Lake_Telangana.jpg",
            description: "An artificial lake built during the Kakatiya period, surrounded by scenic forest."
        },
        {
            name: "Medaram Jatara",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Medaram_Jatara_Crowd.jpg",
            description: "Asia’s biggest tribal festival held every two years to honor goddesses Sammakka and Sarakka."
        }
    ]
},
{
    name: "Warangal (Urban)",
    image: "warangalurban.jpg",
    attractions: ["Warangal Fort", "Thousand Pillar Temple", "Bhadrakali Temple", "Kakatiya Musical Garden"],
    description: "Warangal Urban is Telangana’s cultural capital, once ruled by the Kakatiya dynasty, known for its incredible architecture, temples, and educational hubs.",
    bestTime: "October to February",
    famousFor: "Temples, forts, historical architecture",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "150 km from Warangal",
    railwayStations: "Warangal Junction, Kazipet Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Warangal_Fort_Entrance.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/9a/Thousand_Pillar_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Bhadrakali_Temple_Warangal.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f4/Kakatiya_Musical_Garden.jpg"
    ],
    attractionsDetails: [
        {
            name: "Warangal Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Warangal_Fort_Entrance.jpg",
            description: "A majestic 13th-century fort built by the Kakatiyas, known for its iconic arch gateways."
        },
        {
            name: "Thousand Pillar Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Thousand_Pillar_Temple.jpg",
            description: "A marvel of Kakatiya architecture dedicated to Shiva, Vishnu, and Surya with intricately carved pillars."
        }
    ]
},

{
    name: "Yadadri Bhuvanagiri",
    image: "yadadri.jpg",
    attractions: ["Yadagirigutta Temple", "Bhongir Fort", "Surendrapuri Mythological Park", "Kapra Lake"],
    description: "This district is a spiritual and historical center, home to the popular Yadadri Temple and the massive Bhongir Fort on a monolithic rock.",
    bestTime: "October to March",
    famousFor: "Pilgrimage, fort, mythological museum",
    languages: "Telugu, Urdu",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "90 km from Yadagirigutta",
    railwayStations: "Raigir, Bhongir",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/2d/Yadadri_Temple_New.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5e/Bhongir_Fort_Telangana.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/df/Surendrapuri_Temple_Town.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ee/Kapra_Lake.jpg"
    ],
    attractionsDetails: [
        {
            name: "Yadagirigutta Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Yadadri_Temple_New.jpg",
            description: "A newly renovated hill temple dedicated to Lord Narasimha, attracting lakhs of devotees annually."
        },
        {
            name: "Bhongir Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Bhongir_Fort_Telangana.jpg",
            description: "An ancient fort atop a single rock, offering panoramic views and trekking opportunities."
        }
    ]
}


                   
                   
                ]
            },
            {
                name: "Karnataka",
                description: "India's diverse gem, blending ancient heritage with modernity. From the majestic temples of Hampi and the royal splendor of Mysuru to the tech hubs of Bengaluru and the serene Western Ghats, Karnataka offers history, adventure, and vibrant culture in one captivating state.",
                image: "karnataka.jpg",
                districts: [
                    {
    name: "Bagalkot",
    image: "bagalkot.jpg",
    attractions: ["Badami Caves", "Pattadakal", "Aihole", "Banashankari Temple"],
    description: "Bagalkot is known for its rich Chalukyan heritage, dotted with ancient cave temples, intricate carvings, and UNESCO-listed monuments.",
    bestTime: "October to February",
    famousFor: "Chalukya temples, cave architecture, historical monuments",
    languages: "Kannada, English",
    airport: "Hubli Airport",
    airportDistance: "130 km from Bagalkot",
    railwayStations: "Bagalkot Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e1/Badami_Cave_Temple_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ef/Pattadakal_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Aihole_Temple_Complex.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/be/Banashankari_Temple_Badami.jpg"
    ],
    attractionsDetails: [
        {
            name: "Badami Caves",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Badami_Cave_Temple_Karnataka.jpg",
            description: "Rock-cut cave temples carved into sandstone cliffs, dedicated to Hindu and Jain deities, dating back to the 6th century."
        },
        {
            name: "Pattadakal",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Pattadakal_Karnataka.jpg",
            description: "A UNESCO World Heritage Site showcasing the zenith of Chalukya temple architecture and fusion of styles."
        },
        {
            name: "Aihole",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Aihole_Temple_Complex.jpg",
            description: "A historic village considered the 'Cradle of Indian Temple Architecture', with over 100 temples."
        }
    ]
},
{
    name: "Ballari",
    image: "ballari.jpg",
    attractions: ["Bellary Fort", "Tungabhadra Dam (Hospet)", "Sandur Hills", "Kumbara Rock"],
    description: "Ballari, rich in iron ore and historical significance, is known for its forts, mining heritage, and proximity to Hampi’s ruins.",
    bestTime: "October to February",
    famousFor: "Iron ore mining, forts, rocky terrain, Hampi access",
    languages: "Kannada, Telugu, English",
    airport: "Jindal Vijaynagar Airport (Toranagallu)",
    airportDistance: "30 km from Ballari",
    railwayStations: "Ballari Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/8/8e/Bellary_Fort_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6c/Tungabhadra_Dam_Hospet.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ee/Sandur_Hills_Bellary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fb/Ballari_Kumbara_Gudda.jpg"
    ],
    attractionsDetails: [
        {
            name: "Bellary Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Bellary_Fort_Karnataka.jpg",
            description: "A historic twin fort built on rugged terrain, offering panoramic views and stories of Hyder Ali’s reign."
        },
        {
            name: "Tungabhadra Dam (near Hospet)",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Tungabhadra_Dam_Hospet.jpg",
            description: "A large dam on the Tungabhadra River, popular for gardens, boating, and sunsets."
        }
    ]
},
{
    name: "Belagavi",
    image: "belagavi.jpg",
    attractions: ["Belgaum Fort", "Gokak Falls", "Jamboti Hills", "Kapileshwar Temple"],
    description: "Belagavi, a culturally rich and green city near the Western Ghats, is known for forts, waterfalls, and Karnataka’s second capital complex.",
    bestTime: "October to March",
    famousFor: "Fort, waterfalls, greenery, cultural mix",
    languages: "Kannada, Marathi, English",
    airport: "Belagavi Airport",
    airportDistance: "12 km from city center",
    railwayStations: "Belagavi Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/0f/Belgaum_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e6/Gokak_Falls_Belagavi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bd/Jamboti_Hills_Belagavi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3c/Kapileshwar_Temple_Belagavi.jpg"
    ],
    attractionsDetails: [
        {
            name: "Belgaum Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Belgaum_Fort.jpg",
            description: "A 13th-century fort with mosques, Jain temples, and rich history from the Rashtrakutas to the British."
        },
        {
            name: "Gokak Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Gokak_Falls_Belagavi.jpg",
            description: "A stunning waterfall on the Ghataprabha River, cascading from red sandstone cliffs with a hanging bridge."
        }
    ]
},
{
    name: "Bengaluru Rural",
    image: "bengalururural.jpg",
    attractions: ["Nandi Hills", "Devanahalli Fort", "Bhoga Nandeeshwara Temple", "Makali Durga"],
    description: "Bengaluru Rural district, surrounding the metro, is a serene region filled with historical forts, ancient temples, and popular trekking spots like Nandi Hills.",
    bestTime: "October to February",
    famousFor: "Trekking, ancient temples, hills, historical forts",
    languages: "Kannada, English",
    airport: "Kempegowda International Airport",
    airportDistance: "Located within the district",
    railwayStations: "Dodballapur, Devanahalli",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/61/Nandi_Hills_Viewpoint.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1e/Devanahalli_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/de/Bhoga_Nandeeshwara_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f3/Makali_Durga_Hill.jpg"
    ],
    attractionsDetails: [
        {
            name: "Nandi Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/61/Nandi_Hills_Viewpoint.jpg",
            description: "A scenic hill fortress and popular weekend getaway known for sunrise views, Tipu Sultan’s summer retreat, and trekking."
        },
        {
            name: "Devanahalli Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Devanahalli_Fort.jpg",
            description: "A 15th-century fort and birthplace of Tipu Sultan, showcasing well-preserved bastions and ancient temples."
        }
    ]
},
{
    name: "Bengaluru Urban",
    image: "bengaluruurban.jpg",
    attractions: ["Bangalore Palace", "Lalbagh Botanical Garden", "Cubbon Park", "ISKCON Temple"],
    description: "Bengaluru Urban is the capital of Karnataka and India’s Silicon Valley, known for its gardens, tech parks, cafes, palaces, and cosmopolitan lifestyle.",
    bestTime: "October to February",
    famousFor: "IT hub, gardens, nightlife, pleasant weather",
    languages: "Kannada, English, Hindi",
    airport: "Kempegowda International Airport",
    airportDistance: "40 km from city center",
    railwayStations: "KSR Bengaluru City, Yeshwantpur, KR Puram",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/01/Bangalore_Palace_2023.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4d/Lalbagh_Botanical_Gardens_Bangalore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6a/Cubbon_Park_Bangalore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a5/ISKCON_Temple_Bangalore.jpg"
    ],
    attractionsDetails: [
        {
            name: "Bangalore Palace",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/01/Bangalore_Palace_2023.jpg",
            description: "A majestic Tudor-style palace built in 1878 with ornate woodwork and royal charm."
        },
        {
            name: "Lalbagh Botanical Garden",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Lalbagh_Botanical_Gardens_Bangalore.jpg",
            description: "One of the oldest botanical gardens in India with a glass house and 1,000+ plant species."
        }
    ]
},
{
    name: "Bidar",
    image: "bidar.jpg",
    attractions: ["Bidar Fort", "Bahmani Tombs", "Gurudwara Nanak Jhira Sahib", "Rangeen Mahal"],
    description: "Bidar, located in the northeastern tip of Karnataka, is a city steeped in Deccan history, Persian-inspired architecture, and spiritual landmarks.",
    bestTime: "November to February",
    famousFor: "Bidriware handicrafts, forts, Islamic architecture, Sikh pilgrimage",
    languages: "Kannada, Urdu, Marathi, Hindi",
    airport: "Rajiv Gandhi International Airport (Hyderabad)",
    airportDistance: "140 km from Bidar",
    railwayStations: "Bidar Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/8/8b/Bidar_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b0/Bahmani_Tombs_Bidar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3c/Gurudwara_Nanak_Jhira_Sahib.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/37/Rangeen_Mahal_Bidar.jpg"
    ],
    attractionsDetails: [
        {
            name: "Bidar Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/8b/Bidar_Fort.jpg",
            description: "A massive fortress with Persian-style architecture, bastions, royal quarters, and a moat — one of South India’s finest."
        },
        {
            name: "Gurudwara Nanak Jhira Sahib",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Gurudwara_Nanak_Jhira_Sahib.jpg",
            description: "A revered Sikh pilgrimage site built to commemorate Guru Nanak Dev's visit and miracle of spring water."
        }
    ]
},
{
    name: "Chamarajanagar",
    image: "chamarajanagar.jpg",
    attractions: ["Biligiriranga Hills (BR Hills)", "Male Mahadeshwara Hills", "Himavad Gopalaswamy Betta", "BRT Wildlife Sanctuary"],
    description: "Chamarajanagar is a serene and forest-rich district located at the southern tip of Karnataka, known for hill temples, dense forests, and tribal culture.",
    bestTime: "October to March",
    famousFor: "Wildlife, BR Hills, pilgrimage sites, forest retreats",
    languages: "Kannada, English",
    airport: "Mysuru Airport",
    airportDistance: "60 km from Chamarajanagar",
    railwayStations: "Chamarajanagar Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e6/BR_Hills_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1f/Male_Mahadeshwara_Hills.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/65/Himavad_Gopalaswamy_Betta.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6b/BRT_Wildlife_Sanctuary.jpg"
    ],
    attractionsDetails: [
        {
            name: "BR Hills (Biligiriranga Hills)",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/BR_Hills_Karnataka.jpg",
            description: "A scenic range of hills known for the Biligiri Ranganatha Temple and rich biodiversity within the BRT Wildlife Sanctuary."
        },
        {
            name: "Male Mahadeshwara Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Male_Mahadeshwara_Hills.jpg",
            description: "A famous pilgrimage site and temple town dedicated to Lord Shiva, surrounded by thick forests."
        }
    ]
},
{
    name: "Chikballapur",
    image: "chikballapur.jpg",
    attractions: ["Nandi Hills", "Bhoga Nandeeshwara Temple", "Skandagiri Hills", "Vidurashwatha"],
    description: "Chikballapur, located near Bengaluru, is a mix of spiritual centers and adventure destinations, best known for hills like Nandi and Skandagiri.",
    bestTime: "October to March",
    famousFor: "Trekking, ancient temples, sunrise viewpoints",
    languages: "Kannada, English",
    airport: "Kempegowda International Airport",
    airportDistance: "25 km from Chikballapur",
    railwayStations: "Chikballapur Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/61/Nandi_Hills_Viewpoint.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/de/Bhoga_Nandeeshwara_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2b/Skandagiri_Trek_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/c0/Vidurashwatha_Tree.jpg"
    ],
    attractionsDetails: [
        {
            name: "Skandagiri Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Skandagiri_Trek_View.jpg",
            description: "A popular night trek spot near Bengaluru, famous for sunrise above the clouds from the peak."
        },
        {
            name: "Bhoga Nandeeshwara Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/de/Bhoga_Nandeeshwara_Temple.jpg",
            description: "A beautifully preserved ancient temple at the base of Nandi Hills, known for its fine Hoysala architecture."
        }
    ]
},
{
    name: "Chikkamagaluru",
    image: "chikkamagaluru.jpg",
    attractions: ["Mullayanagiri", "Baba Budangiri", "Hebbe Falls", "Coffee Plantations"],
    description: "Chikkamagaluru is a scenic hill station in the Western Ghats, often called the 'Coffee Land of Karnataka' and known for trekking, waterfalls, and plantations.",
    bestTime: "September to March",
    famousFor: "Coffee, hills, waterfalls, treks",
    languages: "Kannada, English",
    airport: "Mangaluru International Airport",
    airportDistance: "170 km from Chikkamagaluru",
    railwayStations: "Chikkamagaluru Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/a/a6/Mullayanagiri_Hill.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4b/Baba_Budangiri_View.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/60/Hebbe_Falls_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/28/Coffee_Plantation_Chikmagalur.jpg"
    ],
    attractionsDetails: [
        {
            name: "Mullayanagiri",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Mullayanagiri_Hill.jpg",
            description: "The highest peak in Karnataka, popular among trekkers and nature lovers for its sweeping valley views."
        },
        {
            name: "Hebbe Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/60/Hebbe_Falls_Karnataka.jpg",
            description: "A scenic two-tier waterfall inside Bhadra Wildlife Sanctuary, accessible via forest trails and jeep rides."
        }
    ]
},
{
    name: "Chitradurga",
    image: "chitradurga.jpg",
    attractions: ["Chitradurga Fort", "Vani Vilas Sagar Dam", "Chandravalli Caves", "Jogimatti Forest"],
    description: "Chitradurga is famous for its massive fort built across boulders, heroic tales of Onake Obavva, and a blend of history, hills, and spirituality.",
    bestTime: "October to February",
    famousFor: "Fort, rock formations, heroic legends, history",
    languages: "Kannada, English",
    airport: "Kempegowda International Airport (Bengaluru)",
    airportDistance: "200 km from Chitradurga",
    railwayStations: "Chitradurga Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/b7/Chitradurga_Fort_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bd/Vani_Vilas_Sagar_Dam.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0e/Chandravalli_Caves.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ee/Jogimatti_Reserve_Forest.jpg"
    ],
    attractionsDetails: [
        {
            name: "Chitradurga Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Chitradurga_Fort_Karnataka.jpg",
            description: "An iconic 7-walled fort built over massive boulders, known for ancient temples, tunnels, and the legend of Onake Obavva."
        },
        {
            name: "Vani Vilas Sagar Dam",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Vani_Vilas_Sagar_Dam.jpg",
            description: "A beautiful British-era dam with scenic surroundings and architectural grace, popular for picnics and photos."
        }
    ]
},
{
    name: "Dakshina Kannada",
    image: "dakshinakannada.jpg",
    attractions: ["Panambur Beach", "Kadri Manjunath Temple", "St. Aloysius Chapel", "Pilikula Nisargadhama"],
    description: "Dakshina Kannada, with Mangaluru as its hub, is a coastal and cultural hotspot known for temples, beaches, seafood, and educational institutions.",
    bestTime: "October to February",
    famousFor: "Temples, beaches, seafood, culture, education",
    languages: "Tulu, Kannada, Konkani, English",
    airport: "Mangaluru International Airport",
    airportDistance: "15 km from Mangaluru",
    railwayStations: "Mangaluru Central, Mangaluru Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Panambur_Beach_Mangalore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Kadri_Manjunath_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/85/St_Aloysius_Chapel_Mangalore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bb/Pilikula_Nisargadhama_Mangalore.jpg"
    ],
    attractionsDetails: [
        {
            name: "Panambur Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Panambur_Beach_Mangalore.jpg",
            description: "A popular family beach with food stalls, camel rides, water sports, and beautiful sunsets."
        },
        {
            name: "Kadri Manjunath Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Kadri_Manjunath_Temple.jpg",
            description: "An ancient temple dedicated to Lord Shiva, located on Kadri Hills with ponds and peaceful surroundings."
        }
    ]
},
{
    name: "Davanagere",
    image: "davanagere.jpg",
    attractions: ["Kunduvada Kere", "Durgambika Temple", "Bagali Temple", "Santhebennur Pushkarini"],
    description: "Davanagere is a commercial city in central Karnataka known for its educational institutions, dosa, and cultural landmarks.",
    bestTime: "October to February",
    famousFor: "Benne dosa, lakes, temples, education",
    languages: "Kannada, English",
    airport: "Hubballi Airport",
    airportDistance: "150 km from Davanagere",
    railwayStations: "Davanagere Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/d/d7/Kunduvada_Kere_Davanagere.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4b/Durgambika_Temple_Davangere.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/83/Bagali_Temple_Davangere.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3b/Santhebennur_Pushkarini.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kunduvada Kere",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Kunduvada_Kere_Davanagere.jpg",
            description: "A serene lake located at the city’s edge, great for sunrise walks and relaxing evenings."
        },
        {
            name: "Santhebennur Pushkarini",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Santhebennur_Pushkarini.jpg",
            description: "An ancient stepwell with unique Indo-Islamic architecture, once used for rituals and water storage."
        }
    ]
},
{
    name: "Dharwad",
    image: "dharwad.jpg",
    attractions: ["Unkal Lake", "Siddaganga Math", "Nuggikeri Hanuman Temple", "Nrupatunga Betta"],
    description: "Dharwad, paired with Hubballi as a twin city, is known for its educational institutions, serene spots, and classical music heritage.",
    bestTime: "October to February",
    famousFor: "Education, classical music, sweets (Dharwad peda)",
    languages: "Kannada, English",
    airport: "Hubballi Airport",
    airportDistance: "20 km from Dharwad",
    railwayStations: "Dharwad Railway Station, Hubballi Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/0/00/Unkal_Lake_Hubli.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6d/Siddaganga_Math_Tumkur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/84/Nuggikeri_Hanuman_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/64/Nrupatunga_Betta_Hubli.jpg"
    ],
    attractionsDetails: [
        {
            name: "Unkal Lake",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/00/Unkal_Lake_Hubli.jpg",
            description: "A popular lake shared with Hubballi, ideal for boating, walking, and sunsets."
        },
        {
            name: "Nuggikeri Hanuman Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/84/Nuggikeri_Hanuman_Temple.jpg",
            description: "A revered temple near Dharwad dedicated to Lord Hanuman, attracting devotees year-round."
        }
    ]
},
{
    name: "Gadag",
    image: "gadag.jpg",
    attractions: ["Trikuteshwara Temple", "Veeranarayana Temple", "Lakkundi", "Gadag Zoo"],
    description: "Gadag is known for its Western Chalukya temples and literary heritage. It’s an important spiritual and historical district in Karnataka.",
    bestTime: "October to March",
    famousFor: "Chalukya temples, literature, Jain monuments",
    languages: "Kannada, English",
    airport: "Hubballi Airport",
    airportDistance: "65 km from Gadag",
    railwayStations: "Gadag Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/48/Trikuteshwara_Temple_Gadag.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b3/Veeranarayana_Temple_Gadag.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/64/Brahma_Jinalaya_Lakkundi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5e/Gadag_Zoo.jpg"
    ],
    attractionsDetails: [
        {
            name: "Trikuteshwara Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Trikuteshwara_Temple_Gadag.jpg",
            description: "A masterpiece of Kalyani Chalukya architecture with ornate pillars and multiple shrines."
        },
        {
            name: "Lakkundi",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/64/Brahma_Jinalaya_Lakkundi.jpg",
            description: "An ancient temple town near Gadag known for Jain temples and stepwells."
        }
    ]
},
{
    name: "Hassan",
    image: "hassan.jpg",
    attractions: ["Belur", "Halebidu", "Shettihalli Rosary Church", "Gorur Dam"],
    description: "Hassan is the gateway to Hoysala architecture, housing magnificent temples in Belur and Halebidu, along with serene countryside locations.",
    bestTime: "October to February",
    famousFor: "Hoysala temples, history, ruins, riverside churches",
    languages: "Kannada, English",
    airport: "Kempegowda International Airport (Bengaluru)",
    airportDistance: "180 km from Hassan",
    railwayStations: "Hassan Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/36/Chennakeshava_Temple_Belur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6f/Hoysaleswara_Temple_Halebidu.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/33/Shettihalli_Church_Hassan.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/84/Gorur_Dam_Hassan.jpg"
    ],
    attractionsDetails: [
        {
            name: "Belur – Chennakeshava Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Chennakeshava_Temple_Belur.jpg",
            description: "A Hoysala marvel built in 1117 AD, famous for intricate carvings, dancing figures, and temple art."
        },
        {
            name: "Shettihalli Rosary Church",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/33/Shettihalli_Church_Hassan.jpg",
            description: "A submerged Gothic-style church near the Hemavathi River that re-emerges in summer — a hauntingly beautiful ruin."
        }
    ]
},
{
    name: "Kalaburagi (Gulbarga)",
    image: "kalaburagi.jpg",
    attractions: ["Gulbarga Fort", "Khwaja Bande Nawaz Dargah", "Sharana Basaveshwara Temple", "Buddha Vihar"],
    description: "Kalaburagi, also known as Gulbarga, is a historical city in North Karnataka famous for Indo-Islamic architecture, dargahs, and its unique cuisine.",
    bestTime: "October to February",
    famousFor: "Islamic architecture, dargahs, Jolad rotti, temples",
    languages: "Kannada, Urdu, English",
    airport: "Kalaburagi Airport",
    airportDistance: "15 km from city center",
    railwayStations: "Kalaburagi Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/5/58/Gulbarga_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a3/Khwaja_Bande_Nawaz_Dargah.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5d/Sharana_Basaveshwara_Temple.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/ce/Buddha_Vihar_Gulbarga.jpg"
    ],
    attractionsDetails: [
        {
            name: "Gulbarga Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/5/58/Gulbarga_Fort.jpg",
            description: "A 14th-century Bahmani fort with Indo-Persian architecture, surrounded by massive walls and a historic mosque."
        },
        {
            name: "Khwaja Bande Nawaz Dargah",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Khwaja_Bande_Nawaz_Dargah.jpg",
            description: "A famous Sufi shrine attracting pilgrims across religions, known for peace and spiritual learning."
        }
    ]
},
{
    name: "Kodagu (Coorg)",
    image: "kodagu.jpg",
    attractions: ["Abbey Falls", "Dubare Elephant Camp", "Raja's Seat", "Talakaveri"],
    description: "Kodagu, popularly known as Coorg, is a lush hill station in the Western Ghats famed for its coffee plantations, misty hills, and Kodava culture.",
    bestTime: "October to March",
    famousFor: "Coffee, greenery, hills, trekking, culture",
    languages: "Kodava, Kannada, English",
    airport: "Kannur International Airport (Kerala)",
    airportDistance: "90 km from Madikeri",
    railwayStations: "Mysuru Railway Station (nearest major)",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/48/Abbey_Falls_Coorg.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2a/Dubare_Elephant_Camp_Coorg.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3a/Rajas_Seat_Madikeri.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f2/Talakaveri_Coorg.jpg"
    ],
    attractionsDetails: [
        {
            name: "Abbey Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Abbey_Falls_Coorg.jpg",
            description: "A picturesque waterfall surrounded by coffee estates, a short drive from Madikeri town."
        },
        {
            name: "Dubare Elephant Camp",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Dubare_Elephant_Camp_Coorg.jpg",
            description: "An eco-tourism spot where visitors can interact with and bathe elephants on the riverbank."
        }
    ]
},
{
    name: "Kolar",
    image: "kolar.jpg",
    attractions: ["Kolar Gold Fields (KGF)", "Kotilingeshwara Temple", "Antara Gange", "Someshwara Temple"],
    description: "Kolar, known for its once-thriving gold mines, is also a spiritual destination with ancient temples and adventure-friendly caves.",
    bestTime: "October to March",
    famousFor: "Gold fields, Shiva temples, caves, religious tourism",
    languages: "Kannada, Telugu, English",
    airport: "Kempegowda International Airport (Bengaluru)",
    airportDistance: "65 km from Kolar",
    railwayStations: "Kolar Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/4/45/KGF_Abandoned_Mine.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Kotilingeshwara_Temple_Kolar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b2/Antara_Gange_Caves.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/35/Someshwara_Temple_Kolar.jpg"
    ],
    attractionsDetails: [
        {
            name: "Kotilingeshwara Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Kotilingeshwara_Temple_Kolar.jpg",
            description: "A unique temple that houses over 90 lakh Shiva lingas including one of the world's largest."
        },
        {
            name: "Antara Gange",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Antara_Gange_Caves.jpg",
            description: "A spiritual and adventure site known for its cave temple, hill trek, and underground water streams."
        }
    ]
},
{
    name: "Koppal",
    image: "koppal.jpg",
    attractions: ["Mahadeva Temple (Itagi)", "Koppal Fort", "Anegundi", "Kuknoor Temples"],
    description: "Koppal is a historically rich district in North Karnataka known for its temples, forts, and proximity to the UNESCO site Hampi.",
    bestTime: "October to February",
    famousFor: "Chalukya temples, heritage, proximity to Hampi",
    languages: "Kannada, English",
    airport: "Hubballi Airport",
    airportDistance: "150 km from Koppal",
    railwayStations: "Koppal Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/3/3b/Itagi_Mahadeva_Temple_Koppal.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ed/Koppal_Fort_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d6/Anegundi_View_Near_Hampi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/59/Kuknoor_Temple_Koppal.jpg"
    ],
    attractionsDetails: [
        {
            name: "Mahadeva Temple, Itagi",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Itagi_Mahadeva_Temple_Koppal.jpg",
            description: "An exquisite example of Western Chalukya architecture, often referred to as the 'Emperor among Temples'."
        },
        {
            name: "Koppal Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Koppal_Fort_Karnataka.jpg",
            description: "An ancient fort with panoramic views of the surrounding plains, steeped in history."
        }
    ]
},
{
    name: "Mandya",
    image: "mandya.jpg",
    attractions: ["Srirangapatna", "Ranganathittu Bird Sanctuary", "Shivanasamudra Falls", "Melukote"],
    description: "Mandya, located between Bengaluru and Mysuru, is called the Sugar Bowl of Karnataka, famous for rivers, temples, and waterfalls.",
    bestTime: "July to January",
    famousFor: "Sugarcane, rivers, historic temples, waterfalls",
    languages: "Kannada, English",
    airport: "Mysuru Airport",
    airportDistance: "45 km from Mandya",
    railwayStations: "Mandya Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/2/2a/Srirangapatna_Fort_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Ranganathittu_Bird_Sanctuary.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6e/Shivanasamudra_Falls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0d/Melukote_Temple.jpg"
    ],
    attractionsDetails: [
        {
            name: "Srirangapatna",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Srirangapatna_Fort_Karnataka.jpg",
            description: "An island town with historical significance, home to Tipu Sultan's palace, dungeons, and Ranganatha Swamy Temple."
        },
        {
            name: "Ranganathittu Bird Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Ranganathittu_Bird_Sanctuary.jpg",
            description: "A haven for migratory birds and crocodiles, perfect for nature photography and boat rides."
        }
    ]
},
{
    name: "Mysuru (Mysore)",
    image: "mysuru.jpg",
    attractions: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "Mysore Zoo"],
    description: "Mysuru is Karnataka’s cultural capital, known for its grand palaces, yoga centers, Dussehra festivities, and timeless heritage.",
    bestTime: "October to February",
    famousFor: "Palaces, yoga, silk sarees, sandalwood, Dussehra",
    languages: "Kannada, English, Hindi",
    airport: "Mysuru Airport",
    airportDistance: "12 km from city center",
    railwayStations: "Mysuru Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/a/a6/Mysore_Palace.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/bd/Chamundi_Hills_Mysore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d4/Brindavan_Gardens_Mysore.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fd/Mysore_Zoo.jpg"
    ],
    attractionsDetails: [
        {
            name: "Mysore Palace",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Mysore_Palace.jpg",
            description: "A royal residence with Indo-Saracenic architecture, beautifully illuminated at night, especially during Dussehra."
        },
        {
            name: "Chamundi Hills",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Chamundi_Hills_Mysore.jpg",
            description: "A spiritual hilltop with the Chamundeshwari Temple and panoramic views of Mysore city."
        }
    ]
},
{
    name: "Raichur",
    image: "raichur.jpg",
    attractions: ["Raichur Fort", "Ek Minar ki Masjid", "Thermal Power Station", "Naradagadde Island"],
    description: "Raichur lies between the Krishna and Tungabhadra rivers and is known for its rich history, ancient forts, and power generation.",
    bestTime: "November to February",
    famousFor: "Fort, river islands, history, thermal power",
    languages: "Kannada, Telugu, Urdu",
    airport: "Hyderabad International Airport",
    airportDistance: "200 km from Raichur",
    railwayStations: "Raichur Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Raichur_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/48/Ek_Minar_Ki_Masjid.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6a/Raichur_Thermal_Power_Station.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/34/Naradagadde_Island_Raichur.jpg"
    ],
    attractionsDetails: [
        {
            name: "Raichur Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Raichur_Fort.jpg",
            description: "A large hilltop fort with inscriptions from various dynasties including Bahmani and Vijayanagara."
        },
        {
            name: "Naradagadde Island",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Naradagadde_Island_Raichur.jpg",
            description: "A scenic river island believed to be where sage Narada meditated; accessible by boat."
        }
    ]
},
{
    name: "Ramanagara",
    image: "ramanagara.jpg",
    attractions: ["Ramadevara Betta", "Janapada Loka", "SRS Hills", "Kanva Reservoir"],
    description: "Ramanagara, often called the 'Silk City', is famous for its rocky hills used in the movie Sholay and for its silk industry and trekking spots.",
    bestTime: "October to February",
    famousFor: "Silk production, trekking, Sholay film location",
    languages: "Kannada, English",
    airport: "Kempegowda International Airport (Bengaluru)",
    airportDistance: "60 km from Ramanagara",
    railwayStations: "Ramanagaram Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1c/Ramadevara_Betta_Ramanagara.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/80/Janapada_Loka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/09/SRS_Hills_Ramanagara.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b4/Kanva_Dam_Ramanagara.jpg"
    ],
    attractionsDetails: [
        {
            name: "Ramadevara Betta",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Ramadevara_Betta_Ramanagara.jpg",
            description: "A rocky hill and temple site featured in the film Sholay, also popular for rock climbing and birdwatching."
        },
        {
            name: "Janapada Loka",
            image: "https://upload.wikimedia.org/wikipedia/commons/8/80/Janapada_Loka.jpg",
            description: "A folk museum preserving Karnataka’s traditional art, music, and culture."
        }
    ]
},
{
    name: "Shivamogga (Shimoga)",
    image: "shivamogga.jpg",
    attractions: ["Jog Falls", "Sakrebailu Elephant Camp", "Tyavarekoppa Lion and Tiger Safari", "Kodachadri Hills"],
    description: "Shivamogga is the gateway to the Western Ghats in Karnataka, rich in rivers, waterfalls, and wildlife, and often called the 'Rice Bowl of Karnataka'.",
    bestTime: "October to March",
    famousFor: "Jog Falls, elephants, lush greenery, wildlife",
    languages: "Kannada, English",
    airport: "Shivamogga Airport",
    airportDistance: "13 km from city center",
    railwayStations: "Shivamogga Town Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/f/f2/Jog_Falls_Shivamogga.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/05/Sakrebailu_Elephant_Camp.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/79/Tyavarekoppa_Safari_Shivamogga.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f5/Kodachadri_Hills_Karnataka.jpg"
    ],
    attractionsDetails: [
        {
            name: "Jog Falls",
            image: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Jog_Falls_Shivamogga.jpg",
            description: "India's second-highest plunge waterfall on the Sharavathi River, best viewed post-monsoon."
        },
        {
            name: "Sakrebailu Elephant Camp",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/05/Sakrebailu_Elephant_Camp.jpg",
            description: "An eco-tourism camp where visitors can see elephants being bathed, fed, and trained."
        }
    ]
},
{
    name: "Tumakuru",
    image: "tumakuru.jpg",
    attractions: ["Shivagange Hill", "Devarayanadurga", "Siddaganga Math", "Pavagada Fort"],
    description: "Tumakuru is a growing industrial and educational hub known for spiritual sites, trekking hills, and serene hilltop temples.",
    bestTime: "October to February",
    famousFor: "Trekking, temples, mathas, silk weaving",
    languages: "Kannada, English",
    airport: "Kempegowda International Airport (Bengaluru)",
    airportDistance: "90 km from Tumakuru",
    railwayStations: "Tumakuru Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/7/76/Shivagange_Hill_Tumkur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/33/Devarayanadurga_Temple_Tumkur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e0/Siddaganga_Math_Tumkur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/85/Pavagada_Fort_Tumkur.jpg"
    ],
    attractionsDetails: [
        {
            name: "Shivagange Hill",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Shivagange_Hill_Tumkur.jpg",
            description: "A sacred hill shaped like a Shiva Linga and popular for its trek and panoramic views."
        },
        {
            name: "Devarayanadurga",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/33/Devarayanadurga_Temple_Tumkur.jpg",
            description: "A hill station with ancient temples, forested paths, and cool climate."
        }
    ]
},
{
    name: "Udupi",
    image: "udupi.jpg",
    attractions: ["Sri Krishna Matha", "Malpe Beach", "St. Mary's Island", "Kapu Lighthouse"],
    description: "Udupi is a coastal pilgrimage town renowned for its Krishna temple, pristine beaches, and distinctive vegetarian cuisine.",
    bestTime: "October to February",
    famousFor: "Temples, beaches, Udupi cuisine, boat rides",
    languages: "Kannada, Tulu, Konkani, English",
    airport: "Mangaluru International Airport",
    airportDistance: "60 km from Udupi",
    railwayStations: "Udupi Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/b/b9/Sri_Krishna_Temple_Udupi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6e/Malpe_Beach_Udupi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/37/St_Mary_Island_Udupi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fe/Kapu_Lighthouse_Udupi.jpg"
    ],
    attractionsDetails: [
        {
            name: "Sri Krishna Matha",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Sri_Krishna_Temple_Udupi.jpg",
            description: "A sacred temple established by Madhvacharya in the 13th century, known for its unique kanakana kindi window."
        },
        {
            name: "St. Mary’s Island",
            image: "https://upload.wikimedia.org/wikipedia/commons/3/37/St_Mary_Island_Udupi.jpg",
            description: "A beautiful group of islands with volcanic rock formations and clear waters, accessible by ferry from Malpe."
        }
    ]
},
{
    name: "Uttara Kannada (Karwar)",
    image: "karwar.jpg",
    attractions: ["Karwar Beach", "Sadashivgad Fort", "Kurumgad Island", "Anshi National Park"],
    description: "Uttara Kannada, with Karwar as its coastal jewel, is a paradise of serene beaches, islands, lush forests, and historical forts.",
    bestTime: "October to March",
    famousFor: "Beaches, islands, forests, seafood",
    languages: "Kannada, Konkani, English",
    airport: "Goa International Airport",
    airportDistance: "85 km from Karwar",
    railwayStations: "Karwar Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/1/11/Karwar_Beach.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/78/Sadashivgad_Fort_Karwar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/90/Kurumgad_Island_Karwar.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4c/Anshi_National_Park_Karnataka.jpg"
    ],
    attractionsDetails: [
        {
            name: "Karwar Beach",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/11/Karwar_Beach.jpg",
            description: "A calm and scenic beach ideal for sunset views and water activities."
        },
        {
            name: "Sadashivgad Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/78/Sadashivgad_Fort_Karwar.jpg",
            description: "An old hilltop fort offering panoramic views of the Kali River and Arabian Sea."
        }
    ]
},
{
    name: "Vijayapura (Bijapur)",
    image: "bijapur.jpg",
    attractions: ["Gol Gumbaz", "Ibrahim Rauza", "Bara Kaman", "Malik-e-Maidan"],
    description: "Vijayapura is a treasure trove of Indo-Islamic architecture and historic monuments, famous for Gol Gumbaz’s massive dome and whispering gallery.",
    bestTime: "October to February",
    famousFor: "Monuments, domes, Indo-Islamic architecture",
    languages: "Kannada, Urdu, English",
    airport: "Vijayapura Airport (under development), Hubballi Airport (130 km)",
    airportDistance: "130 km from Vijayapura (Hubballi)",
    railwayStations: "Vijayapura Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/61/Gol_Gumbaz_Bijapur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0c/Ibrahim_Rauza_Bijapur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/ee/Bara_Kaman_Bijapur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/7a/Malik_e_Maidan_Bijapur.jpg"
    ],
    attractionsDetails: [
        {
            name: "Gol Gumbaz",
            image: "https://upload.wikimedia.org/wikipedia/commons/6/61/Gol_Gumbaz_Bijapur.jpg",
            description: "The mausoleum of Mohammed Adil Shah, with the second-largest dome in the world and an iconic whispering gallery."
        },
        {
            name: "Ibrahim Rauza",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Ibrahim_Rauza_Bijapur.jpg",
            description: "A beautiful twin-structure tomb and mosque complex with Persian-inspired architecture."
        }
    ]
},
{
    name: "Vijayanagara",
    image: "vijayanagara.jpg",
    attractions: ["Hampi", "Virupaksha Temple", "Vittala Temple", "Lotus Mahal"],
    description: "Formed in 2020 from Ballari, Vijayanagara is home to the ruins of Hampi — a UNESCO World Heritage site showcasing the grandeur of the Vijayanagara Empire.",
    bestTime: "October to February",
    famousFor: "Hampi ruins, stone temples, royal enclosures",
    languages: "Kannada, English",
    airport: "Jindal Vidyanagar Airport (Toranagallu)",
    airportDistance: "40 km from Hampi",
    railwayStations: "Hospet Junction",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/6e/Hampi_Temple_Karnataka.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a3/Virupaksha_Temple_Hampi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/9f/Vittala_Temple_Hampi.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e7/Lotus_Mahal_Hampi.jpg"
    ],
    attractionsDetails: [
        {
            name: "Virupaksha Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Virupaksha_Temple_Hampi.jpg",
            description: "An active temple dedicated to Lord Shiva, known for its majestic gopuram and ancient murals."
        },
        {
            name: "Vittala Temple",
            image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Vittala_Temple_Hampi.jpg",
            description: "Renowned for its stone chariot and musical pillars, a highlight of Hampi’s heritage."
        }
    ]
},
{
    name: "Yadgir",
    image: "yadgir.jpg",
    attractions: ["Shorapur Fort", "Sleeping Buddha Hill", "Yadgir Fort", "Bonal Bird Sanctuary"],
    description: "Yadgir, one of Karnataka’s newer districts, is known for its forts, unique landscapes, and bird-watching opportunities near serene lakes.",
    bestTime: "November to February",
    famousFor: "Forts, bird sanctuary, hills",
    languages: "Kannada, Urdu, English",
    airport: "Kalaburagi Airport",
    airportDistance: "90 km from Yadgir",
    railwayStations: "Yadgir Railway Station",
    gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/6/66/Shorapur_Fort_Yadgir.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/28/Sleeping_Buddha_Hill_Yadgir.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e5/Yadgir_Fort.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/75/Bonal_Bird_Sanctuary_Yadgir.jpg"
    ],
    attractionsDetails: [
        {
            name: "Sleeping Buddha Hill",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/28/Sleeping_Buddha_Hill_Yadgir.jpg",
            description: "A naturally formed hill range that resembles a sleeping Buddha, popular among trekkers and pilgrims."
        },
        {
            name: "Bonal Bird Sanctuary",
            image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Bonal_Bird_Sanctuary_Yadgir.jpg",
            description: "Karnataka's second-largest bird sanctuary, home to migratory birds, located near Bonal Lake."
        }
    ]
}

                   
                   
                ]
            }
        ];

        // DOM Elements
        const mainPage = document.getElementById('mainPage');
        const districtPage = document.getElementById('districtPage');
        const searchResults = document.getElementById('searchResults');
        const statesGrid = document.getElementById('statesGrid');
        const districtsModal = document.getElementById('districtsModal');
        const districtsGrid = document.getElementById('districtsGrid');
        const modalStateName = document.getElementById('modalStateName');
        const closeModal = document.getElementById('closeModal');
        const backBtn = document.getElementById('backBtn');
        const backFromSearchBtn = document.getElementById('backFromSearchBtn');
        const exploreAllBtn = document.getElementById('exploreAllBtn');
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const searchQuery = document.getElementById('searchQuery');
        const searchResultsGrid = document.getElementById('searchResultsGrid');
        const noResults = document.getElementById('noResults');
        const navLinks = document.querySelectorAll('.nav-links a');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navLinksContainer = document.querySelector('.nav-links');
        
        // District page elements
        const districtHeaderImage = document.getElementById('districtHeaderImage');
        const districtName = document.getElementById('districtName');
        const districtTagline = document.getElementById('districtTagline');
        const districtNameAbout = document.getElementById('districtNameAbout');
        const districtDescription = document.getElementById('districtDescription');
        const bestTime = document.getElementById('bestTime');
        const famousFor = document.getElementById('famousFor');
        const languages = document.getElementById('languages');
        const airport = document.getElementById('airport');
        const airportDistance = document.getElementById('airportDistance');
        const railwayStations = document.getElementById('railwayStations');
        const attractionsGrid = document.getElementById('attractionsGrid');
        const galleryGrid = document.getElementById('galleryGrid');
        
        // Current state and district
        let currentState = null;
        let currentDistrict = null;
        
        // Initialize the page
        function init() {
            renderStates();
            setupEventListeners();
            
            // Check if there's a hash in the URL for direct district access
            if (window.location.hash) {
                const hash = window.location.hash.substring(1);
                const parts = hash.split('-');
                if (parts.length === 2 && parts[0] === 'district') {
                    const districtName = parts[1];
                    openDistrictPageByName(districtName);
                }
            }
        }
        
        // Render all states
        function renderStates() {
            statesGrid.innerHTML = '';
            statesData.forEach(state => {
                const stateCard = document.createElement('div');
                stateCard.className = 'state-card';
                stateCard.innerHTML = `
                    <div class="state-card-img">
                        <img src="${state.image}" alt="${state.name}">
                    </div>
                    <div class="state-card-content">
                        <h3>${state.name}</h3>
                        <p>${state.description.substring(0, 150)}...</p>
                        <a href="#" class="btn btn-outline" data-state="${state.name}">
                            <i class="fas fa-arrow-right"></i> Explore Districts
                        </a>
                    </div>
                `;
                statesGrid.appendChild(stateCard);
                
                // Add click event to the button
                const btn = stateCard.querySelector('a');
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openDistrictsModal(state);
                });
            });
        }
        
        // Open districts modal for a state
        function openDistrictsModal(state) {
            currentState = state;
            modalStateName.textContent = state.name;
            districtsGrid.innerHTML = '';
            
            state.districts.forEach(district => {
                const districtCard = document.createElement('div');
                districtCard.className = 'district-card';
                districtCard.innerHTML = `
                    <div class="district-card-img">
                        <img src="${district.image}" alt="${district.name}">
                    </div>
                    <div class="district-card-content">
                        <h4>${district.name}</h4>
                        <ul class="attractions-list">
                            ${district.attractions.slice(0, 3).map(attraction => `<li>${attraction}</li>`).join('')}
                            ${district.attractions.length > 3 ? `<li>+ ${district.attractions.length - 3} more</li>` : ''}
                        </ul>
                        <a href="#" class="btn" data-district="${district.name}">
                            <i class="fas fa-search"></i> Explore
                        </a>
                    </div>
                `;
                districtsGrid.appendChild(districtCard);
                
                // Add click event to the button
                const btn = districtCard.querySelector('a');
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openDistrictPage(district);
                });
            });
            
            districtsModal.style.display = 'block';
            setTimeout(() => {
                districtsModal.classList.add('show');
            }, 10);
        }
        
        // Close districts modal
        function closeDistrictsModal() {
            districtsModal.classList.remove('show');
            setTimeout(() => {
                districtsModal.style.display = 'none';
            }, 300);
        }
        
        // Open district page
        function openDistrictPage(district) {
            currentDistrict = district;
            
            // Update URL hash
            window.location.hash = `district-${district.name.toLowerCase().replace(/\s+/g, '-')}`;
            
            // Update district page content
            districtHeaderImage.src = district.image;
            districtHeaderImage.alt = district.name;
            districtName.textContent = district.name;
            districtTagline.textContent = `Explore the beautiful attractions of ${district.name}`;
            districtNameAbout.textContent = district.name;
            districtDescription.textContent = district.description;
            bestTime.textContent = district.bestTime;
            famousFor.textContent = district.famousFor;
            languages.textContent = district.languages;
            airport.textContent = district.airport;
            airportDistance.textContent = district.airportDistance;
            railwayStations.textContent = district.railwayStations;
            
            // Render attractions
            attractionsGrid.innerHTML = '';
            district.attractionsDetails.forEach(attraction => {
                const attractionCard = document.createElement('div');
                attractionCard.className = 'attraction-card';
                attractionCard.innerHTML = `
                    <div class="attraction-card-img">
                        <img src="${attraction.image}" alt="${attraction.name}">
                    </div>
                    <div class="attraction-card-content">
                        <h4>${attraction.name}</h4>
                        <p>${attraction.description.substring(0, 100)}...</p>
                        <a href="#" class="learn-more">
                            Learn More <i class="fas fa-chevron-right"></i>
                        </a>
                    </div>
                `;
                attractionsGrid.appendChild(attractionCard);
            });
            
            // Render gallery
            galleryGrid.innerHTML = '';
            district.gallery.forEach(image => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.innerHTML = `
                    <img src="${image}" alt="${district.name}">
                `;
                galleryGrid.appendChild(galleryItem);
            });
            
            // Show district page and hide others
            mainPage.style.display = 'none';
            searchResults.style.display = 'none';
            districtPage.style.display = 'block';
            closeDistrictsModal();
            
            // Scroll to top
            window.scrollTo(0, 0);
        }
        
        // Open district page by name (for direct links)
      function openDistrictPageByName(districtName) {
    // Normalize the search term (from URL)
    const normalizedSearchTerm = districtName.toLowerCase().replace(/\s+/g, '-');
    
    // Find the district in the states data
    for (const state of statesData) {
        for (const district of state.districts) {
            // Normalize the district name for comparison
            const normalizedDistrictName = district.name.toLowerCase().replace(/\s+/g, '-');
            
            if (normalizedDistrictName === normalizedSearchTerm) {
                openDistrictPage(district);
                return;
            }
        }
    }

    window.location.hash = `district-${district.name.toLowerCase().replace(/\s+/g, '-')}`;
    
    // If not found, show main page
    mainPage.style.display = 'block';
    districtPage.style.display = 'none';
    searchResults.style.display = 'none';
}
        
        // Back to states from district page
        function backToStates() {
            mainPage.style.display = 'block';
            districtPage.style.display = 'none';
            searchResults.style.display = 'none';
            window.location.hash = '';
            window.scrollTo(0, 0);
        }
        
        // Back to home from search results
        function backToHome() {
            mainPage.style.display = 'block';
            districtPage.style.display = 'none';
            searchResults.style.display = 'none';
            window.scrollTo(0, 0);
        }
        
        // Search functionality
        function performSearch() {
            const query = searchInput.value.trim().toLowerCase();
            if (!query) return;
            
            searchQuery.textContent = query;
            searchResultsGrid.innerHTML = '';
            
            const results = [];
            
            // Search through states and districts
            statesData.forEach(state => {
                // Check state name
                if (state.name.toLowerCase().includes(query)) {
                    results.push({
                        type: 'state',
                        data: state,
                        match: state.name
                    });
                }
                
                // Check districts
                state.districts.forEach(district => {
                    if (district.name.toLowerCase().includes(query)) {
                        results.push({
                            type: 'district',
                            data: district,
                            state: state.name,
                            match: district.name
                        });
                    }
                    
                    // Check attractions
                    district.attractions.forEach(attraction => {
                        if (attraction.toLowerCase().includes(query)) {
                            results.push({
                                type: 'attraction',
                                data: district,
                                state: state.name,
                                match: attraction
                            });
                        }
                    });
                });
            });
            
            // Display results
            if (results.length > 0) {
                noResults.style.display = 'none';
                results.forEach(result => {
                    const resultCard = document.createElement('div');
                    resultCard.className = 'state-card';
                    
                    let image, title, description, actionText;
                    
                    if (result.type === 'state') {
                        image = result.data.image;
                        title = result.data.name;
                        description = result.data.description.substring(0, 150) + '...';
                        actionText = 'Explore Districts';
                    } else if (result.type === 'district') {
                        image = result.data.image;
                        title = `${result.data.name}, ${result.state}`;
                        description = result.data.description.substring(0, 150) + '...';
                        actionText = 'Explore District';
                    } else { // attraction
                        image = result.data.image;
                        title = `${result.match}, ${result.data.name}`;
                        description = `Visit this attraction in ${result.data.name}, ${result.state}`;
                        actionText = 'Explore District';
                    }
                    
                    resultCard.innerHTML = `
                        <div class="state-card-img">
                            <img src="${image}" alt="${title}">
                        </div>
                        <div class="state-card-content">
                            <h3>${title}</h3>
                            <p>${description}</p>
                            <a href="#" class="btn btn-outline" data-result-type="${result.type}" data-state="${result.state || result.data.name}" data-district="${result.data.name}">
                                <i class="fas fa-arrow-right"></i> ${actionText}
                            </a>
                        </div>
                    `;
                    searchResultsGrid.appendChild(resultCard);
                    
                    // Add click event to the button
                    const btn = resultCard.querySelector('a');
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        
                        if (result.type === 'state') {
                            const state = statesData.find(s => s.name === result.data.name);
                            if (state) {
                                openDistrictsModal(state);
                            }
                        } else {
                            // Find the district in the states data
                            for (const state of statesData) {
                                if (state.name === result.state || state.name === result.data.name) {
                                    for (const district of state.districts) {
                                        if (district.name === result.data.name) {
                                            openDistrictPage(district);
                                            return;
                                        }
                                    }
                                }
                            }
                        }
                    });
                });
            } else {
                noResults.style.display = 'block';
            }
            
            // Show search results page
            mainPage.style.display = 'none';
            districtPage.style.display = 'none';
            searchResults.style.display = 'block';
            window.scrollTo(0, 0);
        }
        
        // Setup event listeners
        function setupEventListeners() {
            // Close modal
            closeModal.addEventListener('click', closeDistrictsModal);
            
            // Back buttons
            backBtn.addEventListener('click', (e) => {
                e.preventDefault();
                backToStates();
            });
            
            backFromSearchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                backToHome();
            });
            
            exploreAllBtn.addEventListener('click', (e) => {
                e.preventDefault();
                backToHome();
            });
            
            // Search button
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                performSearch();
            });
            
            // Search input enter key
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    performSearch();
                }
            });
            
            // Navigation links
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const page = link.getAttribute('data-page');
                    
                    // Set active link
                    navLinks.forEach(navLink => navLink.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Show the corresponding section
                    if (page === 'home') {
                        mainPage.style.display = 'block';
                        districtPage.style.display = 'none';
                        searchResults.style.display = 'none';
                        window.scrollTo(0, 0);
                    } else if (page === 'states') {
                        mainPage.style.display = 'block';
                        districtPage.style.display = 'none';
                        searchResults.style.display = 'none';
                        document.getElementById('statesSection').scrollIntoView({ behavior: 'smooth' });
                    } else if (page === 'about') {
                        mainPage.style.display = 'block';
                        districtPage.style.display = 'none';
                        searchResults.style.display = 'none';
                        document.getElementById('aboutSection').scrollIntoView({ behavior: 'smooth' });
                    } else if (page === 'services') {
                        mainPage.style.display = 'block';
                        districtPage.style.display = 'none';
                        searchResults.style.display = 'none';
                        document.getElementById('servicesSection').scrollIntoView({ behavior: 'smooth' });
                    } else if (page === 'contact') {
                        mainPage.style.display = 'block';
                        districtPage.style.display = 'none';
                        searchResults.style.display = 'none';
                        document.getElementById('contactSection').scrollIntoView({ behavior: 'smooth' });
                    }
                    
                    // Close mobile menu if open
                    navLinksContainer.classList.remove('active');
                });
            });
            
            // Mobile menu toggle
            mobileMenuBtn.addEventListener('click', () => {
                navLinksContainer.classList.toggle('active');
            });
            
            // Close modal when clicking outside
            districtsModal.addEventListener('click', (e) => {
                if (e.target === districtsModal) {
                    closeDistrictsModal();
                }
            });
            
            // Navbar scroll effect
            window.addEventListener('scroll', () => {
                const navbar = document.querySelector('.navbar');
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
            
            // Contact form submission
            // Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Format the WhatsApp message
        const whatsappMessage = `*New Contact Form Submission*%0A%0A
*Name:* ${encodeURIComponent(name)}%0A
*Email:* ${encodeURIComponent(email)}%0A
*Phone:* ${encodeURIComponent(phone)}%0A
*Subject:* ${encodeURIComponent(subject)}%0A
*Message:* ${encodeURIComponent(message)}`;

        // Your WhatsApp number (with country code, remove '+' if adding it separately)
        const whatsappNumber = '916374276709'; // India: 91 + 6374276709

        // Create WhatsApp link
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        // Reset form and show confirmation
        contactForm.reset();
        alert('Thank you for your message! We will contact you soon.');
    });
}

            
            // Hash change event for direct district links
            window.addEventListener('hashchange', () => {
                if (window.location.hash) {
                    const hash = window.location.hash.substring(1);
                    const parts = hash.split('-');
                    if (parts.length === 2 && parts[0] === 'district') {
                        const districtName = parts[1];
                        openDistrictPageByName(districtName);
                    }
                }
            });
        }
        
        function showPackageDetails(type) {
    const modal = document.getElementById('packageModal');
    const title = document.getElementById('packageTitle');
    const description = document.getElementById('packageDescription');

    let content = '';

    switch (type) {
        case 'family':
            title.textContent = 'Family Tours';
            content = `<p>Our Family Tour Packages are designed to ensure that every member, from kids to seniors, enjoys the journey. Visit theme parks, nature spots, and heritage locations while staying in family-friendly accommodations.</p>`;
            break;
        case 'honeymoon':
            title.textContent = 'Honeymoon Tours';
            content = `<p>Our Honeymoon Packages offer romantic escapes to breathtaking destinations like Kerala backwaters, Manali hills, and Andaman beaches. Includes candlelight dinners, couple activities, and cozy stays.</p>`;
            break;
        case 'devotional':
            title.textContent = 'Devotional Tours';
            content = `<p>Travel to India’s holy places like Varanasi, Rameswaram, Kedarnath, and Shirdi. These packages include temple visits, spiritual sessions, and traditional local experiences.</p>`;
            break;
        case 'iv':
            title.textContent = 'College IV Tours';
            content = `<p>Our Industrial Visit packages provide students with exposure to real-world work environments. Includes visits to companies, educational institutions, and fun activities.</p>`;
            break;
        case 'college':
            title.textContent = 'College Tours';
            content = `<p>Exciting and budget-friendly tours tailored for college students. Destinations include hill stations, beaches, and cultural hubs with fun-filled group activities.</p>`;
            break;
    }

    description.innerHTML = content;
    modal.style.display = 'block';
}

function closePackageModal() {
    document.getElementById('packageModal').style.display = 'none';
}
document.addEventListener('DOMContentLoaded', function () {
  const track = document.querySelector('.vehicles-slide-track');
  const slides = document.querySelectorAll('.vehicles-slide');

  // Adjust animation speed based on screen
  function adjustAnimation() {
    const speed = window.innerWidth > 992 ? 40 :
                  window.innerWidth > 768 ? 30 : 20;
    track.style.animationDuration = `${speed}s`;
  }

  window.addEventListener('resize', adjustAnimation);
  adjustAnimation();
});

        // Initialize the app
        document.addEventListener('DOMContentLoaded', init);