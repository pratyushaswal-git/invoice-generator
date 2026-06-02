// Surface primitive. Default is a resting card; `hover` adds a lift interaction.

export default function Card({ hover = false, class: extra = '', children, ...props }) {
  const cls =
    'bg-white rounded-xl2 border border-gray-200 shadow-card ' +
    (hover
      ? 'transition duration-200 hover:shadow-card-hover hover:-translate-y-0.5 '
      : '') +
    extra
  return (
    <div class={cls} {...props}>
      {children}
    </div>
  )
}
