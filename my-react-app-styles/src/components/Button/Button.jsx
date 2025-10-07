// usando styled components
import styled from 'styled-components'

const StyledButton = styled.button`
    background-color: ${(props) => props.color ? "blue" : "green"};
`;
const Button = ({ children, color }) => {
    
    return (
        <StyledButton color={color}>{children}</StyledButton>
    )
}

export default Button
//Esto va en App, solo se elimino para hacer otro ejercicio
// <Button color="blue">Azul 😎</Button>
// <Button>Green 😒</Button>