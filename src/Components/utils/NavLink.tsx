import { Link, type LinkProps } from '@tanstack/react-router'

export function NavLink({ children, onNavigate, ...props }: LinkProps & { onNavigate?: () => void }) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "font-semibold lg:underline border-gold underline-offset-7 decoration-2 decoration-gold hover:text-gold hover:cursor-pointer"
      : "text-navy transition-colors hover:text-gold lg:hover:decoration-gold  hover:cursor-pointer relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 lg:hover:after:w-full";

  return (


    <Link
      {...props}
      className={linkClass({ isActive: false })}
      activeProps={{
        className: linkClass({ isActive: true }),
      }}
      onClick={onNavigate}
    >
      {children}
    </Link>
  )
}