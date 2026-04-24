const fs = require('fs')
const path = require('path')

const configPath = path.join(process.cwd(), 'netlify.toml')
if (!fs.existsSync(configPath)) {
  console.error('Netlify config not found: netlify.toml')
  process.exit(1)
}
const content = fs.readFileSync(configPath, 'utf8')
if (!/\[\[plugins\]\][\s\S]*package\s*=\s*"@netlify\/plugin-nextjs"/m.test(content)) {
  console.error('Netlify Next.js plugin not configured correctly in netlify.toml')
  process.exit(1)
}
console.log('Netlify configuration verified')