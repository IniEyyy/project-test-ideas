import { useScrollHeader } from '../hooks/useScrollHeader'

const MENU = ['Work', 'About', 'Services', 'Ideas', 'Careers', 'Contact Us']
const ACTIVE = 'Ideas'

export default function Header() {
  const { hidden, scrolled } = useScrollHeader()
  const classes = [
    'site-header',
    hidden ? 'site-header--hidden' : '',
    scrolled ? 'site-header--scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={classes}>
      <div className="site-header__inner">
        <a className="brand" href={import.meta.env.BASE_URL} aria-label="Suitmedia home">
          suitmedia<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <ul className="nav">
            {MENU.map((item) => {
              const active = item === ACTIVE
              return (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className={active ? 'nav__link nav__link--active' : 'nav__link'}
                    aria-current={active ? 'page' : undefined}
                    onClick={(event) => event.preventDefault()}
                  >
                    {item}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
