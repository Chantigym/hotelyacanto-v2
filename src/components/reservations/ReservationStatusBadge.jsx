const STATUS_STYLES = {
  pending: { label: 'Pendiente', className: 'bg-brass-100 text-brass-600' },
  confirmed: { label: 'Confirmada', className: 'bg-pine-100 text-pine-700' },
  cancelled: { label: 'Cancelada', className: 'bg-ember-100 text-ember-600' },
}

function ReservationStatusBadge({ status }) {
  const config = STATUS_STYLES[status] ?? STATUS_STYLES.pending

  return (
    <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider ${config.className}`}>
      {config.label}
    </span>
  )
}

export default ReservationStatusBadge
