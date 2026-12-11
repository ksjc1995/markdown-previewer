import React from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import Title from '../../components/Title/Title';
import Aux from '../../hoc/Aux';

const preview = (props) => {
    
    const style = {
        display:'inline-block',
        width:'48%',
        height:'750px',
        border:'1px solid #ccc',
        boxShadow:'0px 3px 5px #ccc',
        marginTop:'16px',
    }

    const createmarkUp =  () => {
      // marked no longer has a sanitize option; DOMPurify removes script-capable HTML
      return  {__html: DOMPurify.sanitize(marked.parse(props.data))}
    }

    return (
        <Aux>
            <Title title='Preview'/>
            <div style={style} dangerouslySetInnerHTML={createmarkUp()} >
                
            </div>
        </Aux>
    )
}

export default preview;