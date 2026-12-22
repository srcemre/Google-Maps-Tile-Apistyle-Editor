export const presets = [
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
        id: 'witcher', name: 'The Witcher', description: 'Earth tones and red rooftops', layer: 'm',
        rules: [
            's.t:0|s.e:l|p.v:off',
            's.t:6|p.c:#526b68',
            's.t:5|p.c:#7d705e',
            's.t:81|s.e:g.f|p.c:#9e3527',
            's.t:81|s.e:g.s|p.c:#7d705e',
            's.t:40|s.e:g|p.c:#535e42',
            's.t:3|s.e:g|p.c:#968870|p.w:1.5'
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
