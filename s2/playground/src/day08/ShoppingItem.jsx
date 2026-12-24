    import { useState, useReducer } from "react";
    
    function ShoppingItem({name, setName, handleSubmit}){
    
        return (
    <form onSubmit={handleSubmit}>
        <input 
        placeholder="살 것"
        value={name}
        onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">추가</button>
    </form>
        );
    }

    export default ShoppingItem;