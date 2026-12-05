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
import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'

import { AI_MODELS } from '../../constants'
import { IconCard } from '../icon-card'

export function Ecosystem(): JSX.Element {
  const { t } = useTranslation()
  const models = [
    ...AI_MODELS,
    'Meta.Color',
    'Mistral.Color',
    'Azure.Color',
    'Cohere.Color',
    'XAI',
    'Moonshot',
  ]

  return (
    <section
      className='home-section home-ecosystem'
      aria-labelledby='home-ecosystem-title'
    >
      <div className='home-container'>
        <div className='home-section-heading'>
          <p className='home-kicker'>{t('Model Access')}</p>
          <h2 id='home-ecosystem-title'>{t('Vast Range of AI Models')}</h2>
          <p>
            {t(
              'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
            )}
          </p>
        </div>
        <ul className='home-models'>
          {models.map((model) => (
            <li key={model}>
              <IconCard iconName={model} size={30} className='home-model-card' />
              <span>{model.replace('.Color', '')}</span>
            </li>
          ))}
        </ul>
        <p className='home-apps-caption'>
          {t(
            'Supports one-click configuration and perfectly adapts to NewAPI multi-protocol configuration.'
          )}
        </p>
        <div className='home-apps'>
          <Button
            variant='outline'
            render={
              <a
                href='https://cherry-ai.com'
                target='_blank'
                rel='noopener noreferrer'
              />
            }
          >
            Cherry Studio <ArrowUpRight aria-hidden='true' className='size-3.5' />
          </Button>
          <Button
            variant='outline'
            render={
              <a
                href='https://ccswitch.io'
                target='_blank'
                rel='noopener noreferrer'
              />
            }
          >
            CC Switch <ArrowUpRight aria-hidden='true' className='size-3.5' />
          </Button>
          <Button variant='ghost' render={<Link to='/pricing' />}>
            {t('View Pricing')}
            <ArrowUpRight aria-hidden='true' className='size-3.5' />
          </Button>
        </div>
      </div>
    </section>
  )
}
