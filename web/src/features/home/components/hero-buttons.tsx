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
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useStatus } from '@/hooks/use-status'

interface HeroButtonsProps {
  isAuthenticated: boolean
}

export function HeroButtons(props: HeroButtonsProps): JSX.Element {
  const { t } = useTranslation()
  const { status } = useStatus()
  const docsUrl =
    (status?.docs_link as string | undefined) || 'https://docs.newapi.pro'
  const docsLink = docsUrl.startsWith('http') ? (
    <a href={docsUrl} target='_blank' rel='noopener noreferrer' />
  ) : (
    <Link to={docsUrl} />
  )

  return (
    <div className='home-actions'>
      <Button
        role='link'
        className='home-primary-button'
        render={<Link to={props.isAuthenticated ? '/dashboard' : '/sign-up'} />}
      >
        {props.isAuthenticated ? t('Go to Dashboard') : t('Get Started')}
        <ArrowRight aria-hidden='true' className='size-4' />
      </Button>
      <Button
        role='link'
        variant='secondary'
        className='home-secondary-button'
        render={docsLink}
      >
        <BookOpen aria-hidden='true' className='size-3.5' />
        {t('Docs')}
      </Button>
      {!props.isAuthenticated && (
        <Button
          role='link'
          variant='secondary'
          className='home-secondary-button'
          render={<Link to='/pricing' />}
        >
          <ArrowUpRight aria-hidden='true' className='size-3.5' />
          {t('View Pricing')}
        </Button>
      )}
    </div>
  )
}
