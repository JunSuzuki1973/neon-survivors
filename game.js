// Game State & Canvas setup
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d', { alpha: false });

// Disable smoothing for crisp pixel art
ctx.imageSmoothingEnabled = false;

// Retro Colors Palette
const PALETTE = {
    'w': '#ffffff', // White
    'k': '#0f0c24', // Dark Purple/Black
    'g': '#39ff14', // Neon Green
    'b': '#00f0ff', // Neon Cyan
    'p': '#9d4edd', // Neon Purple
    'm': '#ff007f', // Neon Pink
    'y': '#ffff00', // Neon Yellow
    'o': '#ff9f1c', // Neon Orange
    'r': '#ff003c', // Neon Red
    'd': '#4f1a8c', // Dark Violet
    's': '#ffccd5', // Skin peach
    'x': '#5c5770', // Dark Gray
    'z': '#b5b2c2'  // Light Gray
};

// Retro Procedural 2D Sprite Bitmaps (represented as matrices of color characters)
const SPRITES = {
    player: [
        // Frame 0: Run Left step
        [
            "....bbbbbbbb....",
            "...bbssssssbb...",
            "..bbssssssssbb..",
            "..bbkksssskkbb..",
            "..bbssssssssbb..",
            "...bssssssssb...",
            "....wssssssw....",
            "....pppppppp....",
            "...pppppppppp...",
            "..pppppppppppp..",
            "..pppppppppppp..",
            "..pp.pppppp.pp..",
            "..p...pppp...p..",
            "..p...p..p...p..",
            ".pp...p..p...pp.",
            ".x....x..x....x."
        ],
        // Frame 1: Run Right step
        [
            "....bbbbbbbb....",
            "...bbssssssbb...",
            "..bbssssssssbb..",
            "..bbkksssskkbb..",
            "..bbssssssssbb..",
            "...bssssssssb...",
            "....wssssssw....",
            "....pppppppp....",
            "...pppppppppp...",
            "..pppppppppppp..",
            "..pppppppppppp..",
            "..pp.pppppp.pp..",
            "..p...pppp...p..",
            "..pp..p..p..pp..",
            "...p..p..p..p...",
            "...x..x..x..x..."
        ],
        // Frame 2: Jump/Air
        [
            "....bbbbbbbb....",
            "...bbssssssbb...",
            "..bbssssssssbb..",
            "..bbkksssskkbb..",
            "..bbssssssssbb..",
            "...bssssssssb...",
            "....wssssssw....",
            "....pppppppp....",
            "...pppppppppp...",
            "..pppppppppppp..",
            "..pppppppppppp..",
            ".ppp.pppppp.ppp.",
            ".p....pppp....p.",
            ".p....p..p....p.",
            "......p..p......",
            "......x..x......"
        ]
    ],
    skeleton: [
        [
            "....zzzzzzzz....",
            "...zzzzzzzzzz...",
            "..zzkkzzzzkkzz..",
            "..zzzzzzzzzzzz..",
            "...zzkkkkkkzz...",
            "....zzzzzzzz....",
            ".....zzzzzz.....",
            "....zzzzzzzz....",
            "...zz.zzzz.zz...",
            "..zz..zzzz..zz..",
            "..z...zzzz...z..",
            "......zzzz......",
            ".....zz..zz.....",
            ".....z....z.....",
            "....zz....zz....",
            "....x......x...."
        ],
        [
            "....zzzzzzzz....",
            "...zzzzzzzzzz...",
            "..zzkkzzzzkkzz..",
            "..zzzzzzzzzzzz..",
            "...zzkkkkkkzz...",
            "....zzzzzzzz....",
            ".....zzzzzz.....",
            "....zzzzzzzz....",
            "...zz.zzzz.zz...",
            "..zz..zzzz..zz..",
            "...z..zzzz..z...",
            "......zzzz......",
            ".....zz..zz.....",
            "....zz....zz....",
            "....z......z....",
            "....x......x...."
        ]
    ],
    bat: [
        [
            "dd..........dd..",
            "ddd........ddd..",
            ".dddd....dddd...",
            "..dddppppddd....",
            "...dppppppd.....",
            "....pprrpp......",
            "....prrrrpp.....",
            "....prrrrpp.....",
            "....pprrpp......",
            ".....pppp.......",
            "......pp........",
            "................"
        ],
        [
            "................",
            ".....pppp.......",
            "....pprrpp......",
            "...dprrrrpd.....",
            "..ddprrrrppd....",
            ".dddppppppddd...",
            "dddd.pppp.dddd..",
            "dd....pp....dd..",
            "................",
            "................"
        ]
    ],
    zombie: [
        [
            ".....gggggg.....",
            "....gggggggg....",
            "...ggeegggeegg..",
            "...gggggggggg..",
            "....ggeeeegg....",
            ".....gggggg.....",
            ".....xxxxxx.....",
            "..xxxxxx...xx...",
            ".xxxxxxx...xx...",
            "xxxxxxxx...xx...",
            ".xxxxxxx........",
            "..xxxxxx........",
            "....xxxxxx......",
            "....xx..xx......",
            "....xx..xx......",
            "....ww..ww......"
        ],
        [
            ".....gggggg.....",
            "....gggggggg....",
            "...ggeegggeegg..",
            "...gggggggggg..",
            "....ggeeeegg....",
            ".....gggggg.....",
            ".....xxxxxx.....",
            "..xxxxxx...xx...",
            ".xxxxxxx...xx...",
            "xxxxxxxx...xx...",
            ".xxxxxxx........",
            "..xxxxxx........",
            "....xxxxxx......",
            ".....xx..xx.....",
            ".....xx..xx.....",
            ".....ww..ww....."
        ]
    ],
    boss: [
        [
            "......kk........kk......",
            ".....kkrkk....kkrkk.....",
            "....kkrrrkk..kkrrrkk....",
            "....krrrrrkkkkrrrrrk....",
            "....krrrrrkkkkrrrrrk....",
            ".....krrrrrkkrrrrrk.....",
            "......krrrrrrrrrrk......",
            ".......krrrrrrrrk.......",
            "......kkrryyrryyrrkk....",
            ".....kkrryyyyyyrryykk...",
            "....kkrrrykkkkyrrryykk..",
            "....krrrrrykkkyrrrrryk..",
            "....krrrrrrrrrrrrrrrrk..",
            "....krrrrrkkkkrrrrrrk..",
            ".....krrrrkkkkrrrrrrk...",
            "......krrrrrrrrrrrrk....",
            ".......kkrrrrrrrrkk.....",
            "........kkkkkkkkkk......",
            "..........kk..kk........",
            ".........kk....kk.......",
            "........kk......kk......",
            ".......kk........kk.....",
            "......kkk........kkk....",
            "......www........www...."
        ]
    ],
    rare_boss: [
        [
            "......kk........kk......",
            ".....kkykk....kkykk.....",
            "....kkyyykk..kkyyykk....",
            "....kyyyyykkkkyyyyyk....",
            "....kyyyyykkkkyyyyyk....",
            ".....kyyyyykkyyyyyk.....",
            "......kyyyyyyyyyyk......",
            ".......kyyyyyyyyk.......",
            "......kkyyyyyyyyyykk....",
            ".....kkyyyyyyyyyyyykk...",
            "....kkyyyrkkkkyrrryykk..",
            "....kyyyyyykkkyyyyyyyk..",
            "....kyyyyyyyyyyyyyyyyk..",
            "....kyyyyykkkkyyyyyyk..",
            ".....kyyyykkkkyyyyyyk...",
            "......kyyyyyyyyyyyyk....",
            ".......kkyyyyyyyykk.....",
            "........kkkkkkkkkk......",
            "..........kk..kk........",
            ".........kk....kk.......",
            "........kk......kk......",
            ".......kk........kk.....",
            "......kkk........kkk....",
            "......www........www...."
        ]
    ],
    gem: [
        [
            "...ww...",
            "..wbbw..",
            ".wbbbbw.",
            "wbbbbbbw",
            "wbbbbbbw",
            ".wbbbbw.",
            "..wbbw..",
            "...ww..."
        ],
        [
            "...ww...",
            "..wyyw..",
            ".wyyyyw.",
            "wyyyyyyw",
            "wyyyyyyw",
            ".wyyyyw.",
            "..wyyw..",
            "...ww..."
        ]
    ],
    heart: [
        [
            "..rr..rr..",
            ".rrrr.rrrr",
            "rrrrrrrrrr",
            "rrrrrrrrrr",
            ".rrrrrrrr.",
            "..rrrrrr..",
            "...rrrr...",
            "....rr....",
            ".....r...."
        ]
    ],
    pillar: [
        [
            "....xxxxxxxx....",
            "...xxxxxxxxxx...",
            "..xxxxbbbbxxxx..",
            "..xxxbbbbbbxxx..",
            "..xxxbkkkkbxxx..",
            "..xxxbkkkkbxxx..",
            "..xxxbbbbbbxxx..",
            "..xxxxbbbbxxxx..",
            "...xxxxxxxxxx...",
            "....xxxxxxxx....",
            "....xxxxxxxx....",
            "....xxxxxxxx....",
            "....xxxxxxxx....",
            "...xxxxxxxxxx...",
            "..xxxxxxxxxxxx..",
            ".xxxxxxxxxxxxxx.",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            "xxxxxxxxxxxxxxxx",
            ".xxxxxxxxxxxxxx.",
            "..xxxxxxxxxxxx..",
            "...xxxxxxxxxx...",
            "....xxxxxxxx...."
        ]
    ],
    dragon_head: [
        [
            ".....rrrrrr.....",
            "...rrrrrrrrrr...",
            "..rrryyrrrryyrr.",
            ".rrryyyyyyrryyyr",
            ".rrrykkkkyrryyyr",
            ".rrrrkkkkyrrrrrr",
            "..rrrrrrrrrrrr..",
            "...rrrrrrrrrr...",
            "....rrrrrrrr....",
            ".....rrrrrr....."
        ]
    ],
    dragon_body: [
        [
            ".....rrrr.....",
            "...rrrrrrrr...",
            "..rryyyyyyrr..",
            "..rryyyyyyrr..",
            "..rrrrrrrrrr..",
            "...rrrrrrrr...",
            ".....rrrr....."
        ]
    ],
    mage: [
        [
            "......gggg......",
            "....gggggggg....",
            "...ggcggggcgg...",
            "..ggcckkkkccgg..",
            "..ggccccccccgg..",
            "...gggggggggg...",
            "....ccggcggcc...",
            "....ccccccccc...",
            "....ccccccccc...",
            "....ccccccc....."
        ]
    ],
    golem: [
        [
            "....pppppppp....",
            "..pppppppppppp..",
            ".pppprrrrrrpppp.",
            "ppprrrkkkkrrpppp",
            "ppprrrrrrrrrpppp",
            "pppppppppppppppp",
            "pppppppppppppppp",
            "pppppppppppppppp",
            "pppppppppppppppp",
            "pppppppppppppppp",
            ".pppppppppppppp.",
            "..pppppppppppp.."
        ]
    ],
    orc_lord: [
        [
            "........kkkkkkkk........",
            ".......kxxxxxxxkk.......",
            "......kxxxxxxxxxkk......",
            ".....kxxrrxxxrrxxkk.....",
            ".....kxxrryyxrryxkk.....",
            ".....kxxxxxxxxxxxkk.....",
            "......kxxgggggxxk.......",
            ".......kgggggggk........",
            "......kxxgkkkggxxk......",
            ".....kxxxxgkgxxxxxxk....",
            "....kxxxxxxkgxxxxxxxk...",
            "....kxxxxxxxxxxxkkxxk...",
            "....kxxzzxxxxxxxzzxxk...",
            "....kxxzzxxxxxxxzzxxk...",
            ".....kxxxxxxxxxxxxxk....",
            "......kxxxxxxxxxxxk.....",
            ".......kkxxxxxxxkk......",
            "........kkkkkkkkk.......",
            ".........kk...kk........",
            "........kk.....kk.......",
            ".......kk.......kk......",
            "......kk.........kk.....",
            ".....kk...........kk....",
            "....kkk...........kkk...",
            "....xxx...........xxx..."
        ]
    ],
    demon_lord: [
        [
            "....kkk..........kkk....",
            "....kppkk......kkppk....",
            "....kppppkk..kkppppk....",
            ".....kpprrk..krpppk.....",
            "......krrrrkkrrrrk......",
            "......krrrrkkrrrrk......",
            "......krrrkrrkrrrk......",
            "......krryyrryyrrk......",
            "......kryyyyyyyyrk......",
            ".....kkrrykkkkyrrkk.....",
            "....kkrrrrykkyrrrrkk....",
            "....krrrrrrrrrrrrrrk....",
            "....krrpppppppppprrk....",
            "....krrpppppppppprrk....",
            ".....krrpppppppprrk.....",
            "......krrrrrrrrrk.......",
            ".......kkrrrrrkk........",
            "........kkkkkkk.........",
            ".........kk..kk.........",
            "........kk....kk........",
            ".......kk......kk.......",
            "......kk........kk......",
            ".....kk..........kk.....",
            "....kkk..........kkk....",
            "....rrr..........rrr...."
        ]
    ],
    magic_caster: [
        [
            "........dddddddd........",
            "......ddbbbbbbbbdd......",
            ".....ddbbbbbbbbbbdd.....",
            "....ddbbkkbbbbkkbbdd....",
            "....ddbbkkyybkyybbdd....",
            "....ddbbbbbbbbbbbbdd....",
            ".....ddbbssssssbbdd.....",
            "......ddwwwwwdwwdd......",
            "......dwwwwwdwwwwwdd....",
            ".....dwwwwwdwwwwwdddd...",
            "....ddwwwwwdwwwwwdddddd.",
            "....ddbbbbbbbbbbbbdddd..",
            "....ddbbbbbbbbbbbbdd....",
            "....ddbbbbbbbbbbbbdd....",
            ".....ddbbbbbbbbbbdd.....",
            "......ddbbbbbbbbdd......",
            ".......ddbbbbbbdd.......",
            "........dddddddd........",
            ".........dd..dd.........",
            "........dd....dd........",
            ".......dd......dd.......",
            "......dd........dd......",
            ".....dd..........dd.....",
            "....ddd..........ddd....",
            "....bbb..........bbb...."
        ]
    ],
    void_priest: [
        [
            "......kkkkkk......",
            "....kkddddddkk....",
            "...kkddyyyyddkk...",
            "..kkdddyyyydddkk..",
            "..kddkkydkdykddk..",
            "..kddkkyydyykddk..",
            "..kkddddddddddkk..",
            "...kkddppppddkk...",
            "....kkppppppkk....",
            "....kppppppppk....",
            "...kppppppppppk...",
            "..kkppppppppppkk..",
            "..kppppppppppppk..",
            "..kppkkppppkkppk..",
            "..kppkkppppkkppk..",
            "..kkkkkkkkkkkkkk..",
            "...kkk......kkk...",
            "...kk........kk...",
            "..kkk........kkk..",
            "..ppp........ppp.."
        ]
    ]
};

// 3D Projection Math Configuration
const fov = 350; // Focal length
const centerX = canvas.width / 2; // Screen horizontal center (400)
const centerY = 250; // Screen horizon line height (250)
let cameraX = 0;
let cameraY = 160; // Camera height above ground
let cameraZ = 0; // Camera depth position

// Project 3D coordinate (x, y, z) into 2D Screen Coordinate (px, py) and scaling factor
function project(x, y, z) {
    const relZ = z - cameraZ;
    if (relZ <= 10) return null; // Avoid division by zero/rendering behind camera
    const scale = fov / relZ;
    const px = centerX + (x - cameraX) * scale;
    const py = centerY + (cameraY - y) * scale;
    return { x: px, y: py, scale: scale };
}

// Key Input listeners
const keys = {
    left: false,
    right: false,
    jump: false
};

