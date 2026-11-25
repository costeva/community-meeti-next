import { InputHTMLAttributes } from "react"
import clsx from "clsx"

type InputProps = InputHTMLAttributes<HTMLInputElement>

export default function input(props: InputProps) {
  return (
    <input className={clsx("border border-gray-300 rounded-md p-2", props.className)} {...props} />
  )
}
