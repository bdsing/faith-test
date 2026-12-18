(function (root) {
  'use strict';

  const traditions = [
    {
      id: 'catholic', name: 'Catholic', family: 'Universal Liturgical Tradition', short: 'Worship',
      keywords: ['Universal Church Unity', 'Grace in the Sacraments', 'Apostolic Tradition'],
      intro: 'Rooted in the historic apostolic tradition, the Catholic Church shares a unified faith, teaching, and sacramental life across the world.',
      worship: 'Celebrates the Mass with Scripture readings, ancient liturgical prayers, and the Eucharist as the source and summit of worship.',
      belief: 'Honors both Sacred Scripture and Sacred Tradition together, emphasizing God\'s grace imparted through the seven sacraments—especially Baptism, the Eucharist, and Reconciliation.',
      summary: 'Treasures apostolic tradition, sacramental grace, and the visible unity of the universal Church.',
      color: '#a85f59'
    },
    {
      id: 'orthodox', name: 'Eastern Orthodox', family: 'Eastern Liturgical Tradition', short: 'Church',
      keywords: ['Ancient Liturgical Continuity', 'Divine Liturgy', 'Icons & Communal Prayer'],
      intro: 'An ancient Christian tradition preserving the worship, patristic theology, and spiritual rhythm of the early undivided Church.',
      worship: 'Offers the Divine Liturgy in sanctuaries adorned with icons, led through chanted prayers, incense, and the celebration of the Eucharist.',
      belief: 'Focuses on union with Christ through grace (theosis), whereby the whole life of the believer and community is transformed into God\'s likeness.',
      summary: 'Preserves ancient liturgy, patristic teaching, iconography, and communal sacramental life.',
      color: '#b38a42'
    },
    {
      id: 'anglican', name: 'Anglican / Episcopal', family: 'Book of Common Prayer Tradition', short: 'Prayer',
      keywords: ['Scripture & Tradition', 'Via Media Balance', 'Common Prayer & Liturgy'],
      intro: 'Holds together the historic liturgy and catholic order of the ancient Church with the evangelical insights of the Reformation.',
      worship: 'Worships through the Book of Common Prayer and the Christian calendar, uniting Scripture, responsive prayers, music, and regular Holy Communion.',
      belief: 'Views Scripture as central to salvation while respecting historic tradition and reason, making room for thoughtful breadth across liturgical and evangelical expressions.',
      summary: 'Integrates Scripture, tradition, and reason through shared liturgical prayer and sacramental life.',
      color: '#718aa7'
    },
    {
      id: 'lutheran', name: 'Lutheran', family: 'Reformation Liturgical Tradition', short: 'Grace',
      keywords: ['Saved by Grace Alone', 'Word & Sacrament', 'Gospel Promise'],
      intro: 'Born out of Martin Luther\'s Reformation, centering Christian life on the joyful promise of the Gospel alongside reverent historic worship. Today it spans both confessional and mainline Lutheran bodies worldwide.',
      worship: 'Follows the historic liturgical calendar and order of service, blending Scripture preaching, regular Holy Communion, and rich hymnody.',
      belief: 'Confesses that sinners are justified not by human merit but by grace alone through faith in Christ, who meets believers concretely in Word and Sacrament.',
      summary: 'Centers on justification by grace through faith, grounded in the preaching of the Word and the sacraments.',
      color: '#846c9d'
    },
    {
      id: 'reformed', name: 'Reformed / Presbyterian', family: 'Reformed & Presbyterian Tradition', short: 'Reformed',
      scope: 'e.g., PCA, OPC, PC(USA), Church of Scotland',
      keywords: ['Authority of Scripture', 'Sovereignty of God', 'Historic Confessions'],
      intro: 'Rooted in the Swiss and Scottish Reformations, uniting churches worldwide around Scripture, God\'s sovereign grace, and historic Reformed confessions—spanning both confessional/conservative (e.g., PCA, OPC, Free Church) and ecumenical/mainline (e.g., PC(USA), Church of Scotland) bodies.',
      worship: 'Centers on thoughtful biblical preaching, congregational prayer, and psalms or hymns—ranging from classic Reformed liturgy and the Christian year to simpler expository services.',
      belief: 'Affirms God\'s sovereignty in salvation, the central authority of Scripture, covenant theology, and elder-led church governance across both conservative and mainline expressions.',
      summary: 'Centers on Scripture, God\'s sovereign grace, and Reformed confessions across confessional and mainline streams.',
      color: '#4d7693'
    },
    {
      id: 'methodist', name: 'Methodist / Wesleyan', family: 'Wesleyan Tradition', short: 'Holiness',
      keywords: ['Prevenient Grace for All', 'Active Love', 'Growth in Faith'],
      intro: 'Shaped by John Wesley\'s spiritual renewal movement, emphasizing that genuine faith bears fruit in inward renewal and active love toward neighbors.',
      worship: 'Balances Scripture preaching, hearty hymn singing, communal prayer, and Communion—ranging from traditional liturgy to warm, informal gatherings.',
      belief: 'Teaches that God\'s grace reaches out to every person before we respond, empowering believers to grow in grace and wholehearted love throughout life.',
      summary: 'Highlights universal grace, personal and social holiness, and lifelong growth in Christian love.',
      color: '#a66f84'
    },
    {
      id: 'holiness', name: 'Holiness', family: 'Wesleyan-Holiness Tradition', short: 'Sanctity',
      scope: 'e.g., Nazarene, Wesleyan Church',
      keywords: ['New Birth & Purity', 'Transforming Grace', 'Hope & Renewal'],
      intro: 'An evangelical Wesleyan movement (including the Church of the Nazarene and Wesleyan Church) emphasizing heart-level transformation and Spirit-empowered holy living beyond initial conversion.',
      worship: 'Features clear Gospel preaching, heartfelt congregational singing, and earnest times of altar prayer and spiritual commitment.',
      belief: 'Proclaims new birth in Christ, entire sanctification by the Holy Spirit, divine healing according to God\'s will, and hope in Christ\'s return.',
      summary: 'Emphasizes conversion, heart purity through the Spirit, and practical holiness in daily life.',
      color: '#8a965e'
    },
    {
      id: 'salvation-army', name: 'The Salvation Army', family: 'Wesleyan-Holiness Service Tradition', short: 'Service',
      keywords: ['Worship in Action', 'Compassion & Relief', 'Gospel & Mercy'],
      intro: 'A Christian movement uniting evangelism and hands-on care for people experiencing poverty, addiction, or marginalization as one undivided calling.',
      worship: 'Does not practice water baptism or communion as outward rituals, focusing instead on Scripture, testimony, brass or contemporary music, and open community worship.',
      belief: 'Holds that salvation is freely offered to all and that authentic holiness expresses itself in Spirit-led compassion and practical service to neighbors in need.',
      summary: 'Unites Gospel proclamation, inner holiness, and compassionate social relief without outward sacraments.',
      color: '#b66e49'
    },
    {
      id: 'pentecostal', name: 'Pentecostal', family: 'Pentecostal / Charismatic Tradition', short: 'Spirit',
      scope: 'e.g., Assemblies of God, Church of God',
      keywords: ['Living Holy Spirit', 'Spiritual Gifts', 'Vibrant Worship'],
      intro: 'A dynamic global movement (such as the Assemblies of God and Church of God) believing that the Holy Spirit\'s power and gifts seen in the Book of Acts remain active today.',
      worship: 'Marked by expressive praise, passionate simultaneous prayer by the congregation, and expectant prayer for spiritual renewal and healing.',
      belief: 'Emphasizes personal salvation followed by baptism in the Holy Spirit, empowering believers with spiritual gifts such as tongues, prophecy, and healing.',
      summary: 'Celebrates the active presence of the Holy Spirit, spiritual gifts, evangelism, and vibrant worship.',
      color: '#bf7047'
    },
    {
      id: 'baptist', name: 'Baptist', family: 'Baptist Tradition', short: 'Baptism',
      scope: 'e.g., Southern Baptist, American Baptist',
      keywords: ['Believer\'s Baptism', 'Local Church Autonomy', 'Soul Competency'],
      intro: 'Centers on a personal, voluntary confession of faith in Christ and the freedom of local congregations gathered around Scripture.',
      worship: 'Typically informal and Scripture-driven, prioritizing expository or topical preaching, sincere prayer, and congregation-led worship without fixed liturgy.',
      belief: 'Practices believer\'s baptism by immersion after personal faith, upholds the priesthood of all believers, and affirms each local church\'s self-governance.',
      summary: 'Values personal faith confession, believer\'s baptism by immersion, and local church autonomy.',
      color: '#4f8a84'
    }
  ];

  const byId = {
    '가톨릭': 'catholic',
    '정교회': 'orthodox',
    '성공회': 'anglican',
    '루터교': 'lutheran',
    '장로교': 'reformed',
    '감리교': 'methodist',
    '성결교': 'holiness',
    '구세군': 'salvation-army',
    '오순절': 'pentecostal',
    '침례교': 'baptist'
  };
  function ranges(base, ...groups) {
    const result = Object.fromEntries(traditions.map(t => [t.id, Array.isArray(base) ? base : [base, base]]));
    for (const [value, names] of groups) {
      for (const name of names.split('|')) result[byId[name]] = Array.isArray(value) ? value : [value, value];
    }
    return result;
  }

  const sections = [
    { title: 'Worship & Sunday Practice', short: 'Worship', weight: 20, questions: [
      ['V06_32', 'Overall flow of Sunday worship', 6, 'Worship flows best around vibrant praise, preaching, and spontaneous prayer where the congregation encounters God freely.', 'Sunday worship (or Mass) is best structured around historic liturgical prayers, congregational responses, and the Eucharist.', ranges(0, [1, '가톨릭|정교회|성공회|루터교'], [[0, .5], '성결교'], [[.25, .75], '감리교'], [[0, .75], '장로교']), { note: 'Liturgy: A historic, structured order of worship featuring set prayers, Scripture readings, and Communion handed down from early Christianity.' }],
      ['V06_33', 'Style of communal prayer', 4, 'Praying together calmly through written or shared liturgical prayers touches my heart most deeply.', 'Praying aloud together spontaneously and earnestly as a congregation feels natural and spiritually uplifting.', ranges(0, [1, '성결교|오순절'], [[.25, 1], '구세군|침례교'], [[0, .75], '감리교'], [[0, 1], '장로교'])],
      ['V06_34', 'Frequency of Communion (the Eucharist)', 6, 'Communion is meaningful on special seasons or periodic Sundays, or worship is complete through God\'s Word without outward rituals.', 'Communion (the Eucharist) belongs at the center of every Sunday service, sharing bread and wine each week.', ranges(0, [1, '가톨릭|정교회|루터교'], [.75, '성공회']), { flip: true }],
      ['V06_35', 'Music and atmosphere in worship', 2, 'Reverent choral music and classic hymns are best suited to the sacred tone of worship.', 'Contemporary worship bands and energetic modern praise songs fit best with joyful worship.', ranges(0, [.5, '성공회|루터교'], [1, '오순절'], [[0, 1], '장로교|감리교|성결교|구세군|침례교'])],
      ['V06_36', 'Choosing Sunday Scripture readings', 2, 'Preachers should select passages based on the congregation\'s spiritual needs or preach sequentially through books of the Bible.', 'Churches should follow the shared Christian lectionary aligned with seasons like Advent, Lent, and Easter.', ranges(0, [1, '가톨릭|정교회|성공회|루터교'], [[.25, .75], '감리교'], [[0, .75], '장로교']), { flip: true, note: 'Lectionary: A scheduled cycle of Scripture readings tied to the Christian calendar so churches worldwide read the same passages each week.' }]
    ]},
    { title: 'Society, Unity, Scripture & Polity', short: 'Church & Word', weight: 27, questions: [
      ['V06_37', 'Compassion and social responsibility', 2.5, 'The church\'s social calling should stay focused on sharing the Gospel and directly caring for people in poverty or distress.', 'Alongside direct charity, the church must work to reform unjust social structures and care for peace and creation.', ranges(0, [1, '가톨릭|성공회|감리교'], [[.25, .75], '정교회|루터교|구세군'], [[0, 1], '장로교'])],
      ['V06_38', 'Fellowship across Christian traditions', 5, 'Churches may cooperate in charity, yet formal worship and prayer should stay within denominations that share the same doctrine.', 'Christians across different denominations should gladly gather for shared worship and united prayer whenever possible.', ranges(0, [1, '성공회|루터교|감리교|구세군'], [[.25, .75], '가톨릭|성결교|오순절|침례교'], [[0, 1], '장로교'])],
      ['V01_01', 'Supreme authority: Scripture & Tradition', 4.5, 'Scripture alone is the final rule of faith and doctrine; every church tradition and council must be tested against the Bible.', 'Scripture and the sacred Apostolic Tradition flow from one divine source and should be honored together as guides for faith.', ranges(0, [1, '가톨릭|정교회'], [.5, '성공회']), { flip: true, note: 'Sacred Tradition: The living apostolic teaching, worship, and faith preserved in the Church from the apostles onward alongside Scripture.' }],
      ['V02_04', 'Historical accuracy and biblical inerrancy', 2.5, 'Scripture is wholly true in the truth of salvation, yet passages should be read with attention to their historical and literary context.', 'Because Scripture is God-inspired, every statement—including historical and factual details—is completely without error.', ranges(0, [1, '성결교|오순절|침례교'], [[0, 1], '루터교|장로교|구세군']), { note: 'Biblical Inerrancy: The conviction that Scripture contains no errors—differing on whether this refers mainly to saving truth or also all historical and scientific details.' }],
      ['V03_05', 'Ordained ministry & apostolic succession', 3, 'Clergy authority rests on faithfully passing on the apostles\' Gospel teaching and being called by a local community.', 'Valid ordained ministry stands within an unbroken historical line of laying on of hands stretching back to the apostles.', ranges(0, [1, '가톨릭|정교회|성공회'], [.5, '루터교|감리교']), { note: 'Apostolic Succession: The historic continuity of ordained bishops and clergy tracing their commissioning back to Christ\'s apostles.' }],
      ['V03_06', 'Local church autonomy vs. wider governance', 2.5, 'Each local congregation should independently decide key matters such as calling clergy and church discipline.', 'Major decisions like clergy appointments and discipline should follow the authority of a wider synod, diocese, or denominational body.', ranges(1, [0, '침례교'], [[.25, .75], '오순절'])],
      ['V04_08', 'Universal leadership across the Church', 3, 'No single earthly leader holds universal governing authority over all Christian churches everywhere.', 'For visible unity and doctrinal integrity, the Church benefits from a chief shepherd succeeding to apostolic oversight.', ranges(0, [1, '가톨릭'], [.25, '정교회|성공회']), { flip: true }],
      ['V05_09', 'Ordination of women to clergy', 4, 'Following biblical order and apostolic custom, the ordained office of preaching and leading the sacraments is reserved for men.', 'Because men and women are equally called in Christ, ordained clergy ministry should be fully open to women.', ranges(0, [1, '성공회|감리교|성결교|구세군|오순절'], [[0, 1], '루터교|장로교|침례교'])]
    ]},
    { title: 'Baptism, Eucharist & Sacraments', short: 'Sacraments', weight: 21, questions: [
      ['V07_10', 'Necessity of outward sacraments', 5, 'True salvation rests in inward repentance and a Spirit-led holy life; outward rituals like water baptism or communion are not strictly essential.', 'Water baptism and Communion are sacred ordinances (sacraments) commanded by Christ that the Church must faithfully observe.', ranges(1, [0, '구세군']), { flip: true, note: 'Sacraments / Ordinances: Outward sacred rites instituted by Christ—such as baptism and Communion—that convey or signify God\'s grace.' }],
      ['V07_11', 'Infant baptism vs. believer\'s baptism', 3, 'Baptism belongs to those who hear the Gospel and personally confess faith in Jesus Christ for themselves.', 'Because God\'s covenant grace extends to believers\' households, it is right to baptize infants on the faith of their parents.', ranges(0, [1, '가톨릭|정교회|성공회|루터교|장로교|감리교'])],
      ['V08_12', 'Mode of water baptism', 2, 'Whether water is poured or sprinkled on the head, the grace and validity of baptism remain fully the same.', 'Baptism should normally be performed by full immersion in water to vividly depict dying and rising with Christ.', ranges(0, [1, '정교회|침례교'], [[0, 1], '오순절'])],
      ['V09_13', 'What happens in baptism', 3, 'Baptism is an outward public sign of obedience and confession made by someone who is already saved through faith.', 'More than a symbol, baptism is an effective means of grace through which God washes away sin and grants new birth.', ranges(0, [1, '가톨릭|정교회|성공회|루터교'], [.5, '장로교'], [[.5, 1], '감리교']), { flip: true }],
      ['V10_CONFIRMATION', 'Confirmation & post-baptismal anointing', 2, 'The sealing of the Holy Spirit is already given in conversion and baptism; mature believers need only a public profession of faith.', 'Alongside baptism, a distinct rite of laying on of hands and anointing by clergy (Confirmation / Chrismation) strengthens the Spirit\'s gifts.', ranges(0, [1, '가톨릭|정교회'], [[0, 1], '성공회']), { note: 'Confirmation / Chrismation: A sacramental or liturgical rite following baptism in which a believer is anointed or blessed to strengthen the gift of the Spirit.' }],
      ['V11_15', 'Meaning of Communion: memorial or participation', 3, 'The bread and wine of Communion are a symbolic memorial calling us to remember Christ\'s sacrifice with gratitude.', 'Communion goes beyond remembrance—by the Holy Spirit, believers truly participate in the life of the living Christ.', ranges(0, [1, '가톨릭|정교회|성공회|루터교|장로교|감리교'], [[0, .5], '성결교|오순절']), { flip: true }],
      ['V11_16', 'Presence of Christ in the Eucharist', 3, 'Christ is spiritually present in the hearts and fellowship of believers through the Spirit; the bread and wine themselves do not change.', 'Through the prayer of consecration, the bread and wine truly become the Body and Blood of Christ, objectively present on the altar.', ranges(0, [1, '가톨릭|정교회'], [.75, '성공회|루터교']), { note: 'Real Presence: Traditions differ on whether the bread and wine become Christ\'s Body and Blood objectively (e.g., transubstantiation) or whether Christ is present spiritually to faith.' }]
    ]},
    { title: 'Salvation, Grace, Holiness & Spirit', short: 'Salvation', weight: 20, questions: [
      ['V14_20', 'Divine sovereignty and human response', 3.5, 'From start to finish, salvation rests on God\'s sovereign choice and grace—even our willingness to believe is entirely God\'s gift.', 'God opens the way of salvation to everyone with prior grace, and each person freely responds to that grace in faith.', ranges(0, [1, '가톨릭|정교회|감리교|성결교|구세군|오순절'], [[0, 1], '성공회|침례교']), { note: 'Sovereignty & Free Will: A classic question on whether salvation depends wholly on God\'s unconditional election or involves genuine human cooperation with prevenient grace.' }],
      ['V15_22', 'Justification and sanctification', 2.5, 'When God declares us righteous (justification), it is a legal verdict crediting Christ\'s righteousness by faith alone, while a changed life (sanctification) follows as its fruit.', 'When God makes us righteous (justification), forgiveness of sin and real inner transformation toward holiness (sanctification) happen together as one grace.', ranges(0, [1, '가톨릭|정교회'], [[0, .5], '성공회|감리교|구세군']), { flip: true, note: 'At a glance: A sees justification and sanctification happening together as one transforming grace; B distinguishes justification (a declaration of righteousness) from sanctification (the transformed life that follows).' }],
      ['V16_24', 'Assurance and perseverance in salvation', 3.5, 'Those truly born again by God may stumble at times, yet God\'s grace sustains them so they can never ultimately fall away from salvation.', 'Even genuinely graced believers can forfeit salvation if they persistently turn away from faith and refuse repentance, so we must remain watchful.', ranges(1, [0, '장로교'], [[0, .5], '침례교'], [[0, 1], '성공회'])],
      ['V17_25', 'Entire sanctification in this life', 2.5, 'Believers battle sin throughout earthly life; sinful tendencies never fully disappear until we enter glory.', 'Through the Spirit\'s purifying grace, a believer\'s heart can be filled with wholehearted love and live free from willful sin even in this life.', ranges(0, [1, '감리교|성결교|구세군|오순절'], [[.5, 1], '가톨릭|정교회'])],
      ['V18_27', 'A distinct baptism in the Holy Spirit', 3.5, 'The Holy Spirit is given fully to every believer at conversion and baptism; Christian growth is living out that Spirit-filled life.', 'Beyond initial salvation, there is a distinct, deeper experience of Spirit baptism believers should seek for holiness or ministry power.', ranges(0, [1, '성결교|구세군|오순절'], [[.25, .75], '감리교']), { note: 'Second Blessing / Spirit Baptism: Whether receiving the Spirit happens completely at conversion/baptism or includes a subsequent empowering experience.' }],
      ['V19_28', 'Continuation of miraculous spiritual gifts', 2, 'Special revelatory and miraculous gifts of the apostolic era fulfilled their purpose as Scripture was completed; today the focus is on the Word and ordinary gifts.', 'Miraculous gifts seen in the New Testament—such as speaking in tongues, healing, and prophecy—continue in the Church today and should be eagerly sought.', ranges(0, [1, '성결교|오순절'], [[.25, .75], '가톨릭|정교회|성공회|루터교|감리교|구세군|침례교'], [[0, .75], '장로교']), { note: 'Cessationism vs. Continuationism: Traditions differ on whether New Testament gifts like tongues, healing, and prophecy ceased after the apostles or remain active today.' }],
      ['V20_30', 'Speaking in tongues as initial evidence', 2.5, 'The Spirit distributes diverse gifts as God wills, so a person can be completely filled with the Holy Spirit without ever speaking in tongues.', 'As seen in the Book of Acts, speaking in tongues is the primary outward sign that someone has received baptism in the Holy Spirit.', ranges(0, [1, '오순절'])]
    ]},
    { title: 'Communion of Saints & Devotional Life', short: 'Saints & Devotion', weight: 12, questions: [
      ['V21_31', 'Asking the saints to pray for us', 3, 'Prayer belongs directly to God through our sole mediator Jesus Christ; we should not ask departed saints to pray on our behalf.', 'Because saints in heaven remain united with us as one body in Christ, asking them to intercede for us before God is spiritually fruitful.', ranges(0, [1, '가톨릭|정교회'], [[0, 1], '성공회']), { note: 'Intercession of the Saints: The practice of asking departed Christians in heaven to pray for believers on earth, much like asking a friend to pray for you.' }],
      ['V21_ICON', 'Use of icons and sacred images', 3, 'In sanctuaries and prayer spaces, it is better to avoid religious images or statues so focus remains solely on the invisible God and Scripture.', 'Sacred icons and images of Christ and the saints honor the Incarnation and serve as meaningful windows for prayer and meditation.', ranges(0, [1, '가톨릭|정교회'], [[0, .5], '루터교'], [[0, 1], '성공회']), { flip: true, note: 'Icons: Sacred visual depictions of Christ and the saints used as aids to contemplation in worship—distinct from inner sanctification.' }],
      ['V22_DEAD', 'Praying for the departed', 3, 'A person\'s eternal destiny is settled in earthly life, so funerals should focus on comforting the grieving and honoring the deceased\'s faith.', 'Because the departed remain within God\'s boundless mercy, the Church rightly prays for their light, peace, and final purification.', ranges(0, [1, '가톨릭|정교회|성공회'], [[0, .5], '루터교']), { note: 'Prayers for the Dead: Whether the living Church may commend departed souls to God\'s mercy, peace, and purification through prayer.' }],
      ['V13_CONFESSION_NECESSITY', 'Confession and assurance of forgiveness', 3, 'Whenever we sin, confessing directly to God in prayer and sharing in congregational confession brings complete forgiveness.', 'For serious sin, alongside praying directly to God, confessing specifically before clergy to receive sacramental absolution is vital.', ranges(0, [1, '가톨릭|정교회'], [.25, '성공회|루터교']), { flip: true }]
    ]}
  ];

  let number = 0;
  const questions = sections.flatMap((section, domain) => section.questions.map(item => ({
    id: item[0], number: ++number, title: item[1], weight: item[2], domain,
    left: item[3], right: item[4], refs: item[5],
    flip: Boolean(item[6]?.flip),
    note: item[6]?.note || ''
  })));

  // 3D faith map axes (0~100). +1: agreeing with the second statement raises the value; -1 lowers it.
  const mapAxes = {
    V14_20: { x: 1 }, V15_22: { x: 1 }, V16_24: { x: 1 }, V17_25: { x: 1 },
    V18_27: { x: 1 }, V19_28: { x: 1 }, V20_30: { x: 1 },
    V06_32: { y: 1 }, V06_33: { y: -1 }, V06_34: { y: 1 }, V06_35: { y: -1 }, V06_36: { y: 1 },
    V01_01: { y: 1 }, V03_05: { y: 1 }, V07_10: { y: 1 }, V07_11: { y: 1 }, V09_13: { y: 1 },
    V10_CONFIRMATION: { y: 1 }, V11_15: { y: 1 }, V11_16: { y: 1 }, V21_31: { y: 1 },
    V21_ICON: { y: 1 }, V22_DEAD: { y: 1 }, V13_CONFESSION_NECESSITY: { y: 1 },
    V06_37: { z: 1 }, V06_38: { z: 1 }, V05_09: { z: 1 },
    V02_04: { z: -1 }, V03_06: { z: -1 }, V04_08: { z: -1 }
  };

  root.FaithMapV18Data = {
    version: 'v18-final.1',
    scale: [0, .25, .5, .75, 1],
    sections: sections.map(({ title, short, weight }, id) => ({ id, title, short, weight })),
    traditions, questions, mapAxes
  };
})(globalThis);
