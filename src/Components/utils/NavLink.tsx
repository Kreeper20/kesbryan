import { Link, type LinkProps } from '@tanstack/react-router'

export function NavLink({ children, onNavigate, ...props }: LinkProps & { onNavigate?: () => void }) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "font-semibold lg:underline underline-offset-7 decoration-2 decoration-navy-3 hover:text-navy-2 hover:cursor-pointer"
      : "text-navy transition-colors hover:text-navy lg:hover:decoration-navy-3  hover:cursor-pointer relative after:content-[''] after:absolute after:left-0 after:bottom-[-0.1px] after:w-0 after:h-[1px] after:bg-navy-3 after:transition-all after:duration-300 lg:hover:after:w-full";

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