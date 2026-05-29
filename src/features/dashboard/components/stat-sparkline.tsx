interface StatSparklineProps {
  data: number[]
  variant?: 'green' | 'teal'
}

export function StatSparkline({ data, variant = 'green' }: StatSparklineProps) {
  const width = 112
  const height = 56
  const padding = 4
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1

  const points = data.map((value, index) => {
    const x =
      padding +
      (index / Math.max(data.length - 1, 1)) * (width - padding * 2)
    const y =
      height -
      padding -
      ((value - min) / range) * (height - padding * 2)
    return { x, y }
  })

  const linePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x},${point.y}`)
    .join(' ')

  const areaPath = `${linePath} L${points[points.length - 1]?.x ?? width},${height} L${points[0]?.x ?? 0},${height} Z`

  const stroke = variant === 'green' ? '#16a34a' : '#087c79'
  const fill = variant === 'green' ? '#16a34a' : '#087c79'

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className='h-14 w-28 shrink-0'
      aria-hidden
    >
      <path d={areaPath} fill={fill} fillOpacity={0.15} />
      <path
        d={linePath}
        fill='none'
        stroke={stroke}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}
