import { TopBackgraund } from './styles'
import TopImage from '../../assets/users.png'

function DefaultHeader(){
   return(
     <TopBackgraund>
        <img src={TopImage} />
      </TopBackgraund >
   );
}

export default DefaultHeader