import * as fs from 'fs'

// Generated code must not change Codable behavior in host apps.
const file = '../LoginIDCore/Sources/LoginIDCore/Generated/Infrastructure/Extensions.swift'

const source = fs.readFileSync(file, 'utf8')
const decimalPattern = /public (mutating )?func (encode|encodeIfPresent|decode|decodeIfPresent)\((_ (?:value|type): Decimal)/g
const stringCodingKeyPattern = /extension String: @retroactive CodingKey \{\n[\s\S]*?\n\}\n\n/

const updated = source
  .replace(decimalPattern, 'internal $1func $2($3')
  .replace(stringCodingKeyPattern, '')

if (/public (mutating )?func \w+\(_ \w+: Decimal/.test(updated)) {
  throw new Error(`Public Decimal overloads remain in ${file}`)
}
if (updated.includes('extension String: @retroactive CodingKey')) {
  throw new Error(`String CodingKey conformance remains in ${file}`)
}

fs.writeFileSync(file, updated)
