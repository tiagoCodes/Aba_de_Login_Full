import {Button} from './styles'

function DefaultButton({ children, thema, ...props}){
    return(
        <Button{...props} thema={thema} >{children}</Button>
    )
}

export default DefaultButton
