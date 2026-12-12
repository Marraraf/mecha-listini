// database.js - Configurazione completa componenti e Robottoni Classici

const STAT_KEYS = [
  { key: 'res', label: 'Resistenza', short: 'RES', desc: 'Aumenta gli HP massimi e riduce i danni subiti' },
  { key: 'vel', label: 'Velocità', short: 'VEL', desc: 'Velocità di movimento e posizionamento nell\'arena' },
  { key: 'rif', label: 'Riflessi difensivi', short: 'RIF', desc: 'Probabilità di schivata e parata con scudo' },
  { key: 'int', label: 'Intelligenza tattica', short: 'INT', desc: 'Scelta distanza ottimale e probabilità colpo critico' },
  { key: 'for', label: 'Forza attacchi', short: 'FOR', desc: 'Danno base inflitto dagli attacchi' },
  { key: 'pre', label: 'Precisione attacchi', short: 'PRE', desc: 'Probabilità di colpire il bersaglio' },
  { key: 'vat', label: 'Velocità attacchi', short: 'VAT', desc: 'Frequenza di attacco (riduce ricarica)' }
];

const COMPONENTS_DB = {
  body: [
    { id: 'Body1', name: 'Body 1', cost: 400, img: 'img/parts/body1.png', thumb: 'img/thumbs/body1.png', stats: { res: 1, vel: 3, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body2', name: 'Body 2', cost: 450, img: 'img/parts/body2.png', thumb: 'img/thumbs/body2.png', stats: { res: 3, vel: 1, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body3', name: 'Body 3', cost: 400, img: 'img/parts/body3.png', thumb: 'img/thumbs/body3.png', stats: { res: 2, vel: 2, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body4', name: 'Body 4', cost: 300, img: 'img/parts/body4.png', thumb: 'img/thumbs/body4.png', stats: { res: 1, vel: 2, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body5', name: 'Body 5', cost: 350, img: 'img/parts/body5.png', thumb: 'img/thumbs/body5.png', stats: { res: 2, vel: 2, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body6', name: 'Body 6', cost: 500, img: 'img/parts/body6.png', thumb: 'img/thumbs/body6.png', stats: { res: 2, vel: 3, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body7', name: 'Body 7', cost: 400, img: 'img/parts/body7.png', thumb: 'img/thumbs/body7.png', stats: { res: 2, vel: 2, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body8', name: 'Body 8', cost: 400, img: 'img/parts/body8.png', thumb: 'img/thumbs/body8.png', stats: { res: 2, vel: 2, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body9', name: 'Body 9', cost: 450, img: 'img/parts/body9.png', thumb: 'img/thumbs/body9.png', stats: { res: 3, vel: 2, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } },
    { id: 'Body10', name: 'Body 10', cost: 350, img: 'img/parts/body10.png', thumb: 'img/thumbs/body10.png', stats: { res: 2, vel: 2, rif: 0, int: 0, for: 0, pre: 0, vat: 0 } }
  ],
  legs: [
    { id: 'Legs1', name: 'Legs 1', cost: 450, img: 'img/parts/legs1.png', thumb: 'img/thumbs/legs1.png', stats: { res: 0, vel: 3, rif: 0, int: 0, for: 1, pre: 2, vat: 3 } },
    { id: 'Legs2', name: 'Legs 2', cost: 480, img: 'img/parts/legs2.png', thumb: 'img/thumbs/legs2.png', stats: { res: 0, vel: 3, rif: 0, int: 0, for: 2, pre: 2, vat: 3 } },
    { id: 'Legs3', name: 'Legs 3', cost: 400, img: 'img/parts/legs3.png', thumb: 'img/thumbs/legs3.png', stats: { res: 0, vel: 2, rif: 0, int: 0, for: 3, pre: 1, vat: 2 } },
    { id: 'Legs4', name: 'Legs 4', cost: 400, img: 'img/parts/legs4.png', thumb: 'img/thumbs/legs4.png', stats: { res: 0, vel: 2, rif: 0, int: 0, for: 2, pre: 2, vat: 2 } },
    { id: 'Legs5', name: 'Legs 5', cost: 350, img: 'img/parts/legs5.png', thumb: 'img/thumbs/legs5.png', stats: { res: 0, vel: 2, rif: 0, int: 0, for: 2, pre: 2, vat: 1 } },
    { id: 'Legs6', name: 'Legs 6', cost: 490, img: 'img/parts/legs6.png', thumb: 'img/thumbs/legs6.png', stats: { res: 0, vel: 3, rif: 0, int: 0, for: 2, pre: 3, vat: 3 } },
    { id: 'Legs7', name: 'Legs 7', cost: 350, img: 'img/parts/legs7.png', thumb: 'img/thumbs/legs7.png', stats: { res: 0, vel: 1, rif: 0, int: 0, for: 2, pre: 2, vat: 2 } },
    { id: 'Legs8', name: 'Legs 8', cost: 490, img: 'img/parts/legs8.png', thumb: 'img/thumbs/legs8.png', stats: { res: 0, vel: 2, rif: 0, int: 0, for: 2, pre: 3, vat: 3 } },
    { id: 'Legs9', name: 'Legs 9', cost: 480, img: 'img/parts/legs9.png', thumb: 'img/thumbs/legs9.png', stats: { res: 0, vel: 2, rif: 0, int: 0, for: 3, pre: 3, vat: 2 } },
    { id: 'Legs10', name: 'Legs 10', cost: 360, img: 'img/parts/legs10.png', thumb: 'img/thumbs/legs10.png', stats: { res: 0, vel: 2, rif: 0, int: 0, for: 2, pre: 1, vat: 2 } }
  ],
  arms: [
    { id: 'Arms1', name: 'Arms 1', cost: 300, img: 'img/parts/arms1.png', thumb: 'img/thumbs/arms1.png', stats: { res: 0, vel: 0, rif: 1, int: 0, for: 2, pre: 2, vat: 1 } },
    { id: 'Arms2', name: 'Arms 2', cost: 350, img: 'img/parts/arms2.png', thumb: 'img/thumbs/arms2.png', stats: { res: 0, vel: 0, rif: 1, int: 0, for: 3, pre: 2, vat: 1 } },
    { id: 'Arms3', name: 'Arms 3', cost: 380, img: 'img/parts/arms3.png', thumb: 'img/thumbs/arms3.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 1, pre: 2, vat: 3 } },
    { id: 'Arms4', name: 'Arms 4', cost: 320, img: 'img/parts/arms4.png', thumb: 'img/thumbs/arms4.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 1, vat: 1 } },
    { id: 'Arms5', name: 'Arms 5', cost: 350, img: 'img/parts/arms5.png', thumb: 'img/thumbs/arms5.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 2, pre: 2, vat: 1 } },
    { id: 'Arms6', name: 'Arms 6', cost: 420, img: 'img/parts/arms6.png', thumb: 'img/thumbs/arms6.png', stats: { res: 0, vel: 0, rif: 3, int: 0, for: 2, pre: 3, vat: 2 } },
    { id: 'Arms7', name: 'Arms 7', cost: 430, img: 'img/parts/arms7.png', thumb: 'img/thumbs/arms7.png', stats: { res: 0, vel: 0, rif: 3, int: 0, for: 2, pre: 2, vat: 3 } },
    { id: 'Arms8', name: 'Arms 8', cost: 400, img: 'img/parts/arms8.png', thumb: 'img/thumbs/arms8.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 2, vat: 2 } },
    { id: 'Arms9', name: 'Arms 9', cost: 420, img: 'img/parts/arms9.png', thumb: 'img/thumbs/arms9.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 2, vat: 2 } },
    { id: 'Arms10', name: 'Arms 10', cost: 420, img: 'img/parts/arms10.png', thumb: 'img/thumbs/arms10.png', stats: { res: 0, vel: 0, rif: 3, int: 0, for: 2, pre: 3, vat: 2 } }
  ],
  head: [
    { id: 'Head1', name: 'Head 1', cost: 200, img: 'img/parts/head1.png', thumb: 'img/thumbs/head1.png', arenaHead: 'img/arena_heads/Head1.png', stats: { res: 0, vel: 0, rif: 2, int: 1, for: 0, pre: 1, vat: 0 } },
    { id: 'Head2', name: 'Head 2', cost: 250, img: 'img/parts/head2.png', thumb: 'img/thumbs/head2.png', arenaHead: 'img/arena_heads/Head2.png', stats: { res: 0, vel: 0, rif: 1, int: 2, for: 0, pre: 2, vat: 0 } },
    { id: 'Head3', name: 'Head 3', cost: 200, img: 'img/parts/head3.png', thumb: 'img/thumbs/head3.png', arenaHead: 'img/arena_heads/Head3.png', stats: { res: 0, vel: 0, rif: 1, int: 1, for: 0, pre: 1, vat: 0 } },
    { id: 'Head4', name: 'Head 4', cost: 250, img: 'img/parts/head4.png', thumb: 'img/thumbs/head4.png', arenaHead: 'img/arena_heads/Head4.png', stats: { res: 0, vel: 0, rif: 2, int: 1, for: 0, pre: 2, vat: 0 } },
    { id: 'Head5', name: 'Head 5', cost: 260, img: 'img/parts/head5.png', thumb: 'img/thumbs/head5.png', arenaHead: 'img/arena_heads/Head5.png', stats: { res: 0, vel: 0, rif: 2, int: 2, for: 0, pre: 1, vat: 0 } },
    { id: 'Head6', name: 'Head 6', cost: 300, img: 'img/parts/head6.png', thumb: 'img/thumbs/head6.png', arenaHead: 'img/arena_heads/Head6.png', stats: { res: 0, vel: 0, rif: 2, int: 2, for: 0, pre: 2, vat: 0 } },
    { id: 'Head7', name: 'Head 7', cost: 280, img: 'img/parts/head7.png', thumb: 'img/thumbs/head7.png', arenaHead: 'img/arena_heads/Head7.png', stats: { res: 0, vel: 0, rif: 1, int: 3, for: 0, pre: 2, vat: 0 } },
    { id: 'Head8', name: 'Head 8', cost: 290, img: 'img/parts/head8.png', thumb: 'img/thumbs/head8.png', arenaHead: 'img/arena_heads/Head8.png', stats: { res: 0, vel: 0, rif: 2, int: 3, for: 0, pre: 1, vat: 0 } },
    { id: 'Head9', name: 'Head 9', cost: 300, img: 'img/parts/head9.png', thumb: 'img/thumbs/head9.png', arenaHead: 'img/arena_heads/Head9.png', stats: { res: 0, vel: 0, rif: 1, int: 2, for: 0, pre: 3, vat: 0 } },
    { id: 'Head10', name: 'Head 10', cost: 300, img: 'img/parts/head10.png', thumb: 'img/thumbs/head10.png', arenaHead: 'img/arena_heads/Head10.png', stats: { res: 0, vel: 0, rif: 3, int: 2, for: 0, pre: 1, vat: 0 } }
  ],
  weapons: [
    // SCUDI (Tipo: shield)
    { id: 'Scudo1', name: 'Scudo 1', type: 'shield', category: 'Scudi', cost: 500, img: 'img/parts/scudo1.png', thumb: 'img/thumbs/scudo1.png', stats: { res: 5, vel: 0, rif: 1, int: 0, for: 1, pre: 0, vat: 0 } },
    { id: 'Scudo2', name: 'Scudo 2', type: 'shield', category: 'Scudi', cost: 500, img: 'img/parts/scudo2.png', thumb: 'img/thumbs/scudo2.png', stats: { res: 5, vel: 0, rif: 1, int: 0, for: 1, pre: 0, vat: 0 } },
    { id: 'Scudo3', name: 'Scudo 3', type: 'shield', category: 'Scudi', cost: 550, img: 'img/parts/scudo3.png', thumb: 'img/thumbs/scudo3.png', stats: { res: 5, vel: 0, rif: 1, int: 0, for: 2, pre: 0, vat: 0 } },
    { id: 'Scudo4', name: 'Scudo 4', type: 'shield', category: 'Scudi', cost: 560, img: 'img/parts/scudo4.png', thumb: 'img/thumbs/scudo4.png', stats: { res: 5, vel: 0, rif: 1, int: 0, for: 3, pre: 0, vat: 0 } },
    // SPADE (Tipo: melee)
    { id: 'Spada1', name: 'Spada 1', type: 'melee', category: 'Spade', cost: 500, img: 'img/parts/spada1.png', thumb: 'img/thumbs/spada1.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 3, vat: 2 } },
    { id: 'Spada2', name: 'Spada 2', type: 'melee', category: 'Spade', cost: 450, img: 'img/parts/spada2.png', thumb: 'img/thumbs/spada2.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 2, vat: 2 } },
    { id: 'Spada3', name: 'Spada 3', type: 'melee', category: 'Spade', cost: 520, img: 'img/parts/spada3.png', thumb: 'img/thumbs/spada3.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 3, vat: 3 } },
    { id: 'Spada4', name: 'Spada 4', type: 'melee', category: 'Spade', cost: 420, img: 'img/parts/spada4.png', thumb: 'img/thumbs/spada4.png', stats: { res: 0, vel: 0, rif: 1, int: 0, for: 4, pre: 2, vat: 2 } },
    // ALABARDE (Tipo: melee)
    { id: 'Alabarda1', name: 'Alabarda 1', type: 'melee', category: 'Alabarde', cost: 510, img: 'img/parts/alabarda1.png', thumb: 'img/thumbs/alabarda1.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 3, vat: 3 } },
    { id: 'Alabarda2', name: 'Alabarda 2', type: 'melee', category: 'Alabarde', cost: 520, img: 'img/parts/alabarda2.png', thumb: 'img/thumbs/alabarda2.png', stats: { res: 0, vel: 0, rif: 3, int: 0, for: 3, pre: 2, vat: 3 } },
    { id: 'Alabarda3', name: 'Alabarda 3', type: 'melee', category: 'Alabarde', cost: 490, img: 'img/parts/alabarda3.png', thumb: 'img/thumbs/alabarda3.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 2, vat: 3 } },
    { id: 'Alabarda4', name: 'Alabarda 4', type: 'melee', category: 'Alabarde', cost: 500, img: 'img/parts/alabarda4.png', thumb: 'img/thumbs/alabarda4.png', stats: { res: 0, vel: 0, rif: 2, int: 0, for: 3, pre: 3, vat: 2 } },
    // BAZOOKA (Tipo: heavy_ranged)
    { id: 'Bazooka1', name: 'Bazooka 1', type: 'heavy_ranged', category: 'Bazooka', cost: 500, img: 'img/parts/bazooka1.png', thumb: 'img/thumbs/bazooka1.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 6, pre: 1, vat: 1 } },
    { id: 'Bazooka2', name: 'Bazooka 2', type: 'heavy_ranged', category: 'Bazooka', cost: 500, img: 'img/parts/bazooka2.png', thumb: 'img/thumbs/bazooka2.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 5, pre: 1, vat: 1 } },
    { id: 'Bazooka3', name: 'Bazooka 3', type: 'heavy_ranged', category: 'Bazooka', cost: 490, img: 'img/parts/bazooka3.png', thumb: 'img/thumbs/bazooka3.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 4, pre: 2, vat: 3 } },
    { id: 'Bazooka4', name: 'Bazooka 4', type: 'heavy_ranged', category: 'Bazooka', cost: 510, img: 'img/parts/bazooka4.png', thumb: 'img/thumbs/bazooka4.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 5, pre: 1, vat: 2 } },
    // FUCILI (Tipo: ranged)
    { id: 'Fucile1', name: 'Fucile 1', type: 'ranged', category: 'Fucili', cost: 500, img: 'img/parts/fucile1.png', thumb: 'img/thumbs/fucile1.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 4, pre: 3, vat: 3 } },
    { id: 'Fucile2', name: 'Fucile 2', type: 'ranged', category: 'Fucili', cost: 530, img: 'img/parts/fucile2.png', thumb: 'img/thumbs/fucile2.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 3, pre: 4, vat: 5 } },
    { id: 'Fucile3', name: 'Fucile 3', type: 'ranged', category: 'Fucili', cost: 520, img: 'img/parts/fucile3.png', thumb: 'img/thumbs/fucile3.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 3, pre: 5, vat: 5 } },
    { id: 'Fucile4', name: 'Fucile 4', type: 'ranged', category: 'Fucili', cost: 500, img: 'img/parts/fucile4.png', thumb: 'img/thumbs/fucile4.png', stats: { res: 0, vel: 0, rif: 0, int: 0, for: 5, pre: 3, vat: 2 } }
  ]
};

// I 7 ROBOTTONI CLASSICI (dal più debole al più forte)
const CLASSIC_MECHAS = [
  {
    id: 'classic_zambot3',
    name: 'ZAMBOT 3',
    owner: 'CPU - Leggenda',
    isClassic: true,
    rank: 1,
    color: '#ef4444',
    fullImg: 'img/classics/zambot3.png',
    arenaHead: 'img/arena_heads/zambot3.png',
    weaponTypes: ['melee', 'ranged'],
    stats: { res: 4, vel: 5, rif: 5, int: 4, for: 5, pre: 4, vat: 4 } // Tot: 31
  },
  {
    id: 'classic_danguard',
    name: 'DANGUARD',
    owner: 'CPU - Leggenda',
    isClassic: true,
    rank: 2,
    color: '#3b82f6',
    fullImg: 'img/classics/danguard.png',
    arenaHead: 'img/arena_heads/danguard.png',
    weaponTypes: ['ranged', 'melee'],
    stats: { res: 5, vel: 5, rif: 4, int: 5, for: 5, pre: 5, vat: 4 } // Tot: 33
  },
  {
    id: 'classic_jeeg',
    name: 'JEEG ROBOT',
    owner: 'CPU - Leggenda',
    isClassic: true,
    rank: 3,
    color: '#22c55e',
    fullImg: 'img/classics/jeeg.png',
    arenaHead: 'img/arena_heads/jeeg.png',
    weaponTypes: ['melee', 'heavy_ranged'],
    stats: { res: 5, vel: 6, rif: 5, int: 4, for: 6, pre: 4, vat: 5 } // Tot: 35
  },
  {
    id: 'classic_getter',
    name: 'GETTER ROBOT',
    owner: 'CPU - Leggenda',
    isClassic: true,
    rank: 4,
    color: '#f97316',
    fullImg: 'img/classics/getter.png',
    arenaHead: 'img/arena_heads/getter.png',
    weaponTypes: ['melee', 'melee'],
    stats: { res: 5, vel: 6, rif: 6, int: 5, for: 7, pre: 4, vat: 5 } // Tot: 38
  },
  {
    id: 'classic_gundam',
    name: 'GUNDAM',
    owner: 'CPU - Leggenda',
    isClassic: true,
    rank: 5,
    color: '#e2e8f0',
    fullImg: 'img/classics/gundam.png',
    arenaHead: 'img/arena_heads/gundam.png',
    weaponTypes: ['ranged', 'shield'],
    stats: { res: 6, vel: 6, rif: 6, int: 7, for: 5, pre: 6, vat: 5 } // Tot: 41
  },
  {
    id: 'classic_mazinger',
    name: 'MAZINGER',
    owner: 'CPU - Leggenda',
    isClassic: true,
    rank: 6,
    color: '#1e293b',
    fullImg: 'img/classics/mazinger.png',
    arenaHead: 'img/arena_heads/mazinger.png',
    weaponTypes: ['heavy_ranged', 'melee'],
    stats: { res: 8, vel: 5, rif: 5, int: 5, for: 8, pre: 6, vat: 6 } // Tot: 43
  },
  {
    id: 'classic_goldrake',
    name: 'GOLDRAKE',
    owner: 'CPU - Leggenda',
    isClassic: true,
    rank: 7,
    color: '#eab308',
    fullImg: 'img/classics/goldrake.png',
    arenaHead: 'img/arena_heads/goldrake.png',
    weaponTypes: ['melee', 'ranged'],
    stats: { res: 7, vel: 7, rif: 7, int: 6, for: 7, pre: 6, vat: 6 } // Tot: 46
  }
];
