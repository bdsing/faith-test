(function (root) {
  'use strict';
  const api = Object.freeze({
    byTradition: {
      catholic: [
        { name: 'Augustine of Hippo', role: 'Western Church Father', focus: 'Wrote enduring reflections on grace, conversion, and the restless human heart.', work: 'Confessions' },
        { name: 'Thomas Aquinas', role: 'Scholastic Theologian', focus: 'Synthesized faith and reason while explaining Christian doctrine and the sacraments.', work: 'Summa Theologiae' },
        { name: 'Teresa of Ávila', role: 'Carmelite Mystic', focus: 'Guided believers deep into contemplative prayer and the interior journey of the soul.', work: 'The Interior Castle' },
        { name: 'Francis de Sales', role: 'Bishop & Spiritual Director', focus: 'Championed everyday holiness and devotion for laypeople in ordinary callings.', work: 'Introduction to the Devout Life' }
      ],
      orthodox: [
        { name: 'Basil the Great', role: 'Church Father & Bishop', focus: 'Defended Trinitarian orthodoxy while uniting monastic community with care for the poor.', work: 'On the Holy Spirit' },
        { name: 'John Chrysostom', role: 'Church Father & Preacher', focus: 'Renowned for biblical exposition, liturgical reverence, and compassion for the vulnerable.', work: 'Homilies on Matthew' },
        { name: 'John of Damascus', role: 'Church Father & Theologian', focus: 'Synthesized Eastern Christian doctrine and wrote a classic defense of sacred icons.', work: 'An Exact Exposition of the Orthodox Faith' },
        { name: 'Gregory Palamas', role: 'Archbishop & Theologian', focus: 'Articulated Orthodox teaching on unceasing prayer and union with God\'s uncreated grace.', work: 'The Triads' }
      ],
      anglican: [
        { name: 'Thomas Cranmer', role: 'Archbishop of Canterbury', focus: 'Shaped the English liturgy and the enduring rhythm of common prayer.', work: 'The Book of Common Prayer' },
        { name: 'Richard Hooker', role: 'Anglican Theologian', focus: 'Articulated the harmony of Scripture, historic tradition, and reason in church life.', work: 'Of the Laws of Ecclesiastical Polity' },
        { name: 'C. S. Lewis', role: 'Lay Apologist & Scholar', focus: 'Communicated historic Christian faith with rare clarity, reason, and imagination.', work: 'Mere Christianity' },
        { name: 'Rowan Williams', role: 'Theologian & Former Archbishop', focus: 'Engaged patristic theology, contemplative prayer, and public Christian witness.', work: 'Tokens of Trust' }
      ],
      lutheran: [
        { name: 'Martin Luther', role: 'Protestant Reformer', focus: 'Proclaimed the joyful Gospel promise of justification by grace through faith.', work: 'Small Catechism' },
        { name: 'Philipp Melanchthon', role: 'Reformer & Scholar', focus: 'Drafted foundational Lutheran confessions while fostering education and dialogue.', work: 'Apology of the Augsburg Confession' },
        { name: 'Martin Chemnitz', role: 'Lutheran Systematician', focus: 'Consolidated confessional Lutheran theology on grace, Scripture, and the sacraments.', work: 'Examination of the Council of Trent' },
        { name: 'Dietrich Bonhoeffer', role: 'Pastor & Theologian', focus: 'Explored costly discipleship, Christian community, and faithful public witness.', work: 'The Cost of Discipleship' }
      ],
      reformed: [
        { name: 'John Calvin', role: 'Reformed Theologian', focus: 'Exposited Scripture and the sovereignty of God across systematic and pastoral theology.', work: 'Institutes of the Christian Religion' },
        { name: 'John Knox', role: 'Scottish Reformer', focus: 'Shaped Presbyterian church polity, Reformed preaching, and confessional life.', work: 'The Scots Confession' },
        { name: 'Herman Bavinck', role: 'Dutch Reformed Theologian', focus: 'Articulated classical Reformed orthodoxy in rich dialogue with modern thought.', work: 'Reformed Dogmatics' },
        { name: 'Karl Barth', role: 'Reformed Dogmatician', focus: 'Re-centered modern theology on the living Word of God and Christ\'s revelation.', work: 'Church Dogmatics' }
      ],
      methodist: [
        { name: 'John Wesley', role: 'Founder of Methodism', focus: 'Preached universal grace, living faith, and love that grows toward Christian perfection.', work: 'Sermons on Several Occasions' },
        { name: 'Charles Wesley', role: 'Pastor & Hymn Writer', focus: 'Set Wesleyan theology of grace, the Eucharist, and community to enduring hymns.', work: 'Hymns and Sacred Poems' },
        { name: 'John Fletcher', role: 'Wesleyan Theologian', focus: 'Clarified early Methodist teaching on grace, freedom, and sanctifying love.', work: 'Checks to Antinomianism' },
        { name: 'Albert Outler', role: 'Methodist Historian', focus: 'Renewed contemporary engagement with Wesley and ecumenical Christian dialogue.', work: 'John Wesley' }
      ],
      holiness: [
        { name: 'Phoebe Palmer', role: 'Holiness Movement Leader', focus: 'Championed heart holiness, consecrated living, and women\'s active ministry.', work: 'The Way of Holiness' },
        { name: 'A. B. Simpson', role: 'Pastor & Missions Pioneer', focus: 'Proclaimed Christ as Savior, Sanctifier, Healer, and Coming King.', work: 'The Fourfold Gospel' },
        { name: 'Charles Cowman', role: 'Missionary & Co-founder of OMS', focus: 'Combined Holiness devotion with global missionary outreach and encouragement.', work: 'Streams in the Desert' },
        { name: 'H. Orton Wiley', role: 'Nazarene Theologian', focus: 'Systematized Wesleyan-Holiness theology for modern churches and scholars.', work: 'Christian Theology' }
      ],
      'salvation-army': [
        { name: 'William Booth', role: 'Founder of The Salvation Army', focus: 'United fervent Gospel outreach with bold action against urban poverty.', work: 'In Darkest England and the Way Out' },
        { name: 'Catherine Booth', role: 'Preacher & Co-founder', focus: 'Advocated women\'s full preaching ministry alongside practical compassion.', work: 'Female Ministry' },
        { name: 'Samuel Logan Brengle', role: 'Salvationist Teacher', focus: 'Taught practical inward holiness and humble Christlike service.', work: 'Helps to Holiness' },
        { name: 'Bramwell Booth', role: 'Second General', focus: 'Expanded The Salvation Army\'s spiritual vitality and worldwide social mission.', work: 'Echoes and Memories' }
      ],
      pentecostal: [
        { name: 'Charles Parham', role: 'Early Pentecostal Teacher', focus: 'Formulated early Pentecostal teaching linking Spirit baptism and speaking in tongues.', work: 'The Apostolic Faith' },
        { name: 'William J. Seymour', role: 'Azusa Street Revival Leader', focus: 'Led a Spirit-centered, multi-ethnic renewal celebrating healing and unity.', work: 'The Apostolic Faith' },
        { name: 'Stanley Horton', role: 'Pentecostal Theologian', focus: 'Grounded Pentecostal teaching on the Holy Spirit in careful study of Luke-Acts.', work: 'What the Bible Says About the Holy Spirit' },
        { name: 'Gordon Fee', role: 'Pentecostal New Testament Scholar', focus: 'Explored the empowering work of the Holy Spirit across Paul\'s letters.', work: 'God\'s Empowering Presence' }
      ],
      baptist: [
        { name: 'Thomas Helwys', role: 'Early Baptist Pioneer', focus: 'Defended liberty of conscience and religious freedom for every person.', work: 'A Short Declaration of the Mystery of Iniquity' },
        { name: 'Charles Spurgeon', role: 'Baptist Pastor & Preacher', focus: 'Known for vivid biblical preaching, evangelistic warmth, and Reformed conviction.', work: 'Lectures to My Students' },
        { name: 'Edgar Young Mullins', role: 'Baptist Theologian', focus: 'Articulated soul competency, believer\'s baptism, and local church autonomy.', work: 'The Axioms of Religion' },
        { name: 'Billy Graham', role: 'Baptist Evangelist', focus: 'Proclaimed personal faith in Christ and new birth to millions around the world.', work: 'Peace with God' }
      ]
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FaithMapPeopleV18 = api;
})(globalThis);
