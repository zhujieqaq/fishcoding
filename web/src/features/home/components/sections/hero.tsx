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
import { BarChart3, Layers3, Radio } from 'lucide-react'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { CopyButton } from '@/components/copy-button'
import { Badge } from '@/components/ui/badge'
import { useStatus } from '@/hooks/use-status'

import { HeroButtons } from '../hero-buttons'
import { Stats } from './stats'

interface HeroProps {
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps): JSX.Element {
  const { t } = useTranslation()
  const { status } = useStatus()
  const configuredAddress =
    typeof status?.server_address === 'string'
      ? status.server_address.trim()
      : ''
  const baseUrl = configuredAddress || window.location.origin
  const capabilities = [
    {
      icon: Radio,
      title: t('Load Balancing'),
      description: t(
        'Support for high concurrency with automatic load balancing'
      ),
    },
    {
      icon: BarChart3,
      title: t('Observability'),
      description: t(
        'Track usage, costs and performance with real-time analytics'
      ),
    },
    {
      icon: Layers3,
      title: t('Model Access'),
      description: t(
        'Compatible API routes for common AI application workflows'
      ),
    },
  ]

  return (
    <section className='home-hero' aria-labelledby='home-title'>
      <div className='home-container home-hero-grid'>
        <div className='home-hero-copy'>
          <Badge variant='outline' className='home-eyebrow'>
            <span className='home-eyebrow-dot' aria-hidden='true' />
            {t('AI Application Infrastructure Foundation')}
          </Badge>
          <h1 id='home-title'>
            {t('Unified API Gateway for')}
            <span>{t('Vast Range of AI Models')}</span>
          </h1>
          <p className='home-hero-description'>
            {t(
              'Access a vast selection of models via a standard, unified API protocol. Power AI applications, manage digital assets, and connect the Future.'
            )}
          </p>

          <div className='home-endpoint'>
            <p>{t('Base URL')}</p>
            <div className='home-endpoint-value'>
              <code dir='ltr'>{baseUrl}</code>
              <CopyButton
                value={baseUrl}
                aria-label={`${t('Copy API URL')}: ${baseUrl}`}
                className='home-copy-button'
                iconClassName='size-3.5'
              />
            </div>
          </div>

          <HeroButtons isAuthenticated={!!props.isAuthenticated} />
          <Stats />
        </div>

        <div className='home-hero-visual'>
          <div className='home-capabilities'>
            {capabilities.map((capability) => (
              <article className='home-capability' key={capability.title}>
                <div className='home-capability-heading'>
                  <span className='home-icon-tile' aria-hidden='true'>
                    <capability.icon size={19} strokeWidth={1.8} />
                  </span>
                  <h2>{capability.title}</h2>
                </div>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
