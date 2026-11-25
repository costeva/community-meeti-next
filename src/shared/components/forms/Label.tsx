import {LabelHTMLAttributes} from "react"
import clsx from "clsx"

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>

export default function label(props: LabelProps) {

    const {className} = props

  return (
    <label className={clsx("font-semibold", className)} {...props}>
        {props.children}
    </label>   
  )
}
