const Display = ({label, count}) => {
return (
<div>{label}{count} vote{`${count>1 ? 's':''}`}</div>
)
}
export default Display;