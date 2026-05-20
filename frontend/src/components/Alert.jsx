import { React, useEffect, useState } from "react";

const Alert = ({Show, message, color}) => {
    return(
        <div hidden={Show} className="fixed flex flex-row bg-amber-50 top-4 right-4 w-150 px-10 py-10 rounded-2xl z-20" style={{border: `2px solid ${color}`}}>
            <h2 className="text-4xl">{message}</h2>
        </div>
    )
}

export default Alert;