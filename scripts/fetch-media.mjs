// The portfolio's videos are too big for git, so they are not in this repo.
// Before a build, this copies any that are missing from the live site into
// public/. If a file is missing or incomplete the build stops, and the version
// that is already live stays up.
import { createWriteStream } from 'node:fs'
import { mkdir, rename, rm, stat } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'

const source = process.env.MEDIA_SOURCE ?? 'https://catachiedits.vercel.app'
const publicDir = path.resolve(import.meta.dirname, '../public')

// path: size in bytes
const files = {
  'videos/ai-video-01.mp4': 37922952,
  'videos/ai-video-02.mp4': 56754269,
  'videos/animation-01.mp4': 37938220,
  'videos/education-01.mp4': 61020524,
  'videos/education-02.mp4': 17204124,
  'videos/education-03.mp4': 74905327,
  'videos/events-01.mp4': 50649102,
  'videos/events-02.mp4': 29325598,
  'videos/healthcare-01.mp4': 39057574,
  'videos/healthcare-02.mp4': 64915253,
  'videos/healthcare-03.mp4': 46303516,
  'videos/healthcare-04.mp4': 74986938,
  'videos/healthcare-05.mp4': 88953845,
  'videos/product-01.mp4': 56586095,
  'videos/product-02.mp4': 60123330,
  'videos/product-03.mp4': 78275982,
  'videos/talking-head-01.mp4': 83068469,
  'videos/talking-head-02.mp4': 55342729,
  'videos/talking-head-03.mp4': 52627056,
  'videos/talking-head-04.mp4': 54391290,
  'images/ai-video-01-thumb.jpg': 143788,
  'images/ai-video-02-thumb.jpg': 158303,
  'images/animation-01-thumb.jpg': 95030,
  'images/events-01-thumb.jpg': 182679,
  'images/events-02-thumb.jpg': 42894,
  'images/healthcare-01-thumb.jpg': 243472,
  'images/healthcare-02-thumb.jpg': 188391,
  'images/healthcare-03-thumb.jpg': 194751,
  'images/healthcare-04-thumb.jpg': 157465,
  'images/healthcare-05-thumb.jpg': 148818,
  'images/product-01-thumb.jpg': 200398,
  'images/product-02-thumb.jpg': 123089,
  'images/product-03-thumb.jpg': 133657,
  'images/talking-head-01-thumb.jpg': 149406,
  'images/talking-head-02-thumb.jpg': 164000,
  'images/talking-head-03-thumb.jpg': 77259,
  'images/talking-head-04-thumb.jpg': 195217,
}

const exists = (file) => stat(file).then(() => true, () => false)

async function copy(name, size) {
  const target = path.join(publicDir, name)
  if (await exists(target)) return 'kept'

  const partial = `${target}.part`
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(`${source}/${name}`)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      await mkdir(path.dirname(target), { recursive: true })
      await pipeline(Readable.fromWeb(response.body), createWriteStream(partial))
      const got = (await stat(partial)).size
      if (got !== size) throw new Error(`expected ${size} bytes, got ${got}`)
      await rename(partial, target)
      return 'copied'
    } catch (error) {
      await rm(partial, { force: true })
      if (attempt === 3) throw new Error(`${name}: ${error.message}`)
    }
  }
}

const queue = Object.entries(files)
const counts = { kept: 0, copied: 0 }
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const [name, size] = queue.shift()
    counts[await copy(name, size)] += 1
  }
}))
console.log(`Media ready: ${counts.copied} copied from ${source}, ${counts.kept} already here.`)
