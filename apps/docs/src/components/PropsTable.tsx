import props from '@/generated/props.json'

type Prop = {
  name: string
  type: string
  required: boolean
  default: string | null
  description: string
}

const all = props as Record<'web' | 'native', Record<string, Prop[]>>

export function PropsTable({ name, platform }: { name: string; platform: 'web' | 'native' }) {
  const rows = all[platform][name] ?? []
  if (rows.length === 0) return <p>No props.</p>
  return (
    <div className="table" tabIndex={0} role="region" aria-label={`${name} props`}>
      <table>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((prop) => (
            <tr key={prop.name}>
              <th scope="row">
                <code>{prop.name}</code>
                {prop.required && <span className="required"> required</span>}
              </th>
              <td>
                <code>{prop.type}</code>
              </td>
              <td>{prop.default ? <code>{prop.default}</code> : ''}</td>
              <td>{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