window.addEventListener('keydown', (e) => {
    if (gameState === 'UPGRADE') {
        if (e.key === '1') {
            confirmUpgrade(0);
            e.preventDefault();
        } else if (e.key === '2') {
            confirmUpgrade(1);
            e.preventDefault();
        } else if (e.key === '3') {
            confirmUpgrade(2);
            e.preventDefault();
        } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
            selectedUpgradeIndex = (selectedUpgradeIndex - 1 + activeUpgrades.length) % activeUpgrades.length;
            updateUpgradeSelection();
            e.preventDefault();
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
            selectedUpgradeIndex = (selectedUpgradeIndex + 1) % activeUpgrades.length;
            updateUpgradeSelection();
            e.preventDefault();
        } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            confirmUpgrade(selectedUpgradeIndex);
            e.preventDefault();
        }
        return;
    }

    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
    if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
        keys.jump = true;
    }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        isRunning = false;
    }
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        isRunning = true;
    }
    if (e.key === 'v' || e.key === 'V') {
        toggleViewMode();
    }
});

window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') keys.jump = false;
});

// Entity Definitions
class Player {
    constructor() {
        this.x = 0;
        this.y = 0;
        this.z = 200; // Increased depth so character is visible and scaled nicely
        this.vx = 0;
        
        // Jumping variables
        this.jumping = false;
        this.vy = 0;
        this.gravity = 14;
        
        // Vampire Survivors Progression
        this.level = 1;
        this.xp = 0;
        this.xpNeeded = 15;
        this.health = 100;
        
        this.stats = {
            maxHealth: 100,
            speed: 380,
            magnet: 170, // Increased base pickup range from 130 to 170
            damageMult: 1.0,
            cooldownMult: 1.0,
            armor: 0,
            regen: 0,
            critChance: 0.05 // Base critical strike probability (5%)
        };

        this.weapons = {
            fireball: { level: 1, damage: 12, count: 1, cooldown: 1.3, timer: 0 },
            whip: { level: 1, damage: 15, range: 180, cooldown: 2.2, timer: 0.5 },
            lightning: { level: 0, damage: 32, cooldown: 2.4, timer: 0 },
            nova: { level: 0, damage: 45, cooldown: 4.2, timer: 0, range: 260 },
            barrier: { level: 0, maxCharges: 1, charges: 0, cooldown: 10.0, timer: 0 }
        };

        this.iframe = 0; // Invincibility frame timer
        this.runningTime = 0;
    }

    update(dt) {
        // Horizontal Movement input processing
        let dx = 0;
        if (keys.left) dx = -1;
        if (keys.right) dx = 1;

        // Apply acceleration & friction
        const accel = 3500;
        const friction = 12;
        if (dx !== 0) {
            this.vx += dx * accel * dt;
        } else {
            this.vx -= this.vx * friction * dt;
        }

        // Clamp speed
        const maxSpeed = this.stats.speed;
        if (this.vx > maxSpeed) this.vx = maxSpeed;
        if (this.vx < -maxSpeed) this.vx = -maxSpeed;

        this.x += this.vx * dt;

        // Keep player within boundary
        const boundaryX = 400;
        if (this.x > boundaryX) { this.x = boundaryX; this.vx = 0; }
        if (this.x < -boundaryX) { this.x = -boundaryX; this.vx = 0; }

        // Jump physics
        if (keys.jump && !this.jumping) {
            this.jumping = true;
            this.vy = 280; // Upward initial velocity
            window.gameAudio.playJump();
        }

        if (this.jumping) {
            this.y += this.vy * dt;
            this.vy -= this.gravity * 70 * dt; // Apply gravity
            if (this.y <= 0) {
                this.y = 0;
                this.jumping = false;
                this.vy = 0;
            }
        }

        // Regen health
        if (this.stats.regen > 0 && this.health < this.stats.maxHealth) {
            this.health += this.stats.regen * dt;
            if (this.health > this.stats.maxHealth) this.health = this.stats.maxHealth;
        }

        // Invincibility frames
        if (this.iframe > 0) this.iframe -= dt;

        // Nano Barrier charge tick
        const barSkill = this.weapons.barrier;
        if (barSkill && barSkill.level > 0 && barSkill.charges < barSkill.maxCharges) {
            barSkill.timer += dt;
            const cd = barSkill.cooldown * this.stats.cooldownMult;
            if (barSkill.timer >= cd) {
                barSkill.charges++;
                barSkill.timer = 0;
                // Pop small neon cyan particles around player
                for (let i = 0; i < 12; i++) {
                    particles.push(new Particle(this.x + (Math.random() - 0.5) * 20, this.y + 15, this.z, '#00ffff', false));
                }
            }
        }

        if (dx !== 0 && !this.jumping) {
            this.runningTime += dt * 8;
        } else {
            this.runningTime = 0;
        }

        // Smooth camera follow based on viewMode
        if (viewMode === 'TPS') {
            cameraX = cameraX * 0.9 + (this.x * 0.55) * 0.1;
            cameraY = cameraY * 0.95 + 160 * 0.05;
            cameraZ = cameraZ * 0.9 + 0 * 0.1; // Smoothly slide to 0
        } else {
            cameraX = cameraX * 0.8 + this.x * 0.2;
            cameraY = cameraY * 0.8 + (this.y + 75) * 0.2; // 75 is eye height
            cameraZ = cameraZ * 0.8 + (this.z - 20) * 0.2; // Camera slides to player eye Z
        }
    }

    draw(ctx) {
        if (viewMode === 'FPS') return; // Hide player sprite in FPS mode
        
        // If in i-frame, blink drawing
        if (this.iframe > 0 && Math.floor(Date.now() / 80) % 2 === 0) return;

        let frame = 0;
        if (this.jumping) {
            frame = 2; // Jump frame
        } else if (keys.left || keys.right) {
            frame = Math.floor(this.runningTime) % 2;
        }

        const flipX = this.vx < 0;
        drawSprite(ctx, 'player', frame, this.x, this.y, this.z, 36, 48, flipX);

        // Draw Nano Barrier Shield Effect in TPS mode
        if (this.weapons.barrier && this.weapons.barrier.level > 0 && this.weapons.barrier.charges > 0) {
            ctx.save();
            const proj = project(this.x, this.y + 24, this.z); // Center of player
            if (proj) {
                const shieldRadius = 42 * proj.scale;
                ctx.strokeStyle = '#00ffff';
                ctx.lineWidth = 1.5 * proj.scale;
                ctx.shadowColor = '#00ffff';
                ctx.shadowBlur = 10;
                
                // Translucent fill
                ctx.fillStyle = 'rgba(0, 240, 255, 0.08)';
                ctx.beginPath();
                ctx.arc(proj.x, proj.y, shieldRadius, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                // Outer rotating dash ring
                ctx.setLineDash([4 * proj.scale, 8 * proj.scale]);
                ctx.lineWidth = 0.8 * proj.scale;
                const timeFactor = performance.now() * 0.0015;
                ctx.beginPath();
                ctx.arc(proj.x, proj.y, shieldRadius + 5 * proj.scale, timeFactor, timeFactor + Math.PI * 2);
                ctx.stroke();
            }
            ctx.restore();
        }
    }
}

class Enemy {
    constructor(x, z, type, level = null) {
        this.x = x;
        this.y = 0;
        this.z = z; // Spawn at distance
        this.type = type; // 'bat', 'skeleton', 'zombie', 'boss'
        this.bossLevel = level;
        
        this.health = 10;
        this.maxHealth = 10;
        this.speed = 120;
        this.damage = 10;
        this.width = 32;
        this.height = 32;
        this.points = 1;
        this.isBoss = false;

        this.animTime = Math.random() * 10;

        this.initType();
    }

    initType() {
        // Dynamic stat scaling based on player level and elapsed time
        // Before score 20000: gentle scaling only. After 20000: ramp up harder. (Nerfed scaling rates)
        const diff = getDiff();
        const scoreBonus = difficultyScore >= 20000 ? Math.floor((difficultyScore - 20000) / 4000) * 0.01 : 0;
        let levelScaleMult = (difficultyLevel - 1) * 0.01 * diff.levelScaleRate;
        if (difficultyLevel >= 10) {
            levelScaleMult += (difficultyLevel - 10) * 0.025 * diff.levelScaleRate; // Accelerated stat ramp-up
        }
        const scaleMult = 1.0 + levelScaleMult + (difficultyTime / 50) * 0.01 + scoreBonus;

        switch (this.type) {
            case 'bat':
                this.health = Math.round(8 * scaleMult);
                this.speed = 180;
                this.damage = Math.round(8 * scaleMult);
                this.y = 45; // Flies above ground
                this.width = 36;
                this.height = 24;
                this.points = 1;
                break;
            case 'skeleton':
                this.health = Math.round(22 * scaleMult);
                this.speed = 95;
                this.damage = Math.round(14 * scaleMult);
                this.y = 0;
                this.width = 30;
                this.height = 42;
                this.points = 2;
                break;
            case 'zombie':
                this.health = Math.round(45 * scaleMult);
                this.speed = 70;
                this.damage = Math.round(22 * scaleMult);
                this.y = 0;
                this.width = 34;
                this.height = 42;
                this.points = 3;
                break;
            case 'mage':
                this.health = Math.round(30 * scaleMult);
                this.speed = 100;
                this.damage = Math.round(6 * scaleMult);  // Contact damage (low, ranged attacker)
                this.y = 35; // Ranged floater
                this.width = 38;
                this.height = 38;
                this.points = 4;
                this.shootCooldown = 4.5;  // Slow fire rate early on
                this.shootTimer = 1.5 + Math.random() * this.shootCooldown;
                break;
            case 'golem':
                this.health = Math.round(110 * scaleMult);
                this.speed = 50; // Very slow
                this.damage = Math.round(32 * scaleMult); // High contact damage
                this.y = 0;
                this.width = 54;
                this.height = 68;
                this.points = 8;
                break;
            case 'boss':
                this.health = Math.round((240 + Math.floor(player.level * 60)) * scaleMult);
                this.speed = 110;
                this.damage = Math.round(28 * scaleMult);
                this.y = 0;
                this.width = 68;
                this.height = 68;
                this.points = 20; // Major XP boost
                this.isBoss = true;
                this.shootCooldown = 3.5;  // Slower 3-way shot
                this.shootTimer = 1.5;
                break;
            case 'rare_boss':
                this.health = Math.round((400 + Math.floor(player.level * 100)) * scaleMult);
                this.speed = 120;
                this.damage = Math.round(32 * scaleMult);
                this.y = 15; // Hovering slightly
                this.width = 75;
                this.height = 75;
                this.points = 50;
                this.isBoss = true;
                this.isRare = true; // Mark as rare
                this.shootCooldown = 2.5; // Rapid firing
                this.shootTimer = 1.0;
                break;
            case 'dragon':
            case 'orc_lord':
            case 'demon_lord':
            case 'magic_caster':
                this.isBoss = true;
                this.isStageBoss = true;
                if (!this.bossLevel) {
                    this.bossLevel = Math.max(1, Math.floor(player.level * 0.75 + score / 4000));
                }
                const bossLevel = this.bossLevel;
                const hpMult = 1.0 + (bossLevel - 1) * 0.20;
                const dmgMult = 1.0 + (bossLevel - 1) * 0.12;
                const speedMult = 1.0 + (bossLevel - 1) * 0.03;

                if (this.type === 'dragon') {
                    this.health = Math.round(1000 * hpMult);
                    this.speed = Math.round(120 * speedMult);
                    this.damage = Math.round(35 * dmgMult);
                    this.y = 100; // Flying high
                    this.width = 80;
                    this.height = 80;
                    this.points = 100;
                    this.shootCooldown = 3.0;
                    this.shootTimer = 1.5;

                    // Initialize segments
                    this.segments = [];
                    for (let i = 0; i < 9; i++) {
                        this.segments.push({ x: this.x, y: this.y, z: this.z + (i + 1) * 55 });
                    }
                } else if (this.type === 'orc_lord') {
                    this.health = Math.round(1400 * hpMult);
                    this.speed = Math.round(85 * speedMult);
                    this.damage = Math.round(45 * dmgMult);
                    this.y = 0; // Ground-based
                    this.width = 95;
                    this.height = 95;
                    this.points = 100;
                    this.shootCooldown = 3.5;
                    this.shootTimer = 1.5;
                } else if (this.type === 'demon_lord') {
                    this.health = Math.round(1100 * hpMult);
                    this.speed = Math.round(110 * speedMult);
                    this.damage = Math.round(38 * dmgMult);
                    this.y = 0; // Ground-based
                    this.width = 90;
                    this.height = 90;
                    this.points = 100;
                    this.shootCooldown = 3.0;
                    this.shootTimer = 1.5;
                } else if (this.type === 'magic_caster') {
                    this.health = Math.round(850 * hpMult);
                    this.speed = Math.round(130 * speedMult);
                    this.damage = Math.round(32 * dmgMult);
                    this.y = 35; // Hovering
                    this.width = 85;
                    this.height = 85;
                    this.points = 100;
                    this.shootCooldown = 2.8;
                    this.shootTimer = 1.2;
                }
                break;
            case 'void_priest':
                this.health = Math.round(55 * scaleMult);
                this.speed = 105;
                this.damage = Math.round(10 * scaleMult);
                this.y = 20; // Hovering spellcaster
                this.width = 38;
                this.height = 42;
                this.points = 6;
                this.shootCooldown = 3.6;
                this.shootTimer = 1.5 + Math.random() * this.shootCooldown;
                break;
        }
        // Apply difficulty multipliers
        if (this.isBoss) {
            this.health = Math.round(this.health * diff.bossHpMult);
            this.damage = Math.round(this.damage * diff.bossDmgMult);
        } else {
            this.health = Math.round(this.health * diff.enemyHpMult);
            this.damage = Math.round(this.damage * diff.enemyDmgMult);
        }
        this.speed = Math.round(this.speed * diff.enemySpeedMult);
        // Set maxHealth for scaling
        this.maxHealth = this.health;
    }

