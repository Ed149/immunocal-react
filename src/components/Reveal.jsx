import { useInView } from '../hooks/useInView';

/** Envuelve contenido que aparece con una animación suave al hacer scroll. */
export default function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
