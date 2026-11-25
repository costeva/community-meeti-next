import { ButtonHTMLAttributes } from "react"
import clsx from "clsx"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export default function Submit(props: ButtonProps) {
  return (
    <button
      type="submit"
      className={clsx("bg-blue-500 text-white rounded-md p-2 hover:bg-blue-600 transition-colors")} {...props}

    >

    </button>
  )
}
