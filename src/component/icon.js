export function Icon(props){
    return (
        <i style={{ fontSize: props.size || "20px", color: props.color || "black" }} className={`ri-${props.name}-${props.fill}`}></i>
    )
}