import React from 'react';

function Button({ label, onClick }) {
    return (
        <button className='Buttons' onClick={onClick} style={{ padding: '10px 20px', fontSize: '16px' }}>
            {label}
        </button>
    );
    
}

export default Button;