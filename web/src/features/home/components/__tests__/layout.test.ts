/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { expect, it } from 'vitest'

// jsdom does not evaluate media queries. Check the fallback layout rules directly.
const css = readFileSync(resolve(import.meta.dirname, '../../home.css'), 'utf8')
const media = css.split('@media').slice(1)

it('removes the decorative panels before they crowd the hero on tablets', () => {
  const tablet = media.find((block) => block.includes('max-width: 959px'))
  expect(tablet).toMatch(/\.home-float\s*\{[^}]*display:\s*none/)
})

it('stacks the feature, guide and FAQ columns on small screens', () => {
  const mobile = media.find((block) => block.includes('max-width: 740px'))
  for (const section of ['home-features-grid', 'home-steps', 'home-faq']) {
    expect(mobile).toMatch(
      new RegExp(
        `\\.${section}[^{}]*\\{[^}]*grid-template-columns:\\s*minmax\\(0, 1fr\\)`
      )
    )
  }
})

it('displays one wrapping list without scrolling for reduced motion', () => {
  const reduced = media.find((block) =>
    block.includes('prefers-reduced-motion: reduce')
  )
  expect(reduced).toMatch(/\.home-track\s*\{[^}]*animation:\s*none/)
  expect(reduced).toMatch(/\.home-track ul\s*\{[^}]*flex-wrap:\s*wrap/)
  expect(reduced).toMatch(
    /ul\[aria-hidden=['"]true['"]\]\s*\{[^}]*display:\s*none/
  )
})
