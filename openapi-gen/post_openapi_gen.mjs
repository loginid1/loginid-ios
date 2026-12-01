import * as fs from 'fs'

// Generated Decimal overloads must stay internal, otherwise they override Codable in host apps.
const file = '../LoginIDCore/Sources/LoginIDCore/Generated/Infrastructure/Extensions.swift'

const source = fs.readFileSync(file, 'utf8')
const pattern = /public (mutating )?func (encode|encodeIfPresent|decode|decodeIfPresent)\((_ (?:value|type): Decimal)/g
const updated = source.replace(pattern, 'internal $1func $2($3')

if (/public (mutating )?func \w+\(_ \w+: Decimal/.test(updated)) {
  throw new Error(`Public Decimal overloads remain in ${file}`)
}

fs.writeFileSync(file, updated)