    update(dt, player) {
        // Shooting logic for ranged attackers
        if (this.shootCooldown && this.z > player.z + 40 && this.health > 0) {
            this.shootTimer -= dt;
            if (this.shootTimer <= 0) {
                this.shootTimer = this.shootCooldown;
                
                const startY = this.y + this.height / 2;
                if (this.type === 'dragon') {
                    const dmg = Math.round(this.damage * 0.35);
                    enemyBullets.push(new EnemyBullet(this.x, startY, this.z, player.x, player.y + 15, player.z, dmg, 380, '#ff9f1c', true));
                    window.gameAudio.playShoot();
                } else if (this.type === 'orc_lord') {
                    // Throws a single heavy spinning iron axe
                    const dmg = Math.round(this.damage * 0.4);
                    enemyBullets.push(new EnemyBullet(this.x, startY, this.z, player.x, player.y + 15, player.z, dmg, 320, '#b5b2c2', true));
                    window.gameAudio.playShoot();
                } else if (this.type === 'demon_lord') {
                    // Fires a 5-way spreading flame pattern
                    const dmg = Math.round(this.damage * 0.25);
                    const targetsX = [player.x - 120, player.x - 60, player.x, player.x + 60, player.x + 120];
                    targetsX.forEach(tx => {
                        enemyBullets.push(new EnemyBullet(this.x, startY, this.z, tx, player.y + 15, player.z, dmg, 300, '#ff007f', true));
                    });
                    window.gameAudio.playShoot();
                } else if (this.type === 'magic_caster') {
                    // Shoots 3 rapid-fire magic missiles targeting player's left, center, right
                    const dmg = Math.round(this.damage * 0.25);
                    const targetsX = [player.x - 45, player.x, player.x + 45];
                    const speeds = [360, 390, 360];
                    for (let i = 0; i < 3; i++) {
                        enemyBullets.push(new EnemyBullet(this.x, startY, this.z, targetsX[i], player.y + 15, player.z, dmg, speeds[i], '#00f0ff', true));
                    }
                    window.gameAudio.playShoot();
                } else if (this.type === 'void_priest') {
                    // Fires a spiky barrier-penetrating shadow orb
                    const dmg = Math.round(this.damage * 0.3);
                    enemyBullets.push(new EnemyBullet(this.x, startY, this.z, player.x, player.y + 15, player.z, dmg, 330, '#9d4edd', true));
                    window.gameAudio.playShoot();
                } else if (this.type === 'boss') {
                    // 3-way fireballs — damage nerfed significantly early on
                    const dmg = score < 20000 ? 5 : Math.round(6 + (score - 20000) / 10000);
                    enemyBullets.push(new EnemyBullet(this.x - 40, startY, this.z, player.x, player.y + 15, player.z, dmg, 300, '#ff003c'));
                    enemyBullets.push(new EnemyBullet(this.x,      startY, this.z, player.x, player.y + 15, player.z, dmg, 320, '#ff003c'));
                    enemyBullets.push(new EnemyBullet(this.x + 40, startY, this.z, player.x, player.y + 15, player.z, dmg, 300, '#ff003c'));
                    window.gameAudio.playShoot();
                } else if (this.type === 'rare_boss') {
                    // Golden dual rapid fireballs — damage scales after 20000
                    const dmg = score < 20000 ? 6 : Math.round(7 + (score - 20000) / 8000);
                    enemyBullets.push(new EnemyBullet(this.x - 20, startY, this.z, player.x - 15, player.y + 15, player.z, dmg, 350, '#ffff00'));
                    enemyBullets.push(new EnemyBullet(this.x + 20, startY, this.z, player.x + 15, player.y + 15, player.z, dmg, 350, '#ffff00'));
                    window.gameAudio.playShoot();
                } else if (this.type === 'mage') {
                    // Green bolt — very low damage early, scales after 20000
                    const dmg = score < 20000 ? 2 : Math.round(3 + (score - 20000) / 12000);
                    enemyBullets.push(new EnemyBullet(this.x, startY, this.z, player.x, player.y + 15, player.z, dmg, 300, '#39ff14'));
                    window.gameAudio.playShoot();
                }
            }
        }

        if (this.type === 'dragon') {
            this.animTime += dt * 3.5;
            
            // Dragon snakes in a figure-8/sine pattern in 3D
            const targetX = player.x + Math.sin(this.animTime) * 250;
            const targetY = 130 + Math.cos(this.animTime * 1.5) * 60;
            
            this.x += (targetX - this.x) * dt * 2.0;
            this.y += (targetY - this.y) * dt * 2.0;

            // Dragon Z movement: Dynamic approach & retreat oscillation
            if (this.bossTime === undefined) {
                this.bossTime = 0;
            }
            this.bossTime += dt;

            if (this.z > 700) {
                this.z -= this.speed * dt * 1.6; // Approach fast from horizon
            } else {
                const baseZ = isRunning ? 460 : 660; // Retreat slightly if player is static
                const amplitude = 150; // Oscillation amplitude
                const cycleSpeed = 0.6; // Sine speed
                const targetZ = baseZ + Math.sin(this.bossTime * cycleSpeed) * amplitude;
                this.z += (targetZ - this.z) * dt * 1.4; // Smooth chase
            }

            // Update trailing segments
            let prevX = this.x;
            let prevY = this.y;
            let prevZ = this.z;

            for (let i = 0; i < this.segments.length; i++) {
                const seg = this.segments[i];
                const targetSegZ = prevZ + 55;
                seg.x += (prevX - seg.x) * dt * 7.5;
                seg.y += (prevY - seg.y) * dt * 7.5;
                seg.z += (targetSegZ - seg.z) * dt * 7.5;
                prevX = seg.x;
                prevY = seg.y;
                prevZ = seg.z;
            }
            return;
        }

        this.animTime += dt * 6;

        // Move along z-axis towards player (Oscillation for bosses, direct chase for normal enemies)
        if (this.isBoss) {
            if (this.bossTime === undefined) {
                this.bossTime = 0;
            }
            this.bossTime += dt;

            if (this.z > 700) {
                this.z -= this.speed * dt * 1.6; // Approach fast from horizon
            } else {
                const baseZ = isRunning ? 480 : 660; // Pull back if player stops
                const amplitude = 140; // Oscillation amplitude
                const cycleSpeed = 0.7; // Sine speed
                const targetZ = baseZ + Math.sin(this.bossTime * cycleSpeed) * amplitude;
                this.z += (targetZ - this.z) * dt * 1.5; // Smooth chase
            }
        } else {
            // Normal enemies approach directly
            this.z -= this.speed * dt;
        }

        // Skeletons, Zombies, Golems, Mages, and Bosses adjust their X to head toward player
        if (this.type === 'bat') {
            // Bats steer heavily to intercept player
            const dx = player.x - this.x;
            this.x += Math.sign(dx) * (this.speed * 0.45) * dt;
            // Float movement
            this.y = 45 + Math.sin(this.animTime * 0.5) * 8;
        } else if (this.type === 'mage' || this.type === 'magic_caster' || this.type === 'void_priest') {
            // Mages, Magic Casters and Void Priests adjust their X to align with player and hover up and down
            const dx = player.x - this.x;
            this.x += Math.sign(dx) * (this.speed * 0.35) * dt;
            this.y = this.type === 'void_priest' ? (20 + Math.sin(this.animTime * 0.4) * 8) : (35 + Math.sin(this.animTime * 0.4) * 12);
        } else if (this.type === 'rare_boss') {
            // Rare boss tracks player slightly faster and hovers
            const dx = player.x - this.x;
            this.x += Math.sign(dx) * (this.speed * 0.40) * dt;
            this.y = 15 + Math.sin(this.animTime * 0.35) * 8;
        } else {
            const dx = player.x - this.x;
            this.x += Math.sign(dx) * (this.speed * 0.3) * dt;
        }
    }

    draw(ctx) {
        let frame = Math.floor(this.animTime) % 2;
        let spriteKey = this.type;
        
        // Draw health bar above non-boss enemies if damaged
        if (!this.isBoss && this.health < this.maxHealth) {
            const proj = project(this.x, this.y + this.height + 12, this.z);
            if (proj) {
                const barWidth = 24 * proj.scale;
                const barHeight = 4 * proj.scale;
                ctx.fillStyle = 'rgba(0,0,0,0.6)';
                ctx.fillRect(proj.x - barWidth / 2, proj.y, barWidth, barHeight);
                ctx.fillStyle = '#ff003c';
                ctx.fillRect(proj.x - barWidth / 2, proj.y, barWidth * (this.health / this.maxHealth), barHeight);
            }
        }

        ctx.save();
        if (this.type === 'rare_boss') {
            const proj = project(this.x, this.y, this.z);
            if (proj) {
                ctx.shadowColor = '#ffff00';
                ctx.shadowBlur = Math.round(18 * proj.scale);
            }
        }
        drawSprite(ctx, spriteKey, frame, this.x, this.y, this.z, this.width, this.height, false);
        ctx.restore();
    }
}

class Bullet {
    constructor(x, y, z, tx, ty, tz, damage) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.speed = 700;
        this.damage = damage;

        // Compute direction vector towards target
        const dx = tx - x;
        const dy = ty - y;
        const dz = tz - z;
        const len = Math.sqrt(dx*dx + dy*dy + dz*dz);
        
        this.vx = (dx / len) * this.speed;
        this.vy = (dy / len) * this.speed;
        this.vz = (dz / len) * this.speed;

        this.life = 1.8; // Max lifetime in seconds
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.z += this.vz * dt;
        this.life -= dt;
        
        // Fire trail particles
        if (Math.random() < 0.45) {
            particles.push(new Particle(this.x, this.y, this.z, '#ff9f1c', false));
        }
    }

