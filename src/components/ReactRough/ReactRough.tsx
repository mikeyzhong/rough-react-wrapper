import React  from "react"
import { RoughProvider } from "../../contexts/RoughContext"

interface ReactRoughProps {
    children?: React.ReactNode
    [key: string]: any // For any additional props
}

function ReactRough(props: ReactRoughProps) {
    return (
        <RoughProvider {...props}/>
    )
}

ReactRough.displayName = "ReactRough"

export default ReactRough
