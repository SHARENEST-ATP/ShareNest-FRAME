import { ICONS } from './icons-data.js'

/**
 * Inline SVG icon. Replaces the `ic()` string helper from the static build.
 * The path data is a trusted constant shipped with the app, never user input.
 */
export default function Icon({ name, size = 18, className = '', fill = 'none', ...rest }) {
  const paths = ICONS[name]
  if (!paths) return null
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: paths }}
      {...rest}
    />
  )
}