    draw(ctx) {
        const proj = project(this.x, this.y, this.z);
        if (!proj) return;
        
        // Render 3D pixel bulb
        const size = 12 * proj.scale;
        
        ctx.fillStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // Reset blur

        // Small inner core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, size / 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

class EnemyBullet {
    constructor(x, y, z, tx, ty, tz, damage, speed = 320, color = '#ff003c', piercesBarrier = false) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.speed = speed * getDiff().bulletSpeedMult;
        this.damage = damage;
        this.color = color;
        this.piercesBarrier = piercesBarrier;
        this.angle = 0; // Initialize rotation angle

        // Compute direction vector towards target
        const dx = tx - x;
        const dy = ty - y;
        const dz = tz - z;
        const len = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1;
        
        this.vx = (dx / len) * this.speed;
        this.vy = (dy / len) * this.speed;
        this.vz = (dz / len) * this.speed;

        this.life = 2.5; // Max lifetime in seconds
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.z += this.vz * dt;
        this.life -= dt;
        
        // Spin for axe projectiles
        if (this.color === '#b5b2c2') {
            this.angle += dt * 12;
        }

        // Spawn sparks
        if (Math.random() < 0.25) {
            particles.push(new Particle(this.x, this.y, this.z, this.color, false));
        }
    }

    draw(ctx) {
        const proj = project(this.x, this.y, this.z);
        if (!proj) return;
        
        const size = 14 * proj.scale;
        
        if (this.piercesBarrier) {
            ctx.save();
            ctx.translate(proj.x, proj.y);
            
            // Spin/rotate the spiky diamond over time
            const rotationAngle = performance.now() * 0.005;
            ctx.rotate(rotationAngle);
            
            const halfSize = size * 0.65;
            
            // White safety ring / glow
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = Math.max(1.5, 2.5 * proj.scale);
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 15;
            
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.7, 0, Math.PI * 2);
            ctx.stroke();
            
            // Spiky diamond core
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 10;
            
            ctx.beginPath();
            ctx.moveTo(0, -halfSize * 1.3); // Top spike
            ctx.lineTo(halfSize * 0.4, -halfSize * 0.4);
            ctx.lineTo(halfSize * 1.3, 0); // Right spike
            ctx.lineTo(halfSize * 0.4, halfSize * 0.4);
            ctx.lineTo(0, halfSize * 1.3); // Bottom spike
            ctx.lineTo(-halfSize * 0.4, halfSize * 0.4);
            ctx.lineTo(-halfSize * 1.3, 0); // Left spike
            ctx.lineTo(-halfSize * 0.4, -halfSize * 0.4);
            ctx.closePath();
            ctx.fill();
            
            // Inner white core
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
            return;
        }

        if (this.color === '#b5b2c2') {
            ctx.save();
            ctx.translate(proj.x, proj.y);
            ctx.rotate(this.angle);
            
            // Draw a spinning double-headed orc axe
            ctx.strokeStyle = '#6c757d';
            ctx.lineWidth = Math.max(1, 2.5 * proj.scale);
            
            // Axe handle
            ctx.beginPath();
            ctx.moveTo(0, -size * 0.7);
            ctx.lineTo(0, size * 0.7);
            ctx.stroke();
            
            // Left blade
            ctx.fillStyle = '#adb5bd';
            ctx.strokeStyle = '#495057';
            ctx.lineWidth = Math.max(0.5, 1 * proj.scale);
            ctx.beginPath();
            ctx.arc(-size * 0.3, 0, size * 0.4, -Math.PI / 2, Math.PI / 2);
            ctx.lineTo(0, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Right blade
            ctx.beginPath();
            ctx.arc(size * 0.3, 0, size * 0.4, Math.PI / 2, -Math.PI / 2);
            ctx.lineTo(0, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            
            ctx.restore();
            return;
        }

        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, size / 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

class Gem {
    constructor(x, y, z, value, type = 'xp') {
        this.x = x;
        this.y = y;
        this.z = z;
        this.value = value;
        this.type = type;
        this.isBossGem = type === 'xp' && value >= 10;
        this.attracted = false;
        this.animTime = Math.random() * 10;
        this.hoverY = Math.random() * 5;
    }

    update(dt, player, forwardSpeed) {
        this.animTime += dt * 4;

        // Distance check in 3D
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dz = player.z - this.z;
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

        if (dist < player.stats.magnet) {
            this.attracted = true;
        }

        if (this.attracted) {
            // Speed up pull
            const pullSpeed = 580 + (player.stats.magnet - dist) * 4.5;
            this.x += (dx / dist) * pullSpeed * dt;
            this.y += (dy / dist) * pullSpeed * dt;
            this.z += (dz / dist) * pullSpeed * dt;
        } else {
            // Scroll backward relative to player (so player runs past them)
            this.z -= forwardSpeed * dt;
            // Hover bobbing
            this.y = Math.sin(this.animTime) * 6 + this.hoverY;
        }
    }

    draw(ctx) {
        if (this.type === 'heart') {
            drawSprite(ctx, 'heart', 0, this.x, this.y + 10, this.z, 14, 14, false);
        } else {
            const frame = this.isBossGem ? 1 : 0;
            drawSprite(ctx, 'gem', frame, this.x, this.y + 10, this.z, 12, 16, false);
        }
    }
}

class Particle {
    constructor(x, y, z, color, gravity = true) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.color = color;
        this.gravity = gravity;

        const theta = Math.random() * Math.PI * 2;
        const speed = 80 + Math.random() * 140;
        this.vx = Math.cos(theta) * speed;
        this.vy = 80 + Math.random() * 200; // Bounce upward
        this.vz = (Math.random() - 0.5) * 100;

        this.life = 0.4 + Math.random() * 0.4;
        this.maxLife = this.life;
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.z += this.vz * dt;
        
        if (this.gravity) {
            this.vy -= 400 * dt; // Gravity pulling particle down
        }
        
        this.life -= dt;
    }

    draw(ctx) {
        const proj = project(this.x, this.y, this.z);
        if (!proj) return;

        const size = Math.max(1, 6 * proj.scale * (this.life / this.maxLife));
        ctx.fillStyle = this.color;
        ctx.fillRect(proj.x - size / 2, proj.y - size / 2, size, size);
    }
}

class NovaRing {
    constructor(x, y, z, maxRadius, color) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.radius = 10;
        this.maxRadius = maxRadius;
        this.color = color;
        this.speed = 550; // Ring expansion speed
        this.life = 1.0;
    }

    update(dt) {
        this.radius += this.speed * dt;
        if (this.radius > this.maxRadius) {
            this.life = 0;
        }
    }

    draw(ctx) {
        const proj = project(this.x, this.y, this.z);
        if (!proj) return;
        
        const rScreen = this.radius * proj.scale;
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = Math.max(1, 4 * proj.scale);
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;
        
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, rScreen, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.shadowBlur = 0;
    }
}

// Side road indicators (Pillars) to heighten depth speed illusion
class Pillar {
    constructor(x, z) {
        this.x = x;
        this.y = 0;
        this.z = z;
    }

    update(dt, speed) {
        this.z -= speed * dt;
    }

    draw(ctx) {
        drawSprite(ctx, 'pillar', 0, this.x, this.y, this.z, 28, 64, false);
    }
}

// Game Core variables
let player = new Player();
let enemies = [];
let bullets = [];
let enemyBullets = []; // Ranged enemy shots
let gems = [];
let particles = [];
let pillars = [];
let novaRings = []; // Expanding shockwave rings in 3D
let viewMode = 'TPS'; // 'TPS' or 'FPS'
let score = 0;
let highScore = parseInt(localStorage.getItem('neon_survivors_highscore')) || 0;
let isRunning = true;
let floorDistance = 0;
let nextStageBossScore = 30000;
let bossAlertTimer = 0;
let bossAlertText = "";

// Initialize start screen high score text
const startHighScoreVal = document.getElementById('start-high-score-val');
if (startHighScoreVal) startHighScoreVal.innerText = highScore;

let gameTime = 0;
let spawnTimer = 0;
let pillarSpawnTimer = 0;
let bossSpawnTimer = 90; // Initialize at 90s to trigger immediately when score >= 15000
let gameState = 'START'; // START, PLAY, UPGRADE, GAMEOVER
let screenShake = 0;
let activeUpgrades = [];
let selectedUpgradeIndex = 0; // Current keyboard index in upgrade menu

// Character Selection
let selectedCharIndex = 1; // Default: SOLDIER (index 1 = normal difficulty)
let pendingUpgradePicks = 0;
let useStrongPool = false;
let difficultyTime = 0;
let difficultyLevel = 1;
let difficultyScore = 0;
let tripleGainPicksLeft = 0;

// ============================================================
// DIFFICULTY PRESETS
// Each difficulty tier adjusts enemy stats, spawn rates, boss
// thresholds, heart drops, XP requirements, and score multiplier.
// ============================================================
let selectedDifficulty = 'beginner';

const DIFFICULTY_PRESETS = {
    beginner: {
        id: 'beginner', name: '初級', nameEn: 'BEGINNER',
        icon: '🟢', color: '#39ff14',
        desc: '現行の標準バランス。初心者でも安心して楽しめる難易度。',
        enemyHpMult: 1.0, enemyDmgMult: 1.0, enemySpeedMult: 1.0,
        spawnIntervalMult: 1.0, maxSpawnCount: 4, levelScaleRate: 1.0,
        bossHpMult: 1.0, bossDmgMult: 1.0,
        midBossScoreGate: 15000, midBossTimer: 90,
        firstStageBossScore: 30000, stageBossInterval: 30000,
        heartDropNormal: 0.08, heartDropBoss: 0.35,
        collisionEarly: 18, collisionLate: 35,
        xpMult: 1.0, bulletSpeedMult: 1.0, scoreMult: 1.0,
        statSummary: [
            { label: '👾 敵HP', val: '×1.0', color: '#39ff14' },
            { label: '⚔️ 敵攻撃', val: '×1.0', color: '#39ff14' },
            { label: '🏃 敵速度', val: '×1.0', color: '#39ff14' },
            { label: '💀 スポーン', val: '標準', color: '#39ff14' },
            { label: '❤️ 回復', val: '標準', color: '#39ff14' },
            { label: '🏆 スコア', val: '×1.0', color: '#39ff14' },
        ]
    },
    intermediate: {
        id: 'intermediate', name: '中級', nameEn: 'INTERMEDIATE',
        icon: '🔵', color: '#00f0ff',
        desc: '敵の強さとスポーン速度が上昇。中級者向けのチャレンジ。スコア倍率1.5倍。',
        enemyHpMult: 1.4, enemyDmgMult: 1.3, enemySpeedMult: 1.1,
        spawnIntervalMult: 0.85, maxSpawnCount: 5, levelScaleRate: 1.5,
        bossHpMult: 1.5, bossDmgMult: 1.3,
        midBossScoreGate: 12000, midBossTimer: 75,
        firstStageBossScore: 25000, stageBossInterval: 25000,
        heartDropNormal: 0.06, heartDropBoss: 0.30,
        collisionEarly: 22, collisionLate: 38,
        xpMult: 1.2, bulletSpeedMult: 1.1, scoreMult: 1.5,
        statSummary: [
            { label: '👾 敵HP', val: '×1.4', color: '#00f0ff' },
            { label: '⚔️ 敵攻撃', val: '×1.3', color: '#00f0ff' },
            { label: '🏃 敵速度', val: '×1.1', color: '#00f0ff' },
            { label: '💀 スポーン', val: '速い', color: '#ffaa44' },
            { label: '❤️ 回復', val: '少ない', color: '#ffaa44' },
            { label: '🏆 スコア', val: '×1.5', color: '#00f0ff' },
        ]
    },
    advanced: {
        id: 'advanced', name: '上級', nameEn: 'ADVANCED',
        icon: '🔴', color: '#ff4444',
        desc: '敵が大幅に強化。回復困難、ボス早期出現。経験者向けの本格チャレンジ。スコア倍率2倍。',
        enemyHpMult: 2.0, enemyDmgMult: 1.8, enemySpeedMult: 1.2,
        spawnIntervalMult: 0.7, maxSpawnCount: 6, levelScaleRate: 2.0,
        bossHpMult: 2.5, bossDmgMult: 1.8,
        midBossScoreGate: 8000, midBossTimer: 60,
        firstStageBossScore: 20000, stageBossInterval: 20000,
        heartDropNormal: 0.04, heartDropBoss: 0.20,
        collisionEarly: 25, collisionLate: 40,
        xpMult: 1.5, bulletSpeedMult: 1.2, scoreMult: 2.0,
        statSummary: [
            { label: '👾 敵HP', val: '×2.0', color: '#ff4444' },
            { label: '⚔️ 敵攻撃', val: '×1.8', color: '#ff4444' },
            { label: '🏃 敵速度', val: '×1.2', color: '#ffaa44' },
            { label: '💀 スポーン', val: '激しい', color: '#ff4444' },
            { label: '❤️ 回復', val: '困難', color: '#ff4444' },
            { label: '🏆 スコア', val: '×2.0', color: '#ff4444' },
        ]
    },
    nightmare: {
        id: 'nightmare', name: 'ナイトメア', nameEn: 'NIGHTMARE',
        icon: '💀', color: '#cc44ff',
        desc: '極限難易度。敵の性能が大幅強化、回復ほぼ不可、ボス連続出現。真の猛者だけが挑戦せよ。スコア倍率3倍。',
        enemyHpMult: 3.0, enemyDmgMult: 2.5, enemySpeedMult: 1.35,
        spawnIntervalMult: 0.55, maxSpawnCount: 8, levelScaleRate: 3.0,
        bossHpMult: 4.0, bossDmgMult: 2.5,
        midBossScoreGate: 5000, midBossTimer: 45,
        firstStageBossScore: 15000, stageBossInterval: 15000,
        heartDropNormal: 0.02, heartDropBoss: 0.10,
        collisionEarly: 30, collisionLate: 45,
        xpMult: 2.0, bulletSpeedMult: 1.35, scoreMult: 3.0,
        statSummary: [
            { label: '👾 敵HP', val: '×3.0', color: '#cc44ff' },
            { label: '⚔️ 敵攻撃', val: '×2.5', color: '#cc44ff' },
            { label: '🏃 敵速度', val: '×1.35', color: '#ff4444' },
            { label: '💀 スポーン', val: '地獄級', color: '#cc44ff' },
            { label: '❤️ 回復', val: 'ほぼ不可', color: '#cc44ff' },
            { label: '🏆 スコア', val: '×3.0', color: '#cc44ff' },
        ]
    }
};

// Helper to get current difficulty preset
function getDiff() { return DIFFICULTY_PRESETS[selectedDifficulty]; }

// ============================================================
// CHARACTER ROSTER
// Each entry defines initial stats & starting weapons.
// apply(player) is called in initGame() after construction.
// ============================================================
const CHARACTER_ROSTER = [
    {
        id: 'tank',
        cssClass: 'tank',
        avatar: '🛡️',
        name: 'アイアン・ガード',
        tagline: '鉄壁の守護者',
        difficulty: '易しい',
        badgeClass: 'badge-easy',
        desc: '初期HPが非常に高く、防御力も高い頑丈な戦士。攻撃力は低めだが生存力が際立つ。初心者向けの安心キャラクター。',
        stats: [
            { label: '❤️ HP', val: '200', color: '#ff6680' },
            { label: '🛡️ アーマー', val: '+5', color: '#aaaaff' },
            { label: '⚔️ 攻撃', val: '80%', color: '#ffaa44' },
            { label: '🔰 難易度', val: '易しい', color: '#39ff14' },
        ],
        apply(p) {
            p.health = 200;
            p.stats.maxHealth = 200;
            p.stats.armor = 5;
            p.stats.damageMult = 0.80;
            p.stats.regen = 1; // 1 HP/s passive regen
            p.stats.speed = 340;
        }
    },
    {
        id: 'soldier',
        cssClass: 'swift',
        avatar: '⚡',
        name: 'ソルジャー',
        tagline: 'バランス型の標準兵',
        difficulty: '普通',
        badgeClass: 'badge-normal',
        desc: 'HP・攻撃・速度のすべてが標準値。初めてのプレイにも最適なオールラウンダー。',
        stats: [
            { label: '❤️ HP', val: '100', color: '#ff6680' },
            { label: '⚔️ 攻撃', val: '100%', color: '#ffaa44' },
            { label: '🏃 速度', val: '380', color: '#00f0ff' },
            { label: '🔰 難易度', val: '普通', color: '#00f0ff' },
        ],
        apply(p) {
            // Default stats, no changes needed
        }
    },
    {
        id: 'warrior',
        cssClass: 'warrior',
        avatar: '🔥',
        name: 'フレイム・ウォーリアー',
        tagline: '高火力の前衛戦士',
        difficulty: '普通',
        badgeClass: 'badge-normal',
        desc: '攻撃力が非常に高く、クリティカル率も高い。HPは低めだが高ダメージで敵を一瞬で倒せる。',
        stats: [
            { label: '❤️ HP', val: '80', color: '#ff6680' },
            { label: '⚔️ 攻撃', val: '140%', color: '#ff9f1c' },
            { label: '🎯 クリティカル', val: '20%', color: '#ffff00' },
            { label: '🔰 難易度', val: '普通', color: '#00f0ff' },
        ],
        apply(p) {
            p.health = 80;
            p.stats.maxHealth = 80;
            p.stats.damageMult = 1.40;
            p.stats.critChance = 0.20;
            p.weapons.fireball.damage = Math.floor(p.weapons.fireball.damage * 1.4);
            p.weapons.whip.damage = Math.floor(p.weapons.whip.damage * 1.4);
        }
    },
    {
        id: 'swift',
        cssClass: 'swift',
        avatar: '💨',
        name: 'ウィンドランナー',
        tagline: '超高速の疾風使い',
        difficulty: '普通',
        badgeClass: 'badge-normal',
        desc: '移動速度と吸引範囲が非常に高く、XPジェムを素早く大量収集できる。成長速度が早い上に回避もしやすい。',
        stats: [
            { label: '❤️ HP', val: '90', color: '#ff6680' },
            { label: '🏃 速度', val: '560', color: '#00f0ff' },
            { label: '🧲 磁石', val: '280', color: '#aa88ff' },
            { label: '🔰 難易度', val: '普通', color: '#00f0ff' },
        ],
        apply(p) {
            p.health = 90;
            p.stats.maxHealth = 90;
            p.stats.speed = 560;
            p.stats.magnet = 280;
            p.stats.damageMult = 0.85;
            // XP bonus: faster leveling due to large magnet range
        }
    },
    {
        id: 'mage',
        cssClass: 'mage',
        avatar: '🔮',
        name: 'ネオン・ウィザード',
        tagline: '魔法の使い手',
        difficulty: '難しい',
        badgeClass: 'badge-hard',
        desc: '初期からライトニングオーブとノヴァを所持。魔法系武器の威力が高いが、HPが低くクールダウンが遅い。上級者向け。',
        stats: [
            { label: '❤️ HP', val: '70', color: '#ff6680' },
            { label: '⚡ 召雷', val: 'LV.1', color: '#cc44ff' },
            { label: '🔮 ノヴァ', val: 'LV.1', color: '#cc44ff' },
            { label: '🔰 難易度', val: '難しい', color: '#ff4444' },
        ],
        apply(p) {
            p.health = 70;
            p.stats.maxHealth = 70;
            p.weapons.fireball.damage = 8; // Weaker fireballs
            p.weapons.whip.damage = 8;
            p.weapons.lightning.level = 1;
            p.weapons.lightning.damage = 50; // Boosted
            p.weapons.nova.level = 1;
            p.weapons.nova.damage = 60; // Boosted
            p.stats.damageMult = 1.25;
            p.stats.cooldownMult = 1.15; // Slightly slower cooldowns
        }
    },
    {
        id: 'rogue',
        cssClass: 'rogue',
        avatar: '⚔️',
        name: 'サイバー・ローグ',
        tagline: '暗殺者の一撃',
        difficulty: '難しい',
        badgeClass: 'badge-hard',
        desc: 'クリティカル率が非常に高くクリティカルダメージが出やすいが、HPが極端に低い。一撃必殺の超高リスク型。',
        stats: [
            { label: '❤️ HP', val: '60', color: '#ff6680' },
            { label: '🎯 クリティカル', val: '40%', color: '#ffff00' },
            { label: '⚔️ 攻撃', val: '120%', color: '#ffaa44' },
            { label: '🔰 難易度', val: '難しい', color: '#ff4444' },
        ],
        apply(p) {
            p.health = 60;
            p.stats.maxHealth = 60;
            p.stats.critChance = 0.40;
            p.stats.damageMult = 1.20;
            p.stats.speed = 420;
            p.weapons.fireball.cooldown *= 0.75; // Fast firing
            p.weapons.whip.cooldown *= 0.75;
        }
    },
    {
        id: 'ghost',
        cssClass: 'ghost',
        avatar: '👻',
        name: 'フェイズ・ゴースト',
        tagline: '初期スキルなしの挑戦者',
        difficulty: '超難しい',
        badgeClass: 'badge-expert',
        desc: '初期装備スキルが完全に空。ファイアボールも衝撃波も持たない無装備の最高難度キャラ。レベルアップでスキルを獲得しながら戦略的に育てよう！',
        stats: [
            { label: '❤️ HP', val: '80', color: '#ff6680' },
            { label: '🔥 ファイアボール', val: 'なし', color: '#888' },
            { label: '⚔️ 衝撃波', val: 'なし', color: '#888' },
            { label: '🔰 難易度', val: '超難しい', color: '#cc44ff' },
        ],
        apply(p) {
            p.health = 80;
            p.stats.maxHealth = 80;
            p.weapons.fireball.level = 0; // No fireball!
            p.weapons.whip.level = 0;     // No whip!
            p.stats.damageMult = 1.30;
            p.stats.magnet = 240; // Larger magnet to compensate
        }
    },
    {
        id: 'survivor',
        cssClass: 'survivor',
        avatar: '🌟',
        name: 'ネオン・サバイバー',
        tagline: '成長特化の鋼の意志',
        difficulty: '普通',
        badgeClass: 'badge-normal',
        desc: 'レベルアップに必要なXPが通常の1/3しかかからず、成長速度が3倍速い。初期ステータスは平凡だが超速でスキルを積み上げられる。',
        stats: [
            { label: '❤️ HP', val: '100', color: '#ff6680' },
            { label: '📈 XP倍率', val: '×3.0', color: '#39ff14' },
            { label: '⚔️ 攻撃', val: '100%', color: '#ffaa44' },
            { label: '🔰 難易度', val: '普通', color: '#00f0ff' },
        ],
        apply(p) {
            // Reduce XP requirement to 1/3 = 3x faster leveling
            p.xpNeeded = Math.floor(p.xpNeeded / 3);
            p.stats.magnet = 220;
        }
    }
];

// Load sprite drawing tool
function drawSprite(ctx, spriteKey, frame, x, y, z, width, height, flipX = false) {
    const proj = project(x, y, z);
    if (!proj) return;
    
    const drawWidth = width * proj.scale;
    const drawHeight = height * proj.scale;
    
    // Position alignment - bottom-center of the sprite sits at y height
    const drawX = proj.x - drawWidth / 2;
    const drawY = proj.y - drawHeight;
    
    // Quick clipping check
    if (drawX + drawWidth < 0 || drawX > canvas.width || drawY + drawHeight < 0 || drawY > canvas.height) {
        return;
    }
    
    const sprite = SPRITES[spriteKey];
    if (!sprite) return;
    
    const pixelRows = sprite[frame % sprite.length];
    const rows = pixelRows.length;
    const cols = pixelRows[0].length;
    
    const pixelW = drawWidth / cols;
    const pixelH = drawHeight / rows;
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const char = pixelRows[r][c];
            if (char === '.') continue;
            
            const color = PALETTE[char] || '#fff';
            ctx.fillStyle = color;
            
            const targetCol = flipX ? (cols - 1 - c) : c;
            
            ctx.fillRect(
                Math.floor(drawX + targetCol * pixelW),
                Math.floor(drawY + r * pixelH),
                Math.ceil(pixelW),
                Math.ceil(pixelH)
            );
        }
    }
}

