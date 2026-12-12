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
import { Pause, Play } from 'lucide-react'
import { useState, type JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { getLobeIcon } from '@/lib/lobe-icon'

import { AI_MODELS } from '../../constants'

const providers = [
  ...AI_MODELS,
  'Meta.Color',
  'Mistral.Color',
  'Azure.Color',
  'Cohere.Color',
  'XAI',
  'Moonshot',
]

export function Ecosystem(): JSX.Element {
  const { t } = useTranslation()
  const [paused, setPaused] = useState(false)
  return (
    <section className='home-ecosystem' aria-label={t('Model Access')}>
      <div className='home-track' data-paused={paused}>
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} aria-hidden={duplicate}>
            {providers.map((icon) => (
              <li key={icon}>
                <span aria-hidden='true'>{getLobeIcon(icon, 18)}</span>
                {icon.split('.')[0]}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <Button
        variant='outline'
        size='icon-sm'
        className='home-track-control'
        aria-label={paused ? t('Resume scrolling') : t('Pause scrolling')}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play aria-hidden='true' /> : <Pause aria-hidden='true' />}
      </Button>
    </section>
  )
}
