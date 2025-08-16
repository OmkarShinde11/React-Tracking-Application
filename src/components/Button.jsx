import Styles from './Button.module.css';
export default function Button({handleEvents,children,type}) {
  return (
    <button onClick={handleEvents} className={`${Styles.btn} ${Styles[type]}`}>{children}</button>
  )
}