// Upgrade choice template list
const UPGRADE_POOL = [
    {
        id: 'fireball_damage',
        title: '🔥 ファイアボール（威力）',
        desc: 'ファイアボールのダメージを 30% 増加させる。',
        type: 'ranged',
        action: (p) => { 
            p.weapons.fireball.damage = Math.floor(p.weapons.fireball.damage * 1.3);
            p.weapons.fireball.level += 1;
        }
    },
    {
        id: 'fireball_count',
        title: '☄️ ファイアボール（連射）',
        desc: '同時発射数を +1 する。',
        type: 'ranged',
        action: (p) => { 
            p.weapons.fireball.count += 1; 
            p.weapons.fireball.level += 1;
        }
    },
    {
        id: 'fireball_cooldown',
        title: '💥 ファイアボール（加速）',
        desc: '発射間隔を 20% 短縮する。',
        type: 'ranged',
        action: (p) => {
            p.weapons.fireball.cooldown *= 0.8;
            p.weapons.fireball.level += 1;
        }
    },
    {
        id: 'whip_range',
        title: '⚔️ 衝撃波（攻撃範囲）',
        desc: '近接なぎ払い攻撃の範囲を 25% 広げる。',
        type: 'melee',
        action: (p) => { 
            p.weapons.whip.range += 40; 
            p.weapons.whip.level += 1;
        }
    },
    {
        id: 'whip_damage',
        title: '⚡ 衝撃波（威力）',
        desc: '近接なぎ払いのダメージを 30% 増加させる。',
        type: 'melee',
        action: (p) => { 
            p.weapons.whip.damage = Math.floor(p.weapons.whip.damage * 1.3); 
            p.weapons.whip.level += 1;
        }
    },
    {
        id: 'whip_cooldown',
        title: '🌀 衝撃波（加速）',
        desc: '近接なぎ払いの発動間隔を 20% 短縮する。',
        type: 'melee',
        action: (p) => {
            p.weapons.whip.cooldown *= 0.8;
            p.weapons.whip.level += 1;
        }
    },
    {
        id: 'max_hp',
        title: '❤️ 命の器',
        desc: '最大HPを 25 増やし、HPを 40 回復する。',
        type: 'passive',
        action: (p) => {
            p.stats.maxHealth += 25;
            p.health = Math.min(p.stats.maxHealth, p.health + 40);
        }
    },
    {
        id: 'move_speed',
        title: '🥾 疾風の靴',
        desc: 'プレイヤーの移動速度が 15% 向上する。',
        type: 'passive',
        action: (p) => { p.stats.speed *= 1.15; }
    },
    {
        id: 'magnet',
        title: '🧲 磁石の腕輪',
        desc: 'ジェムを吸い寄せる範囲が 30% 広がる。',
        type: 'passive',
        action: (p) => { p.stats.magnet *= 1.30; }
    },
    {
        id: 'regen',
        title: '✨ 回復のオーラ',
        desc: 'HPが毎秒 1 ずつ自動で回復するようになる。',
        type: 'passive',
        action: (p) => { p.stats.regen += 1; }
    },
    {
        id: 'armor',
        title: '🛡️ 合金の鎧',
        desc: '敵からの被ダメージを常に 2 軽減する。',
        type: 'passive',
        action: (p) => { p.stats.armor += 2; }
    },
    {
        id: 'lightning',
        title: '⚡ 召雷のオーブ',
        desc: '周囲の敵に強力な落雷を放つ（未修得時は新規獲得、修得時は落雷数+1）。',
        type: 'lightning',
        action: (p) => {
            if (p.weapons.lightning.level === 0) {
                p.weapons.lightning.level = 1;
            } else {
                p.weapons.lightning.level += 1;
                p.weapons.lightning.damage = Math.floor(p.weapons.lightning.damage * 1.25);
            }
        }
    },
    {
        id: 'nova',
        title: '🔮 パルスノヴァ',
        desc: '一定時間ごとに自分を中心に強力なノヴァ波動を放ち、敵を吹き飛ばす。',
        type: 'nova',
        action: (p) => {
            if (p.weapons.nova.level === 0) {
                p.weapons.nova.level = 1;
            } else {
                p.weapons.nova.level += 1;
                p.weapons.nova.damage = Math.floor(p.weapons.nova.damage * 1.3);
            }
        }
    },
    {
        id: 'crit_chance',
        title: '🎯 鷹の目（クリティカル）',
        desc: '全攻撃のクリティカル率が 15% 向上（ダメージ2倍）。',
        type: 'passive',
        action: (p) => {
            p.stats.critChance += 0.15;
        }
    },
    {
        id: 'hp_boost',
        title: '💊 強化ナノゲル',
        desc: '最大HPを 40 増加し、現在HPも 40 回復する。さらに毎秒 0.5 のパッシブ回復を付与。',
        type: 'passive',
        action: (p) => {
            p.stats.maxHealth += 40;
            p.health = Math.min(p.stats.maxHealth, p.health + 40);
            p.stats.regen += 0.5;
        }
    },
    {
        id: 'hp_mega_boost',
        title: '💉 超強化ナノゲル',
        desc: '最大HPを 80 大幅増加し、HPを全回復する。',
        type: 'passive',
        action: (p) => {
            p.stats.maxHealth += 80;
            p.health = p.stats.maxHealth; // Full heal!
        }
    },
    {
        id: 'barrier',
        title: '🛡️ ナノバリア',
        desc: '敵の攻撃や弾を完全に無効化するバリアを展開（未修得時は獲得：被弾を1回ブロック/CT10秒。強化でCT短縮、チャージ数増加、防御UP）。',
        type: 'barrier',
        action: (p) => {
            if (p.weapons.barrier.level === 0) {
                p.weapons.barrier.level = 1;
                p.weapons.barrier.maxCharges = 1;
                p.weapons.barrier.charges = 1;
                p.weapons.barrier.cooldown = 10.0;
                p.weapons.barrier.timer = 0;
            } else {
                p.weapons.barrier.level += 1;
                if (p.weapons.barrier.level === 2) {
                    p.weapons.barrier.cooldown = 7.5;
                    p.stats.armor += 2;
                } else if (p.weapons.barrier.level === 3) {
                    p.weapons.barrier.maxCharges = 2;
                    p.weapons.barrier.charges = Math.min(2, p.weapons.barrier.charges + 1);
                    p.weapons.barrier.cooldown = 6.0;
                    p.stats.armor += 2;
                } else {
                    p.weapons.barrier.maxCharges = 3;
                    p.weapons.barrier.charges = Math.min(3, p.weapons.barrier.charges + 1);
                    p.weapons.barrier.cooldown = 5.0;
                    p.stats.armor += 2;
                }
            }
        }
    }
];

// Apply selected character preset to the freshly constructed player
function applyCharacter(p) {
    const charDef = CHARACTER_ROSTER[selectedCharIndex];
    if (charDef && charDef.apply) {
        charDef.apply(p);
    }
}

function triggerGameOver() {
    player.health = 0;
    gameState = 'GAMEOVER';
    window.gameAudio.playGameOver();
    window.gameAudio.stopBGM(); // Stop background music on Game Over
    
    const finalScore = Math.floor(score * getDiff().scoreMult);
    document.getElementById('gameover-score-val').innerText = finalScore;
    document.getElementById('gameover-level-val').innerText = player.level;
    
    if (finalScore > highScore) {
        highScore = finalScore;
        localStorage.setItem('neon_survivors_highscore', highScore);
        const startHighScoreVal = document.getElementById('start-high-score-val');
        if (startHighScoreVal) startHighScoreVal.innerText = highScore;
    }
    
    document.getElementById('gameover-screen').classList.remove('hidden');
}

// Start game setup
function initGame() {
    player = new Player();
    applyCharacter(player); // Apply chosen character bonuses / penalties
    enemies = [];
    bullets = [];
    enemyBullets = [];
    gems = [];
    particles = [];
    pillars = [];
    novaRings = [];
    score = 0;
    isRunning = true;
    floorDistance = 0;
    nextStageBossScore = getDiff().firstStageBossScore;
    bossAlertTimer = 0;
    bossAlertText = "";
    gameTime = 0;
    spawnTimer = 0;
    pillarSpawnTimer = 0;
    bossSpawnTimer = getDiff().midBossTimer; // Reset to trigger immediately when score >= gate
    screenShake = 0;
    cameraX = 0;
    difficultyTime = 0;
    difficultyLevel = 1;
    difficultyScore = 0;
    tripleGainPicksLeft = 0;
    cameraY = 160;
    cameraZ = 0;
    viewMode = 'TPS';
    const viewBtn = document.getElementById('view-btn');
    if (viewBtn) viewBtn.innerText = "VIEW: TPS";

    // Spawn initial pillars
    for (let z = 200; z <= 1000; z += 150) {
        pillars.push(new Pillar(-380, z));
        pillars.push(new Pillar(380, z));
    }

    // Apply difficulty XP multiplier
    player.xpNeeded = Math.ceil(player.xpNeeded * getDiff().xpMult);
}

// Ranged attack firing trigger
function fireFireball() {
    let shots = player.weapons.fireball.count;
    let baseDamage = player.weapons.fireball.damage;
    
    // Find closest enemies within z
    let targets = [...enemies].filter(e => e.z > player.z);
    targets.sort((a,b) => a.z - b.z);

    for (let i = 0; i < shots; i++) {
        let tx = 0;
        let ty = 0;
        let tz = 1000;

        // Target closest enemy with slightly offset directions if multi-shot
        if (targets.length > 0) {
            let enemyIndex = Math.min(i, targets.length - 1);
            tx = targets[enemyIndex].x + (Math.random() - 0.5) * 40;
            ty = targets[enemyIndex].y;
            tz = targets[enemyIndex].z;
        } else {
            // Shoot straight forward
            tx = player.x + (i - (shots - 1)/2) * 50;
            ty = 15;
            tz = 1000;
        }

        bullets.push(new Bullet(
            player.x, 
            player.y + 20, 
            player.z, 
            tx, 
            ty, 
            tz, 
            Math.floor(baseDamage * player.stats.damageMult)
        ));
    }
    
    window.gameAudio.playShoot();
}

// Melee attack whip slash trigger
let slashEffectTimer = 0;
let slashAnimX = 0;
let slashAnimRange = 0;

function fireWhip() {
    const range = player.weapons.whip.range;
    const damage = Math.floor(player.weapons.whip.damage * player.stats.damageMult);

    // Hit calculation
    enemies.forEach(enemy => {
        // Melee registers if enemy is near along depth (z in 80 to 250) and inside screen range
        if (enemy.z < (player.z + range) && enemy.z >= (player.z - 20)) {
            const hDist = Math.abs(enemy.x - player.x);
            if (hDist < range * 0.95 && Math.abs(enemy.y - player.y) < 60) {
                const isCrit = Math.random() < player.stats.critChance;
                const finalDamage = isCrit ? damage * 2 : damage;
                
                enemy.health -= finalDamage;
                window.gameAudio.playHit();

                // Spark splash (flashy yellow/cyan sparks depending on crit)
                const sparkColor = isCrit ? '#ffff00' : '#00f0ff';
                const sparkCount = isCrit ? 15 : 6;
                if (isCrit) {
                    screenShake = Math.max(screenShake, 12);
                }
                for (let i = 0; i < sparkCount; i++) {
                    particles.push(new Particle(enemy.x, enemy.y + 15, enemy.z, sparkColor));
                }
            }
        }
    });

    // Spawn spectacular cyan sparks in front of the player along the slash range
    for (let offset = -range * 0.7; offset <= range * 0.7; offset += 35) {
        particles.push(new Particle(player.x + offset, player.y + 15, player.z + 45, '#00f0ff', false));
    }

    // Trigger visual slash ring overlay on screen
    slashEffectTimer = 0.25; // Displays for 15 frames approx
    slashAnimX = player.x;
    slashAnimRange = range;

    window.gameAudio.playMelee();
}

function fireLightning() {
    const lvl = player.weapons.lightning.level;
    if (lvl <= 0) return;
    
    const damage = Math.floor(player.weapons.lightning.damage * player.stats.damageMult);
    
    // Select targets (up to lvl count)
    let targets = [...enemies].filter(e => e.z > cameraZ && e.z < player.z + 650);
    if (targets.length === 0) return;
    
    // Shuffle targets
    targets.sort(() => Math.random() - 0.5);
    const maxTargets = Math.min(lvl, targets.length);
    
    for (let i = 0; i < maxTargets; i++) {
        const enemy = targets[i];
        
        // Critical strike check
        const isCrit = Math.random() < player.stats.critChance;
        const finalDamage = isCrit ? damage * 2 : damage;
        
        enemy.health -= finalDamage;
        
        // Flashy lighting effect (cyan vertical line sparks)
        for (let y = enemy.y; y < 450; y += 15) {
            const offset = (Math.random() - 0.5) * 15;
            particles.push(new Particle(enemy.x + offset, y, enemy.z, '#00f0ff', false));
        }
        
        // Sparks
        const sparkCount = isCrit ? 16 : 8;
        const sparkColor = isCrit ? '#ffff00' : '#ffffff';
        if (isCrit) {
            screenShake = Math.max(screenShake, 14);
        }
        for (let s = 0; s < sparkCount; s++) {
            particles.push(new Particle(enemy.x, enemy.y + 15, enemy.z, sparkColor));
        }
    }
    
    window.gameAudio.playShoot(); // Lightning crack
}

function fireNova() {
    const lvl = player.weapons.nova.level;
    if (lvl <= 0) return;

    const damage = Math.floor(player.weapons.nova.damage * player.stats.damageMult);
    const range = player.weapons.nova.range + (lvl - 1) * 35;
    
    // Spawn 3D shockwave ring centered at player
    novaRings.push(new NovaRing(player.x, player.y, player.z, range, '#ff00ff'));
    
    // Hit all enemies in range
    enemies.forEach(enemy => {
        const dx = enemy.x - player.x;
        const dy = enemy.y - player.y;
        const dz = enemy.z - player.z;
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        
        if (dist <= range) {
            // Critical strike check
            const isCrit = Math.random() < player.stats.critChance;
            const finalDamage = isCrit ? damage * 2 : damage;
            
            enemy.health -= finalDamage;
            
            // Knock back slightly along depth
            enemy.z += 80;
            
            // Neon magenta sparks
            const sparkCount = isCrit ? 14 : 6;
            const sparkColor = isCrit ? '#ffff00' : '#ff00ff';
            if (isCrit) {
                screenShake = Math.max(screenShake, 15);
            }
            for (let s = 0; s < sparkCount; s++) {
                particles.push(new Particle(enemy.x, enemy.y + 15, enemy.z, sparkColor));
            }
        }
    });
    
    window.gameAudio.playBoss(); // Bass rumble for Nova
}

// Extra upgrades trigger (used for level ups, mid-bosses, and rare bosses)
function triggerExtraUpgrade() {
    gameState = 'UPGRADE';
    window.gameAudio.playLevelUp(); // Level up sound feedback

    let poolSource = UPGRADE_POOL;
    if (useStrongPool) {
        // High quality strong upgrades pool (HP boost, HP mega boost, barrier, lightning, nova, crit_chance, max_hp)
        const strongIds = ['hp_mega_boost', 'hp_boost', 'barrier', 'lightning', 'nova', 'crit_chance', 'max_hp'];
        poolSource = UPGRADE_POOL.filter(upg => strongIds.includes(upg.id));
        if (poolSource.length === 0) {
            poolSource = UPGRADE_POOL;
        }
    }

    const selected = [];
    const poolCopy = [...poolSource];
    for (let i = 0; i < 3; i++) {
        if (poolCopy.length === 0) break;
        const index = Math.floor(Math.random() * poolCopy.length);
        selected.push(poolCopy.splice(index, 1)[0]);
    }

    activeUpgrades = selected;
    selectedUpgradeIndex = 0;
    showUpgradeScreen();
}

