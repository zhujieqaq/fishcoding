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
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { LanguageSwitcher } from '@/components/language-switcher'
import { HeaderLogo } from '@/components/layout/components/header-logo'
import { ThemeSwitch } from '@/components/theme-switch'
import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'
import { cn } from '@/lib/utils'

type AuthLayoutProps = {
  children: React.ReactNode
  accountTitle?: string
  accountDescription?: string
}

export function AuthLayout({
  children,
  accountTitle,
  accountDescription,
}: AuthLayoutProps): JSX.Element {
  const { t } = useTranslation()
  const { systemName, logo, loading, logoLoaded } = useSystemConfig()

  if (accountTitle) {
    return (
      <div className='dark:bg-background dark:text-foreground flex min-h-svh flex-col bg-white px-5 pb-16 text-slate-900 sm:px-[6%] sm:pb-20 sm:[@media(min-height:880px)]:pb-32'>
        <header className='flex min-h-16 items-center justify-between gap-4 sm:min-h-20 sm:[@media(min-height:880px)]:min-h-32'>
          <Link
            to='/'
            aria-label={t('Back to Home')}
            title={t('Back to Home')}
            className='inline-flex min-w-0 items-center gap-2 rounded-lg text-xl font-semibold tracking-tight'
          >
            {loading ? (
              <Skeleton className='h-8 w-28' />
            ) : (
              <>
                <HeaderLogo
                  src={logo}
                  alt=''
                  loading={loading}
                  logoLoaded={logoLoaded}
                  className='size-8 shrink-0 rounded-[6px] object-contain'
                />
                <span className='truncate'>{systemName}</span>
              </>
            )}
          </Link>
          <div className='flex shrink-0 items-center gap-2'>
            <LanguageSwitcher />
            <ThemeSwitch />
          </div>
        </header>
        <main
          aria-labelledby='account-title'
          aria-describedby={
            accountDescription ? 'account-description' : undefined
          }
          className='mx-auto my-auto w-full max-w-[430px] pt-8 [--radius:8px]'
        >
          <h1
            id='account-title'
            className='text-start text-3xl leading-tight font-bold tracking-tight sm:text-4xl'
          >
            {accountTitle}
          </h1>
          {accountDescription && (
            <p
              id='account-description'
              className='mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400'
            >
              {accountDescription}
            </p>
          )}
          <div
            className={cn(
              'mt-8 grid grid-cols-1 gap-6',
              '[&_input[autocomplete]]:h-11 sm:[&_input[autocomplete]]:h-[38px]',
              '[&_input[autocomplete]]:px-3 [&_input[autocomplete]:has(+button)]:pe-10',
              '[&_input[autocomplete]]:[--input:var(--color-slate-300)] dark:[&_input[autocomplete]]:[--input:var(--color-slate-700)]',
              '[&_input[autocomplete]:focus-visible]:ring-2 [&_input[autocomplete]:focus-visible:not([aria-invalid=true])]:ring-blue-500/15'
            )}
          >
            {children}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className='relative grid h-svh max-w-none'>
      <Link
        to='/'
        className='absolute top-4 left-4 z-10 flex items-center gap-2 transition-opacity hover:opacity-80 sm:top-8 sm:left-8'
      >
        <div className='relative h-8 w-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-full' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='h-8 w-8 rounded-full object-cover'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <h1 className='text-xl font-medium'>{systemName}</h1>
        )}
      </Link>
      <div className='container flex items-center pt-16 sm:pt-0'>
        <div className='mx-auto flex w-full flex-col justify-center space-y-2 px-4 py-8 sm:w-[480px] sm:p-8'>
          {children}
        </div>
      </div>
    </div>
  )
}
