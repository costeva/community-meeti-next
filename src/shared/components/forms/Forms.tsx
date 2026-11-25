
import { FormHTMLAttributes } from "react"
import clsx from "clsx"

type FormProps = FormHTMLAttributes<HTMLFormElement>

export default function Forms(props: FormProps) {

  const {className} = props

  return (
<form className={clsx("flex flex-col gap-4", className)} {...props}>
    {props.children}
    </form>
  )
}