// Generate Level up selection UI
function triggerLevelUp() {
    player.level += 1;
    player.xp -= player.xpNeeded;
    player.xpNeeded = Math.floor(player.xpNeeded * 1.35) + Math.round(10 * getDiff().xpMult);
    
    pendingUpgradePicks++;
}

function confirmUpgrade(index) {
    if (index >= 0 && index < activeUpgrades.length) {
        if (tripleGainPicksLeft > 0) {
            // Apply all upgrades in activeUpgrades
            activeUpgrades.forEach(upgrade => {
                upgrade.action(player);
            });
            tripleGainPicksLeft--;
        } else {
            const upgrade = activeUpgrades[index];
            upgrade.action(player);
        }
        
        pendingUpgradePicks--;
        if (pendingUpgradePicks > 0) {
            // Still have choices left (from bosses or multi level ups)
            triggerExtraUpgrade();
        } else {
            // Reset strong pool flag and resume gameplay
            useStrongPool = false;
            tripleGainPicksLeft = 0; // Safeguard reset
            document.getElementById('upgrade-screen').classList.add('hidden');
            gameState = 'PLAY';
            requestAnimationFrame(gameLoop);
        }
    }
}

function updateUpgradeSelection() {
    const cards = document.querySelectorAll('.upgrade-card');
    cards.forEach((card, index) => {
        if (index === selectedUpgradeIndex) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    });
}

function showUpgradeScreen() {
    const cardContainer = document.getElementById('upgrade-cards');
    cardContainer.innerHTML = '';

    const titleEl = document.querySelector('#upgrade-screen h2');
    const subtitleEl = document.querySelector('#upgrade-screen p');
    if (tripleGainPicksLeft > 0) {
        if (titleEl) titleEl.innerText = "ボス撃破ボーナス！";
        if (subtitleEl) subtitleEl.innerText = "★ トリプルカード報酬 ★ 3つすべてのスキルを獲得します！";
    } else {
        if (titleEl) titleEl.innerText = "レベルアップ！";
        if (subtitleEl) subtitleEl.innerText = "アップグレードを1つ選択してください：";
    }

    activeUpgrades.forEach((upgrade, index) => {
        // Find current level of the weapon/skill
        let currentLvl = 'NEW';
        if (upgrade.type === 'ranged') currentLvl = `LV. ${player.weapons.fireball.level}`;
        else if (upgrade.type === 'melee') currentLvl = `LV. ${player.weapons.whip.level}`;
        else if (upgrade.type === 'lightning') currentLvl = player.weapons.lightning.level === 0 ? 'NEW' : `LV. ${player.weapons.lightning.level}`;
        else if (upgrade.type === 'nova') currentLvl = player.weapons.nova.level === 0 ? 'NEW' : `LV. ${player.weapons.nova.level}`;
        else if (upgrade.type === 'barrier') currentLvl = player.weapons.barrier.level === 0 ? 'NEW' : `LV. ${player.weapons.barrier.level}`;
        else {
            // General passive
            currentLvl = 'PASSIVE';
        }

        const card = document.createElement('div');
        card.className = `upgrade-card ${upgrade.type}`;
        if (index === selectedUpgradeIndex) {
            card.classList.add('selected');
        }
        
        let iconHtml = '<div class="upgrade-icon">✨</div>';
        if (upgrade.id.includes('fireball')) iconHtml = '<div class="upgrade-icon">🔥</div>';
        else if (upgrade.id.includes('whip')) iconHtml = '<div class="upgrade-icon">⚔️</div>';
        else if (upgrade.id === 'max_hp') iconHtml = '<div class="upgrade-icon">❤️</div>';
        else if (upgrade.id === 'move_speed') iconHtml = '<div class="upgrade-icon">🥾</div>';
        else if (upgrade.id === 'magnet') iconHtml = '<div class="upgrade-icon">🧲</div>';
        else if (upgrade.id === 'regen') iconHtml = '<div class="upgrade-icon">✨</div>';
        else if (upgrade.id === 'armor') iconHtml = '<div class="upgrade-icon">🛡️</div>';
        else if (upgrade.id === 'lightning') iconHtml = '<div class="upgrade-icon">⚡</div>';
        else if (upgrade.id === 'nova') iconHtml = '<div class="upgrade-icon">🔮</div>';
        else if (upgrade.id === 'crit_chance') iconHtml = '<div class="upgrade-icon">🎯</div>';
        else if (upgrade.id === 'barrier') iconHtml = '<div class="upgrade-icon">🛡️</div>';

        card.innerHTML = `
            ${iconHtml}
            <div class="upgrade-title">${upgrade.title}</div>
            <div class="upgrade-level">${currentLvl}</div>
            <div class="upgrade-desc">${upgrade.desc}</div>
            <div class="keyboard-hint" style="font-size: 7px; color: #a09cb0; margin-top: 10px; font-family: 'Press Start 2P', monospace;">[${index + 1}] キー</div>
        `;

        card.addEventListener('click', () => {
            confirmUpgrade(index);
        });

        // Hover sets selectedUpgradeIndex dynamically to sync with mouse
        card.addEventListener('mouseenter', () => {
            selectedUpgradeIndex = index;
            updateUpgradeSelection();
        });

        cardContainer.appendChild(card);
    });

    document.getElementById('upgrade-screen').classList.remove('hidden');
}

// Input tick update loop
let lastTime = 0;
function gameLoop(time) {
    if (gameState !== 'PLAY') return;

    let dt = (time - lastTime) / 1000;
    if (dt > 0.1) dt = 0.1; // Limit spike frames
    lastTime = time;

    update(dt);
    render();

    requestAnimationFrame(gameLoop);
}

// Spawner configurations
let timeSinceLastSpawn = 0;

function update(dt) {
    gameTime += dt;
    
    // Check if any boss is active to pause difficulty scaling
    let bossActive = enemies.some(e => e.isBoss);
    if (!bossActive) {
        difficultyTime += dt;
        difficultyLevel = player.level;
        difficultyScore = score;
    }

    score += dt * (isRunning ? 5 : 0.5); // Passive survival score (reduced when not running)
    spawnTimer += dt;
    pillarSpawnTimer += dt;
    if (bossAlertTimer > 0) bossAlertTimer -= dt;

    // 1. Tick Update entities
    player.update(dt);

    // Auto attacks intervals
    player.weapons.fireball.timer -= dt;
    if (player.weapons.fireball.timer <= 0) {
        player.weapons.fireball.timer = player.weapons.fireball.cooldown * player.stats.cooldownMult;
        fireFireball();
    }

    player.weapons.whip.timer -= dt;
    if (player.weapons.whip.timer <= 0) {
        player.weapons.whip.timer = player.weapons.whip.cooldown * player.stats.cooldownMult;
        fireWhip();
    }

    if (player.weapons.lightning.level > 0) {
        player.weapons.lightning.timer -= dt;
        if (player.weapons.lightning.timer <= 0) {
            player.weapons.lightning.timer = player.weapons.lightning.cooldown * player.stats.cooldownMult;
            fireLightning();
        }
    }

    if (player.weapons.nova.level > 0) {
        player.weapons.nova.timer -= dt;
        if (player.weapons.nova.timer <= 0) {
            player.weapons.nova.timer = player.weapons.nova.cooldown * player.stats.cooldownMult;
            fireNova();
        }
    }

    // Spawn side road pillars dynamically (every 0.5s at horizon)
    const forwardSpeed = isRunning ? 220 : 0; // Simulated forward running speed
    floorDistance += forwardSpeed * dt;

    if (pillarSpawnTimer > 0.6) {
        pillarSpawnTimer = 0;
        // Only spawn new pillars if player is moving
        if (isRunning) {
            pillars.push(new Pillar(-380, 1000));
            pillars.push(new Pillar(380, 1000));
        }
    }

    // Update Pillars
    pillars.forEach(p => p.update(dt, forwardSpeed));
    pillars = pillars.filter(p => p.z > 20); // Garbage collection

    // Spawn Enemies
    // Spawns speed scales up with time (Nerfed: slower scaling, longer intervals)
    let spawnInterval = (1.8 - Math.min(1.0, difficultyTime / 240)) * getDiff().spawnIntervalMult; 
    if (spawnTimer > spawnInterval) {
        spawnTimer = 0;
        
        // Spawn count scales with player level and elapsed time (Nerfed scaling)
        let spawnCount = 1 + Math.floor(difficultyTime / 100) + Math.floor(difficultyLevel / 5);
        if (spawnCount > getDiff().maxSpawnCount) spawnCount = getDiff().maxSpawnCount;
        if (enemies.some(e => e.isBoss)) {
            spawnCount = 1; // Throttle to 1 minion spawn at a time during boss fights
        }
        
        for (let i = 0; i < spawnCount; i++) {
            // Determine enemy pool based on score (primary gate) + level/time
            let pool = ['bat'];

            // Skeletons: level 2 AND 35s survival
            if (difficultyLevel >= 2 && difficultyTime > 35) {
                pool.push('skeleton');
            }

            // Zombie: score 20000+ AND long survival
            if (difficultyScore >= 20000 && difficultyLevel >= 3 && difficultyTime > 120) {
                pool.push('zombie');
            }
            // Mage (ranged): score 20000+ AND high level
            if (difficultyScore >= 20000 && difficultyLevel >= 5 && difficultyTime > 150) {
                pool.push('mage');
            }

            // Golem: score 20000+ AND very late game
            if (difficultyScore >= 20000 && difficultyLevel >= 6 && difficultyTime > 180) {
                pool.push('golem');
            }

            // Void Priest: player level 10+
            if (difficultyLevel >= 10) {
                pool.push('void_priest');
            }

            const type = pool[Math.floor(Math.random() * pool.length)];
            const randX = player.x + (Math.random() - 0.5) * 550;
            enemies.push(new Enemy(randX, 1000, type));
        }
    }

    // Mid-Boss / Rare Mech spawn system: triggers when score >= gate and increments timer when no boss is active
    if (score >= getDiff().midBossScoreGate) {
        if (!enemies.some(e => e.isBoss)) {
            bossSpawnTimer += dt;
        }
        
        if (bossSpawnTimer >= getDiff().midBossTimer) {
            bossSpawnTimer = 0;
            
            // Rare boss spawn chance scales up with score (Starts at 25% at score gate, scales up to 85% at score gate + 30000)
            const rareChance = Math.min(0.85, 0.25 + (score - getDiff().midBossScoreGate) / 50000);
            const spawnRare = Math.random() < rareChance;
            if (spawnRare) {
                enemies.push(new Enemy(player.x, 1000, 'rare_boss'));
                window.gameAudio.playBoss();
                screenShake = 25;
                bossAlertText = "⚠️ WARNING: RARE MECH DETECTED ⚠️";
                bossAlertTimer = 4.5;
            } else {
                enemies.push(new Enemy(player.x, 1000, 'boss'));
                window.gameAudio.playBoss();
                screenShake = 20;
                bossAlertText = "BOSS: CYBER DEMON";
                bossAlertTimer = 3.0;
            }
        }
    }

    // Stage Boss spawn check (every 30,000 score, supporting multiple stage boss variations and levels)
    if (score >= nextStageBossScore && !enemies.some(e => e.isStageBoss)) {
        const bossPool = ['dragon', 'orc_lord', 'demon_lord', 'magic_caster'];
        const bossType = bossPool[Math.floor(Math.random() * bossPool.length)];
        const bossLevel = Math.max(1, Math.floor(player.level * 0.75 + score / 4000));
        
        enemies.push(new Enemy(0, 1000, bossType, bossLevel));
        nextStageBossScore += getDiff().stageBossInterval;
        
        window.gameAudio.playBoss();
        screenShake = 35;
        
        let bossNameUpper = "SYNAPSE DRAGON";
        if (bossType === 'orc_lord') bossNameUpper = "ORC LORD";
        else if (bossType === 'demon_lord') bossNameUpper = "DEMON LORD";
        else if (bossType === 'magic_caster') bossNameUpper = "MAGIC CASTER";
        
        bossAlertText = "BOSS: " + bossNameUpper;
        bossAlertTimer = 4.0; // 4 seconds flash warning
    }

    // Update Enemies
    enemies.forEach(enemy => enemy.update(dt, player));

    // Update Bullets
    bullets.forEach(b => b.update(dt));
    bullets = bullets.filter(b => b.life > 0 && b.z < 1050);

    // Update Enemy Bullets
    enemyBullets.forEach(eb => eb.update(dt));
    enemyBullets = enemyBullets.filter(eb => eb.life > 0 && eb.z > (cameraZ - 50));

    // Collision Enemy Bullets -> Player
    enemyBullets.forEach(eb => {
        const zDist = Math.abs(eb.z - player.z);
        if (zDist < 35 && player.iframe <= 0) {
            const hDist = Math.abs(eb.x - player.x);
            const yDist = Math.abs(eb.y - (player.y + 24));
            
            if (hDist < 30 && yDist < 35) {
                // Check barrier block (piercing bullets bypass barrier)
                if (!eb.piercesBarrier && player.weapons.barrier && player.weapons.barrier.level > 0 && player.weapons.barrier.charges > 0) {
                    player.weapons.barrier.charges--;
                    player.iframe = 0.65;
                    screenShake = Math.max(screenShake, 6);
                    window.gameAudio.playHit();
                    eb.life = 0; // Destroy projectile
                    
                    // Pop neon green/cyan shield sparks
                    for (let i = 0; i < 18; i++) {
                        particles.push(new Particle(player.x, player.y + 20, player.z, '#00ffff'));
                    }
                    return; // Prevent damage
                }

                // Hit player!
                const finalDamage = Math.max(1, eb.damage - player.stats.armor);
                player.health -= finalDamage;
                player.iframe = 0.55;
                screenShake = Math.max(screenShake, 18);
                window.gameAudio.playDamage();
                eb.life = 0; // Destroy projectile
                
                // Red blood/spark particles
                for (let i = 0; i < 8; i++) {
                    particles.push(new Particle(player.x, player.y + 20, player.z, '#ff003c'));
                }
                
                if (player.health <= 0) {
                    triggerGameOver();
                }
            }
        }
    });

    // Collision Ranged Bullet -> Enemy
    bullets.forEach(bullet => {
        for (let i = 0; i < enemies.length; i++) {
            const enemy = enemies[i];
            
            // Check head collision or segment collisions (if dragon)
            let hit = false;
            let hitX = enemy.x;
            let hitY = enemy.y;
            let hitZ = enemy.z;

            // 1. Head collision check
            const distanceZ = Math.abs(enemy.z - bullet.z);
            if (distanceZ < 40) {
                const distanceX = Math.abs(enemy.x - bullet.x);
                const distanceY = Math.abs((enemy.y + enemy.height / 2) - bullet.y);
                if (distanceX < (enemy.width / 2 + 10) && distanceY < (enemy.height / 2 + 15)) {
                    hit = true;
                }
            }

            // 2. Segment collision check (only for dragon)
            if (!hit && enemy.type === 'dragon' && enemy.segments) {
                for (let j = 0; j < enemy.segments.length; j++) {
                    const seg = enemy.segments[j];
                    const segDistZ = Math.abs(seg.z - bullet.z);
                    if (segDistZ < 40) {
                        const segDistX = Math.abs(seg.x - bullet.x);
                        const segDistY = Math.abs((seg.y + enemy.height / 2) - bullet.y);
                        if (segDistX < (enemy.width / 2 + 10) && segDistY < (enemy.height / 2 + 15)) {
                            hit = true;
                            hitX = seg.x;
                            hitY = seg.y;
                            hitZ = seg.z;
                            break;
                        }
                    }
                }
            }

            if (hit) {
                // Hit!
                const isCrit = Math.random() < player.stats.critChance;
                const finalDamage = isCrit ? bullet.damage * 2 : bullet.damage;
                
                enemy.health -= finalDamage;
                window.gameAudio.playHit();
                bullet.life = 0; // Destroy bullet

                // Splash pixel sparks (extra sparks and screen shake for crits!)
                const sparkColor = isCrit ? '#ffff00' : '#00f0ff';
                const sparkCount = isCrit ? 10 : 3;
                if (isCrit) {
                    screenShake = Math.max(screenShake, 10);
                }
                for (let pIdx = 0; pIdx < sparkCount; pIdx++) {
                    particles.push(new Particle(hitX, hitY, hitZ, sparkColor));
                }
                break;
            }
        }
    });

    // Check Enemy HP & Spawn Gems
    enemies.forEach(enemy => {
        if (enemy.health <= 0) {
            const roll = Math.random();
            const heartChance = enemy.isBoss ? getDiff().heartDropBoss : getDiff().heartDropNormal;

            if (roll < heartChance) {
                // Spawn HP Heart (recovers 20 HP)
                gems.push(new Gem(enemy.x, enemy.y, enemy.z, 20, 'heart'));
            } else {
                // Spawn XP Gem
                const gemValue = enemy.points;
                gems.push(new Gem(enemy.x, enemy.y, enemy.z, gemValue, 'xp'));
            }

            // Explosion particles (increased count for high visual juice)
            const particleColor = enemy.isBoss ? '#ffff00' : (enemy.type === 'zombie' ? '#39ff14' : (enemy.type === 'skeleton' ? '#ffffff' : (enemy.type === 'mage' ? '#00ffff' : (enemy.type === 'golem' ? '#ff00ff' : (enemy.type === 'void_priest' ? '#9d4edd' : '#ff00ff')))));
            const particleCount = enemy.isBoss ? 45 : (enemy.type === 'golem' ? 22 : 14);
            for (let pIdx = 0; pIdx < particleCount; pIdx++) {
                particles.push(new Particle(enemy.x, enemy.y + 15, enemy.z, particleColor));
            }

            // Spawn dynamic expanding 3D ring on death
            const ringColor = particleColor;
            const ringMaxRadius = enemy.isBoss ? 220 : (enemy.type === 'golem' ? 110 : (enemy.type === 'void_priest' ? 95 : (enemy.type === 'zombie' ? 90 : (enemy.type === 'mage' ? 85 : (enemy.type === 'skeleton' ? 80 : 70)))));
            novaRings.push(new NovaRing(enemy.x, enemy.y + 15, enemy.z, ringMaxRadius, ringColor));

            // Screen shake feedback
            screenShake = Math.max(screenShake, enemy.isBoss ? 25 : (enemy.type === 'golem' ? 10 : 6));

            enemy.dead = true;

            // Add score points & trigger upgrade rewards
            let pointsEarned = 10; // Bats
            if (enemy.type === 'skeleton') pointsEarned = 25;
            else if (enemy.type === 'zombie') pointsEarned = 40;
            else if (enemy.type === 'mage') pointsEarned = 50;
            else if (enemy.type === 'golem') pointsEarned = 80;
            else if (enemy.type === 'void_priest') pointsEarned = 120;
            else if (enemy.type === 'boss') {
                pointsEarned = 1000;
                pendingUpgradePicks += 2;
                tripleGainPicksLeft += 2;
            }
            else if (enemy.type === 'rare_boss') {
                pointsEarned = 2500;
                pendingUpgradePicks += 2;
                tripleGainPicksLeft += 2;
                useStrongPool = true;
            }
            else if (enemy.isBoss) {
                pointsEarned = 1000;
                pendingUpgradePicks += 2;
                tripleGainPicksLeft += 2;
            }
            score += pointsEarned;
        }
    });
    enemies = enemies.filter(enemy => !enemy.dead);

    // Garbage collection of enemies that passed way behind the camera
    enemies = enemies.filter(enemy => enemy.z > 20);

    // Update Gems
    gems.forEach(gem => gem.update(dt, player, forwardSpeed));
    
    // Proximity trigger to pick up Gem
    gems.forEach(gem => {
        const dx = player.x - gem.x;
        const dy = player.y - gem.y;
        const dz = player.z - gem.z;
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        
        if (dist < 35) {
            if (gem.type === 'heart') {
                // Recover health!
                player.health = Math.min(player.stats.maxHealth, player.health + gem.value);
                window.gameAudio.playGem();
                
                // Pop small neon red heart particles
                for (let i = 0; i < 6; i++) {
                    particles.push(new Particle(player.x, player.y + 15, player.z, '#ff003c', false));
                }
            } else {
                // Collect XP!
                player.xp += gem.value;
                window.gameAudio.playGem();

                // Pop small yellow XP particles
                for (let i = 0; i < 3; i++) {
                    particles.push(new Particle(player.x, player.y + 10, player.z, '#ffff00', false));
                }

                // Check Level up
                if (player.xp >= player.xpNeeded) {
                    triggerLevelUp();
                }
            }
            gem.collected = true;
        }
    });
    gems = gems.filter(gem => !gem.collected);
    // Garbage collection of gems that passed behind the player camera
    gems = gems.filter(gem => gem.z > (cameraZ - 50));

    // Collision Enemy -> Player (Damage)
    enemies.forEach(enemy => {
        const collisionThreshold = (score < 20000) ? getDiff().collisionEarly : getDiff().collisionLate;
        const zDist = Math.abs(enemy.z - player.z);
        if (zDist < collisionThreshold && player.iframe <= 0) {
            // Check 2D bounding boxes at overlap plane
            const hDist = Math.abs(enemy.x - player.x);
            // Verify if player is in the air dodging the ground zombie/skeleton
            const canDodge = player.y > 25 && enemy.y < 15;
            
            if (hDist < collisionThreshold && !canDodge) {
                // Check barrier block
                if (player.weapons.barrier && player.weapons.barrier.level > 0 && player.weapons.barrier.charges > 0) {
                    player.weapons.barrier.charges--;
                    player.iframe = 0.65; // Short iframe on block
                    screenShake = Math.max(screenShake, 6);
                    window.gameAudio.playHit(); // Play sound feedback
                    
                    // Pop neon green/cyan shield sparks
                    for (let i = 0; i < 18; i++) {
                        particles.push(new Particle(player.x, player.y + 20, player.z, '#00ffff'));
                    }
                    return; // Prevent damage
                }

                // Apply damage (reduced by flat armor)
                const finalDamage = Math.max(1, enemy.damage - player.stats.armor);
                player.health -= finalDamage;
                player.iframe = 0.55; // 0.55 seconds invincibility
                screenShake = 16;
                window.gameAudio.playDamage();

                // Spark blood particles
                for (let i = 0; i < 8; i++) {
                    particles.push(new Particle(player.x, player.y + 20, player.z, '#ff003c'));
                }

                if (player.health <= 0) {
                    triggerGameOver();
                }
            }
        }
    });

    // Update Particles
    particles.forEach(p => p.update(dt));
    particles = particles.filter(p => p.life > 0);

    // Update Nova Rings
    novaRings.forEach(ring => ring.update(dt));
    novaRings = novaRings.filter(ring => ring.life > 0);

    // Tick down visual slash timer
    if (slashEffectTimer > 0) slashEffectTimer -= dt;

    // Smooth screen shake dissipation
    if (screenShake > 0) {
        screenShake -= dt * 60;
        if (screenShake < 0) screenShake = 0;
    }

    // Trigger any queued upgrades at the end of the frame
    if (pendingUpgradePicks > 0 && gameState === 'PLAY') {
        triggerExtraUpgrade();
    }

    // Sync HUD Elements
    updateHUD();
}

