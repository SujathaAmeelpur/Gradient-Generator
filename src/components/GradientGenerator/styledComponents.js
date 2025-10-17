// Style your elements here
import Styled from 'styled-components'

export const GradientGeneratorContainer = Styled.div`
background-image: linear-gradient(${props => props.gradientValue});
min-height: 100vh;
display: flex;
align-items: center;
justify-content: center;
`

export const ResponsiveContainer = Styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
width: 95%;
max-width: 550px;

@media screen and (min-width:768px){
    width: 90%;
    max-width: 1200px;
}
`

export const Heading = Styled.h1`
color: #ffffff;
font-size: 25px;
font-family: 'Roboto';
font-weight: 600;
@media screen and (min-width:768px){
    font-size: 35px;
}

`

export const DirectionDescription = Styled.p`
font-size: 20px;
color: #ffffff;
font-weight: normal;
font-family: 'Roboto';
`

export const GradientDirectionList = Styled.ul`
list-style-type: none;
display: flex;
flex-direction: row;
width: 40vw;
justify-content: space-evenly;
`

export const ColorsPickersDescription = Styled.p`
color: #ededed;
font-family: 'Roboto';
font-weight: 500;
font-size: 20px;
line-height: 1.5;
`

export const ColorPickerContainer = Styled.div`
display: flex;
justify-content: space-around;
min-width: 350px;
`

export const CustomInputAndColorContainer = Styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`

export const ColorValue = Styled.p`
color: #ffffff;
font-size: 20px;
font-weight: 500;
`

export const CustomInput = Styled.input`
width: 100px;
height: 50px;
background-color: transparent;
border: none;
outline: none;
cursor: pointer;
`

export const GenerateButton = Styled.button`
color: #1e293b;
font-family: 'Roboto';
font-size: 15px;
background-color: #00c9b7;
min-width: 100px;
cursor: pointer;
height: 50px;
border: none;
color: #ffffff;
`
