import fs from 'fs'
import path from 'path'
import https from 'https'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

const componentUrl = process.argv[2]
if (!componentUrl) {
  console.error('Please provide a 21st.dev component URL. Example: node download-component.js https://21st.dev/r/deltacomponents/scramble-text')
  process.exit(1)
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to fetch JSON, status code: ${res.statusCode}`))
        return
      }

      let data = ''
      res.on('data', (chunk) => {
        data += chunk
      })
      res.on('end', () => {
        try {
          resolve(JSON.parse(data))
        } catch (e) {
          reject(e)
        }
      })
    }).on('error', (err) => {
      reject(err)
    })
  })
}

async function main() {
  try {
    console.log(`Fetching from registry: ${componentUrl}`)
    const registryItem = await fetchJson(componentUrl)
    console.log(`Successfully fetched registry item: ${registryItem.name}`)

    const files = registryItem.files || []
    for (const file of files) {
      // Resolve path
      let relativePath = file.path
      // Clean up path if needed
      if (relativePath.startsWith('/')) {
        relativePath = relativePath.substring(1)
      }
      
      // Map path to src/components/ui/ or appropriate folder if needed
      let targetPath = path.resolve(projectRoot, relativePath)
      if (!relativePath.startsWith('src/')) {
        // e.g. components/ui/shimmer-button.tsx or /components/ui/shimmer-button.tsx
        targetPath = path.resolve(projectRoot, 'src', relativePath)
      }

      const dir = path.dirname(targetPath)
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true })
      }

      fs.writeFileSync(targetPath, file.content, 'utf8')
      console.log(`Saved file to: ${path.relative(projectRoot, targetPath)}`)
    }

    if (registryItem.dependencies && registryItem.dependencies.length > 0) {
      console.log('\nRequired dependencies to install:')
      console.log(`npm install ${registryItem.dependencies.join(' ')}`)
    }

    if (registryItem.registryDependencies && registryItem.registryDependencies.length > 0) {
      console.log('\nRequired registry dependencies:')
      console.log(registryItem.registryDependencies.join(', '))
    }
  } catch (error) {
    console.error(`Error: ${error.message}`)
  }
}

main()