function updateHUD() {
    // Timer
    const mins = Math.floor(gameTime / 60).toString().padStart(2, '0');
    const secs = Math.floor(gameTime % 60).toString().padStart(2, '0');
    document.getElementById('hud-timer-val').innerText = `${mins}:${secs}`;

    // Level
    document.getElementById('hud-lvl-val').innerText = player.level;

    // XP progress
    const xpPercent = Math.min(100, (player.xp / player.xpNeeded) * 100);
    document.getElementById('hud-xp-fill').style.width = `${xpPercent}%`;

    // Health
    const hpPercent = Math.max(0, Math.min(100, (player.health / player.stats.maxHealth) * 100));
    document.getElementById('hud-health-fill').style.width = `${hpPercent}%`;

    // Skills Display list
    const skillList = document.getElementById('hud-skills-list');
    skillList.innerHTML = '';
    
    // Fireball slot
    if (player.weapons.fireball.level > 0) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `F${player.weapons.fireball.level}`;
        skillList.appendChild(slot);
    }
    // Whip slot
    if (player.weapons.whip.level > 0) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `W${player.weapons.whip.level}`;
        skillList.appendChild(slot);
    }
    // Lightning slot
    if (player.weapons.lightning.level > 0) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `L${player.weapons.lightning.level}`;
        skillList.appendChild(slot);
    }
    // Nova slot
    if (player.weapons.nova.level > 0) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `N${player.weapons.nova.level}`;
        skillList.appendChild(slot);
    }
    // Barrier slot
    if (player.weapons.barrier && player.weapons.barrier.level > 0) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `🛡️${player.weapons.barrier.charges}/${player.weapons.barrier.maxCharges}`;
        slot.style.width = 'auto';
        slot.style.padding = '0 6px';
        skillList.appendChild(slot);
    }
    // Regen stat icon
    if (player.stats.regen > 0) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `HP+`;
        skillList.appendChild(slot);
    }
    // Magnet stat icon
    if (player.stats.magnet > 130) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `MG`;
        skillList.appendChild(slot);
    }
    // Speed stat icon
    if (player.stats.speed > 380) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `SP`;
        skillList.appendChild(slot);
    }
    // Armor icon
    if (player.stats.armor > 0) {
        const slot = document.createElement('div');
        slot.className = 'skill-slot';
        slot.innerText = `AR`;
        skillList.appendChild(slot);
    }

    // Sync Left Sidebar Stats
    const sbDiff = document.getElementById('sb-difficulty');
    if (sbDiff) {
        sbDiff.innerText = `${getDiff().name} (x${getDiff().scoreMult})`;
        sbDiff.style.color = getDiff().color;
    }
    const sbScore = document.getElementById('sb-score');
    if (sbScore) sbScore.innerText = Math.floor(score * getDiff().scoreMult);
    
    const sbLevel = document.getElementById('sb-level');
    if (sbLevel) sbLevel.innerText = player.level;
    
    const sbHp = document.getElementById('sb-hp');
    if (sbHp) sbHp.innerText = Math.floor(player.health);
    
    const sbMaxHp = document.getElementById('sb-max-hp');
    if (sbMaxHp) sbMaxHp.innerText = player.stats.maxHealth;
    
    const sbXp = document.getElementById('sb-xp');
    if (sbXp) sbXp.innerText = Math.floor(player.xp);
    
    const sbNextXp = document.getElementById('sb-next-xp');
    if (sbNextXp) sbNextXp.innerText = player.xpNeeded;
    
    const sbAtk = document.getElementById('sb-atk');
    if (sbAtk) sbAtk.innerText = Math.round(player.stats.damageMult * 100) + '%';
    
    const sbCd = document.getElementById('sb-cd');
    if (sbCd) sbCd.innerText = Math.round(player.stats.cooldownMult * 100) + '%';
    
    const sbCrit = document.getElementById('sb-crit');
    if (sbCrit) sbCrit.innerText = Math.round(player.stats.critChance * 100) + '%';
    
    const sbSpeed = document.getElementById('sb-speed');
    if (sbSpeed) sbSpeed.innerText = Math.round(player.stats.speed);
    
    const sbMagnet = document.getElementById('sb-magnet');
    if (sbMagnet) sbMagnet.innerText = Math.round(player.stats.magnet);
    
    const sbArmor = document.getElementById('sb-armor');
    if (sbArmor) sbArmor.innerText = player.stats.armor;
    
    const sbRegen = document.getElementById('sb-regen');
    if (sbRegen) sbRegen.innerText = player.stats.regen + '/s';

    // Sync Right Sidebar Skills inventory
    const sbSkillsList = document.getElementById('sb-skills-list');
    if (sbSkillsList) {
        sbSkillsList.innerHTML = '';
        
        const skillData = [
            { key: 'fireball', name: '🔥 ファイアボール', desc: '一番近い敵を狙う火弾' },
            { key: 'whip', name: '⚔️ 衝撃波', desc: '前方の広範囲を薙ぎ払う' },
            { key: 'lightning', name: '⚡ 召雷のオーブ', desc: 'ランダムな敵に雷を落とす' },
            { key: 'nova', name: '🔮 パルスノヴァ', desc: '周囲の敵を弾き飛ばす衝撃波' },
            { key: 'barrier', name: '🛡️ ナノバリア', desc: '被弾を防ぐエネルギー防壁' }
        ];
        
        skillData.forEach(sk => {
            const level = player.weapons[sk.key].level;
            if (level > 0) {
                const item = document.createElement('div');
                item.className = 'sb-skill-item';
                item.innerHTML = `
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span class="sb-skill-name">${sk.name}</span>
                        <span class="sb-skill-lvl">LV.${level}</span>
                    </div>
                    <div class="sb-skill-desc">${sk.desc}</div>
                `;
                sbSkillsList.appendChild(item);
            }
        });
    }
}

// Parallax scrolling values
let starOffset = 0;

