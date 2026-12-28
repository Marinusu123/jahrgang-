// Jahr|Titel|Interpret. Abschnitte durch # getrennt: international, deutsch, international, deutsch, Klassik (mit Suchwörtern), deutsch.
// Neue Songs nur am Ende eines neuen Abschnitts ergänzen und VER in index.html erhöhen, laufende Spiele merken sich die Position.
const RAW=`1956|Hound Dog|Elvis Presley
1957|Jailhouse Rock|Elvis Presley
1958|Johnny B. Goode|Chuck Berry
1961|Stand by Me|Ben E. King
1963|Ring of Fire|Johnny Cash
1964|Oh, Pretty Woman|Roy Orbison
1965|(I Can't Get No) Satisfaction|The Rolling Stones
1965|Yesterday|The Beatles
1966|Paint It Black|The Rolling Stones
1967|Respect|Aretha Franklin
1968|Hey Jude|The Beatles
1969|Sweet Caroline|Neil Diamond
1969|Bad Moon Rising|Creedence Clearwater Revival
1970|Let It Be|The Beatles
1971|Take Me Home, Country Roads|John Denver
1971|Imagine|John Lennon
1972|Rocket Man|Elton John
1974|Waterloo|ABBA
1975|Bohemian Rhapsody|Queen
1976|Dancing Queen|ABBA
1977|Stayin' Alive|Bee Gees
1977|We Will Rock You|Queen
1978|Y.M.C.A.|Village People
1979|Highway to Hell|AC/DC
1979|Gimme! Gimme! Gimme!|ABBA
1979|I Was Made for Lovin' You|KISS
1980|Another One Bites the Dust|Queen
1980|Back in Black|AC/DC
1981|Don't Stop Believin'|Journey
1981|In the Air Tonight|Phil Collins
1982|Eye of the Tiger|Survivor
1982|Africa|Toto
1983|Sweet Dreams (Are Made of This)|Eurythmics
1983|Every Breath You Take|The Police
1984|Last Christmas|Wham!
1984|Footloose|Kenny Loggins
1984|Wake Me Up Before You Go-Go|Wham!
1986|The Final Countdown|Europe
1986|Livin' on a Prayer|Bon Jovi
1987|Never Gonna Give You Up|Rick Astley
1987|I Wanna Dance with Somebody|Whitney Houston
1988|Don't Worry, Be Happy|Bobby McFerrin
1989|Like a Prayer|Madonna
1990|Nothing Compares 2 U|Sinéad O'Connor
1990|Vogue|Madonna
1990|Ice Ice Baby|Vanilla Ice
1991|Smells Like Teen Spirit|Nirvana
1991|Losing My Religion|R.E.M.
1991|Enter Sandman|Metallica
1992|Rhythm Is a Dancer|Snap!
1992|I Will Always Love You|Whitney Houston
1993|What Is Love|Haddaway
1994|Zombie|The Cranberries
1994|All I Want for Christmas Is You|Mariah Carey
1995|Wonderwall|Oasis
1995|Gangsta's Paradise|Coolio
1996|Wannabe|Spice Girls
1997|Barbie Girl|Aqua
1997|Bitter Sweet Symphony|The Verve
1997|Angels|Robbie Williams
1998|...Baby One More Time|Britney Spears
1998|Believe|Cher
1999|I Want It That Way|Backstreet Boys
1999|Mambo No. 5|Lou Bega
1999|Californication|Red Hot Chili Peppers
2000|It's My Life|Bon Jovi
2000|Beautiful Day|U2
2000|Stan|Eminem
2001|Can't Get You Out of My Head|Kylie Minogue
2001|Whenever, Wherever|Shakira
2002|Lose Yourself|Eminem
2002|The Ketchup Song|Las Ketchup
2003|Crazy in Love|Beyoncé
2003|Hey Ya!|OutKast
2003|Seven Nation Army|The White Stripes
2003|Where Is the Love?|The Black Eyed Peas
2003|Dragostea din tei|O-Zone
2003|Numb|Linkin Park
2004|Yeah!|Usher
2004|American Idiot|Green Day
2004|Call on Me|Eric Prydz
2005|Hung Up|Madonna
2006|Hips Don't Lie|Shakira
2006|Crazy|Gnarls Barkley
2006|Rehab|Amy Winehouse
2007|Umbrella|Rihanna
2007|No One|Alicia Keys
2008|Viva la Vida|Coldplay
2008|Poker Face|Lady Gaga
2008|I'm Yours|Jason Mraz
2008|Sex on Fire|Kings of Leon
2008|Single Ladies|Beyoncé
2008|I Kissed a Girl|Katy Perry
2009|I Gotta Feeling|The Black Eyed Peas
2009|Bad Romance|Lady Gaga
2009|TiK ToK|Kesha
2009|Empire State of Mind|JAY-Z
2010|Rolling in the Deep|Adele
2010|Waka Waka|Shakira
2010|Love the Way You Lie|Eminem
2010|Barbra Streisand|Duck Sauce
2011|Party Rock Anthem|LMFAO
2011|Levels|Avicii
2011|Someone Like You|Adele
2011|We Found Love|Rihanna
2011|Somebody That I Used to Know|Gotye
2011|Call Me Maybe|Carly Rae Jepsen
2012|Gangnam Style|PSY
2012|Thrift Shop|Macklemore & Ryan Lewis
2012|Diamonds|Rihanna
2013|Wake Me Up|Avicii
2013|Get Lucky|Daft Punk
2013|Royals|Lorde
2013|Happy|Pharrell Williams
2013|Counting Stars|OneRepublic
2014|Uptown Funk|Mark Ronson
2014|Shake It Off|Taylor Swift
2014|Chandelier|Sia
2015|Hello|Adele
2015|Lean On|Major Lazer
2015|Sorry|Justin Bieber
2016|One Dance|Drake
2016|Can't Stop the Feeling!|Justin Timberlake
2016|Closer|The Chainsmokers
2016|Starboy|The Weeknd
2017|Shape of You|Ed Sheeran
2017|Despacito|Luis Fonsi
2017|Believer|Imagine Dragons
2017|Havana|Camila Cabello
2018|In My Mind|Dynoro
2018|God's Plan|Drake
2018|Shallow|Lady Gaga
2019|Blinding Lights|The Weeknd
2019|Dance Monkey|Tones and I
2019|bad guy|Billie Eilish
2020|Levitating|Dua Lipa
2020|Dynamite|BTS
2021|Bad Habits|Ed Sheeran
2021|Easy on Me|Adele
2021|Stay|The Kid LAROI
2022|As It Was|Harry Styles
2022|Anti-Hero|Taylor Swift
2022|I'm Good (Blue)|David Guetta
2022|Unholy|Sam Smith
2023|Flowers|Miley Cyrus
2023|vampire|Olivia Rodrigo
2023|Paint the Town Red|Doja Cat
2024|Espresso|Sabrina Carpenter
2024|Beautiful Things|Benson Boone
2024|Texas Hold 'Em|Beyoncé
2024|Birds of a Feather|Billie Eilish
2024|Too Sweet|Hozier
2024|APT.|ROSÉ
2024|Die with a Smile|Lady Gaga
2025|Abracadabra|Lady Gaga
2025|Ordinary|Alex Warren
2025|Golden|HUNTR/X
2025|The Fate of Ophelia|Taylor Swift
#
1965|Marmor, Stein und Eisen bricht|Drafi Deutscher
1969|Mendocino|Michael Holm
1972|Michaela|Bata Illic
1972|Fiesta Mexicana|Rex Gildo
1973|Der Junge mit der Mundharmonika|Bernd Clüver
1974|Griechischer Wein|Udo Jürgens
1974|Über den Wolken|Reinhard Mey
1976|Ein Bett im Kornfeld|Jürgen Drews
1976|Aber bitte mit Sahne|Udo Jürgens
1977|Mit 66 Jahren|Udo Jürgens
1979|Dschinghis Khan|Dschinghis Khan
1980|Santa Maria|Roland Kaiser
1981|Skandal im Sperrbezirk|Spider Murphy Gang
1981|Der Kommissar|Falco
1982|Ich war noch niemals in New York|Udo Jürgens
1982|Ich will Spaß|Markus
1982|Ein bißchen Frieden|Nicole
1982|Da Da Da|Trio
1983|99 Luftballons|Nena
1983|Sonderzug nach Pankow|Udo Lindenberg
1984|Männer|Herbert Grönemeyer
1984|Flugzeuge im Bauch|Herbert Grönemeyer
1984|1000 und 1 Nacht|Klaus Lage
1984|Fürstenfeld|STS
1985|Rock Me Amadeus|Falco
1988|Hier kommt Alex|Die Toten Hosen
1990|Verdammt, ich lieb' dich|Matthias Reim
1992|Die da!?!|Die Fantastischen Vier
1993|Schrei nach Liebe|Die Ärzte
1995|Sie ist weg|Die Fantastischen Vier
1996|Zehn kleine Jägermeister|Die Toten Hosen
1997|Engel|Rammstein
1997|Du hast|Rammstein
1998|Männer sind Schweine|Die Ärzte
1998|Guildo hat euch lieb|Guildo Horn
1999|MfG|Die Fantastischen Vier
1999|Anton aus Tirol|DJ Ötzi
1999|Maschen-Draht-Zaun|Stefan Raab
2000|Großer Bruder|Zlatko & Jürgen
2000|Wadde hadde dudde da?|Stefan Raab
2001|Sonne|Rammstein
2002|Mensch|Herbert Grönemeyer
2003|Für dich|Yvonne Catterfeld
2004|Symphonie|Silbermond
2004|Perfekte Welle|Juli
2005|Durch den Monsun|Tokio Hotel
2005|Emanuela|Fettes Brot
2005|Dieser Weg|Xavier Naidoo
2006|'54, '74, '90, 2006|Sportfreunde Stiller
2007|Vom selben Stern|Ich + Ich
2007|Ein Stern|DJ Ötzi
2008|Haus am See|Peter Fox
2009|Krieger des Lichts|Silbermond
2010|Satellite|Lena
2010|Geboren um zu leben|Unheilig
2011|Nur noch kurz die Welt retten|Tim Bendzko
2012|Tage wie diese|Die Toten Hosen
2012|Lila Wolken|Marteria
2013|Atemlos durch die Nacht|Helene Fischer
2014|Auf uns|Andreas Bourani
2014|Au revoir|Mark Forster
2014|Traum|Cro
2015|Astronaut|Sido
2015|Lieblingsmensch|Namika
2016|80 Millionen|Max Giesinger
2017|Was du Liebe nennst|Bausa
2018|Cordula Grün|Josh.
2018|Mama Laudaaa|Almklausi & Specktakel
2018|Je ne parle pas français|Namika
2019|Vermissen|Juju
2019|Deutschland|Rammstein
2019|Roller|Apache 207
2022|Layla|DJ Robin & Schürze
2023|Komet|Udo Lindenberg & Apache 207
2023|Friesenjung|Ski Aggu
2024|Bauch Beine Po|Shirin David
#
1959|What'd I Say|Ray Charles
1960|It's Now or Never|Elvis Presley
1961|Hit the Road Jack|Ray Charles
1962|Love Me Do|The Beatles
1963|She Loves You|The Beatles
1964|The House of the Rising Sun|The Animals
1964|You Really Got Me|The Kinks
1964|My Girl|The Temptations
1965|I Got You (I Feel Good)|James Brown
1965|My Generation|The Who
1966|Good Vibrations|The Beach Boys
1966|When a Man Loves a Woman|Percy Sledge
1967|Light My Fire|The Doors
1967|Purple Haze|Jimi Hendrix
1967|Brown Eyed Girl|Van Morrison
1967|A Whiter Shade of Pale|Procol Harum
1968|Born to Be Wild|Steppenwolf
1968|(Sittin' On) The Dock of the Bay|Otis Redding
1969|Proud Mary|Creedence Clearwater Revival
1969|My Way|Frank Sinatra
1969|Space Oddity|David Bowie
1969|Whole Lotta Love|Led Zeppelin
1970|Paranoid|Black Sabbath
1970|Bridge over Troubled Water|Simon & Garfunkel
1970|Your Song|Elton John
1971|Stairway to Heaven|Led Zeppelin
1971|Ain't No Sunshine|Bill Withers
1972|Superstition|Stevie Wonder
1973|Angie|The Rolling Stones
1973|Jolene|Dolly Parton
1973|Knockin' on Heaven's Door|Bob Dylan
1974|Sweet Home Alabama|Lynyrd Skynyrd
1974|Kung Fu Fighting|Carl Douglas
1975|Wish You Were Here|Pink Floyd
1975|Mamma Mia|ABBA
1976|Daddy Cool|Boney M.
1976|Blitzkrieg Bop|Ramones
1977|I Feel Love|Donna Summer
1977|Ma Baker|Boney M.
1977|Dreams|Fleetwood Mac
1978|September|Earth, Wind & Fire
1978|Rasputin|Boney M.
1978|Le Freak|Chic
1978|I Will Survive|Gloria Gaynor
1978|Sultans of Swing|Dire Straits
1978|Roxanne|The Police
1979|Message in a Bottle|The Police
1979|Another Brick in the Wall|Pink Floyd
1979|Don't Stop 'Til You Get Enough|Michael Jackson
1979|Rapper's Delight|The Sugarhill Gang
1979|London Calling|The Clash
1979|Video Killed the Radio Star|The Buggles
1980|Upside Down|Diana Ross
1980|Super Trouper|ABBA
1980|Ace of Spades|Motörhead
1980|Could You Be Loved|Bob Marley
1981|Tainted Love|Soft Cell
1981|Under Pressure|Queen
1981|Start Me Up|The Rolling Stones
1981|Don't You Want Me|The Human League
1981|Just Can't Get Enough|Depeche Mode
1982|Should I Stay or Should I Go|The Clash
1982|Run to the Hills|Iron Maiden
1982|The Message|Grandmaster Flash
1983|Let's Dance|David Bowie
1983|Girls Just Want to Have Fun|Cyndi Lauper
1983|Blue Monday|New Order
1983|Karma Chameleon|Culture Club
1983|Flashdance... What a Feeling|Irene Cara
1983|Total Eclipse of the Heart|Bonnie Tyler
1983|Moonlight Shadow|Mike Oldfield
1983|Vamos a la playa|Righeira
1983|I'm Still Standing|Elton John
1984|I Want to Break Free|Queen
1984|Careless Whisper|George Michael
1984|Purple Rain|Prince
1984|Forever Young|Alphaville
1984|Big in Japan|Alphaville
1984|Ghostbusters|Ray Parker Jr.
1984|Like a Virgin|Madonna
1984|I Just Called to Say I Love You|Stevie Wonder
1984|Born in the U.S.A.|Bruce Springsteen
1984|You're My Heart, You're My Soul|Modern Talking
1984|Live Is Life|Opus
1985|Everybody Wants to Rule the World|Tears for Fears
1985|Money for Nothing|Dire Straits
1985|Don't You (Forget About Me)|Simple Minds
1985|Running Up That Hill|Kate Bush
1985|The Power of Love|Huey Lewis
1985|Cheri Cheri Lady|Modern Talking
1986|Papa Don't Preach|Madonna
1986|Kiss|Prince
1986|Walk Like an Egyptian|The Bangles
1986|Master of Puppets|Metallica
1987|La Bamba|Los Lobos
1987|With or Without You|U2
1987|Bad|Michael Jackson
1987|(I've Had) The Time of My Life|Bill Medley
1987|Bamboléo|Gipsy Kings
1988|Fast Car|Tracy Chapman
1988|Girl You Know It's True|Milli Vanilli
1988|Kokomo|The Beach Boys
1989|Personal Jesus|Depeche Mode
1989|Another Day in Paradise|Phil Collins
1989|Lambada|Kaoma
1989|Pump Up the Jam|Technotronic
1989|Ride on Time|Black Box
1989|The Best|Tina Turner
1990|Enjoy the Silence|Depeche Mode
1990|U Can't Touch This|MC Hammer
1990|The Power|Snap!
1990|Thunderstruck|AC/DC
1990|Wind of Change|Scorpions
1991|Black or White|Michael Jackson
1991|Under the Bridge|Red Hot Chili Peppers
1991|The Show Must Go On|Queen
1991|Nothing Else Matters|Metallica
1992|It's My Life|Dr. Alban
1992|Killing in the Name|Rage Against the Machine
1992|Tears in Heaven|Eric Clapton
1992|Creep|Radiohead
1992|Jump Around|House of Pain
1993|Mr. Vain|Culture Beat
1993|I'd Do Anything for Love|Meat Loaf
1993|What's Up?|4 Non Blondes
1993|No Limit|2 Unlimited
1993|Are You Gonna Go My Way|Lenny Kravitz
1994|Cotton Eye Joe|Rednex
1994|Basket Case|Green Day
1994|Self Esteem|The Offspring
1994|Juicy|The Notorious B.I.G.
1994|Hyper Hyper|Scooter
1994|Can You Feel the Love Tonight|Elton John
1995|Back for Good|Take That
1995|You Oughta Know|Alanis Morissette
1995|California Love|2Pac
1995|Boombastic|Shaggy
1995|Lemon Tree|Fool's Garden
1995|Insomnia|Faithless
1996|Killing Me Softly|Fugees
1996|Firestarter|The Prodigy
1996|Virtual Insanity|Jamiroquai
1996|Freed from Desire|Gala
1997|Around the World|Daft Punk
1997|My Heart Will Go On|Céline Dion
1997|Song 2|Blur
1997|Torn|Natalie Imbruglia
1997|Everybody (Backstreet's Back)|Backstreet Boys
1997|Tubthumping|Chumbawamba
1998|Iris|The Goo Goo Dolls
1998|Music Sounds Better with You|Stardust
1998|The Rockafeller Skank|Fatboy Slim
1998|Pretty Fly (for a White Guy)|The Offspring
1998|I Don't Want to Miss a Thing|Aerosmith
1998|Narcotic|Liquido
1998|Doo Wop (That Thing)|Lauryn Hill
1998|How Much Is the Fish?|Scooter
1999|Smooth|Santana
1999|Livin' la Vida Loca|Ricky Martin
1999|All the Small Things|blink-182
1999|Genie in a Bottle|Christina Aguilera
1999|No Scrubs|TLC
1999|Still D.R.E.|Dr. Dre
1999|Sandstorm|Darude
1999|Freestyler|Bomfunk MC's
2000|Oops!... I Did It Again|Britney Spears
2000|The Real Slim Shady|Eminem
2000|Ms. Jackson|OutKast
2000|One More Time|Daft Punk
2000|Yellow|Coldplay
2000|Kryptonite|3 Doors Down
2000|Last Resort|Papa Roach
2000|It Wasn't Me|Shaggy
2000|Rock DJ|Robbie Williams
2001|Clint Eastwood|Gorillaz
2001|Fallin'|Alicia Keys
2001|Chop Suey!|System of a Down
2001|Get the Party Started|P!nk
2001|How You Remind Me|Nickelback
2001|Family Affair|Mary J. Blige
2001|Murder on the Dancefloor|Sophie Ellis-Bextor
2001|From Sarah with Love|Sarah Connor
2002|Without Me|Eminem
2002|Complicated|Avril Lavigne
2002|Hot in Herre|Nelly
2002|Cry Me a River|Justin Timberlake
2002|All the Things She Said|t.A.T.u.
2003|Bring Me to Life|Evanescence
2003|In Da Club|50 Cent
2003|Mr. Brightside|The Killers
2003|White Flag|Dido
2004|Boulevard of Broken Dreams|Green Day
2004|Take Me Out|Franz Ferdinand
2004|Gasolina|Daddy Yankee
2004|Drop It Like It's Hot|Snoop Dogg
2005|Feel Good Inc.|Gorillaz
2005|Candy Shop|50 Cent
2005|Fix You|Coldplay
2005|Don't Cha|The Pussycat Dolls
2005|Love Generation|Bob Sinclar
2005|Bad Day|Daniel Powter
2006|SexyBack|Justin Timberlake
2006|Welcome to the Black Parade|My Chemical Romance
2006|Chasing Cars|Snow Patrol
2006|Smack That|Akon
2006|Supermassive Black Hole|Muse
2007|Grace Kelly|Mika
2007|Ruby|Kaiser Chiefs
2007|Don't Stop the Music|Rihanna
2007|Low|Flo Rida
2007|The Pretender|Foo Fighters
2007|Bleeding Love|Leona Lewis
2007|Valerie|Mark Ronson
2008|Just Dance|Lady Gaga
2008|Hot n Cold|Katy Perry
2008|Human|The Killers
2008|Love Story|Taylor Swift
2008|Mercy|Duffy
2009|Fireflies|Owl City
2009|Sexy Bitch|David Guetta
2009|Uprising|Muse
2009|Alors on danse|Stromae
2009|Hey, Soul Sister|Train
2010|Firework|Katy Perry
2010|Only Girl (In the World)|Rihanna
2010|Just the Way You Are|Bruno Mars
2010|We No Speak Americano|Yolanda Be Cool
2010|Pumped Up Kicks|Foster the People
2010|Danza Kuduro|Don Omar
2010|Black and Yellow|Wiz Khalifa
2011|Titanium|David Guetta
2011|Paradise|Coldplay
2011|Video Games|Lana Del Rey
2011|Ai se eu te pego|Michel Teló
2011|On the Floor|Jennifer Lopez
2011|Lonely Boy|The Black Keys
2011|Moves Like Jagger|Maroon 5
2011|Give Me Everything|Pitbull
2012|Skyfall|Adele
2012|Radioactive|Imagine Dragons
2012|Ho Hey|The Lumineers
2012|Don't You Worry Child|Swedish House Mafia
2012|Let Her Go|Passenger
2012|Locked Out of Heaven|Bruno Mars
2012|Euphoria|Loreen
2013|Do I Wanna Know?|Arctic Monkeys
2013|Wrecking Ball|Miley Cyrus
2013|Timber|Pitbull
2013|Pompeii|Bastille
2013|Animals|Martin Garrix
2013|Papaoutai|Stromae
2013|Roar|Katy Perry
2013|Take Me to Church|Hozier
2013|Let It Go|Idina Menzel
2013|Riptide|Vance Joy
2013|All of Me|John Legend
2014|Stay with Me|Sam Smith
2014|Thinking Out Loud|Ed Sheeran
2014|All About That Bass|Meghan Trainor
2014|Blank Space|Taylor Swift
2014|Bailando|Enrique Iglesias
2014|Rather Be|Clean Bandit
2014|Budapest|George Ezra
2014|The Nights|Avicii
2015|Can't Feel My Face|The Weeknd
2015|Hotline Bling|Drake
2015|Love Yourself|Justin Bieber
2015|Stressed Out|twenty one pilots
2015|See You Again|Wiz Khalifa
2015|Faded|Alan Walker
2016|Cheap Thrills|Sia
2016|24K Magic|Bruno Mars
2016|Human|Rag'n'Bone Man
2016|This Is What You Came For|Calvin Harris
2016|Rockabye|Clean Bandit
2017|HUMBLE.|Kendrick Lamar
2017|New Rules|Dua Lipa
2017|Something Just Like This|The Chainsmokers
2017|rockstar|Post Malone
2017|Mi Gente|J Balvin
2017|Feel It Still|Portugal. The Man
2018|One Kiss|Calvin Harris
2018|Sweet but Psycho|Ava Max
2018|thank u, next|Ariana Grande
2018|This Is America|Childish Gambino
2018|High Hopes|Panic! At The Disco
2018|Someone You Loved|Lewis Capaldi
2019|Señorita|Shawn Mendes
2019|Don't Start Now|Dua Lipa
2019|Memories|Maroon 5
2019|Circles|Post Malone
2019|Arcade|Duncan Laurence
2019|Watermelon Sugar|Harry Styles
2020|Rain on Me|Lady Gaga
2020|Mood|24kGoldn
2020|Head & Heart|Joel Corry
2020|Save Your Tears|The Weeknd
2020|Heat Waves|Glass Animals
2021|good 4 u|Olivia Rodrigo
2021|INDUSTRY BABY|Lil Nas X
2021|ZITTI E BUONI|Måneskin
2021|Cold Heart|Elton John
2021|Shivers|Ed Sheeran
2021|Wellerman|Nathan Evans
2022|About Damn Time|Lizzo
2022|Calm Down|Rema
2022|Kill Bill|SZA
2023|Dance the Night|Dua Lipa
2023|Tattoo|Loreen
2023|greedy|Tate McRae
2023|Prada|cassö
2023|Lose Control|Teddy Swims
2024|Not Like Us|Kendrick Lamar
2024|A Bar Song (Tipsy)|Shaboozey
2024|Good Luck, Babe!|Chappell Roan
2024|The Code|Nemo
2024|Stargazing|Myles Smith
2024|Messy|Lola Young
2025|Manchild|Sabrina Carpenter
2025|DtMF|Bad Bunny
2025|Azizam|Ed Sheeran
#
1966|Merci, Chérie|Udo Jürgens
1971|Schön ist es auf der Welt zu sein|Roy Black
1974|Theo, wir fahr'n nach Lodz|Vicky Leandros
1974|Tränen lügen nicht|Michael Holm
1974|Autobahn|Kraftwerk
1975|Er gehört zu mir|Marianne Rosenberg
1976|Und es war Sommer|Peter Maffay
1978|Das Model|Kraftwerk
1978|Mit Pfefferminz bin ich dein Prinz|Marius Müller-Westernhagen
1979|So bist du|Peter Maffay
1980|Über sieben Brücken musst du gehn|Peter Maffay
1981|Dich zu lieben|Roland Kaiser
1981|Eisbär|Grauzone
1981|Fred vom Jupiter|Andreas Dorau
1982|Carbonara|Spliff
1982|Nur geträumt|Nena
1982|Sternenhimmel|Hubert Kah
1983|Leuchtturm|Nena
1984|Irgendwie, irgendwo, irgendwann|Nena
1984|Bochum|Herbert Grönemeyer
1985|An der Nordseeküste|Klaus & Klaus
1985|Vienna Calling|Falco
1985|Jeanny|Falco
1985|Ba-Ba-Banküberfall|EAV
1986|Kinder an die Macht|Herbert Grönemeyer
1986|Keine Sterne in Athen|Stephan Remmler
1987|Freiheit|Marius Müller-Westernhagen
1987|Küss die Hand, schöne Frau|EAV
1989|Sexy|Marius Müller-Westernhagen
1991|Millionär|Die Prinzen
1993|Alles nur geklaut|Die Prinzen
1994|Eins, Zwei, Polizei|Mo-Do
1995|Ich find' dich scheiße|Tic Tac Toe
1996|Verpiss dich|Tic Tac Toe
1996|Jein|Fettes Brot
1997|Warum?|Tic Tac Toe
1999|Weinst du|Echt
1999|Du trägst keine Liebe in dir|Echt
2001|Ich will|Rammstein
2001|Dickes B|Seeed
2002|Ein Kompliment|Sportfreunde Stiller
2003|Müssen nur wollen|Wir sind Helden
2003|Denkmal|Wir sind Helden
2004|Geile Zeit|Juli
2004|Amerika|Rammstein
2005|Aufstehn!|Seeed
2006|Das Beste|Silbermond
2006|Zeit, dass sich was dreht|Herbert Grönemeyer
2007|Stark|Ich + Ich
2008|Allein Allein|Polarkreis 18
2008|Schwarz zu Blau|Peter Fox
2009|Pflaster|Ich + Ich
2010|Disco Pogo|Die Atzen
2011|Wenn Worte meine Sprache wären|Tim Bendzko
2012|Bilder im Kopf|Sido
2012|Altes Fieber|Die Toten Hosen
2013|Applaus, Applaus|Sportfreunde Stiller
2013|Whatever|Cro
2014|Wolke 4|Philipp Dittberner
2015|Herz über Kopf|Joris
2015|Wie schön du bist|Sarah Connor
2015|Ham kummst|Seiler und Speer
2016|Musik sein|Wincent Weiss
2016|Chöre|Mark Forster
2015|Oft gefragt|AnnenMayKantereit
2016|Palmen aus Plastik|Bonez MC
2019|Cherry Lady|Capital Bra
2019|Radio|Rammstein
2022|Ohne Benzin|Domiziana
2022|Dicht im Flieger|Julian Sommer
2022|Sie weiß|Ayliva
2023|Mädchen auf dem Pferd|Luca-Dante Spadafora
#
1725|Der Frühling (Vier Jahreszeiten)|Antonio Vivaldi|spring,primavera,fruhling
1725|Der Winter (Vier Jahreszeiten)|Antonio Vivaldi|winter,inverno
1741|Hallelujah (Messiah)|Georg Friedrich Händel|hallelujah
1787|Eine kleine Nachtmusik|Wolfgang Amadeus Mozart|nachtmusik
1791|Königin der Nacht (Die Zauberflöte)|Wolfgang Amadeus Mozart|holle rache
1791|Lacrimosa (Requiem)|Wolfgang Amadeus Mozart|lacrimosa
1801|Mondscheinsonate|Ludwig van Beethoven|moonlight,mondschein
1808|5. Sinfonie (Schicksalssinfonie)|Ludwig van Beethoven|symphony no 5,sinfonie nr 5
1810|Für Elise|Ludwig van Beethoven|elise
1816|Figaro-Arie (Der Barbier von Sevilla)|Gioachino Rossini|largo al factotum
1824|Ode an die Freude (9. Sinfonie)|Ludwig van Beethoven|ode to joy,ode an die freude,freude schoner
1825|Ave Maria|Franz Schubert|ave maria
1829|Wilhelm Tell Ouvertüre|Gioachino Rossini|william tell,guillaume tell,wilhelm tell
1842|Hochzeitsmarsch|Felix Mendelssohn|wedding march,hochzeitsmarsch
1842|Gefangenenchor (Nabucco)|Giuseppe Verdi|va pensiero
1848|Radetzky-Marsch|Johann Strauss I|radetzky
1851|La donna è mobile (Rigoletto)|Giuseppe Verdi|donna e mobile
1867|An der schönen blauen Donau|Johann Strauss II|blue danube,blauen donau
1869|Ungarischer Tanz Nr. 5|Johannes Brahms|hungarian dance,ungarische
1870|Walkürenritt|Richard Wagner|ride of the valkyries,walkurenritt,ritt der walkuren
1874|Dies irae (Requiem)|Giuseppe Verdi|dies irae
1875|Habanera (Carmen)|Georges Bizet|habanera,amour est un oiseau
1876|In der Halle des Bergkönigs|Edvard Grieg|mountain king,bergkonig
1876|Morgenstimmung|Edvard Grieg|morning mood,morgenstimmung
1877|Schwanensee|Pyotr Ilyich Tchaikovsky|swan lake,schwanensee
1886|Der Schwan (Karneval der Tiere)|Camille Saint-Saëns|swan,cygne,schwan
1888|Gymnopédie Nr. 1|Erik Satie|gymnopedie
1892|Tanz der Zuckerfee (Der Nussknacker)|Pyotr Ilyich Tchaikovsky|sugar plum,zuckerfee
1893|Sinfonie „Aus der Neuen Welt“|Antonín Dvořák|new world,neuen welt
1896|Also sprach Zarathustra|Richard Strauss|zarathustra
1900|Hummelflug|Nikolai Rimsky-Korsakov|bumblebee,hummelflug
1902|The Entertainer|Scott Joplin|entertainer
1905|Clair de lune|Claude Debussy|clair de lune
1924|Rhapsody in Blue|George Gershwin|rhapsody in blue
1926|Nessun dorma (Turandot)|Giacomo Puccini|nessun dorma
1928|Boléro|Maurice Ravel|bolero
1937|O Fortuna (Carmina Burana)|Carl Orff|fortuna
1942|Säbeltanz|Aram Khachaturian|sabre dance,saber dance,sabeltanz
#
1967|Mama|Heintje
1971|Akropolis adieu|Mireille Mathieu
1972|Eine neue Liebe ist wie ein neues Leben|Jürgen Marcus
1973|Immer wieder sonntags|Cindy & Bert
1974|Du kannst nicht immer siebzehn sein|Chris Roberts
1975|Wann wird's mal wieder richtig Sommer|Rudi Carrell
1975|Ein Lied kann eine Brücke sein|Joy Fleming
1976|Die kleine Kneipe|Peter Alexander
1978|Kreuzberger Nächte|Gebrüder Blattschuss
1979|Moskau|Dschinghis Khan
1981|Lieb mich ein letztes Mal|Roland Kaiser
1982|Adios Amor|Andy Borg
1983|Wahnsinn|Wolfgang Petry
1984|Joana|Roland Kaiser
1990|Ich hab' geträumt von dir|Matthias Reim
1992|Verlieben, verloren, vergessen, verzeih'n|Wolfgang Petry
1999|Zehn nackte Friseusen|Mickie Krause
2003|Viva Colonia|Höhner
2007|Das rote Pferd|Markus Becker
2009|Das geht ab!|Frauenarzt
2011|Schatzi, schenk mir ein Foto|Mickie Krause
2011|I sing a Liad für di|Andreas Gabalier
2014|Warum hast du nicht nein gesagt|Roland Kaiser
2015|Hulapalu|Andreas Gabalier
2016|Johnny Däpp|Lorenz Büffel
2017|Herzbeben|Helene Fischer
`;
const SONGS=RAW.split('#').flatMap((p,d)=>p.trim().split('\n').map(l=>{const[y,t,a,q]=l.split('|');return{y:+y,t,a,d:d%2,q:q&&q.split(',')}}));
const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
// Sucht im iTunes-Ergebnis die passende Aufnahme und verwirft Cover, Karaoke und Remixe
function matches(results,s){
  if(s.q){const c=norm(s.a).split(' ').filter(w=>w.length>2).pop();return results.filter(r=>r.previewUrl&&s.q.some(q=>norm(r.trackName||'').includes(q))&&norm(r.trackName+' '+r.artistName+' '+r.collectionName).includes(c)&&!/karaoke|remix|lofi|lo-fi|sleep|baby/i.test(r.trackName+' '+r.collectionName))}
  const t=norm(s.t.replace(/\(.*?\)/g,' '))||norm(s.t),a=norm(s.a).split(' ').filter(w=>w!='the'&&w!='die')[0]||norm(s.a);
  return results.filter(r=>r.previewUrl&&norm(r.artistName||'').includes(a)&&norm(r.trackName||'').includes(t)&&!/karaoke|tribute|cover|instrumental/i.test(r.trackName+' '+r.artistName+' '+r.collectionName));
}
function pick(results,s){
  const bad=r=>/live|remix|mix\b|acoustic|version|edit|sped|slowed/i.test(r.trackName)?1:0;
  return matches(results,s).sort((x,y)=>bad(x)-bad(y))[0]||null;
}

