// Style your elements here
import Styled from 'styled-components'

export const ListItem = Styled.li`
 width: 50%;
 list-style-type: none;
 @media screen and (min-width: 768px){
    width: 24%;
 }
`

export const DirectionButton = Styled.button`
 color: ${props => (props.isActive ? '#334155' : '#1e293b')};
 background-color: #ffffff;
 font-size: 15px;
 font-family: 'Roboto';
 font-weight: 600;
 width: 100%;
 opacity: ${props => (props.isActive ? 1 : 0.5)};
 cursor: pointer;
`