function render() {
    ctx.save();

    // Screen Shake effect implementation
    if (screenShake > 0) {
        const shakeX = (Math.random() - 0.5) * screenShake;
        const shakeY = (Math.random() - 0.5) * screenShake;
        ctx.translate(shakeX, shakeY);
    }

    // 1. Draw Space Sky background gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, centerY);
    skyGrad.addColorStop(0, '#04020a');
    skyGrad.addColorStop(0.5, '#0b061d');
    skyGrad.addColorStop(1, '#2c0c3e'); // Sunset purple-magenta near horizon
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvas.width, centerY);

    // 2. Draw scrolling stars in sky (Parallax)
    starOffset = (starOffset - (player.vx * 0.015)) % canvas.width;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 40; i++) {
        // Deterministic pseudo-random stars positions
        const starX = (Math.abs(i * 123 + starOffset)) % canvas.width;
        const starY = (i * 37) % centerY;
        const size = (i % 3 === 0) ? 2 : 1;
        ctx.fillRect(starX, starY, size, size);
    }

    // 3. Draw Horizon line glowing laser strip
    ctx.fillStyle = '#ff007f';
    ctx.shadowColor = '#ff007f';
    ctx.shadowBlur = 12;
    ctx.fillRect(0, centerY - 2, canvas.width, 3);
    ctx.shadowBlur = 0; // Reset shadow

    // 4. Draw Floor Background Solid Fill
    ctx.fillStyle = '#06040d';
    ctx.fillRect(0, centerY, canvas.width, canvas.height - centerY);

    // 5. Draw 3D Grid Perspective Floor Lines
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 1;
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 4;

    // A. Longitudinal Lines extending from horizon (constant X slices in 3D)
    // Draw lines along the z-axis from infinity down to camera
    const gridRangeX = 1400;
    const gridStepX = 160;
    for (let gx = -gridRangeX; gx <= gridRangeX; gx += gridStepX) {
        const farPt = project(gx, 0, cameraZ + 1000);
        const nearPt = project(gx, 0, cameraZ + 40);
        if (farPt && nearPt) {
            ctx.beginPath();
            ctx.moveTo(farPt.x, farPt.y);
            ctx.lineTo(nearPt.x, nearPt.y);
            ctx.stroke();
        }
    }

    // B. Latitudinal Lines traveling down (constant Z slices in 3D)
    const gridZInterval = 85;
    const gridZOffset = floorDistance % gridZInterval; // Synced with forward speed
    for (let gz = 1000; gz >= 40; gz -= gridZInterval) {
        const zValue = cameraZ + gz - gridZOffset;
        if (zValue <= cameraZ + 10) continue;
        
        const ptLeft = project(-gridRangeX, 0, zValue);
        const ptRight = project(gridRangeX, 0, zValue);
        if (ptLeft && ptRight) {
            ctx.beginPath();
            ctx.moveTo(ptLeft.x, ptLeft.y);
            ctx.lineTo(ptRight.x, ptRight.y);
            ctx.stroke();
        }
    }
    ctx.shadowBlur = 0; // Reset glow

    // 6. Draw Melee Whip Slash Wave (behind/around entities)
    if (slashEffectTimer > 0) {
        ctx.save();
        const baseZ = player.z + 50;
        const radius = slashAnimRange;
        // Project center of slash
        const projCenter = project(slashAnimX, 15, baseZ);
        if (projCenter) {
            const drawRadius = radius * projCenter.scale;
            ctx.strokeStyle = '#ff007f';
            ctx.lineWidth = 14 * projCenter.scale;
            ctx.shadowColor = '#ff007f';
            ctx.shadowBlur = 18;
            
            // Draw a neat pixelated scan circle swipe
            ctx.beginPath();
            // Swiping arc facing forward
            ctx.arc(projCenter.x, projCenter.y, drawRadius, Math.PI * 0.1, Math.PI * 0.9, false);
            ctx.stroke();
            
            // Glow core
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 4 * projCenter.scale;
            ctx.beginPath();
            ctx.arc(projCenter.x, projCenter.y, drawRadius, Math.PI * 0.15, Math.PI * 0.85, false);
            ctx.stroke();
        }
        ctx.restore();
    }

    // 7. PAINTER'S ALGORITHM:
    // Gather all 3D entities, sort by deep Z descending, draw from far to near.
    const renderList = [];

    // Push player
    renderList.push({
        z: player.z,
        draw: (c) => player.draw(c)
    });

    // Push enemies
    enemies.forEach(e => {
        if (e.type === 'dragon') {
            // Push head segment
            renderList.push({
                z: e.z,
                draw: (c) => {
                    let frame = 0;
                    drawSprite(c, 'dragon_head', frame, e.x, e.y, e.z, e.width, e.height, false);
                }
            });
            // Push body segments
            if (e.segments) {
                e.segments.forEach((seg, idx) => {
                    renderList.push({
                        z: seg.z,
                        draw: (c) => {
                            let frame = 0;
                            const tailFactor = 1.0 - (idx / e.segments.length) * 0.35;
                            drawSprite(c, 'dragon_body', frame, seg.x, seg.y, seg.z, e.width * 0.85 * tailFactor, e.height * 0.85 * tailFactor, false);
                        }
                    });
                });
            }
        } else {
            renderList.push({
                z: e.z,
                draw: (c) => e.draw(c)
            });
        }
    });

    // Push bullets
    bullets.forEach(b => {
        renderList.push({
            z: b.z,
            draw: (c) => b.draw(c)
        });
    });

    // Push enemy bullets
    enemyBullets.forEach(eb => {
        renderList.push({
            z: eb.z,
            draw: (c) => eb.draw(c)
        });
    });

    // Push gems
    gems.forEach(g => {
        renderList.push({
            z: g.z,
            draw: (c) => g.draw(c)
        });
    });

    // Push pillars
    pillars.forEach(p => {
        renderList.push({
            z: p.z,
            draw: (c) => p.draw(c)
        });
    });

    // Push particles
    particles.forEach(pt => {
        renderList.push({
            z: pt.z,
            draw: (c) => pt.draw(c)
        });
    });

    // Push novaRings
    novaRings.forEach(r => {
        renderList.push({
            z: r.z,
            draw: (c) => r.draw(c)
        });
    });

    // Sort by Z coordinate descending (Painter's sorting)
    renderList.sort((a, b) => b.z - a.z);

    // Draw sorted render nodes
    renderList.forEach(node => node.draw(ctx));

    // 8. Visual Flash Overlay for player damage
    if (player.iframe > 0.35) {
        ctx.fillStyle = 'rgba(255, 0, 60, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // 9. Boss Alert Overlay Text
    if (bossAlertTimer > 0) {
        ctx.save();
        ctx.font = "14px 'Press Start 2P', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        
        // Flashing red/yellow neon text
        const flash = Math.floor(Date.now() / 150) % 2 === 0;
        ctx.fillStyle = flash ? '#ff003c' : '#ffff00';
        ctx.shadowColor = '#ff003c';
        ctx.shadowBlur = 20;
        
        ctx.fillText(bossAlertText, canvas.width / 2, centerY - 60);
        
        ctx.font = "8px 'Press Start 2P', monospace";
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 0;
        
        let subtext = "WARNING! STAGE 1 BOSS APPROACHING";
        if (bossAlertText.includes("RARE MECH")) {
            subtext = "HIGH-VALUE TARGET INBOUND";
        } else if (bossAlertText.includes("CYBER DEMON")) {
            subtext = "WARNING! MID-BOSS CLASS DETECTED";
        }
        ctx.fillText(subtext, canvas.width / 2, centerY - 30);
        ctx.restore();
    }

    // 10. Large Boss Health Bar
    const activeBoss = enemies.find(e => e.isBoss);
    if (activeBoss) {
        ctx.save();
        const barWidth = 320;
        const barHeight = 12;
        const barX = (canvas.width - barWidth) / 2;
        const barY = 30; // Top center
        const isRare = activeBoss.type === 'rare_boss';

        // Draw Boss Name
        ctx.font = "8px 'Press Start 2P', monospace";
        ctx.fillStyle = isRare ? '#ffff00' : '#ff003c';
        ctx.shadowColor = isRare ? '#ffff00' : '#ff003c';
        ctx.shadowBlur = 10;
        ctx.textAlign = 'center';
        
        let bossName = "CYBER DEMON";
        if (activeBoss.type === 'dragon') {
            bossName = "SYNAPSE DRAGON";
        } else if (activeBoss.type === 'orc_lord') {
            bossName = "ORC LORD";
        } else if (activeBoss.type === 'demon_lord') {
            bossName = "DEMON LORD";
        } else if (activeBoss.type === 'magic_caster') {
            bossName = "MAGIC CASTER";
        } else if (activeBoss.type === 'rare_boss') {
            bossName = "GOLDEN MECH";
        }
        if (activeBoss.bossLevel) {
            bossName += " [LV." + activeBoss.bossLevel + "]";
        }
        ctx.fillText(bossName, canvas.width / 2, barY - 10);

        // Draw Bar Container
        ctx.strokeStyle = isRare ? '#ffff00' : '#ff0055';
        ctx.lineWidth = 1.5;
        ctx.fillStyle = 'rgba(15, 2, 7, 0.75)';
        ctx.fillRect(barX, barY, barWidth, barHeight);
        ctx.strokeRect(barX, barY, barWidth, barHeight);

        // Draw Bar Fill
        const ratio = Math.max(0, activeBoss.health / activeBoss.maxHealth);
        const fillWidth = barWidth * ratio;
        
        // Neon red/magenta gradient for health bar, or neon yellow/gold for rare boss
        const hpGrad = ctx.createLinearGradient(barX, 0, barX + barWidth, 0);
        if (isRare) {
            hpGrad.addColorStop(0, '#ffcc00');
            hpGrad.addColorStop(0.5, '#ffff00');
            hpGrad.addColorStop(1, '#ffea00');
        } else {
            hpGrad.addColorStop(0, '#ff003c');
            hpGrad.addColorStop(0.5, '#ff007f');
            hpGrad.addColorStop(1, '#ff00aa');
        }

        ctx.fillStyle = hpGrad;
        ctx.shadowColor = isRare ? '#ffff00' : '#ff003c';
        ctx.shadowBlur = 14;
        ctx.fillRect(barX + 2, barY + 2, Math.max(0, fillWidth - 4), barHeight - 4);

        // Draw numerical health (e.g. "800 / 1000") in small font
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffffff';
        ctx.font = "6px 'Press Start 2P', monospace";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${Math.ceil(activeBoss.health)} / ${activeBoss.maxHealth}`, canvas.width / 2, barY + barHeight / 2);
        ctx.restore();
    }

    ctx.restore();
}

// ============================================================
// DIFFICULTY SELECT SCREEN LOGIC
// ============================================================
let diffSelectKeyIndex = 0;
const difficultyKeys = ['beginner', 'intermediate', 'advanced', 'nightmare'];

function showDifficultySelect() {
    // Map current selectedDifficulty to index
    const currIdx = difficultyKeys.indexOf(selectedDifficulty);
    diffSelectKeyIndex = currIdx !== -1 ? currIdx : 0;
    
    const container = document.getElementById('difficulty-cards-container');
    container.innerHTML = '';

    difficultyKeys.forEach((key, i) => {
        const diffPreset = DIFFICULTY_PRESETS[key];
        const card = document.createElement('div');
        card.className = `difficulty-card diff-${key}`;
        card.id = `difficulty-card-${i}`;
        card.innerHTML = `
            <div class="difficulty-icon">${diffPreset.icon}</div>
            <div class="difficulty-name">${diffPreset.name}</div>
            <div class="difficulty-score-mult" style="background: ${diffPreset.color}25; color: ${diffPreset.color}; border: 1px solid ${diffPreset.color}80;">
                x${diffPreset.scoreMult} SCORE
            </div>
        `;
        card.addEventListener('click', () => {
            diffSelectKeyIndex = i;
            updateDifficultySelectUI();
        });
        card.addEventListener('dblclick', () => {
            diffSelectKeyIndex = i;
            confirmDifficultySelection();
        });
        container.appendChild(card);
    });

    updateDifficultySelectUI();
    document.getElementById('difficulty-select-screen').classList.remove('hidden');
}

function updateDifficultySelectUI() {
    // Highlight selected card
    document.querySelectorAll('.difficulty-card').forEach((el, i) => {
        el.classList.toggle('selected', i === diffSelectKeyIndex);
    });

    const key = difficultyKeys[diffSelectKeyIndex];
    const diffPreset = DIFFICULTY_PRESETS[key];

    // Update detail panel
    document.getElementById('difficulty-detail-name').innerText = `${diffPreset.icon}  ${diffPreset.name}`;
    document.getElementById('difficulty-detail-name').style.color = diffPreset.color;
    document.getElementById('difficulty-detail-desc').innerText = diffPreset.desc;

    const statsEl = document.getElementById('difficulty-detail-stats');
    statsEl.innerHTML = '';
    diffPreset.statSummary.forEach(s => {
        const pill = document.createElement('span');
        pill.className = 'difficulty-stat-pill';
        pill.style.color = s.color;
        pill.style.borderColor = s.color + '55';
        pill.style.background = s.color + '18';
        pill.innerText = `${s.label}: ${s.val}`;
        statsEl.appendChild(pill);
    });
}

function confirmDifficultySelection() {
    selectedDifficulty = difficultyKeys[diffSelectKeyIndex];
    document.getElementById('difficulty-select-screen').classList.add('hidden');
    showCharSelect();
}

// ============================================================
// CHARACTER SELECT SCREEN LOGIC
// ============================================================
let charSelectKeyIndex = 1; // Mirrors selectedCharIndex during selection

function showCharSelect() {
    charSelectKeyIndex = selectedCharIndex;
    const container = document.getElementById('char-cards-container');
    container.innerHTML = '';

    CHARACTER_ROSTER.forEach((ch, i) => {
        const card = document.createElement('div');
        card.className = `char-card ${ch.cssClass}`;
        card.id = `char-card-${i}`;
        card.innerHTML = `
            <div class="char-difficulty-badge ${ch.badgeClass}">${ch.difficulty}</div>
            <div class="char-avatar">${ch.avatar}</div>
            <div class="char-name">${ch.name}</div>
            <div class="char-tagline">${ch.tagline}</div>
        `;
        card.addEventListener('click', () => {
            charSelectKeyIndex = i;
            updateCharSelectUI();
        });
        card.addEventListener('dblclick', () => {
            charSelectKeyIndex = i;
            startGameFromCharSelect();
        });
        container.appendChild(card);
    });

    updateCharSelectUI();
    document.getElementById('char-select-screen').classList.remove('hidden');
}

function updateCharSelectUI() {
    // Update card highlight
    document.querySelectorAll('.char-card').forEach((el, i) => {
        el.classList.toggle('selected', i === charSelectKeyIndex);
    });

    // Update detail panel
    const ch = CHARACTER_ROSTER[charSelectKeyIndex];
    document.getElementById('char-detail-name').innerText = `${ch.avatar}  ${ch.name}`;

    document.getElementById('char-detail-desc').innerText = ch.desc;

    const statsEl = document.getElementById('char-detail-stats');
    statsEl.innerHTML = '';
    ch.stats.forEach(s => {
        const pill = document.createElement('span');
        pill.className = 'char-stat-pill';
        pill.style.color = s.color;
        pill.style.borderColor = s.color + '55';
        pill.style.background = s.color + '18';
        pill.innerText = `${s.label}: ${s.val}`;
        statsEl.appendChild(pill);
    });
}

function startGameFromCharSelect() {
    selectedCharIndex = charSelectKeyIndex;
    document.getElementById('char-select-screen').classList.add('hidden');
    window.gameAudio.init();
    window.gameAudio.playBGM();
    initGame();
    gameState = 'PLAY';
    lastTime = performance.now();
    requestAnimationFrame(gameLoop);
}

// Keyboard navigation on screens
document.addEventListener('keydown', (e) => {
    if (gameState === 'START') {
        const diffScreen = document.getElementById('difficulty-select-screen');
        const charScreen = document.getElementById('char-select-screen');
        
        if (diffScreen && !diffScreen.classList.contains('hidden')) {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
                diffSelectKeyIndex = (diffSelectKeyIndex - 1 + difficultyKeys.length) % difficultyKeys.length;
                updateDifficultySelectUI();
                e.preventDefault();
            } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
                diffSelectKeyIndex = (diffSelectKeyIndex + 1) % difficultyKeys.length;
                updateDifficultySelectUI();
                e.preventDefault();
            } else if (e.key === 'Enter' || e.key === ' ') {
                confirmDifficultySelection();
                e.preventDefault();
            }
        } else if (charScreen && !charScreen.classList.contains('hidden')) {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
                charSelectKeyIndex = (charSelectKeyIndex - 1 + CHARACTER_ROSTER.length) % CHARACTER_ROSTER.length;
                updateCharSelectUI();
                e.preventDefault();
            } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
                charSelectKeyIndex = (charSelectKeyIndex + 1) % CHARACTER_ROSTER.length;
                updateCharSelectUI();
                e.preventDefault();
            } else if (e.key === 'Enter' || e.key === ' ') {
                startGameFromCharSelect();
                e.preventDefault();
            }
        }
    }
});

// UI button binds
document.getElementById('start-btn').addEventListener('click', () => {
    document.getElementById('start-screen').classList.add('hidden');
    showDifficultySelect();
});

document.getElementById('difficulty-confirm-btn').addEventListener('click', () => {
    confirmDifficultySelection();
});

document.getElementById('char-start-btn').addEventListener('click', () => {
    startGameFromCharSelect();
});

document.getElementById('restart-btn').addEventListener('click', () => {
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('start-screen').classList.add('hidden');
    gameState = 'START';
    showDifficultySelect();
});

// Sound Toggle
const muteBtn = document.getElementById('mute-btn');
muteBtn.addEventListener('click', () => {
    window.gameAudio.muted = !window.gameAudio.muted;
    muteBtn.innerText = window.gameAudio.muted ? "SOUND: OFF" : "SOUND: ON";
    window.gameAudio.syncBGMVolume(); // Sync BGM with mute status
});

// Volume Control Slider
const volumeSlider = document.getElementById('volume-slider');
volumeSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    window.gameAudio.setVolume(val);
});

// View Toggle
const viewBtn = document.getElementById('view-btn');
viewBtn.addEventListener('click', toggleViewMode);

function toggleViewMode() {
    viewMode = (viewMode === 'TPS') ? 'FPS' : 'TPS';
    viewBtn.innerText = `VIEW: ${viewMode}`;
    window.gameAudio.playJump(); // Chirp sound feedback
}
