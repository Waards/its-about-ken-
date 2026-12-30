const ICON_ROWS = {
  star: [
    '.....##.....',
    '.....##.....',
    '....####....',
    '...######...',
    '..########..',
    '.##########.',
    '.##########.',
    '..########..',
    '...######...',
    '....####....',
    '.....##.....',
    '.....##.....',
  ],
  bolt: [
    '.........###',
    '........###.',
    '.......###..',
    '......###...',
    '.....###....',
    '..#########.',
    '..#########.',
    '.......###..',
    '......###...',
    '.....###....',
    '....###.....',
    '...###......',
  ],
  heart: [
    '............',
    '..###..###..',
    '.##########.',
    '############',
    '############',
    '.##########.',
    '..########..',
    '...######...',
    '....####....',
    '.....##.....',
    '............',
    '............',
  ],
  check: [
    '............',
    '............',
    '..........##',
    '.........###',
    '........###.',
    '.......###..',
    '.##...###...',
    '.###.###....',
    '..#####.....',
    '...###......',
    '....#.......',
    '............',
  ],
  code: [
    '############',
    '#..........#',
    '#.##.......#',
    '#..##......#',
    '#...##.....#',
    '#....##....#',
    '#...##.....#',
    '#..##......#',
    '#.##.......#',
    '#.......##.#',
    '############',
    '............',
  ],
  funnel: [
    '............',
    '############',
    '############',
    '.##########.',
    '..########..',
    '...######...',
    '....####....',
    '.....##.....',
    '.....##.....',
    '.....##.....',
    '....####....',
    '.....##.....',
  ],
  bot: [
    '.....##.....',
    '.....##.....',
    '.##########.',
    '#..........#',
    '#.##....##.#',
    '#.##....##.#',
    '#..........#',
    '#...####...#',
    '#..........#',
    '.##########.',
    '............',
    '............',
  ],
  search: [
    '...####.....',
    '..######....',
    '.##....##...',
    '.##....##...',
    '.##....##...',
    '..######....',
    '...####.....',
    '.....##.....',
    '......##....',
    '.......##...',
    '........##..',
    '.........##.',
  ],
  database: [
    '............',
    '..########..',
    '.#........#.',
    '.#........#.',
    '..########..',
    '.#........#.',
    '.#........#.',
    '..########..',
    '.#........#.',
    '.#........#.',
    '..########..',
    '............',
  ],
}

function runsToPath(rows) {
  let d = ''
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      if (row[x] === '#') {
        const start = x
        while (x < row.length && row[x] === '#') x += 1
        d += `M${start} ${y}h${x - start}v1H${start}z`
      } else {
        x += 1
      }
    }
  })
  return d
}

const PATHS = Object.fromEntries(
  Object.entries(ICON_ROWS).map(([name, rows]) => [name, runsToPath(rows)]),
)

export function PixelIcon({ name = 'star', size = 16, className = '', ...rest }) {
  const d = PATHS[name] || PATHS.star
  return (
    <svg
      className={`pixel-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={d} fill="currentColor" />
    </svg>
  )
}

const AVATAR_ROWS = [
  '....HHHH....',
  '...HHHHHH...',
  '..HHHHHHHH..',
  '..HHSSSSHH..',
  '..HSSSSSSH..',
  '..HSESSESH..',
  '..HSSSSSSH..',
  '...SSMMSS...',
  '..LLLLLLLL..',
  '.LLLLLLLLLL.',
  '.LLLLLLLLLL.',
  '.LLDDDDDDLL.',
]

const AVATAR_COLORS = {
  H: '#2B211A',
  S: '#E2A477',
  E: '#16130F',
  M: '#A45E49',
  L: '#C8FF3D',
  D: '#93C729',
}

export function PixelAvatar({ size = 44, className = '' }) {
  const rects = []
  AVATAR_ROWS.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      if (ch === '.') {
        x += 1
        continue
      }
      const start = x
      while (x < row.length && row[x] === ch) x += 1
      rects.push(
        <rect
          key={`${x}-${y}-${start}`}
          x={start}
          y={y}
          width={x - start}
          height="1"
          fill={AVATAR_COLORS[ch]}
        />,
      )
    }
  })

  return (
    <svg
      className={`pixel-avatar ${className}`}
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rects}
    </svg>
  )
}
