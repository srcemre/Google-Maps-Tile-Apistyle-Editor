export const presets = [
    {
        id: 'witcher', name: 'The Witcher', layer: 'm',
        description: 'Clay roofs, mossy hills and deep river channels',
        example: { city: 'Prague', center: [50.08655, 14.41650], zoom: 16, tile: [35392, 22201, 16] },
        palette: [
            ['Roofs', '1297', 'g.f'], ['Ground', '1298', 'g'], ['Parks', '40', 'g'],
            ['Roads', '50', 'g.f'], ['Water', '6', 'g']
        ],
        rules: [
            // Quiet the modern map. Bring back only settlement names at the end.
            's.t:0|s.e:l|p.v:off',
            's.t:65|s.e:g|p.v:off',

            // Parchment, vegetation and relief. Preserve the mountain shading.
            's.t:5|s.e:g|p.c:#c5b48a',
            's.t:1313|s.e:g|p.c:#959960',
            's.t:1314|s.e:g|p.s:-42|p.l:-16',
            's.t:6|s.e:g|p.c:#386568',
            's.t:6|s.e:g.s|p.c:#24494a',

            // Warm courtyards under terracotta footprints, with umber roof edges.
            's.t:81|s.e:g|p.c:#bda17c',
            's.t:1298|s.e:g|p.c:#d2b58a',
            's.t:1297|s.e:g.f|p.c:#a74630',
            's.t:1297|s.e:g.s|p.c:#6e3227|p.w:0.8',

            // Distinct gardens, civic squares and stone landmarks.
            's.t:2|s.e:g|p.c:#c1a17b',
            's.t:34|s.e:g|p.c:#a78363',
            's.t:35|s.e:g|p.c:#b69c70',
            's.t:37|s.e:g|p.c:#a56843',
            's.t:38|s.e:g|p.c:#865044',
            's.t:39|s.e:g|p.c:#868751',
            's.t:40|s.e:g|p.c:#586b43',

            // Ink edges and progressively brighter routes, from lanes to highways.
            's.t:3|s.e:g.s|p.c:#826044',
            's.t:3|s.e:g.f|p.c:#e3ca98',
            's.t:51|s.e:g.f|p.c:#debf8a',
            's.t:50|s.e:g.f|p.c:#f5d69b',
            's.t:49|s.e:g.f|p.c:#e7af57',
            's.t:49|s.e:g.s|p.c:#79472d',
            's.t:785|s.e:g.f|p.c:#d99643',

            // Ink lettering with a light halo where it crosses buildings.
            's.t:19|s.e:l.t|p.v:on',
            's.t:19|s.e:l.t.f|p.c:#432a21',
            's.t:19|s.e:l.t.s|p.c:#ffe5ae|p.w:3',
            's.t:20|s.e:l.t|p.v:on',
            's.t:20|s.e:l.t.f|p.c:#573329',
            's.t:20|s.e:l.t.s|p.c:#f5ddac|p.w:2'
        ]
    },
    {
        id: 'san-andreas', name: 'GTA: San Andreas', description: 'Sunlit sand and ink roads', layer: 'p',
        rules: [
            's.t:0|s.e:l|p.v:off',
            's.t:5|s.e:g|p.c:#ffe8ddc0|p.s:-30|p.l:10',
            's.t:6|s.e:g|p.c:#ff2d5d5d|p.s:-20',
            's.t:40|s.e:g|p.c:#ff5a7d2b',
            's.t:3|s.e:g|p.c:#ff111111|p.w:2',
            's.t:50|s.e:g|p.c:#ffddb85a|p.w:3'
        ]
    },
    {
        id: 'realm', name: 'Fantasy Realm', description: 'Parchment and pale blue', layer: 'p',
        rules: [
            's.t:0|s.e:l|p.v:off',
            's.t:0|s.e:g|p.c:#ffe8dcb5|p.s:-90|p.l:15',
            's.t:5|s.e:g|p.c:#ffe8dcb5|p.s:-90|p.l:10',
            's.t:6|s.e:g|p.c:#ff9db3c7|p.s:-60|p.l:-5',
            's.t:3|s.e:g|p.c:#ff7a5a2b|p.w:1|p.s:-40',
            's.t:49|s.e:g|p.c:#ff6a4a1b|p.w:2',
            's.t:40|s.e:g|p.c:#ffcab890|p.s:-70',
            's.t:82|s.e:g|p.c:#ffd7c49b|p.s:-80'
        ]
    },
    {
        id: 'cyberpunk', name: 'Cyberpunk Neon', description: 'Electric pink on midnight', layer: 'm',
        rules: [
            's.t:0|s.e:l|p.v:off',
            's.t:5|s.e:g|p.c:#ff000000',
            's.t:81|s.e:g|p.c:#ff04000f',
            's.t:82|s.e:g|p.c:#ff000000',
            's.t:6|s.e:g|p.c:#ff00eaff|p.l:-20',
            's.t:3|s.e:g|p.c:#ffff00ff|p.w:2',
            's.t:49|s.e:g|p.c:#ffff00ff|p.w:3',
            's.t:2|s.e:g|p.c:#ff080808',
            's.t:40|s.e:g|p.c:#ff00ffaa'
        ]
    },
    {
        id: 'hologram', name: 'Hologram', description: 'Blue light on charcoal', layer: 'm',
        rules: [
            's.t:0|s.e:l|p.v:off',
            's.t:5|s.e:g|p.c:#ff000000',
            's.t:82|s.e:g|p.c:#ff0a0a1a',
            's.t:6|s.e:g|p.c:#ff1a3a5f|p.l:-20',
            's.t:3|s.e:g|p.c:#ff4f7cff|p.w:2',
            's.t:49|s.e:g|p.c:#ff6f9cff|p.w:3',
            's.t:2|s.e:g|p.c:#ff111111'
        ]
    },
    {
        id: 'midnight', name: 'Midnight', description: 'Amber streets and navy water', layer: 'm',
        rules: [
            's.t:0|s.e:l|p.v:off',
            's.t:0|p.c:#242f3e',
            's.t:6|p.c:#17263c',
            's.t:3|p.c:#38414e',
            's.t:3|s.e:g|p.c:#746855'
        ]
    }
];
