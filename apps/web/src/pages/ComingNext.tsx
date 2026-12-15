import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/PageHeader'
import type { PageProps } from '@/pages/types'

export function ComingNext({ item, go }: PageProps) {
  return (
    <>
      <PageHeader title={item?.label ?? 'Coming next'} subtitle={item?.description} />
      <Card className="px-6 py-12 text-center">
        <p className="text-ink-soft">This screen will be designed next.</p>
        <Button variant="link" className="mt-2" onPress={() => go('home')}>
          Back to Home
        </Button>
      </Card>
    </>
  )
}
