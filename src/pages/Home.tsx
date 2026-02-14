import PageHeader from '@/components/common/PageHeader'
import Button from '@/components/ui/Button'
import { useLocalStorage } from '@/hooks/useLocalStorage'

export default function Home() {
  const [count, setCount] = useLocalStorage<number>('click_count', 0)

  return (
    <section className="p-6">
      <PageHeader
        title="Home"
        subtitle="Your app is set up with routing, Tailwind, and a clean starter structure."
      />
      <div className="mt-4 flex items-center gap-3">
        <Button onClick={() => setCount((c) => c + 1)}>Click me</Button>
        <span className="text-slate-700">Count: {count}</span>
      </div>
    </section>
  )
}