// Suchtext für die Hörprobe
const query=s=>s.q?s.a.split(' ').pop()+' '+s.q[0]:s.t+' '+s.a;
/* ---------- Editionen: eigene Zusammenstellung nach Interpreten ---------- */
const by=x=>{const S=new Set(x.split(';'));return s=>S.has(s.a)};
const ROCK=by("AC/DC;Queen;KISS;Journey;Survivor;Toto;Europe;Bon Jovi;Nirvana;R.E.M.;Metallica;The Cranberries;Oasis;The Verve;Red Hot Chili Peppers;U2;The White Stripes;Linkin Park;Green Day;Kings of Leon;Coldplay;Imagine Dragons;The Rolling Stones;Creedence Clearwater Revival;The Kinks;The Animals;The Who;The Doors;Jimi Hendrix;Steppenwolf;David Bowie;Led Zeppelin;Black Sabbath;Bob Dylan;Lynyrd Skynyrd;Pink Floyd;Ramones;Fleetwood Mac;Dire Straits;The Clash;Motörhead;Iron Maiden;The Police;Bruce Springsteen;Simple Minds;Huey Lewis;Scorpions;Rage Against the Machine;Eric Clapton;Radiohead;Meat Loaf;4 Non Blondes;Lenny Kravitz;The Offspring;Alanis Morissette;Blur;Chumbawamba;The Goo Goo Dolls;Aerosmith;Liquido;Santana;blink-182;3 Doors Down;Papa Roach;System of a Down;Nickelback;Avril Lavigne;Evanescence;The Killers;Franz Ferdinand;My Chemical Romance;Snow Patrol;Muse;Kaiser Chiefs;Foo Fighters;Foster the People;The Black Keys;Arctic Monkeys;Panic! At The Disco;Måneskin;Tina Turner;Chuck Berry;Elvis Presley;twenty one pilots;Rammstein;Die Toten Hosen;Die Ärzte;Spider Murphy Gang;Marius Müller-Westernhagen;Sportfreunde Stiller;Wir sind Helden;Unheilig;Silbermond;Juli;Tokio Hotel;Udo Lindenberg;Klaus Lage;Spliff;AnnenMayKantereit");
const SCHLAGER=by("Drafi Deutscher;Michael Holm;Bata Illic;Rex Gildo;Bernd Clüver;Udo Jürgens;Reinhard Mey;Jürgen Drews;Dschinghis Khan;Roland Kaiser;Nicole;Matthias Reim;Guildo Horn;DJ Ötzi;Stefan Raab;Yvonne Catterfeld;Helene Fischer;Almklausi & Specktakel;DJ Robin & Schürze;Roy Black;Vicky Leandros;Marianne Rosenberg;Peter Maffay;Klaus & Klaus;Julian Sommer;Luca-Dante Spadafora;Josh.;Zlatko & Jürgen;Seiler und Speer;Die Atzen;Markus;EAV;STS;Spider Murphy Gang;Heintje;Mireille Mathieu;Jürgen Marcus;Cindy & Bert;Chris Roberts;Rudi Carrell;Joy Fleming;Peter Alexander;Gebrüder Blattschuss;Andy Borg;Wolfgang Petry;Mickie Krause;Höhner;Markus Becker;Frauenarzt;Andreas Gabalier;Lorenz Büffel");
const HIPHOP=by("Vanilla Ice;Coolio;Eminem;OutKast;The Black Eyed Peas;Usher;JAY-Z;Macklemore & Ryan Lewis;Drake;The Sugarhill Gang;Grandmaster Flash;MC Hammer;House of Pain;The Notorious B.I.G.;2Pac;Fugees;Lauryn Hill;TLC;Dr. Dre;Mary J. Blige;Nelly;50 Cent;Snoop Dogg;Akon;Flo Rida;Wiz Khalifa;Kendrick Lamar;Post Malone;Childish Gambino;24kGoldn;Lil Nas X;SZA;Doja Cat;Beyoncé;Rihanna;Alicia Keys;The Kid LAROI;Shaggy;The Weeknd;Daddy Yankee;Bad Bunny;Shaboozey;Milli Vanilli;Bomfunk MC's;Die Fantastischen Vier;Fettes Brot;Seeed;Peter Fox;Marteria;Cro;Sido;Namika;Bausa;Juju;Apache 207;Udo Lindenberg & Apache 207;Ski Aggu;Shirin David;Bonez MC;Capital Bra;Tic Tac Toe;Ayliva");
const DANCE=by("Snap!;Haddaway;Aqua;Lou Bega;Eric Prydz;Duck Sauce;LMFAO;Avicii;Daft Punk;Major Lazer;The Chainsmokers;Dynoro;David Guetta;Donna Summer;Depeche Mode;New Order;The Human League;Soft Cell;Eurythmics;Technotronic;Black Box;Dr. Alban;Culture Beat;2 Unlimited;Rednex;Scooter;Faithless;The Prodigy;Gala;Stardust;Fatboy Slim;Darude;Bomfunk MC's;Bob Sinclar;Stromae;Yolanda Be Cool;Swedish House Mafia;Martin Garrix;Clean Bandit;Alan Walker;Calvin Harris;Joel Corry;cassö;Kraftwerk;Mo-Do;Polarkreis 18;Die Atzen;Tones and I;Lady Gaga;O-Zone;Modern Talking;Kylie Minogue;Loreen;Sophie Ellis-Bextor;Domiziana;Pitbull");
const SOUL=by("Bee Gees;Village People;ABBA;Aretha Franklin;Ben E. King;Ray Charles;The Temptations;James Brown;Percy Sledge;Otis Redding;Bill Withers;Stevie Wonder;Carl Douglas;Boney M.;Donna Summer;Earth, Wind & Fire;Chic;Gloria Gaynor;Michael Jackson;Diana Ross;Prince;Irene Cara;Whitney Houston;Jamiroquai;Amy Winehouse;Gnarls Barkley;Mark Ronson;Bruno Mars;Tina Turner;Wham!;George Michael;Lizzo;Duffy;Pharrell Williams;Alicia Keys;Lauryn Hill");
const EDITIONS={
  mix:['Alles gemischt',()=>true],int:['International',s=>!s.d],de:['Deutsch',s=>s.d],
  pop:['Pop',s=>s.y>1979&&![ROCK,SCHLAGER,HIPHOP].some(f=>f(s))],rock:['Rock und Metal',ROCK],schlager:['Schlager und Party',SCHLAGER],
  hiphop:['Hip-Hop und R&B',HIPHOP],dance:['Dance und Electro',DANCE],soul:['Disco, Funk und Soul',SOUL],
  oldies:['Oldies bis 1979',s=>s.y<1980,1],e80:['80er',s=>s.y>1979&&s.y<1990,1],e90:['90er',s=>s.y>1989&&s.y<2000,1],e00:['2000er',s=>s.y>1999&&s.y<2010,1],e10:['Ab 2010',s=>s.y>2009,1],
  klassik:['Klassik (Beethoven und Co.)',s=>!!s.q,1]};
// Klassische Musik kommt nur in ihrer eigenen Edition vor. Feste Zeiträume ignorieren die Einstellung „Zeitraum“.
const songsOf=(mode,from)=>{const[,f,fix]=EDITIONS[mode]||EDITIONS.mix;return SONGS.map((s,i)=>i).filter(i=>{const s=SONGS[i];return!!s.q==(mode=='klassik')&&f(s)&&(fix||s.y>=from)})};
