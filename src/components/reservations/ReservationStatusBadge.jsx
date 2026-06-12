const STATUS_STYLES = {
  pending: { label: 'Pendiente', className: 'bg-brass-100 text-brass-600', dot: 'bg-brass-500' },
  confirmed: { label: 'Confirmada', className: 'bg-pine-100 text-pine-700', dot: 'bg-pine-600' },
  cancelled: { label: 'Cancelada', className: 'bg-ember-100 text-ember-600', dot: 'bg-ember-500' },
}

function ReservationStatusBadge({ status }) {
  const config = STATUS_STYLES[status] ?? STATUS_STYLES.pending

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider ${config.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  )
}

export default ReservationStatusBadge
