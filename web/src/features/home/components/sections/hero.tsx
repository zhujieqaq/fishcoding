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
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { CopyButton } from '@/components/copy-button'
import { Badge } from '@/components/ui/badge'
import { useStatus } from '@/hooks/use-status'
import { DEFAULT_LOGO } from '@/lib/constants'
import { getLobeIcon } from '@/lib/lobe-icon'
import { cn } from '@/lib/utils'

import { RoutingPreview, UsagePreview } from '../gateway-preview'
import { HeroButtons } from '../hero-buttons'
import { IconCard } from '../icon-card'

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

  return (
    <section className='home-hero home-dots' aria-labelledby='home-title'>
      <div className='home-stage' aria-hidden='true'>
        <div className='home-float home-model-list home-panel'>
          <div className='home-panel-title'>
            <span>{t('Models')}</span>
            <small>{t('Example')}</small>
          </div>
          {['Claude.Color', 'OpenAI', 'Gemini.Color'].map((icon) => (
            <div className='home-model-row' key={icon}>
              {getLobeIcon(icon, 17)}
              {icon.split('.')[0]}
            </div>
          ))}
        </div>
        <div className='home-float home-route-float home-panel'>
          <RoutingPreview />
        </div>
        <div className='home-float home-terminal' dir='ltr'>
          <div className='home-panel-title'>
            first-request.sh <small>200 OK</small>
          </div>
          <pre>
            <code>
              <b>curl</b>
              {String.raw` "$BASE_URL/v1/responses" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "your-model",
    "input": "Hello"
  }'`}
            </code>
          </pre>
        </div>
        <div className='home-float home-usage-float home-panel'>
          <UsagePreview />
        </div>
        {['OpenAI', 'Claude.Color', 'DeepSeek.Color', 'XAI'].map((icon) => (
          <IconCard
            key={icon}
            iconName={icon}
            size={32}
            className={cn(
              'home-orbit',
              `home-orbit-${icon.split('.')[0].toLowerCase()}`
            )}
          />
        ))}
      </div>
      <div className='home-hero-copy'>
        <img className='home-brand' alt='' src={status?.logo || DEFAULT_LOGO} />
        <Badge className='home-kicker' variant='outline'>
          {t('AI Application Infrastructure Foundation')}
        </Badge>
        <h1 id='home-title'>
          {t('One API for')}{' '}
          <span>
            <mark>{t('leading AI models')}</mark>
          </span>
        </h1>
        <p>
          {t(
            'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
          )}
        </p>
        <div className='home-endpoint'>
          <code dir='ltr' title={baseUrl}>
            {baseUrl}
          </code>
          <CopyButton
            value={baseUrl}
            aria-label={`${t('Copy API URL')}: ${baseUrl}`}
            iconClassName='size-3.5'
          />
        </div>
        <HeroButtons isAuthenticated={!!props.isAuthenticated} />
      </div>
    </section>
  )
}
